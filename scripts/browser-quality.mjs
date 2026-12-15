import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { createServer } from 'node:http';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { resolve, extname, join, sep } from 'node:path';
import assert from 'node:assert/strict';

const out=resolve('qa-results'), dist=resolve('dist'), base='/weinkommission/';
await mkdir(out,{recursive:true});
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.woff':'font/woff','.csv':'text/csv; charset=utf-8','.txt':'text/plain; charset=utf-8','.ico':'image/x-icon'};
const server=createServer(async(req,res)=>{
 try{
 const u=new URL(req.url,'http://127.0.0.1');
 if(!u.pathname.startsWith(base)){res.writeHead(404).end();return;}
 let path=resolve(dist,decodeURIComponent(u.pathname.slice(base.length)));
 if(path!==dist&&!path.startsWith(dist+sep)){res.writeHead(403).end();return;}
 if((await stat(path)).isDirectory())path=join(path,'index.html');
 const bytes=await readFile(path);res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream'}).end(bytes);
 }catch{res.writeHead(404).end();}
});
await new Promise((ok,fail)=>{server.once('error',fail);server.listen(0,'127.0.0.1',ok);});
const origin='http://127.0.0.1:'+server.address().port, url=route=>origin+base+route;
const routes=['','erzeuger/','erzeuger/partie/','erzeuger/service/','weinbeschaffung/','markt/','unternehmen/','herkunft/','handel/','service/','marktarchiv/','praxis/','partner-demo/','en/','impressum/','datenschutz/','winzer/','winzer/registrieren/','winzer/profil/','abnehmer/','fahrer/','demo/','cockpit/','cockpit/grossbedarf/','cockpit/winzer/','cockpit/winzer/TEST-001/','cockpit/begleitdokument/','cockpit/vermittlung/'];
const widths=[1440,1024,768,390], report={checks:[],failures:[],notes:[]};
let browser;
function fail(scope,message){report.failures.push({scope,message:String(message)});console.error(scope+': '+message);}
async function check(scope,fn){try{const before=report.failures.length;await fn();report.checks.push({scope,passed:report.failures.length===before});}catch(e){fail(scope,e.message);report.checks.push({scope,passed:false});}}
try{
 browser=await chromium.launch({headless:true});
 for(const width of widths){
  const ctx=await browser.newContext({viewport:{width,height:width===390?844:900},reducedMotion:'reduce',locale:'de-DE'});
  const page=await ctx.newPage();
  let errors=[];
  page.on('pageerror',e=>errors.push('JS: '+e.message));
  page.on('response',r=>{if(r.url().startsWith(origin)&&r.status()>=400)errors.push('HTTP '+r.status()+': '+r.url());});
  page.on('requestfailed',r=>{if(r.url().startsWith(origin)&&r.failure()?.errorText!=='net::ERR_ABORTED')errors.push('Resource: '+r.url());});
  for(const route of routes){
   const scope=(route||'home')+' @'+width, name=(route.replace(/\/$/,'').replaceAll('/','-')||'home')+'-'+width;
   errors=[];
   await check(scope,async()=>{
    const r=await page.goto(url(route),{waitUntil:'networkidle',timeout:30000});
    assert.equal(r?.status(),200);
    await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode().catch(()=>{});}));});
    await page.screenshot({path:join(out,name+'.png'),fullPage:true,animations:'disabled',timeout:30000});
    if(route===''||route==='erzeuger/')await page.screenshot({path:join(out,name+'-viewport.png'),animations:'disabled',timeout:30000});
    const layout=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,broken:[...document.images].filter(i=>i.getClientRects().length&&(!i.complete||!i.naturalWidth)).map(i=>i.currentSrc||i.src),h1:document.querySelectorAll('h1').length,links:[...document.querySelectorAll('a[href]')].map(a=>a.href)}));
    if(layout.scrollWidth>layout.viewport+2)fail(scope,'Horizontal overflow '+layout.scrollWidth+' > '+layout.viewport);
    if(layout.h1!==1)fail(scope,'Expected exactly one h1; got '+layout.h1);
    for(const image of layout.broken)fail(scope,'Broken image '+image);
    for(const e of errors)fail(scope,e);
    if(route==='erzeuger/'){
     const cta=await page.getByRole('link',{name:'Wein anbieten',exact:true}).boundingBox();if(!cta||cta.y+cta.height>(width===390?844:900))fail(scope,'Primary action outside first viewport');
     for(const sel of ['.ge-hero-image img','.ge-story-image img']){
      if(await page.locator(sel).count()!==1)fail(scope,'Required editorial photo missing: '+sel);
     }
    }
    // Design regression check: text labels only, no decorative arrows or section counters.
    const ornament=await page.evaluate(()=>{
      const violations=[];
      const visible=el=>el.getClientRects().length>0&&getComputedStyle(el).visibility!=='hidden'&&getComputedStyle(el).display!=='none';
      const glyph=/[→↗←↓↑›»]/u;
      for(const el of document.querySelectorAll('a,button,summary,h1,h2,h3,.overline,.eyebrow,.re-eyebrow,.wp-overline,.ed-label,.portal2-eyebrow,.card-label')){
        if(!visible(el))continue;
        const t=(el.innerText||'').trim();
        if(glyph.test(t))violations.push('Decorative arrow: '+t.slice(0,100));
        if(/^0[1-9]\s*[\/·]\s*/u.test(t))violations.push('Decorative counter: '+t.slice(0,100));
        if(el.matches('.re-actions .re-button,.ge-button')&&el.querySelector('svg'))violations.push('CTA contains SVG: '+t);
        for(const pseudo of ['::before','::after']){
          const value=getComputedStyle(el,pseudo).content;
          if(glyph.test(value))violations.push('Decorative pseudo-element: '+t.slice(0,100));
        }
      }
      return [...new Set(violations)].slice(0,20);
    });
    for(const o of ornament)fail(scope,o);
    if(route===''){
      const ctas=page.locator('.re-actions .re-button');
      assert.equal(await ctas.count(),2,'Home primary actions missing');
      assert.deepEqual((await ctas.allTextContents()).map(s=>s.trim()),['Wein anbieten','Wein beschaffen']);
      assert.equal(await ctas.locator('svg').count(),0,'Home primary actions must be text only');
      const revision=await page.locator('meta[name=wp-build]').getAttribute('content');
      if(process.env.GITHUB_SHA)assert.equal(revision,process.env.GITHUB_SHA,'Unexpected build revision');
    }
    const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    await writeFile(join(out,name+'-axe.json'),JSON.stringify(axe.violations,null,2));
    for(const v of axe.violations){if(['critical','serious'].includes(v.impact))fail(scope,'axe '+v.id+': '+v.nodes.map(n=>n.target.join(' ')).join('; '));}
    if(width===1440){
     for(const link of [...new Set(layout.links)].filter(h=>h.startsWith(origin+base))){
      const parsed=new URL(link);parsed.hash='';parsed.search='';
      if(!report._links)report._links=[];
      if(report._links.includes(parsed.href))continue;report._links.push(parsed.href);
      const resp=await ctx.request.get(parsed.href);if(!resp.ok())fail(scope,'Broken internal link '+link+' ('+resp.status()+')');
     }
    }
   });
  }
  await ctx.close();
 }
 for(const width of [1440,390]){
  const ctx=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce',locale:'de-DE'});const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
  await check('Partie melden / bearbeiten / zurückziehen @'+width,async()=>{
   await page.goto(url('erzeuger/'),{waitUntil:'networkidle'});
   await page.getByRole('link',{name:'Wein anbieten',exact:true}).click();
   await page.locator('[data-go-example]').click();
   await page.locator('[data-go-step="1"] button[type=submit]').click();
   await page.locator('[data-go-success]').waitFor({state:'visible'});
   const id=await page.evaluate(()=>{const a=JSON.parse(localStorage.getItem('wp-demo-custom-lots')||'{}');return Object.values(a).flat().find(x=>x.source==='grower-service-demo')?.lotId;});
   assert.ok(id,'No saved demo lot');
   await page.locator('[data-go-portal]').click();await page.waitForURL(u=>u.pathname.endsWith('/winzer/'));assert.ok(await page.locator('#lots').innerText().then(s=>s.includes(id)),'New lot not visible in portal');
   await page.goto(url('erzeuger/partie/'),{waitUntil:'networkidle'});
   await page.locator('.go-saved summary').click();await page.getByRole('button',{name:'Bearbeiten',exact:true}).first().click();
   await page.locator('[name=quantity]').fill('27000');await page.locator('[data-go-step="1"] button[type=submit]').click();
   await page.locator('[data-go-success]').waitFor({state:'visible'});
   const amount=await page.evaluate(id=>Object.values(JSON.parse(localStorage.getItem('wp-demo-custom-lots')||'{}')).flat().find(x=>x.lotId===id)?.availableVolume,id);
   assert.equal(amount,27000);
   await page.getByRole('button',{name:'Zurückziehen',exact:true}).first().click();
   assert.equal(await page.evaluate(id=>Object.values(JSON.parse(localStorage.getItem('wp-demo-custom-lots')||'{}')).flat().some(x=>x.lotId===id),id),false);
  });
  await check('Erlösrechner @'+width,async()=>{
   await page.goto(url('erzeuger/service/#erloes'),{waitUntil:'networkidle'});
   assert.match(await page.locator('[data-r-out=net]').innerText(),/19\.500,00/);
   await page.locator('[data-r=quantity]').fill('10000');
   assert.match(await page.locator('[data-r-out=net]').innerText(),/7\.800,00/);
  });
  await check('Partnervermittlung @'+width,async()=>{
   await page.goto(url('partner-demo/'),{waitUntil:'networkidle'});
   await page.locator('[data-pitch-tab=matches]').click();
   for(const c of await page.locator('[data-match-volume]').all())await c.check();
   await page.locator('[data-pitch-confirm]').click();
   assert.match(await page.locator('[data-pitch-confirmation]').innerText(),/Demo-Vorgang abgeschlossen/);
  });
  await check('Bedarfsübergreifende Vermittlungsplanung @'+width,async()=>{
   await page.goto(url('cockpit/vermittlung/'),{waitUntil:'networkidle'});
   const total=await page.locator('[data-vp-planned]').innerText();
   assert.match(total,/\d/);
   await page.locator('[data-vp-need="PORTFOLIO-B"]').click();
   await page.locator('[data-vp-prioritize]').click();
   assert.equal(await page.locator('[data-vp-needs] button').first().getAttribute('data-vp-need'),'PORTFOLIO-B');
   assert.match(await page.locator('[data-vp-status]').innerText(),/neu berechnet/);
   const downloadPromise=page.waitForEvent('download');await page.locator('[data-vp-export]').click();const download=await downloadPromise;assert.equal(download.suggestedFilename(),'vermittlung-plan-demo.csv');
   await page.locator('[data-vp-reset]').click();assert.notEqual(await page.locator('[data-vp-needs] button').first().getAttribute('data-vp-need'),'PORTFOLIO-B');
  });
  await check('Gemeinsamer Vermittlungsvorgang @'+width,async()=>{
   await page.goto(url('cockpit/vermittlung/'),{waitUntil:'networkidle'});
   await page.locator('[data-vp-create]').first().click();
   const c=await page.evaluate(()=>JSON.parse(localStorage.getItem('wp-demo-portfolio-cases-v1')||'[]')[0]);assert.ok(c?.id);
   await page.goto(url('winzer/?grower='+encodeURIComponent(c.growerId)+'#gemeinsame-vorgaenge'),{waitUntil:'networkidle'});
   await page.locator('[data-case-id="'+c.id+'"]>summary').click();await page.locator('[data-cd-action=confirm] button').click();
   await page.goto(url('cockpit/vermittlung/#gemeinsame-vorgaenge'),{waitUntil:'networkidle'});await page.locator('[data-case-id="'+c.id+'"]>summary').click();await page.locator('[data-cd-action=release] input[type=checkbox]').check();await page.locator('[data-cd-action=release] button').click();
   await page.goto(url('fahrer/#gemeinsame-vorgaenge'),{waitUntil:'networkidle'});await page.locator('[data-case-id="'+c.id+'"]>summary').click();await page.locator('[data-cd-action=pickup] button').click();
   await page.goto(url('abnehmer/?request='+encodeURIComponent(c.requirementId)+'#gemeinsame-vorgaenge'),{waitUntil:'networkidle'});await page.locator('[data-case-id="'+c.id+'"]>summary').click();await page.locator('[data-cd-action=receive] button').click();
   await page.goto(url('cockpit/vermittlung/#gemeinsame-vorgaenge'),{waitUntil:'networkidle'});await page.locator('[data-case-id="'+c.id+'"]>summary').click();await page.locator('[data-cd-action=settle] button').click();
   const done=await page.evaluate(id=>JSON.parse(localStorage.getItem('wp-demo-portfolio-cases-v1')||'[]').find(x=>x.id===id),c.id);assert.equal(done.state,'settled');assert.equal(done.receivedLiters,done.plannedLiters);assert.ok(done.settlement.commission>0);
  });
  await check('Herkunft / Tastatur @'+width,async()=>{
   await page.goto(url('herkunft/'),{waitUntil:'networkidle'});
   const button=page.locator('[data-region=saar]');await button.focus();await page.keyboard.press('Enter');
   assert.equal(await button.getAttribute('aria-pressed'),'true');
   assert.ok(await page.locator('[data-region-panel=saar]').isVisible());
  });
  for(const e of errors)fail('Interactions @'+width,e);
  await ctx.close();
 }
}catch(e){fail('Browser infrastructure',e.stack||e.message);}
finally{
 if(browser)await browser.close();
 await new Promise(ok=>server.close(ok));
 delete report._links;
 await writeFile(join(out,'report.json'),JSON.stringify(report,null,2));
 console.log('Browser QA: '+report.checks.length+' checks, '+report.failures.length+' findings. See qa-results.');
 if(report.failures.length)process.exitCode=1;
}
