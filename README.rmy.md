# Profund

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.1.3 · **Ando agorutno nevkerdo:** 2026-11-22

**Statuso:** stabilo; legalo statuso: o anglipen le hakajengero (deepcards.org) le autorosko NA si dikhlo sigurno — te clarisarel o autoro; i kontrola katar 2026-10-27 si kerdi (dikh CHANGELOG.md); i jekhutni lokalno multiplayer si **planisardi**, ma ači na kerdi · **Offline:** sa (khanči rekviesturi ando rjetjako)

Ćhiba le interfejsoske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh "trade-free" ghejmo le pućipenengo vash e zurale vorbi — #FaraVorbeGoale (#NoSmallTalk).

**Djindo aplikacia:** https://chiuta.github.io/Profund/

![Screenshot](screenshot.en.png)

## So si

O Profund si jekh ghejmo katar 150 karti le pućipenengere save putren e vorbi, ando jekh HTML fajlo. O lav ande aplikacia phenel kaj si jekh adaptacia ando rumunikano / englezikano / frankitiko ćhib pala deepcards.org, jekh proekto andar o ekosistemo TROM. Šaj te khelel online (e karti pherdon kana pritisninen len) vaj offline, le tipărime kartenca.

## Funkcie

- Interfejso ando 8 ćhiba (butonuri RO / EN / FR / IT / ES / PT / DE / HU); le 150 pućipena si ando rumunikano, englezikano thaj frankitiko (le aver ćhiba sikaven e englezikani versia).
- Introdukcia: so si o ghejmo, lese trin idei thaj so šaj te ovel.
- Si fenime štar formi le ghejmoske: "Ia & Răspunde" (Le thaj Garav, 2–6 manuša), "Ghicește" (Ghicar, 2–6), "Declanșator de conversații" (Putrarno le vorbengo, 4–20), "FărăRăspuns – TreciLaAcțiune" (Bi Garavipen – Dža ki Akcia, 2–10).
- Khelipen online: le pućipena avena ando blokurja katar 10; pritisninen jekh karta te pherdol. Butonuri "Carte la întâmplare" (Karta sar avel), "Amestecă pachetul" (Mešar o pachetos), "Următoarea carte" (Aver karta).
- Khelne (so rodel pes, tek ando gindo): ćhiven le nava avri le vergulenca thaj sako ćhuti karta sikavel, pe rig, ko garavela.
- Shortkatura le klavieratar ando than "Joacă online" (Khel online): `Space` vaj `→` = aver karta, `R` = karta sar avel, `S` = mešar (nai aktivo avral o than le khelibnaskoro vaj ande textuale poljurja).
- Pašutne thaj timero (ando than "Joacă online"): "♡ Păstrează cartea" (Rakh i karta) markil i ćhuti karta, thaj "Descarcă favoritele (text)" (Ladžar le pašutnen (tekst)) garavel i lista ando fajlo `profund-favorite.txt`; le pašutne si tek ando gindo, dži kaj ni anel nevo i patrin. O timero (so rodel, 30 / 60 / 120 s) startil le sako ćhuti kartatar thaj sikavel ando agor "Timpul a expirat." (O vrjama gelo.) (bi zvuko). Tekstura ando RO / EN / FR.
- Khelipen offline: "Printează cărțile (PDF)" (Tipăr le karten (PDF); 150 karti, 3 ando rendo, gata te čhinen len) thaj "Descarcă întrebările (text)" (Ladžar le pućipena (tekst)).
- Formularo kontaktoske so ćhivel jekh email (mailto) ko autoro.

## Ghido le uzatorneske

1. Alos i ćhib le butonurenca RO / EN / FR / IT / ES / PT / DE / HU ko them opre.
2. Genes o than "Moduri de joc" (Formi le ghejmoske) thaj alos jekh.
3. Telal "Joacă online", pritisnin "Carte la întâmplare" vash jekh karta, "Amestecă pachetul" te mešares, pale "Următoarea carte". Kana khatjol o pachetos, mešar pale.
4. Vash o fizikano khelipen, telal "Joacă offline" pritisnin "Printează cărțile (PDF)", alos "Save as PDF" vaj tipărisar, pale čhin le karten.
5. "Descarcă întrebările (text)" garavel le pućipena ando jekh teksto fajlo.
6. Telal "Contact" pherdes ćiro nav, email, tema thaj mesajo thaj pritisnines "Trimite mesajul" (Bičhal o mesajo): ćiro email klijento putrel jekh mesajo ko alexio@trom.tf (i aplikacia nai la server).

## Privatnost thaj rjetjako

- Lokalo: garavel pes tek i alosardi ćhib, ando `localStorage` (ključi `profund_lang`).
- Rjetjako: na arakhlem khanči `fetch` kemandi, avrutne skriptura vaj fontura (le fontura si ando fajlo). O tekstos ande aplikacia phenel "no money, no data" (bi love, bi datura).
- Le lila ande footer thaj le lila le sprijinoske (deepcards.org, tiotrom.com, trade-free.org, Buy Me a Coffee) putren pes tek te pritisninen len.
- O formularo kontaktoske na bičhalel datura prekal server; lel `mailto:`.

## Te kheles lokalo / offline

Ladžar `index.html` thaj putar les ando browseri; kerel buti bi internetosko (le avrutne lila kamen konekcia).

## Istoria / Changelog

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: le than le atingeripnaske thaj o cikno mărimea le tekstoski.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracii, arakhiben kontra clickjacking

### 1.2.2 — 2026-10-22

mobilno thaj dostupnost fajnisaripen: teksto bar 12 px thaj than le atingeripnaske bar 24 px. dikhlo fokuso le klavieratar ko sako kontrolo.

### 1.1.0 — 2026-10-14
- Backup thaj markisaripen le daturengo (fff-kit).

### 12 oktombro 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: i versia thaj i data le agorutne nevkeripnasko sikavel pes ande aplikacia

### 11 oktombro 2026 (trito than)
- Thodo avri o englezikano nav le formako: "LetGuess" → "Guess" (sar "Ghicește" ando rumunikano thaj "Devine" ando frankitiko).
- Pašutne (šaj te ladžaren sar teksto) thaj jekh timero so rodel pes vash sako karta, ando 3 ćhiba.

### 11 oktombro 2026 (dujto than)
- CSP: `script-src` le hašosa ando than `'unsafe-inline'` (nai pale atributi `on*` ando kodo).
- Poljo so rodel pes "Khelne" (o rendo le khelneskoro so garavel pe ćhuti karta) thaj shortkatura le klavieratar; neve tekstura RO / EN / FR.

### 11 oktombro 2026
- Dostupnost: o kontentos ando <main>, o alosaripen le ćhibako sar <nav> le etiketasa (axe: 0 gelo avri).
- Le butonuri RO / EN / FR na kamen pale atributi `onclick` ando kodo (listeners le eventurengo).

## Licenca

Licenca MIT — dikh o fajlo LICENSE

## Hakaja thaj atribucia

- **O than le autorosko:** o kodo le aplikaciako thaj o original kontribucia (i adaptacia, le prevoduri RO/EN/FR, o interfejso). I licenca MIT ando header le `index.html`-oskoro thaj ando `LICENSE` si tek vash **kadava** than.
- **O than le trejnen manušengo:** le pućipena si adaptime katar o kartengo ghejmo [deepcards.org](https://deepcards.org/) (jekh proekto andar o ekosistemo TROM; i aplikacia sikavel pe lesko ando podtitlo thaj ando footer). Le originali ačhon le hakajengere; **i licenca MIT na pokrel len**. E hakaja ando materialuri le trejnen manušengere si le lengere sikavnengere. I licenca le originalengiri na si kontrolime ande kadava repozitorio.
- **Rektifikacia / lipsisaripen:** te san hakajesko vaj manuš so si fenimo thaj kames te ovel korektura vaj te lipsisaren, ćhiv lil ko alexio@trom.tf; ame dena ćhibaripen ande 7 djes.
- O avizo si dikhlo ande aplikacia ula (footer, RO / EN / FR).

**NEREZOLVISARDO (tek o autoro):** konfirmacia kaj les si (vaj lija) o hakaj te publikuisarel le adaptime pućipena ande kadi forma, vaj sikavipen e licencako le originalengiri katar deepcards.org.

## Autoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf. I aplikacia lesko lel sar volontaro TROM.

## Rezumato

O Profund ("Telutno") si jekh ghejmo le pućipenengo ando jekh fajlo trade-free (150 karti) vash zurale vorbi, ando rumunikano, englezikano thaj frankitiko. Del štar formi te khelel, jekh lista le khelnengiri (so rodel pes, tek ando gindo) so sikavel kaske si o rendo te garavel, shortkatura le klavieratar, jekh online pachetos le kartengo, karti vash tipărisaripen ando PDF thaj ladžaripen le tekstoskoro. Tek i alosardi ćhib garavel pes ando localStorage; na arakhlem avrutne rekviesturi, thaj o formularo kontaktoske lel mailto. Adaptime katar deepcards.org. I licenca MIT si tek vash o kodo thaj o original kontribucia le autorosko; le original pućipena ačhon le hakajengere. Rekviesturi vash rektifikacia/lipsisaripen: alexio@trom.tf (ćhibaripen ande 7 djes).
