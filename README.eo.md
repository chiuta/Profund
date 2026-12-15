# Profund

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.1.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila; jura stato: konsento de la rajtoposedantoj (deepcards.org) NE estas konfirmita — la aŭtoro devas klarigi ĝin; la reviziado de 2026-10-27 aplikita (vidu CHANGELOG.md); unuigita loka plurludanta ludo estas **planita**, ankoraŭ ne realigita · **Senrete:** plena (neniuj retaj petoj)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Ludo de demandoj „trade-free“ por signifoplenaj konversacioj — #FaraVorbeGoale (#NoSmallTalk).

**Vivanta aplikaĵo:** https://chiuta.github.io/Profund/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Profund estas ludo de 150 kartoj kun demandoj, kiuj malfermas konversaciojn, en unu sola HTML-dosiero. La teksto en la aplikaĵo priskribas ĝin kiel rumanan / anglan / francan adaptiĝon laŭ deepcards.org, projekto el la ekosistemo TROM. Oni povas ludi ĝin enrete (kartoj, kiuj turniĝas kiam oni premas ilin) aŭ senrete, per presitaj kartoj.

## Funkcioj

- Interfaco en 8 lingvoj (butonoj RO / EN / FR / IT / ES / PT / DE / HU); la 150 demandoj ekzistas en la rumana, angla kaj franca (la aliaj lingvoj montras la anglan version).
- Enkonduko: kio estas la ludo, ĝiaj tri ideoj kaj kio povas okazi.
- Kvar ludmanieroj priskribitaj: „Ia & Răspunde“ (Prenu kaj respondu, 2–6 personoj), „Ghicește“ (Diveni, 2–6), „Declanșator de conversații“ (Konversacia ekigilo, 4–20), „FărăRăspuns – TreciLaAcțiune“ (Sen respondo – transiru al ago, 2–10).
- Enreta ludo: la demandoj venas en blokoj de 10; oni premas karton por turni ĝin. Butonoj „Carte la întâmplare“ (Hazarda karto), „Amestecă pachetul“ (Miksi la kartaron), „Următoarea carte“ (Sekva karto).
- Ludantoj (laŭvole, nur en memoro): tajpu la nomojn apartigitajn per komoj kaj ĉiu tirita karto montras, laŭvice, kiu respondas.
- Klavaraj ŝparvojoj en la zono „Joacă online“ (Ludi enrete): `Space` aŭ `→` = sekva karto, `R` = hazarda karto, `S` = miksi (ne aktivaj ekster la luda zono aŭ en tekstaj kampoj).
- Ŝatataj kaj tempomezurilo (en la zono „Joacă online“): „♡ Păstrează cartea“ (Konservi la karton) markas la tiritan karton, kaj „Descarcă favoritele (text)“ (Elŝuti la ŝatatajn (teksto)) konservas la liston kiel `profund-favorite.txt`; la ŝataj ekzistas nur en memoro, ĝis la paĝo estas reŝargita. La laŭvola tempomezurilo (30 / 60 / 120 s) startas kun ĉiu tirita karto kaj fine montras „Timpul a expirat.“ (La tempo finiĝis.) (sen sono). Tekstoj en RO / EN / FR.
- Senreta ludo: „Printează cărțile (PDF)“ (Presi la kartojn (PDF); 150 kartoj, 3 en vico, pretaj por eltondi) kaj „Descarcă întrebările (text)“ (Elŝuti la demandojn (teksto)).
- Kontaktformularo, kiu preparas retpoŝton (mailto) al la aŭtoro.

## Gvidilo por uzantoj

1. Elektu la lingvon per la butonoj RO / EN / FR / IT / ES / PT / DE / HU supre.
2. Legu la sekcion „Moduri de joc“ (Ludmanieroj) kaj elektu unu.
3. Sub „Joacă online“ premu „Carte la întâmplare“ por karto, „Amestecă pachetul“ por miksi, poste „Următoarea carte“. Kiam la kartaro finiĝas, miksu denove.
4. Por fizika ludo, sub „Joacă offline“ premu „Printează cărțile (PDF)“, elektu „Save as PDF“ aŭ presu, poste eltondu la kartojn.
5. „Descarcă întrebările (text)“ konservas la demandojn en tekstdosiero.
6. Sub „Contact“ vi plenigas vian nomon, retpoŝton, temon kaj mesaĝon kaj premas „Trimite mesajul“ (Sendi la mesaĝon): via retpoŝtilo malfermiĝas kun mesaĝo al alexio@trom.tf (la aplikaĵo ne havas servilon).

## Privateco kaj reto

- Loke: nur la elektita lingvo estas konservata, en `localStorage` (ŝlosilo `profund_lang`).
- Reto: mi trovis neniujn vokojn de `fetch`, eksterajn skriptojn aŭ tiparojn (la tiparoj estas enmetitaj en la dosieron). La teksto en la aplikaĵo diras „no money, no data“.
- La ligiloj en la piedlinio kaj la subtenaj ligiloj (deepcards.org, tiotrom.com, trade-free.org, Buy Me a Coffee) malfermiĝas nur se oni premas ilin.
- La kontaktformularo ne sendas datumojn tra servilo; ĝi uzas `mailto:`.

## Ruli loke / senrete

Elŝutu `index.html` kaj malfermu ĝin en retumilo; ĝi funkcias sen interreto (eksteraj ligiloj bezonas konekton).

## Historio / Changelog

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: tuŝcelaĵoj kaj minimuma grandeco de teksto.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracioj, protekto kontraŭ clickjacking

### 1.2.2 — 2026-10-22

plibonigoj por poŝtelefonoj kaj alirebleco: teksto almenaŭ 12 px kaj tuŝcelaĵoj almenaŭ 24 px. videbla klavara fokuso sur ĉiu kontrolilo.

### 1.1.0 — 2026-10-14
- Sekurkopio kaj etikedado de datumoj (fff-kit).

### 12 oktobro 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo

### 11 oktobro 2026 (tria enskribo)
- Korektita la angla titolo de la maniero: „LetGuess“ → „Guess“ (kiel „Ghicește“ en la rumana kaj „Devine“ en la franca).
- Ŝataj (elŝuteblaj kiel teksto) kaj laŭvola tempomezurilo por ĉiu karto, en 3 lingvoj.

### 11 oktobro 2026 (dua enskribo)
- CSP: `script-src` kun haketo anstataŭ `'unsafe-inline'` (ne plu ekzistas inline-atributoj `on*`).
- Laŭvola kampo „Ludantoj“ (la linio de la respondanta ludanto sur la tirita karto) kaj klavaraj ŝparvojoj; novaj tekstoj en RO / EN / FR.

### 11 oktobro 2026
- Alirebleco: enhavo envolvita en <main>, lingva elektilo kiel etikedita <nav> (axe: 0 malobservoj).
- La butonoj RO / EN / FR ne plu uzas inline-atributojn `onclick` (event listeners).

## Licenco

Licenco MIT — vidu la dosieron LICENSE

## Rajtoj kaj atribuo

- **Parto de la aŭtoro:** la kodo de la aplikaĵo kaj la originala kontribuo (la adaptiĝo, la tradukoj RO/EN/FR, la interfaco). La licenco MIT en la kapo de `index.html` kaj en `LICENSE` validas **nur** por tiu ĉi parto.
- **Parto de triaj personoj:** la demandoj estas adaptitaj el la kartludo [deepcards.org](https://deepcards.org/) (projekto el la ekosistemo TROM; la aplikaĵo montras ĝin en la subtitolo kaj en la piedlinio). La originaloj restas ĉe siaj rajtoposedantoj; **la licenco MIT ne kovras ilin**. Rajtoj pri materialoj de triaj personoj apartenas al iliaj posedantoj. La licenco de la originaloj ne estis kontrolita en ĉi tiu deponejo.
- **Korekto / retiro:** se vi estas rajtoposedanto aŭ menciita persono kaj deziras korekton aŭ retiron, skribu al alexio@trom.tf; ni respondas ene de 7 tagoj.
- La avizo estas videbla ankaŭ en la aplikaĵo (piedlinio, RO / EN / FR).

**NESOLVITA (nur la aŭtoro):** konfirmo, ke li havas (aŭ akiris) la rajton publikigi la adaptitajn demandojn en ĉi tiu formo, aŭ indiko de la licenco de la originaloj el deepcards.org.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf. La aplikaĵo mencias lin kiel volontulon de TROM.

## Angla resumo

Profund („Profunda“) estas unudosiera trade-free kartludo de demandoj (150 kartoj) por signifoplenaj konversacioj, en la rumana, angla kaj franca. Ĝi ofertas kvar manierojn ludi, laŭvolan (nur-memoran) liston de ludantoj, kiu montras kies vico estas respondi, klavarajn ŝparvojojn, enretan kartaron, kartojn presindajn kiel PDF kaj elŝuton de teksto. Nur la elektita lingvo estas konservata en localStorage; neniuj eksteraj petoj estis trovitaj, kaj la kontaktformularo uzas mailto. Adaptita el deepcards.org. La licenco MIT validas nur por la kodo kaj la originala kontribuo de la aŭtoro; la originalaj demandoj restas ĉe siaj rajtoposedantoj. Petoj pri korekto/retiro: alexio@trom.tf (respondo ene de 7 tagoj).
