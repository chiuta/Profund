# Profund

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.1.3 · **Përditësuar së fundi:** 22.11.2026

**Statusi:** i qëndrueshëm; statusi ligjor: pëlqimi i mbajtësve të të drejtave (deepcards.org) NUK është konfirmuar — duhet sqaruar nga autori; rishikimi i 27.10.2026 është zbatuar (shih CHANGELOG.md); loja e unifikuar lokale me shumë lojtarë është **e planifikuar**, ende e pazbatuar · **Jashtë linje:** i plotë (pa kërkesa rrjeti)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një lojë pyetjesh „trade-free“ për biseda kuptimplota — #FaraVorbeGoale (#NoSmallTalk).

**Aplikacioni i drejtpërdrejtë:** https://chiuta.github.io/Profund/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Profund është një lojë me 150 karta me pyetje që hapin biseda, në një skedar të vetëm HTML. Teksti në aplikacion e përshkruan si përshtatje rumanisht / anglisht / frëngjisht sipas deepcards.org, një projekt nga ekosistemi TROM. Mund të luhet në internet (karta që kthehen kur shtypen) ose jashtë linje, me karta të printuara.

## Veçoritë

- Ndërfaqe në 8 gjuhë (butonat RO / EN / FR / IT / ES / PT / DE / HU); 150 pyetjet ekzistojnë në rumanisht, anglisht dhe frëngjisht (gjuhët e tjera shfaqin versionin anglisht).
- Hyrje: çfarë është loja, tri idetë e saj dhe çfarë mund të ndodhë.
- Përshkruhen katër mënyra loje: „Ia & Răspunde“ (Merr dhe përgjigju, 2–6 persona), „Ghicește“ (Hamendëso, 2–6), „Declanșator de conversații“ (Nxitës bisedash, 4–20), „FărăRăspuns – TreciLaAcțiune“ (Pa përgjigje – kalo te veprimi, 2–10).
- Loja në internet: pyetjet vijnë në blloqe me nga 10; shtyp një kartë për ta kthyer. Butonat „Carte la întâmplare“ (Kartë e rastësishme), „Amestecă pachetul“ (Përziej kuvertën), „Următoarea carte“ (Karta tjetër).
- Lojtarët (opsionale, vetëm në memorie): shkruaj emrat të ndarë me presje dhe çdo kartë e tërhequr tregon, me radhë, kush përgjigjet.
- Shkurtore tastiere në zonën „Joacă online“ (Luaj në internet): `Space` ose `→` = karta tjetër, `R` = kartë e rastësishme, `S` = përziej (jo aktive jashtë zonës së lojës ose në fushat e tekstit).
- Të preferuarat dhe kohëmatësi (në zonën „Joacă online“): „♡ Păstrează cartea“ (Mbaje kartën) shënon kartën e tërhequr, dhe „Descarcă favoritele (text)“ (Shkarko të preferuarat (tekst)) e ruan listën si `profund-favorite.txt`; të preferuarat ekzistojnë vetëm në memorie, deri sa faqja të rifreskohet. Kohëmatësi opsional (30 / 60 / 120 s) nis me çdo kartë të tërhequr dhe në fund shfaq „Timpul a expirat.“ (Koha mbaroi.) (pa tingull). Tekste në RO / EN / FR.
- Loja jashtë linje: „Printează cărțile (PDF)“ (Printo kartat (PDF); 150 karta, 3 për rresht, gati për prerje) dhe „Descarcă întrebările (text)“ (Shkarko pyetjet (tekst)).
- Formular kontakti që përgatit një email (mailto) për autorin.

## Udhëzues për përdoruesin

1. Zgjidh gjuhën me butonat RO / EN / FR / IT / ES / PT / DE / HU lart.
2. Lexo seksionin „Moduri de joc“ (Mënyrat e lojës) dhe zgjidh një.
3. Te „Joacă online“, shtyp „Carte la întâmplare“ për një kartë, „Amestecă pachetul“ për të përzier, pastaj „Următoarea carte“. Kur mbaron kuverta, përziej sërish.
4. Për lojë fizike, te „Joacă offline“ shtyp „Printează cărțile (PDF)“, zgjidh „Save as PDF“ ose printo, pastaj preji kartat.
5. „Descarcă întrebările (text)“ i ruan pyetjet në një skedar teksti.
6. Te „Contact“ plotëson emrin, emailin, temën dhe mesazhin dhe shtyp „Trimite mesajul“ (Dërgo mesazhin): hapet klienti yt i postës me një mesazh për alexio@trom.tf (aplikacioni nuk ka server).

## Privatësia dhe rrjeti

- Lokalisht: ruhet vetëm gjuha e zgjedhur, në `localStorage` (çelësi `profund_lang`).
- Rrjeti: nuk gjeta thirrje `fetch`, skripte të jashtme apo shkronja (shkronjat janë të ngulitura në skedar). Teksti në aplikacion thotë „no money, no data“.
- Lidhjet e fundit të faqes dhe lidhjet e mbështetjes (deepcards.org, tiotrom.com, trade-free.org, Buy Me a Coffee) hapen vetëm nëse i shtyp.
- Formulari i kontaktit nuk dërgon të dhëna përmes serverit; përdor `mailto:`.

## Ekzekutimi lokalisht / jashtë linje

Shkarko `index.html` dhe hape në një shfletues; funksionon pa internet (lidhjet e jashtme kërkojnë lidhje).

## Historiku / Changelog

### 1.2.4 — 22.10.2026

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit.

### 1.2.3 — 22.10.2026
- fff-kit 1.1.2: PBKDF2 600 000 përsëritje, mbrojtje kundër clickjacking

### 1.2.2 — 22.10.2026

përmirësime për celular dhe aksesueshmëri: tekst të paktën 12 px dhe objektiva prekjeje të paktën 24 px. fokus i dukshëm i tastierës në çdo kontroll.

### 1.1.0 — 14.10.2026
- Kopje rezervë dhe etiketim i të dhënave (fff-kit).

### 12 tetor 2026 (v1.0.0)
- 1.0.0 — 12.10.2026: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026 (hyrja e tretë)
- U korrigjua titulli anglisht i mënyrës: „LetGuess“ → „Guess“ (si „Ghicește“ në rumanisht dhe „Devine“ në frëngjisht).
- Të preferuarat (të shkarkueshme si tekst) dhe një kohëmatës opsional për çdo kartë, në 3 gjuhë.

### 11 tetor 2026 (hyrja e dytë)
- CSP: `script-src` me hash në vend të `'unsafe-inline'` (nuk ka më atribute inline `on*`).
- Fushë opsionale „Lojtarët“ (rreshti i lojtarit që përgjigjet në kartën e tërhequr) dhe shkurtore tastiere; tekste të reja në RO / EN / FR.

### 11 tetor 2026
- Aksesueshmëria: përmbajtja e mbështjellë në <main>, përzgjedhësi i gjuhës si <nav> i etiketuar (axe: 0 shkelje).
- Butonat RO / EN / FR nuk përdorin më atribute inline `onclick` (event listeners).

## Licenca

Licenca MIT — shih skedarin LICENSE

## Të drejtat dhe atribuimi

- **Pjesa e autorit:** kodi i aplikacionit dhe kontributi origjinal (përshtatja, përkthimet RO/EN/FR, ndërfaqja). Licenca MIT në kokën e `index.html` dhe në `LICENSE` zbatohet **vetëm** për këtë pjesë.
- **Pjesa e palëve të treta:** pyetjet janë përshtatur nga loja me karta [deepcards.org](https://deepcards.org/) (një projekt nga ekosistemi TROM; aplikacioni e referon në nëntitull dhe në fund të faqes). Origjinalet mbeten te mbajtësit e tyre të të drejtave; **licenca MIT nuk i mbulon ato**. Të drejtat mbi materialet e palëve të treta u përkasin mbajtësve të tyre. Licenca e origjinaleve nuk është verifikuar në këtë depo.
- **Korrigjim / tërheqje:** nëse je mbajtës i të drejtave ose person i përmendur dhe dëshiron korrigjim ose tërheqje, shkruaj te alexio@trom.tf; përgjigjemi brenda 7 ditëve.
- Njoftimi është i dukshëm edhe në aplikacion (fundi i faqes, RO / EN / FR).

**E PAZGJIDHUR (vetëm autori):** konfirmimi se ai ka (ose ka marrë) të drejtën të publikojë pyetjet e përshtatura në këtë formë, ose treguesi i licencës së origjinaleve nga deepcards.org.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikacioni e përmend si vullnetar të TROM.

## Përmbledhje në anglisht

Profund („I thellë“) është një lojë me karta pyetjesh „trade-free“ në një skedar të vetëm (150 karta) për biseda kuptimplota, në rumanisht, anglisht dhe frëngjisht. Ofron katër mënyra loje, një listë opsionale lojtarësh (vetëm në memorie) që tregon kujt i vjen radha të përgjigjet, shkurtore tastiere, një kuvertë kartash në internet, karta për printim në PDF dhe shkarkim teksti. Në localStorage ruhet vetëm gjuha e zgjedhur; nuk u gjetën kërkesa të jashtme, dhe formulari i kontaktit përdor mailto. Përshtatur nga deepcards.org. Licenca MIT zbatohet vetëm për kodin dhe kontributin origjinal të autorit; pyetjet origjinale mbeten te mbajtësit e tyre të të drejtave. Kërkesat për korrigjim/tërheqje: alexio@trom.tf (përgjigje brenda 7 ditëve).
