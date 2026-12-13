// node tests/fav-key.test.mjs (needs playwright)
import {chromium} from 'playwright';
import {fileURLToPath} from 'url';import {dirname,join} from 'path';
const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+root+'/index.html#joaca');
await p.evaluate(()=>document.getElementById('joaca').scrollIntoView({block:'center'}));
await p.click('#drawBtn');await p.evaluate(()=>document.activeElement&&document.activeElement.blur());
await p.keyboard.press('f');
const on=await p.getAttribute('#favBtn','aria-pressed');
await p.keyboard.press('F');
const off=await p.getAttribute('#favBtn','aria-pressed');
const ks=await p.getAttribute('#favBtn','aria-keyshortcuts');
console.log(on,off,ks,errs);
if(on!=='true'||off!=='false'||ks!=='F'||errs.length)process.exit(1);
await b.close();
