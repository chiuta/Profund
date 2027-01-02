# Jurnal de modificări

## 2.3.0 — 2027-01-02

- Întrebările în toate cele 8 limbi: cele 150 de întrebări sunt afișate în limba aleasă (ro, en, fr, it, es, pt, de, hu), iar documentația nu mai spune că italiana, spaniola, portugheza, germana și maghiara arată varianta engleză. Traducerile existau deja în aplicație; au fost recitite integral față de originalul românesc și corectate 16 formulări (11 în maghiară, 2 în germană, câte una în italiană, spaniolă și portugheză), între care o propoziție maghiară din care lipsea un cuvânt și „împlinit(ă)” redat greșit prin „mulțumit(ă)”.
- Notă nouă în subsol, în cele 8 limbi, și în README: variantele it/es/pt/de/hu sunt traduceri automate, făcute cu asistență AI și nerevizuite de vorbitori nativi; sursa este varianta în română.
- Test nou (`tests/intrebari-8-limbi.test.mjs`): 150 de întrebări nevide și distincte în fiecare limbă, niciuna din it/es/pt/de/hu identică cu varianta engleză, română sau franceză, fără placeholder-e ori chei brute, iar schimbarea limbii schimbă textul cărții trase și al cărților din grilă.
- Limite: recitirea a fost făcută tot cu asistență AI, nu de vorbitori nativi; pot rămâne formulări nefirești, mai ales în maghiară. Termenul „trade-free” a rămas netradus în it/es/pt/de/hu. Originea exactă a traducerilor anterioare nu e documentată în depozit.

## 2.2.2 — 2026-12-27

- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.2.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.2.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 2.1.5 — 2026-12-13

- Reparat: scriptul principal era blocat de politica de securitate a paginii (hash rămas în urmă după relicențiere), deci jocul nu pornea.
- SEO: adresă canonică pe domeniul propriu, Open Graph și Twitter complete, JSON-LD, robots.txt și sitemap.xml; descriere de 110–160 de caractere.

## 2.1.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.1.3 — 2026-11-19

- `<meta charset>` este acum primul element din `<head>`, în primii 1024 de octeți, cum cere specificația HTML; înainte îl depărta un comentariu-banner de câțiva KB, deci declarația codificării era în afara ferestrei pe care browserele o citesc înainte de analiză (constatat de analiza statică din 19 noiembrie 2026; nu s-a observat o afișare greșită în Chrome)

## 2.1.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.1.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.1.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.0.10 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.0.5 — 2026-11-08

- Notă lângă butoanele „Trec” / „Următoarea carte”: „Poți spune «Trec» oricând, fără explicații” (8 limbi); test `nota-trec`.

## 2.0.2 — 2026-11-03

Turneu și clasament Elo local (motor comun de jocuri), rezultate notate de mână

## 2.0.1 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.0.1 — 2026-10-27 (anterior: v2.0.0)

Recenzie 2026-10-27.

### Implementat
- Notă de stare juridică vizibilă (sus și în subsol), în 8 limbi: întrebările provin din adaptarea după deepcards.org; **acordul titularilor nu a fost confirmat — de clarificat de autor**. Nu se pretinde existența vreunui acord și nu s-a retras nimic.
- Test nou `tests/stare-juridica.test.mjs` (27 verificări).

### Neimplementat și de ce
- Clarificarea efectivă a acordului: depinde de autor/titulari; nu poate fi făcută din cod.
- AI cu niveluri de dificultate: neimplementat în această rundă (necesită calibrare și teste dedicate pe motorul jocului).
- Statistici comune între jocuri: neimplementat (ar cere un spațiu de stocare partajat între aplicații separate, contrar izolării actuale).
- Mod multiplayer local unificat între jocuri: **planificat**, NU acum; jocurile rămân separate.
