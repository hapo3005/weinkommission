import {evaluateLot} from './procurementEngine.js';
const validVolume=n=>Number.isSafeInteger(n)&&n>0;
const keyOf=row=>JSON.stringify([row.growerId,row.lotId]);
export function planPortfolio(requirements,rows){
 if(!Array.isArray(requirements)||!Array.isArray(rows))throw new Error('Bedarfe und Partien erforderlich.');
 const ids=new Set(), stock=new Map();
 for(const req of requirements){if(!req.id||ids.has(req.id)||!validVolume(req.targetVolume))throw new Error('Ungültiger oder doppelter Bedarf.');ids.add(req.id);}
 for(const row of rows){const key=keyOf(row);if(!row.growerId||!row.lotId||stock.has(key)||!Number.isSafeInteger(row.availableVolume)||row.availableVolume<0)throw new Error('Ungültige oder doppelte Partie.');stock.set(key,row.availableVolume);}
 const plans=[];
 for(const req of requirements){
  const candidates=[], pending=[], rejected=[];
  for(const row of rows){
   const remaining=stock.get(keyOf(row));
   if(req.supplierGroup&&!row.supplierGroups?.includes(req.supplierGroup)){rejected.push({lotId:row.lotId,reason:'Nicht im vorgesehenen Lieferantenkreis'});continue;}
   const review=evaluateLot(req,{...row,availableVolume:remaining});
   if(!review.eligible){rejected.push({lotId:row.lotId,reason:review.reasons.join('; ')});continue;}
   if(!review.readyForAllocation){pending.push({lotId:row.lotId,growerName:row.growerName,liters:remaining,reason:review.tasks.join('; ')});continue;}
   // Quality specifications and analysis values must still be checked by a person.
   candidates.push({row,remaining});
  }
  candidates.sort((a,b)=>(b.row.businessProfile?.maxLoadingVolume||0)-(a.row.businessProfile?.maxLoadingVolume||0)||b.remaining-a.remaining||keyOf(a.row).localeCompare(keyOf(b.row)));
  let open=req.targetVolume;const allocations=[];
  for(const {row,remaining} of candidates){
   if(!open)break;
   if(row.details?.partial==='no'&&remaining>open){rejected.push({lotId:row.lotId,reason:'Keine Teilmenge erlaubt'});continue;}
   const liters=Math.min(open,remaining);
   if(!liters)continue;
   stock.set(keyOf(row),remaining-liters);open-=liters;
   allocations.push({growerId:row.growerId,growerName:row.growerName,lotId:row.lotId,grape:row.grape,vintage:row.vintage,origin:row.origin,liters,loading:row.transportDataComplete?'Verladedaten hinterlegt':'Verladedaten offen',qualityReview:'Fachliche Freigabe offen'});
  }
  plans.push({requirement:req,allocated:req.targetVolume-open,open,allocations,pending,rejected});
 }
 return {plans,totalDemand:requirements.reduce((s,r)=>s+r.targetVolume,0),totalPlanned:plans.reduce((s,p)=>s+p.allocated,0),remainingStock:[...stock.values()].reduce((s,n)=>s+n,0)};
}
export function portfolioCsv(plan){
 const cell=v=>{let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';};
 const rows=[['Demo','Bedarf','Betrieb','Partie','Rebsorte','Jahrgang','Herkunft','Liter','Verladedaten','Freigabe']];
 for(const p of plan.plans)for(const a of p.allocations)rows.push(['Fiktiver Planungsvorschlag',p.requirement.id,a.growerName,a.lotId,a.grape,a.vintage,a.origin,a.liters,a.loading,a.qualityReview]);
 return '\ufeff'+rows.map(r=>r.map(cell).join(';')).join('\r\n')+'\r\n';
}
