# Profund

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.1.3 · **Naposledy aktualizováno:** 22. 11. 2026

**Stav:** stabilní; právní stav: souhlas nositelů práv (deepcards.org) NENÍ potvrzen — musí jej objasnit autor; revize z 27. 10. 2026 byla zapracována (viz CHANGELOG.md); sjednocená lokální hra pro více hráčů je **plánována**, dosud neimplementována · **Offline:** úplné (žádné síťové požadavky)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Hra otázek „trade-free“ pro smysluplné rozhovory — #FaraVorbeGoale (#NoSmallTalk).

**Živá aplikace:** https://chiuta.github.io/Profund/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Profund je hra se 150 kartami s otázkami, které otevírají rozhovory, v jediném souboru HTML. Text v aplikaci ji popisuje jako rumunskou / anglickou / francouzskou adaptaci podle deepcards.org, projektu z ekosystému TROM. Dá se hrát online (karty, které se po stisknutí otočí) nebo offline s vytištěnými kartami.

## Funkce

- Rozhraní v 8 jazycích (tlačítka RO / EN / FR / IT / ES / PT / DE / HU); 150 otázek existuje v rumunštině, angličtině a francouzštině (ostatní jazyky zobrazují anglickou verzi).
- Úvod: co hra je, její tři myšlenky a co se může stát.
- Popsány čtyři herní režimy: „Ia & Răspunde“ (Vezmi a odpověz, 2–6 osob), „Ghicește“ (Hádej, 2–6), „Declanșator de conversații“ (Spouštěč rozhovorů, 4–20), „FărăRăspuns – TreciLaAcțiune“ (Bez odpovědi – přejdi k akci, 2–10).
- Hra online: otázky přicházejí v blocích po 10; stisknutím kartu otočíte. Tlačítka „Carte la întâmplare“ (Náhodná karta), „Amestecă pachetul“ (Zamíchat balíček), „Următoarea carte“ (Další karta).
- Hráči (volitelné, pouze v paměti): zadejte jména oddělená čárkami a každá vytažená karta ukáže, kdo je na řadě s odpovědí.
- Klávesové zkratky v oblasti „Joacă online“ (Hrát online): `Space` nebo `→` = další karta, `R` = náhodná karta, `S` = zamíchat (neaktivní mimo oblast hry a v textových polích).
- Oblíbené a časovač (v oblasti „Joacă online“): „♡ Păstrează cartea“ (Ponechat kartu) označí vytaženou kartu a „Descarcă favoritele (text)“ (Stáhnout oblíbené (text)) uloží seznam jako `profund-favorite.txt`; oblíbené existují jen v paměti, dokud se stránka znovu nenačte. Volitelný časovač (30 / 60 / 120 s) se spustí s každou vytaženou kartou a na konci zobrazí „Timpul a expirat.“ (Čas vypršel.) (bez zvuku). Texty v RO / EN / FR.
- Hra offline: „Printează cărțile (PDF)“ (Vytisknout karty (PDF); 150 karet, 3 v řadě, připravených k vystřižení) a „Descarcă întrebările (text)“ (Stáhnout otázky (text)).
- Kontaktní formulář, který připraví e-mail (mailto) autorovi.

## Návod k použití

1. Vyberte jazyk tlačítky RO / EN / FR / IT / ES / PT / DE / HU nahoře.
2. Přečtěte si sekci „Moduri de joc“ (Herní režimy) a jeden zvolte.
3. V části „Joacă online“ stiskněte „Carte la întâmplare“ pro kartu, „Amestecă pachetul“ pro zamíchání, poté „Următoarea carte“. Když balíček dojde, zamíchejte znovu.
4. Pro fyzickou hru stiskněte v části „Joacă offline“ „Printează cărțile (PDF)“, zvolte „Save as PDF“ nebo tisk a poté karty vystřihněte.
5. „Descarcă întrebările (text)“ uloží otázky do textového souboru.
6. V části „Contact“ vyplníte jméno, e-mail, předmět a zprávu a stisknete „Trimite mesajul“ (Odeslat zprávu): otevře se váš e-mailový klient se zprávou pro alexio@trom.tf (aplikace nemá server).

## Soukromí a síť

- Lokálně: uchovává se pouze zvolený jazyk, v `localStorage` (klíč `profund_lang`).
- Síť: nenašel jsem žádná volání `fetch`, externí skripty ani písma (písma jsou vložena v souboru). Text v aplikaci uvádí „no money, no data“.
- Odkazy v patičce a podpůrné odkazy (deepcards.org, tiotrom.com, trade-free.org, Buy Me a Coffee) se otevřou, jen když na ně kliknete.
- Kontaktní formulář neodesílá data přes server; používá `mailto:`.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; funguje bez internetu (externí odkazy vyžadují připojení).

## Historie / Changelog

### 1.2.4 — 22. 10. 2026

fff-kit 1.1.4: dotykové cíle a minimální velikost textu.

### 1.2.3 — 22. 10. 2026
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu

### 1.2.2 — 22. 10. 2026

vylepšení pro mobily a přístupnost: text nejméně 12 px a dotykové cíle nejméně 24 px. viditelné zaměření klávesnicí na každém ovládacím prvku.

### 1.1.0 — 14. 10. 2026
- Záloha a označování dat (fff-kit).

### 12. října 2026 (v1.0.0)
- 1.0.0 — 12. 10. 2026: verze a datum poslední aktualizace se zobrazují v aplikaci

### 11. října 2026 (třetí záznam)
- Opraven název anglického režimu: „LetGuess“ → „Guess“ (jako „Ghicește“ v rumunštině a „Devine“ ve francouzštině).
- Oblíbené (ke stažení jako text) a volitelný časovač na kartu, ve 3 jazycích.

### 11. října 2026 (druhý záznam)
- CSP: `script-src` s hashem místo `'unsafe-inline'` (už nejsou žádné inline atributy `on*`).
- Volitelné pole „Hráči“ (řádek odpovídajícího hráče na vytažené kartě) a klávesové zkratky; nové texty v RO / EN / FR.

### 11. října 2026
- Přístupnost: obsah zabalen do <main>, výběr jazyka jako označená <nav> (axe: 0 porušení).
- Tlačítka RO / EN / FR už nepoužívají inline atributy `onclick` (event listenery).

## Licence

Licence MIT — viz soubor LICENSE

## Práva a atribuce

- **Část autora:** kód aplikace a původní příspěvek (adaptace, překlady RO/EN/FR, rozhraní). Licence MIT v hlavičce `index.html` a v `LICENSE` se vztahuje **pouze** na tuto část.
- **Část třetích stran:** otázky jsou adaptovány z karetní hry [deepcards.org](https://deepcards.org/) (projekt z ekosystému TROM; aplikace na něj odkazuje v podtitulku a v patičce). Originály zůstávají jejich nositelům práv; **licence MIT se na ně nevztahuje**. Práva k materiálům třetích stran náleží jejich držitelům. Licence originálů nebyla v tomto repozitáři ověřena.
- **Oprava / stažení:** pokud jste nositelem práv nebo zmíněnou osobou a přejete si opravu či stažení, napište na alexio@trom.tf; odpovíme do 7 dnů.
- Upozornění je viditelné i v aplikaci (patička, RO / EN / FR).

**NEVYŘEŠENO (pouze autor):** potvrzení, že má (nebo získal) právo publikovat adaptované otázky v této podobě, nebo uvedení licence originálů z deepcards.org.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikace jej uvádí jako dobrovolníka TROM.

## Shrnutí v angličtině

Profund („Hluboký“) je karetní hra otázek „trade-free“ v jediném souboru (150 karet) pro smysluplné rozhovory, v rumunštině, angličtině a francouzštině. Nabízí čtyři způsoby hry, volitelný seznam hráčů (pouze v paměti), který ukazuje, kdo je na řadě s odpovědí, klávesové zkratky, online balíček karet, karty k vytištění do PDF a stažení v textu. V localStorage se ukládá pouze zvolený jazyk; nebyly nalezeny žádné externí požadavky a kontaktní formulář používá mailto. Adaptováno z deepcards.org. Licence MIT se vztahuje pouze na kód a původní příspěvek autora; původní otázky zůstávají jejich nositelům práv. Žádosti o opravu/stažení: alexio@trom.tf (odpověď do 7 dnů).
