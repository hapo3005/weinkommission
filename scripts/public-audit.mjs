import {readFileSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>readFileSync(p,'utf8');
const home=read('src/pages/index.astro'),css=read('src/styles/relaunch-home.css');
for(const color of ['#0B3149','#8A97A1','#F26422','#DDE4E8'])assert.ok(css.includes(color),'Missing brand color '+color);
for(const page of ['erzeuger','weinbeschaffung','markt','unternehmen','en'])assert.ok(existsSync('src/pages/'+page+'.astro'),'Missing public page '+page);
assert.ok(home.includes('InquiryDraft'),'Inquiry component missing');
assert.ok(read('src/components/InquiryDraft.astro').includes("Es wurde nichts versendet"),'Missing local-only notice');
assert.ok(read('src/layouts/BaseLayout.astro').includes('noindex,nofollow,noarchive'),'Preview indexing protection missing');
assert.ok(!home.includes('cockpit/'),'Public homepage links to internal demo');
console.log('Public structural checks passed. Browser, security and accessibility audit still required.');
assert.ok(home.includes('MarketFigure'),'Market figure missing');
assert.ok(home.includes('editorial.css'),'Editorial system missing');
assert.ok(read('src/components/MarketFigure.astro').includes('610000/743400'),'Market ratio missing');

for(const page of ['herkunft','handel','service','marktarchiv'])assert.ok(existsSync('src/pages/'+page+'.astro'));
for(const file of ['weinangebot.csv','weinbedarf.csv','checkliste.txt'])assert.ok(existsSync('public/downloads/'+file));
const {calculateTrade}=await import('../src/lib/public-trade.mjs');
assert.deepEqual(calculateTrade({liters:25000,price:80,unit:'hl',fee:2,freight:100,capacity:24000}),{hectoliters:250,perLiter:0.8,goods:20000,commission:400,total:20500,totalPerLiter:0.82,trips:2});
assert.throws(()=>calculateTrade({liters:0,price:1,unit:'l',fee:0,freight:0,capacity:10}));
console.log('Public module and calculator checks passed.');

for(const f of ['src/data/presentation-demo.ts','src/pages/partner-demo.astro','src/pages/praxis.astro'])assert.ok(existsSync(f));
assert.ok(read('src/layouts/BaseLayout.astro').includes('Präsentationsdemo'));
assert.ok(read('src/pages/partner-demo.astro').includes('keine Speicherung'));
assert.ok(read('src/components/PitchProfile.astro').includes('keine bestätigten Unternehmenszahlen'));

const {quantityInLiters,growerRevenue,validGrape}=await import('../src/lib/grower-service.mjs');
assert.equal(quantityInLiters(250,'hl'),25000);
assert.throws(()=>quantityInLiters(0,'l'));
assert.equal(growerRevenue({quantity:250,unit:'hl',price:80,priceUnit:'hl',fee:2.5,cost:0}).net,19500);
assert.equal(validGrape('Müller-Thurgau'),true);assert.equal(validGrape('<script>'),false);
assert.ok(read('src/components/GrowerOffer.astro').includes('addCustomLot(lot)'));
assert.ok(read('src/pages/erzeuger/service.astro').includes('GrowerRevenue'));
assert.ok(read('src/pages/erzeuger/partie.astro').includes('GrowerOffer'));
assert.ok(!read('src/pages/erzeuger.astro').includes('<GrowerOffer'));
assert.ok(read('src/components/GrowerOffer.astro').includes('Weitere Angaben ergänzen (optional)'));
assert.ok(read('src/pages/winzer.astro').includes('erzeuger/partie/'));
console.log('Grower service calculation and integration checks passed.');

const growerLanding=read('src/pages/erzeuger.astro');
for(const link of ['erzeuger/partie/','winzer/registrieren/','winzer/','erzeuger/service/#nachfrage','erzeuger/service/#erloes','erzeuger/service/#dokumente','erzeuger/service/#kontakt'])assert.ok(growerLanding.includes(link),'Missing grower path '+link);
assert.ok(growerLanding.includes('grower-editorial.css')&&!growerLanding.includes('grower-quick'));

// Prevent decorative CTA artwork and artificial heading counters from returning.
const homeActions=home.match(/<div class="re-actions">([\s\S]*?)<\/div>/)?.[1]||'';
assert.ok(homeActions.includes('Wein anbieten')&&homeActions.includes('Wein beschaffen'));
assert.ok(!/<svg\b|[→↗←↓↑›»]/u.test(homeActions),'Decorative home CTA arrows');
for(const path of ['src/pages/index.astro','src/pages/erzeuger.astro','src/pages/erzeuger/service.astro','src/pages/winzer/profil.astro','src/pages/cockpit/begleitdokument.astro','src/components/ServiceHub.astro','src/components/TradeProcess.astro']){
 const s=read(path);assert.ok(!/<(?:p|span|strong)\b[^>]*>\s*0[1-9]\s*[\/·]\s*/u.test(s),'Decorative heading number: '+path);}
assert.ok(!read('src/pages/cockpit/begleitdokument.astro').includes('<span>01</span>'),'Decorative document workflow number');
console.log('Editorial reduction source checks passed.');

for(const page of ['index','unternehmen','weinbeschaffung','handel','en'])assert.ok(read('src/pages/'+page+'.astro').includes('Nadine'),'Customs expertise missing: '+page);
