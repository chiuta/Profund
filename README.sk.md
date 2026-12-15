# Profund

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.1.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná; právny stav: súhlas autora držiteľov práv (deepcards.org) NIE JE potvrdený — musí ho objasniť autor; revízia z 2026-10-27 bola uplatnená (pozri CHANGELOG.md); jednotný lokálny režim pre viacerých hráčov je **plánovaný**, zatiaľ nie je implementovaný · **Offline:** úplne (žiadne sieťové požiadavky)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Hra s otázkami „trade-free“ pre zmysluplné rozhovory — #FaraVorbeGoale (#NoSmallTalk).

**Živá aplikácia:** https://chiuta.github.io/Profund/

![Screenshot](screenshot.en.png)

## Čo to je

Profund je hra so 150 kartami s otázkami, ktoré otvárajú rozhovory, v jedinom súbore HTML. Text v aplikácii ju opisuje ako rumunskú / anglickú / francúzsku adaptáciu podľa deepcards.org, projektu z ekosystému TROM. Dá sa hrať online (karty sa otáčajú stlačením) alebo offline, s vytlačenými kartami.

## Funkcie

- Rozhranie v 8 jazykoch (tlačidlá RO / EN / FR / IT / ES / PT / DE / HU); 150 otázok existuje v rumunčine, angličtine a francúzštine (ostatné jazyky zobrazujú anglickú verziu).
- Úvod: čo je hra, jej tri myšlienky a čo sa môže stať.
- Opísané sú štyri herné režimy: „Ia & Răspunde“ (Vezmi a odpovedaj, 2–6 osôb), „Ghicește“ (Hádaj, 2–6), „Declanșator de conversații“ (Spúšťač rozhovorov, 4–20), „FărăRăspuns – TreciLaAcțiune“ (Bez odpovede – prejdi k činu, 2–10).
- Hra online: otázky prichádzajú v blokoch po 10; kartu otočíte stlačením. Tlačidlá „Carte la întâmplare“ (Náhodná karta), „Amestecă pachetul“ (Zamiešať balíček), „Următoarea carte“ (Ďalšia karta).
- Hráči (voliteľné, iba v pamäti): napíšte mená oddelené čiarkami a každá potiahnutá karta postupne ukáže, kto odpovedá.
- Klávesové skratky v oblasti „Joacă online“ (Hrať online): `Space` alebo `→` = ďalšia karta, `R` = náhodná karta, `S` = zamiešať (nie sú aktívne mimo hernej oblasti ani v textových poliach).
- Obľúbené a časovač (v oblasti „Joacă online“): „♡ Păstrează cartea“ (Ponechať kartu) označí potiahnutú kartu a „Descarcă favoritele (text)“ (Stiahnuť obľúbené (text)) uloží zoznam ako `profund-favorite.txt`; obľúbené existujú iba v pamäti, kým sa stránka neobnoví. Voliteľný časovač (30 / 60 / 120 s) sa spustí s každou potiahnutou kartou a na konci zobrazí „Timpul a expirat.“ (Čas vypršal.) (bez zvuku). Texty v RO / EN / FR.
- Hra offline: „Printează cărțile (PDF)“ (Vytlačiť karty (PDF); 150 kariet, 3 v rade, pripravené na vystrihnutie) a „Descarcă întrebările (text)“ (Stiahnuť otázky (text)).
- Kontaktný formulár, ktorý pripraví e-mail (mailto) autorovi.

## Používateľská príručka

1. Jazyk vyberiete tlačidlami RO / EN / FR / IT / ES / PT / DE / HU hore.
2. Prečítajte si časť „Moduri de joc“ (Herné režimy) a vyberte jeden.
3. V časti „Joacă online“ stlačte „Carte la întâmplare“ pre kartu, „Amestecă pachetul“ na zamiešanie, potom „Următoarea carte“. Keď balíček dôjde, zamiešajte znova.
4. Pre fyzickú hru v časti „Joacă offline“ stlačte „Printează cărțile (PDF)“, zvoľte „Save as PDF“ alebo tlač a potom karty vystrihnite.
5. „Descarcă întrebările (text)“ uloží otázky do textového súboru.
6. V časti „Contact“ vyplníte meno, e-mail, predmet a správu a stlačíte „Trimite mesajul“ (Odoslať správu): váš e-mailový klient sa otvorí so správou pre alexio@trom.tf (aplikácia nemá server).

## Súkromie a sieť

- Lokálne: ukladá sa iba zvolený jazyk, v `localStorage` (kľúč `profund_lang`).
- Sieť: nenašiel som žiadne volania `fetch`, externé skripty ani písma (písma sú vložené v súbore). Text v aplikácii uvádza „no money, no data“ (žiadne peniaze, žiadne údaje).
- Odkazy v pätičke a odkazy na podporu (deepcards.org, tiotrom.com, trade-free.org, Buy Me a Coffee) sa otvoria, iba ak na ne kliknete.
- Kontaktný formulár neodosiela údaje cez server; používa `mailto:`.

## Spustenie lokálne / offline

Stiahnite `index.html` a otvorte ho v prehliadači; funguje bez internetu (externé odkazy potrebujú pripojenie).

## História / Zoznam zmien

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu

### 1.2.2 — 2026-10-22

doladenie mobilnej verzie a prístupnosti: text aspoň 12 px a dotykové plochy aspoň 24 px. viditeľné klávesové zameranie na každom ovládacom prvku.

### 1.1.0 — 2026-10-14
- Zálohovanie a označovanie údajov (fff-kit).

### 12. októbra 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: v aplikácii sa zobrazuje verzia a dátum poslednej aktualizácie

### 11. októbra 2026 (tretí záznam)
- Opravený anglický názov režimu: „LetGuess“ → „Guess“ (ako „Ghicește“ v rumunčine a „Devine“ vo francúzštine).
- Obľúbené (dajú sa stiahnuť ako text) a voliteľný časovač pre každú kartu, v 3 jazykoch.

### 11. októbra 2026 (druhý záznam)
- CSP: `script-src` s hashom namiesto `'unsafe-inline'` (už neexistujú vložené atribúty `on*`).
- Voliteľné pole „Hráči“ (riadok odpovedajúceho hráča na potiahnutej karte) a klávesové skratky; nové texty RO / EN / FR.

### 11. októbra 2026
- Prístupnosť: obsah zabalený v <main>, výber jazyka ako označená <nav> (axe: 0 porušení).
- Tlačidlá RO / EN / FR už nepoužívajú vložené atribúty `onclick` (poslucháči udalostí).

## Licencia

Licencia MIT — pozri súbor LICENSE

## Práva a uvedenie autorstva

- **Časť autora:** kód aplikácie a pôvodný príspevok (adaptácia, preklady RO/EN/FR, rozhranie). Licencia MIT v hlavičke `index.html` a v `LICENSE` sa vzťahuje **iba** na túto časť.
- **Časť tretích strán:** otázky sú adaptované z kartovej hry [deepcards.org](https://deepcards.org/) (projekt z ekosystému TROM; aplikácia naň odkazuje v podnadpise a v pätičke). Originály zostávajú ich držiteľom práv; **licencia MIT sa na ne nevzťahuje**. Práva k materiálom tretích strán patria ich držiteľom. Licencia originálov nebola v tomto repozitári overená.
- **Oprava / stiahnutie:** ak ste držiteľ práv alebo spomenutá osoba a želáte si opravu alebo stiahnutie, napíšte na alexio@trom.tf; odpovieme do 7 dní.
- Upozornenie je viditeľné aj v aplikácii (pätička, RO / EN / FR).

**NEVYRIEŠENÉ (iba autor):** potvrdenie, že má (alebo získal) právo zverejniť adaptované otázky v tejto podobe, alebo uvedenie licencie originálov z deepcards.org.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikácia ho uvádza ako dobrovoľníka TROM.

## Zhrnutie

Profund („Hlboký“) je jednosúborová trade-free kartová hra s otázkami (150 kariet) pre zmysluplné rozhovory v rumunčine, angličtine a francúzštine. Ponúka štyri spôsoby hry, voliteľný (iba v pamäti) zoznam hráčov, ktorý ukazuje, kto je na rade s odpoveďou, klávesové skratky, online balíček kariet, karty na tlač do PDF a stiahnutie textu. V `localStorage` sa ukladá iba zvolený jazyk; neboli nájdené žiadne externé požiadavky a kontaktný formulár používa mailto. Adaptované z deepcards.org. Licencia MIT sa vzťahuje iba na kód a pôvodný príspevok autora; pôvodné otázky zostávajú ich držiteľom práv. Žiadosti o opravu/stiahnutie: alexio@trom.tf (odpoveď do 7 dní).
