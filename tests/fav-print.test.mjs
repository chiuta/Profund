// Profund: „Printează favoritele (cărți)” — doar cărțile păstrate, 8 limbi, tipărirea completă rămâne neschimbată.
import {launch, check, summary} from "./_lib.mjs";
const {browser, page, st} = await launch();
await page.waitForTimeout(600);
await page.evaluate(() => { window.__p = 0; window.print = () => { window.__p++; window.__n = document.querySelectorAll("#printSheet .print-card").length; window.__t = document.getElementById("printSheet").innerText; }; });
const draw = async () => { await page.click("#drawBtn"); };
await page.click("#favPr");
check("fără favorite: nu se tipărește, mesaj în #favCount", (await page.evaluate(() => window.__p)) === 0 && (await page.textContent("#favCount")).length > 3);
for (let i = 0; i < 3; i++) { await draw(); await page.click("#favBtn"); await page.waitForTimeout(60); }
const nfav = await page.evaluate(() => favs.size);
await page.click("#favPr");
const r = await page.evaluate(() => ({p: window.__p, n: window.__n}));
check("favorite: se tipărește o dată, cu exact cărțile păstrate", r.p === 1 && r.n === nfav && nfav >= 1, {r, nfav});
await page.click("#printBtn");
check("tipărirea completă: 150 de cărți", (await page.evaluate(() => window.__n)) === 150);
const labs = new Set();
for (const l of ["ro", "en", "fr", "it", "es", "pt", "de", "hu"]) { await page.click(`#langToggle [data-l="${l}"]`); await page.waitForTimeout(100); labs.add(await page.textContent("#favPr")); }
check("8 etichete distincte pentru buton", labs.size === 8, [...labs]);
check("fără erori", st.errs.length === 0, st.errs);
check("0 cereri de rețea", st.net.length === 0, st.net);
await browser.close(); summary();
