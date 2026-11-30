# Profund

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.1.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilny; status prawny: zgoda właścicieli praw (deepcards.org) NIEPOTWIERDZONA — do wyjaśnienia przez autora; przegląd z 27.10.2026 uwzględniony (zob. CHANGELOG.md); ujednolicona lokalna gra wieloosobowa jest **planowana**, jeszcze nie zaimplementowana · **Offline:** pełny (brak żądań sieciowych)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Gra pytań „trade-free” do znaczących rozmów — #FaraVorbeGoale (#NoSmallTalk).

**Działająca aplikacja:** https://chiuta.github.io/Profund/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Profund to gra ze 150 kartami z pytaniami, które otwierają rozmowy, w jednym pliku HTML. Tekst w aplikacji opisuje ją jako rumuńsko-angielsko-francuską adaptację według deepcards.org, projektu z ekosystemu TROM. Można w nią grać online (karty obracają się po naciśnięciu) lub offline, z wydrukowanymi kartami.

## Funkcje

- Interfejs w 8 językach (przyciski RO / EN / FR / IT / ES / PT / DE / HU); 150 pytań istnieje po rumuńsku, angielsku i francusku (pozostałe języki pokazują wersję angielską).
- Wprowadzenie: czym jest gra, jej trzy idee i co może się wydarzyć.
- Opisane cztery tryby gry: „Ia & Răspunde” (Weź i odpowiedz, 2–6 osób), „Ghicește” (Zgaduj, 2–6), „Declanșator de conversații” (Starter rozmów, 4–20), „FărăRăspuns – TreciLaAcțiune” (Bez odpowiedzi – przejdź do działania, 2–10).
- Gra online: pytania pojawiają się w blokach po 10; naciskasz kartę, aby ją obrócić. Przyciski „Carte la întâmplare” (Losowa karta), „Amestecă pachetul” (Przetasuj talię), „Următoarea carte” (Następna karta).
- Gracze (opcjonalnie, tylko w pamięci): wpisz imiona oddzielone przecinkami, a każda wylosowana karta pokaże po kolei, kto odpowiada.
- Skróty klawiszowe w obszarze „Joacă online” (Graj online): `Space` lub `→` = następna karta, `R` = losowa karta, `S` = tasowanie (nieaktywne poza obszarem gry i w polach tekstowych).
- Ulubione i licznik czasu (w obszarze „Joacă online”): „♡ Păstrează cartea” (Zachowaj kartę) oznacza wylosowaną kartę, a „Descarcă favoritele (text)” (Pobierz ulubione (tekst)) zapisuje listę jako `profund-favorite.txt`; ulubione istnieją tylko w pamięci, do ponownego załadowania strony. Opcjonalny licznik czasu (30 / 60 / 120 s) uruchamia się z każdą wylosowaną kartą i na końcu pokazuje „Timpul a expirat.” (Czas minął.) (bez dźwięku). Teksty w RO / EN / FR.
- Gra offline: „Printează cărțile (PDF)” (Wydrukuj karty (PDF); 150 kart, po 3 w rzędzie, gotowych do wycięcia) oraz „Descarcă întrebările (text)” (Pobierz pytania (tekst)).
- Formularz kontaktowy, który przygotowuje e-mail (mailto) do autora.

## Instrukcja użytkownika

1. Wybierz język przyciskami RO / EN / FR / IT / ES / PT / DE / HU u góry.
2. Przeczytaj sekcję „Moduri de joc” (Tryby gry) i wybierz jeden.
3. W części „Joacă online” naciśnij „Carte la întâmplare”, aby dostać kartę, „Amestecă pachetul”, aby przetasować, a następnie „Următoarea carte”. Gdy talia się skończy, przetasuj ponownie.
4. Do gry fizycznej, w części „Joacă offline” naciśnij „Printează cărțile (PDF)”, wybierz „Save as PDF” lub drukuj, a potem wytnij karty.
5. „Descarcă întrebările (text)” zapisuje pytania w pliku tekstowym.
6. W części „Contact” wypełniasz imię, e-mail, temat i wiadomość i naciskasz „Trimite mesajul” (Wyślij wiadomość): otwiera się twój klient poczty z wiadomością do alexio@trom.tf (aplikacja nie ma serwera).

## Prywatność i sieć

- Lokalnie: przechowywany jest tylko wybrany język, w `localStorage` (klucz `profund_lang`).
- Sieć: nie znalazłem wywołań `fetch`, zewnętrznych skryptów ani czcionek (czcionki są osadzone w pliku). Tekst w aplikacji głosi „no money, no data”.
- Linki w stopce i linki wsparcia (deepcards.org, tiotrom.com, trade-free.org, Buy Me a Coffee) otwierają się tylko po ich naciśnięciu.
- Formularz kontaktowy nie wysyła danych przez serwer; używa `mailto:`.

## Uruchamianie lokalnie / offline

Pobierz `index.html` i otwórz go w przeglądarce; działa bez internetu (linki zewnętrzne wymagają połączenia).

## Historia / Changelog

### 1.2.4 — 22.10.2026

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu.

### 1.2.3 — 22.10.2026
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem

### 1.2.2 — 22.10.2026

dopracowanie dla urządzeń mobilnych i dostępności: tekst co najmniej 12 px i cele dotykowe co najmniej 24 px. widoczny fokus klawiatury na każdej kontrolce.

### 1.1.0 — 14.10.2026
- Kopia zapasowa i oznaczanie danych (fff-kit).

### 12 października 2026 (v1.0.0)
- 1.0.0 — 12.10.2026: wersja i data ostatniej aktualizacji są pokazane w aplikacji

### 11 października 2026 (trzeci wpis)
- Poprawiono angielski tytuł trybu: „LetGuess” → „Guess” (jak „Ghicește” po rumuńsku i „Devine” po francusku).
- Ulubione (do pobrania jako tekst) i opcjonalny licznik czasu na kartę, w 3 językach.

### 11 października 2026 (drugi wpis)
- CSP: `script-src` z hashem zamiast `'unsafe-inline'` (nie ma już inline atrybutów `on*`).
- Opcjonalne pole „Gracze” (wiersz odpowiadającego gracza na wylosowanej karcie) i skróty klawiszowe; nowe teksty w RO / EN / FR.

### 11 października 2026
- Dostępność: treść owinięta w <main>, wybór języka jako opisany <nav> (axe: 0 naruszeń).
- Przyciski RO / EN / FR nie używają już inline atrybutów `onclick` (event listenery).

## Licencja

Licencja MIT — zob. plik LICENSE

## Prawa i atrybucja

- **Część autora:** kod aplikacji i oryginalny wkład (adaptacja, tłumaczenia RO/EN/FR, interfejs). Licencja MIT w nagłówku `index.html` i w `LICENSE` dotyczy **wyłącznie** tej części.
- **Część osób trzecich:** pytania są zaadaptowane z gry karcianej [deepcards.org](https://deepcards.org/) (projekt z ekosystemu TROM; aplikacja odsyła do niej w podtytule i w stopce). Oryginały pozostają przy ich właścicielach praw; **licencja MIT ich nie obejmuje**. Prawa do materiałów osób trzecich należą do ich posiadaczy. Licencja oryginałów nie została zweryfikowana w tym repozytorium.
- **Sprostowanie / wycofanie:** jeśli jesteś właścicielem praw lub wspomnianą osobą i chcesz sprostowania lub wycofania, napisz na alexio@trom.tf; odpowiadamy w ciągu 7 dni.
- Informacja jest widoczna także w aplikacji (stopka, RO / EN / FR).

**NIEROZSTRZYGNIĘTE (tylko autor):** potwierdzenie, że ma (lub uzyskał) prawo do publikacji zaadaptowanych pytań w tej formie, albo wskazanie licencji oryginałów z deepcards.org.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikacja wymienia go jako wolontariusza TROM.

## Podsumowanie po angielsku

Profund („Głęboki”) to jednoplikowa gra karciana z pytaniami „trade-free” (150 kart) do znaczących rozmów, po rumuńsku, angielsku i francusku. Oferuje cztery sposoby gry, opcjonalną (tylko w pamięci) listę graczy pokazującą, czyja kolej na odpowiedź, skróty klawiszowe, talię kart online, karty do wydruku jako PDF i pobieranie tekstu. W localStorage zapisywany jest tylko wybrany język; nie znaleziono żadnych zewnętrznych żądań, a formularz kontaktowy używa mailto. Zaadaptowano z deepcards.org. Licencja MIT dotyczy wyłącznie kodu i oryginalnego wkładu autora; oryginalne pytania pozostają przy ich właścicielach praw. Wnioski o sprostowanie/wycofanie: alexio@trom.tf (odpowiedź w ciągu 7 dni).
