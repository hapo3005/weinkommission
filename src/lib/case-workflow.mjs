export const CASE_KEY='wp-demo-portfolio-cases-v1';
export const states={planned:'Winzerbestätigung offen',confirmed:'Freigabe durch Kommission offen',released:'Abholung offen',picked:'Empfang offen',received:'Abrechnung offen',settled:'Demo abgerechnet'};
const valid=n=>Number.isSafeInteger(n)&&n>0;
const key=(r)=>JSON.stringify([r.growerId,r.lotId]);
export function readCases(storage=localStorage){const raw=storage.getItem(CASE_KEY);if(!raw)return [];const records=JSON.parse(raw);if(!Array.isArray(records))throw Error('Lokale Vorgangsdaten ungültig.');return records;}
export function saveCases(records,storage=localStorage){storage.setItem(CASE_KEY,JSON.stringify(records));}
export function caseFromAllocation(requirement,allocation,records,rows){
 const row=rows.find(r=>key(r)===key(allocation));
 if(!row||!valid(allocation.liters)||!valid(requirement.targetVolume))throw Error('Partie oder Bedarf ungültig.');
 const held=records.filter(r=>key(r)===key(allocation)).reduce((s,r)=>s+r.plannedLiters,0);
 const demandHeld=records.filter(r=>r.requirementId===requirement.id).reduce((s,r)=>s+r.plannedLiters,0);
 if(held+allocation.liters>row.availableVolume||demandHeld+allocation.liters>requirement.targetVolume)throw Error('Menge bereits eingeplant. Bitte Planung aktualisieren.');
 if(row.details?.partial==='no'&&allocation.liters!==row.availableVolume-held)throw Error('Keine Teilmenge erlaubt.');
 const id=globalThis.crypto?.randomUUID?.()||'case-'+Date.now()+'-'+Math.random().toString(36).slice(2);
 return {id,demo:true,requirementId:requirement.id,buyer:requirement.buyer,growerId:row.growerId,growerName:row.growerName,lotId:row.lotId,grape:row.grape,vintage:row.vintage,origin:row.origin,plannedLiters:allocation.liters,window:requirement.deliveryWindow,state:'planned',events:[{state:'planned',at:new Date().toISOString()}]};
}
export function remainingInputs(requirements,rows,cases){
 const lots=new Map(),needs=new Map();
 for(const c of cases){lots.set(key(c),(lots.get(key(c))||0)+c.plannedLiters);needs.set(c.requirementId,(needs.get(c.requirementId)||0)+c.plannedLiters);}
 const issues=[];
 const nextRows=rows.map(r=>{const held=lots.get(key(r))||0;if(held>r.availableVolume)issues.push('Bestandskonflikt: '+r.lotId);return {...r,availableVolume:Math.max(0,r.availableVolume-held)};});
 for(const c of cases)if(!rows.some(r=>key(r)===key(c)))issues.push('Partie nicht mehr im Bestand: '+c.lotId);
 const nextNeeds=requirements.map(r=>{const held=needs.get(r.id)||0;if(held>r.targetVolume)issues.push('Bedarfskonflikt: '+r.id);return {...r,targetVolume:Math.max(0,r.targetVolume-held)};}).filter(r=>r.targetVolume>0);
 return {rows:nextRows,requirements:nextNeeds,issues};
}
export function transitionCase(record,action,data={}){
 const rules={confirm:['planned','confirmed'],release:['confirmed','released'],pickup:['released','picked'],receive:['picked','received'],settle:['received','settled']};
 if(!rules[action]||record.state!==rules[action][0])throw Error('Dieser Schritt ist noch nicht möglich.');
 const next={...record,state:rules[action][1]};
 if(action==='release'){
  if(data.checked!==true)throw Error('Fachliche Prüfung und Konditionen bestätigen.');
  if(!Number.isFinite(data.price)||data.price<=0||data.price>100||!Number.isFinite(data.fee)||data.fee<0||data.fee>100)throw Error('Preis und Provision prüfen.');
  next.price=data.price;next.fee=data.fee;next.transportRef='DEMO-'+record.id.slice(0,8).toUpperCase();
 }
 if(action==='pickup'){
  if(!valid(data.liters)||data.liters>record.plannedLiters)throw Error('Abholmenge muss zwischen 1 und der geplanten Menge liegen.');
  next.pickedLiters=data.liters;
 }
 if(action==='receive'){
  if(!valid(data.liters)||data.liters>record.pickedLiters)throw Error('Empfangsmenge darf die Abholmenge nicht überschreiten.');
  next.receivedLiters=data.liters;
 }
 if(action==='settle'){
  if(record.pickedLiters!==record.receivedLiters||record.plannedLiters!==record.receivedLiters)throw Error('Mengenabweichung: manuelle Klärung erforderlich. Keine automatische Abrechnung.');
  const cents=Math.round(record.receivedLiters*record.price*100);
  next.settlement={gross:cents/100,commission:Math.round(cents*record.fee/100)/100,net:(cents-Math.round(cents*record.fee/100))/100};
 }
 next.events=[...record.events,{state:next.state,at:new Date().toISOString()}];return next;
}
export function documentText(c){
 if(!['released','picked','received','settled'].includes(c.state))throw Error('Dokumententwurf erst nach Freigabe.');
 return ['DEMO – INTERNER TRANSPORTENTWURF – NICHT ALS WEINBEGLEITDOKUMENT GÜLTIG','Referenz: '+c.transportRef,'Bedarf: '+c.requirementId,'Absender: '+c.growerName,'Empfänger: '+c.buyer,'Partie: '+c.lotId,'Erzeugnis: '+c.grape+' '+c.vintage+' · '+c.origin,'Sollmenge: '+c.plannedLiters+' l','Abholmenge: '+(c.pickedLiters??'offen'),'Empfangsmenge: '+(c.receivedLiters??'offen'),'Lieferfenster: '+c.window,'Fehlende amtliche Pflichtangaben und rechtliche Gültigkeit gesondert prüfen. Kein Versand, keine Freigabe für echte Beförderung.'].join('\n');
}
export function marketSummary(rows,requirements){
 const map=new Map();const get=r=>{const k=[r.grape,r.vintage,r.origin].join(' · ');if(!map.has(k))map.set(k,{key:k,available:0,confirmed:0,demand:0});return map.get(k);};
 for(const r of rows){const a=get(r);a.available+=r.availableVolume;if(r.analysisConfirmed&&r.treatmentsConfirmed&&r.currentVolumeConfirmed&&r.cooperationStatus==='active')a.confirmed+=r.availableVolume;}
 for(const r of requirements)get(r).demand+=r.targetVolume;
 return [...map.values()].sort((a,b)=>b.demand-a.demand||b.available-a.available);
}
