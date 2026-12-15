# Profund

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.1.3 · **Zadnje ažuriranje:** 2026-11-22

**Status:** stabilna; pravni status: autorski pristanak nositelja prava (deepcards.org) NIJE potvrđen — autor ga treba razjasniti; pregled od 2026-10-27 je primijenjen (vidi CHANGELOG.md); jedinstveni lokalni način za više igrača je **planiran**, još nije implementiran · **Offline:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Igra pitanja „trade-free“ za smislene razgovore — #FaraVorbeGoale (#NoSmallTalk).

**Aplikacija uživo:** https://chiuta.github.io/Profund/

![Screenshot](screenshot.en.png)

## Što je to

Profund je igra od 150 kartica s pitanjima koja otvaraju razgovore, u jednoj HTML datoteci. Tekst u aplikaciji opisuje je kao rumunjsku / englesku / francusku adaptaciju prema deepcards.org, projektu iz ekosustava TROM. Može se igrati online (kartice se okreću pritiskom) ili offline, s ispisanim karticama.

## Značajke

- Sučelje na 8 jezika (gumbi RO / EN / FR / IT / ES / PT / DE / HU); 150 pitanja postoji na rumunjskom, engleskom i francuskom (ostali jezici prikazuju englesku verziju).
- Uvod: što je igra, njezine tri ideje i što se može dogoditi.
- Opisana su četiri načina igre: „Ia & Răspunde“ (Uzmi i odgovori, 2–6 osoba), „Ghicește“ (Pogodi, 2–6), „Declanșator de conversații“ (Pokretač razgovora, 4–20), „FărăRăspuns – TreciLaAcțiune“ (Bez odgovora – prijeđi na djelovanje, 2–10).
- Igra online: pitanja dolaze u blokovima po 10; pritisnite karticu da je okrenete. Gumbi „Carte la întâmplare“ (Nasumična kartica), „Amestecă pachetul“ (Promiješaj špil), „Următoarea carte“ (Sljedeća kartica).
- Igrači (neobavezno, samo u memoriji): upišite imena odvojena zarezima i svaka izvučena kartica redom će pokazivati tko odgovara.
- Tipkovnički prečaci u području „Joacă online“ (Igraj online): `Space` ili `→` = sljedeća kartica, `R` = nasumična kartica, `S` = promiješaj (nisu aktivni izvan područja igre ni u tekstualnim poljima).
- Favoriti i mjerač vremena (u području „Joacă online“): „♡ Păstrează cartea“ (Zadrži karticu) označava izvučenu karticu, a „Descarcă favoritele (text)“ (Preuzmi favorite (tekst)) sprema popis kao `profund-favorite.txt`; favoriti postoje samo u memoriji, dok se stranica ponovno ne učita. Neobavezni mjerač vremena (30 / 60 / 120 s) započinje sa svakom izvučenom karticom i na kraju prikazuje „Timpul a expirat.“ (Vrijeme je isteklo.) (bez zvuka). Tekstovi na RO / EN / FR.
- Igra offline: „Printează cărțile (PDF)“ (Ispiši kartice (PDF); 150 kartica, po 3 u redu, spremne za izrezivanje) i „Descarcă întrebările (text)“ (Preuzmi pitanja (tekst)).
- Kontaktni obrazac koji priprema e-poštu (mailto) autoru.

## Korisnički vodič

1. Odaberite jezik gumbima RO / EN / FR / IT / ES / PT / DE / HU pri vrhu.
2. Pročitajte odjeljak „Moduri de joc“ (Načini igre) i odaberite jedan.
3. Pod „Joacă online“ pritisnite „Carte la întâmplare“ za karticu, „Amestecă pachetul“ za miješanje, zatim „Următoarea carte“. Kad se špil potroši, promiješajte ponovno.
4. Za igru s fizičkim karticama, pod „Joacă offline“ pritisnite „Printează cărțile (PDF)“, odaberite „Save as PDF“ ili ispis, zatim izrežite kartice.
5. „Descarcă întrebările (text)“ sprema pitanja u tekstualnu datoteku.
6. Pod „Contact“ ispunjavate ime, e-poštu, temu i poruku te pritišćete „Trimite mesajul“ (Pošalji poruku): vaš se klijent e-pošte otvara s porukom za alexio@trom.tf (aplikacija nema poslužitelja).

## Privatnost i mreža

- Lokalno: sprema se samo odabrani jezik, u `localStorage` (ključ `profund_lang`).
- Mreža: nisam pronašao nikakve pozive `fetch`, vanjske skripte ni fontove (fontovi su ugrađeni u datoteku). Tekst u aplikaciji navodi „no money, no data“ (bez novca, bez podataka).
- Poveznice u podnožju i poveznice za podršku (deepcards.org, tiotrom.com, trade-free.org, Buy Me a Coffee) otvaraju se samo ako ih pritisnete.
- Kontaktni obrazac ne šalje podatke preko poslužitelja; koristi `mailto:`.

## Pokretanje lokalno / offline

Preuzmite `index.html` i otvorite ga u pregledniku; radi bez interneta (vanjskim poveznicama treba veza).

## Povijest / Popis promjena

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dodirne površine i najmanja veličina teksta.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracija, zaštita od clickjackinga

### 1.2.2 — 2026-10-22

doradba mobilne verzije i pristupačnosti: tekst najmanje 12 px i dodirne površine najmanje 24 px. vidljiv fokus tipkovnice na svakoj kontroli.

### 1.1.0 — 2026-10-14
- Sigurnosne kopije i označavanje podataka (fff-kit).

### 12. listopada 2026. (v1.0.0)
- 1.0.0 — 2026-10-12: u aplikaciji se prikazuju verzija i datum zadnjeg ažuriranja

### 11. listopada 2026. (treći unos)
- Ispravljen engleski naziv načina: „LetGuess“ → „Guess“ (kao „Ghicește“ na rumunjskom i „Devine“ na francuskom).
- Favoriti (mogu se preuzeti kao tekst) i neobavezni mjerač vremena po kartici, na 3 jezika.

### 11. listopada 2026. (drugi unos)
- CSP: `script-src` s hashem umjesto `'unsafe-inline'` (više nema ugrađenih atributa `on*`).
- Neobavezno polje „Igrači“ (redak igrača koji odgovara na izvučenoj kartici) i tipkovnički prečaci; novi tekstovi RO / EN / FR.

### 11. listopada 2026.
- Pristupačnost: sadržaj omotan u <main>, odabir jezika kao označena <nav> (axe: 0 povreda).
- Gumbi RO / EN / FR više ne koriste ugrađene atribute `onclick` (slušatelji događaja).

## Licencija

Licencija MIT — vidi datoteku LICENSE

## Prava i navođenje autorstva

- **Autorov dio:** kod aplikacije i izvorni doprinos (adaptacija, prijevodi RO/EN/FR, sučelje). Licencija MIT u zaglavlju `index.html` i u `LICENSE` odnosi se **samo** na taj dio.
- **Dio trećih strana:** pitanja su adaptirana iz kartaške igre [deepcards.org](https://deepcards.org/) (projekt iz ekosustava TROM; aplikacija upućuje na njega u podnaslovu i podnožju). Izvornici ostaju kod svojih nositelja prava; **licencija MIT ih ne obuhvaća**. Prava na materijale trećih strana pripadaju njihovim nositeljima. Licencija izvornika nije provjerena u ovom repozitoriju.
- **Ispravak / povlačenje:** ako ste nositelj prava ili spomenuta osoba i želite ispravak ili povlačenje, pišite na alexio@trom.tf; odgovaramo u roku od 7 dana.
- Napomena je vidljiva i u aplikaciji (podnožje, RO / EN / FR).

**NERIJEŠENO (samo autor):** potvrda da ima (ili je stekao) pravo objaviti adaptirana pitanja u ovom obliku, ili navođenje licencije izvornika s deepcards.org.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikacija ga spominje kao TROM-ova volontera.

## Sažetak

Profund („Dubok“) je trade-free kartaška igra pitanja u jednoj datoteci (150 kartica) za smislene razgovore, na rumunjskom, engleskom i francuskom. Nudi četiri načina igre, neobavezan (samo u memoriji) popis igrača koji pokazuje tko je na redu da odgovara, tipkovničke prečace, online špil kartica, kartice za ispis u PDF i preuzimanje teksta. U `localStorage` sprema se samo odabrani jezik; nisu pronađeni vanjski zahtjevi, a kontaktni obrazac koristi mailto. Adaptirano s deepcards.org. Licencija MIT odnosi se samo na kod i autorov izvorni doprinos; izvorna pitanja ostaju kod njihovih nositelja prava. Zahtjevi za ispravak/povlačenje: alexio@trom.tf (odgovor u roku od 7 dana).
