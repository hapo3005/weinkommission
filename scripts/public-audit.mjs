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
