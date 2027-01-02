// Profund: cele 150 de întrebări în toate cele 8 limbi ale interfeței. Rulare: node tests/intrebari-8-limbi.test.mjs
import {launch, check, summary} from "./_lib.mjs";
const LANGS = ["ro", "en", "fr", "it", "es", "pt", "de", "hu"];
const {browser, page, st} = await launch({reducedMotion: "reduce"});
await page.waitForTimeout(600);
const D = await page.evaluate(() => BLOCKS.map(b => b.q.map(q => Object.assign({}, q))));
const flat = D.reduce((a, b) => a.concat(b), []);
check("15 blocuri a câte 10 întrebări (150)", D.length === 15 && D.every(b => b.length === 10) && flat.length === 150, D.map(b => b.length));
check("fiecare întrebare are exact cele 8 limbi", flat.every(q => Object.keys(q).sort().join() === LANGS.slice().sort().join()));
for (const l of LANGS) {
  const t = flat.map(q => q[l]);
  check(`${l}: 150 de întrebări nevide`, t.length === 150 && t.every(x => typeof x === "string" && x.trim().length >= 5), t.filter(x => !(typeof x === "string" && x.trim().length >= 5)));
  check(`${l}: 150 de texte distincte`, new Set(t).size === 150);
  const bad = t.filter(x => /\{[^}]*\}|\bundefined\b|\bnull\b|\bNaN\b|\bTODO\b|\bFIXME\b|\bXXX\b|^[a-z0-9]+([_.][a-z0-9]+)+$|\[\[|\]\]|<[a-zA-Z\/]/.test(x));
  check(`${l}: fără placeholder-e, chei brute sau HTML`, bad.length === 0, bad);
  check(`${l}: fără spații la capete sau duble`, t.every(x => x === x.trim() && !/ {2}/.test(x)));
}
for (const l of ["it", "es", "pt", "de", "hu"]) {
  const same = flat.filter(q => q[l] === q.en || q[l] === q.ro || q[l] === q.fr).map(q => q[l]);
  check(`${l}: nicio întrebare identică cu varianta en/ro/fr (fără excepții)`, same.length === 0, same);
  for (const o of ["it", "es", "pt", "de", "hu"]) if (o > l) {
    const eq = flat.filter(q => q[l] === q[o]).map(q => q[l]);
    check(`${l} ≠ ${o} la toate întrebările`, eq.length === 0, eq);
  }
}
// semne specifice limbii: spaniola deschide întrebările cu „¿”; persoana a II-a singular familiară, nu formele de politețe
const es = flat.map(q => q.es);
check("es: fiecare „?” are un „¿” pereche", es.every(x => (x.match(/\?/g) || []).length === (x.match(/¿/g) || []).length), es.filter(x => (x.match(/\?/g) || []).length !== (x.match(/¿/g) || []).length));
check("de: fără forma de politețe (Sie/Ihr/Ihnen în interiorul propoziției)", flat.every(q => !/[a-zäöüß,] (Sie|Ihnen|Ihre[mnrs]?)\b/.test(q.de)), flat.map(q => q.de).filter(x => /[a-zäöüß,] (Sie|Ihnen|Ihre[mnrs]?)\b/.test(x)));
check("es/it/pt/hu: fără usted / Lei / você / Ön", flat.every(q => !/\busted(es)?\b/i.test(q.es) && !/\bLei\b/.test(q.it) && !/\bvocês?\b/i.test(q.pt) && !/\bÖn(ök)?\b/.test(q.hu)));

// interfața: aceeași carte trasă își schimbă textul la schimbarea limbii
const drawn = await page.evaluate(() => { showCard(3, 4, "t"); return [lastDraw.bi, lastDraw.qi]; }).catch(e => String(e));
check("carte trasă prin funcția aplicației (bloc 4, întrebarea 5)", Array.isArray(drawn) && drawn[0] === 3 && drawn[1] === 4, drawn);
const seen = {};
for (const l of LANGS) {
  await page.click(`#langToggle [data-l="${l}"]`);
  await page.waitForTimeout(120);
  seen[l] = ((await page.locator("#drawText").textContent()) || "").trim();
  check(`interfață ${l}: cartea trasă arată întrebarea în ${l}`, seen[l] === D[3][4][l], [seen[l], D[3][4][l]]);
  const note = ((await page.locator('[data-i18n="f_trans"]').textContent()) || "").trim();
  check(`interfață ${l}: nota despre traducerile automate (AI, nerevizuite) e afișată`, note.length > 60 && /\b(AI|IA|KI|MI)\b/.test(note) && !/f_trans/.test(note), note);
}
check("cele 8 texte afișate sunt toate diferite", new Set(LANGS.map(l => seen[l])).size === 8, seen);
// grila de cărți (blocul activ): cele 10 cărți arată întrebările blocului în limba aleasă
for (const l of LANGS) {
  await page.click(`#langToggle [data-l="${l}"]`);
  await page.waitForTimeout(120);
  const bi = await page.evaluate(() => active);
  const g = await page.locator("#cardGrid .card .q").allTextContents();
  check(`grilă ${l}: 10 cărți cu textele blocului activ în ${l}`, g.length === 10 && g.every((x, i) => x === D[bi][i][l]), g.slice(0, 2));
}
check("fără erori, fără cereri de rețea, fără încălcări CSP", st.errs.length === 0 && st.net.length === 0 && (await page.evaluate(() => window.__csp.length)) === 0, [st.errs, st.net]);
await browser.close(); summary();
