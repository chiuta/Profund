# Profund

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.1.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit; hukukiy vaziyet: aqq saibleriniñ (deepcards.org) müellif razılığı tasdiqlanmadı — müellif tarafından añlaşılmaq kerek; 2026-10-27 tarihli teşkerüv tatbiq etildi (bak CHANGELOG.md); birleşik yerli çoq oyunjılı rejim **planlaştırılğan**, amma daa amelge keçirilmegen · **Oflayn:** tam (areket talapları yoq)

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Manalı laflar içün "trade-free" bir sualler oyunı — #FaraVorbeGoale (#NoSmallTalk).

**Canlı ilova:** https://chiuta.github.io/Profund/

![Screenshot](screenshot.en.png)

## Bu nedir

Profund — laflarnı açqan suallerden ibaret 150 kartlıq bir oyundır, bir HTML dosyasında. İlovadaki metin onı, TROM ekosistemasından bir proyekt olğan deepcards.org esasında Romen / İngliz / Fransuz tillerindeki adaptatsiya depe tasvirley. Onlayn (basqanda çevrilgen kartlar bilen) yaki oflayn, basılğan kartlar bilen oynamaq mümkün.

## İmkânlar

- 8 tilde interfeys (RO / EN / FR / IT / ES / PT / DE / HU tüymeleri); 150 sual Romen, İngliz ve Fransuz tillerinde bar (diger tiller İngliz versiyasını köstere).
- Kirişüv: oyun nedir, onıñ üç fikri ve neler olabilir.
- Dört oyun rejimi tasvirlengen: "Ia & Răspunde" (Al ve Cevap Ber, 2–6 kişi), "Ghicește" (Tahmin Et, 2–6), "Declanșator de conversații" (Laf Başlatıcı, 4–20), "FărăRăspuns – TreciLaAcțiune" (Cevapsız – Areketke Keç, 2–10).
- Onlayn oyun: sualler 10 adetlik bloklar ile kele; kartnı çevirmek içün oña basasıñız. "Carte la întâmplare" (Tesadüfiy kart), "Amestecă pachetul" (Destesini qarıştır), "Următoarea carte" (Soñraki kart) tüymeleri.
- Oyuncılar (ihtiyariy, tek hafızada): atlarnı virgül bilen ayırıp yazıñız ve tartılğan er bir kart sırasıyla kimniñ cevap bergenini köstere.
- "Joacă online" (Onlayn oyna) sahasında klaviatura qısqa yolları: `Space` yaki `→` = soñraki kart, `R` = tesadüfiy kart, `S` = qarıştır (oyun sahasından tışarıda yaki metin sahalarında faal degil).
- Sevgenler ve taymer ("Joacă online" sahasında): "♡ Păstrează cartea" (Kartnı saqla) tartılğan kartnı işaretley, "Descarcă favoritele (text)" (Sevgenlerni yükle (metin)) ise cedveli `profund-favorite.txt` olaraq saqlay; sevgenler tek hafızada bulunalar, saife yañıdan yüklenmegence. İhtiyariy taymer (30 / 60 / 120 san.) er tartılğan kart bilen başlay ve soñunda "Timpul a expirat." (Vaqıt bitti.) yazısını köstere (sessiz). Metinler RO / EN / FR tillerinde.
- Oflayn oyun: "Printează cărțile (PDF)" (Kartlarnı bastır (PDF); 150 kart, sırada 3 adet, kesmege azır) ve "Descarcă întrebările (text)" (Suallerni yükle (metin)).
- Müellifke e-poçta (mailto) azırlağan aloqa formı.

## Qullanıcı rehberi

1. Yuqarıdaki RO / EN / FR / IT / ES / PT / DE / HU tüymeleri bilen tilni saylañız.
2. "Moduri de joc" (Oyun rejimleri) bölümini oquñız ve birini saylañız.
3. "Joacă online" altında kart içün "Carte la întâmplare", qarıştırmaq içün "Amestecă pachetul", soñra "Următoarea carte" tüymesine basıñız. Deste bitkende yañıdan qarıştırıñız.
4. Fizik oyun içün "Joacă offline" altında "Printează cărțile (PDF)" tüymesine basıñız, "Save as PDF" yaki basmanı saylañız, soñra kartlarnı kesiñiz.
5. "Descarcă întrebările (text)" suallerni bir metin dosyasında saqlay.
6. "Contact" altında adıñıznı, e-poçtañıznı, mevzuñı ve mesajıñıznı toldurıp "Trimite mesajul" (Mesajnı yiber) tüymesine basasıñız: e-poçta müşteriñiz alexio@trom.tf adresine mesaj bilen açıla (ilovanıñ serveri yoq).

## Mahfiylik ve areket

- Yerli: tek saylanğan til, `localStorage` içinde saqlana (açar `profund_lang`).
- Areket: ne bir `fetch` çağrısını, ne tışqı skriptlerni, ne de şriftlerni tapmadım (şriftler dosyağa bütünleşken). İlovadaki metin "no money, no data" (para yoq, malümat yoq) dep ayta.
- Alt kısım bağlantıları ve destek bağlantıları (deepcards.org, tiotrom.com, trade-free.org, Buy Me a Coffee) tek olarğa basqanıñızda açıla.
- Aloqa formı malümatnı server aracılığı ile yibermey; `mailto:` qullana.

## Yerli olaraq / oflayn çalıştırmaq

`index.html` dosyasını yükleñiz ve brauzerde açıñız; internetsiz çalışa (tışqı bağlantılar bağlanmağa muhtac).

## Tarih / Deñişiklikler jurnalı

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: basuv maqsatları ve eñ az metin büyüklügi.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 tekrarlama, clickjacking'ge qarşı qorçalav

### 1.2.2 — 2026-10-22

mobil ve irişilebilirlik cilası: metin eñ az 12 px ve basuv maqsatları eñ az 24 px. er bir idarede körünür klaviatura odağı.

### 1.1.0 — 2026-10-14
- Zapas nusqa ve malümat etiketlemesi (fff-kit).

### 12 oktyabr 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihi ilovada kösterile

### 11 oktyabr 2026 (üçünci yazı)
- İngliz rejim adı tüzetildi: "LetGuess" → "Guess" (Romencedeki "Ghicește" ve Fransuzcadaki "Devine" kibi).
- Sevgenler (metin olaraq yüklenebilir) ve er kart içün ihtiyariy taymer, 3 tilde.

### 11 oktyabr 2026 (ekinci yazı)
- CSP: `'unsafe-inline'` yerine hash bilen `script-src` (artıq satır içi `on*` atributları yoq).
- İhtiyariy "Oyuncılar" sahası (tartılğan kartta cevap bergen oyuncınıñ sırası) ve klaviatura qısqa yolları; yañı RO / EN / FR metinleri.

### 11 oktyabr 2026
- İrişilebilirlik: münderice <main> içine alındı, til saylavı etiketli <nav> olaraq (axe: 0 bozuv).
- RO / EN / FR tüymeleri artıq satır içi `onclick` atributlarını qullanmay (vaqia dinleyicileri).

## Lisenziya

MIT Lisenziyası — LICENSE dosyasına bakıñız

## Aqlar ve atıf

- **Müellifniñ payı:** ilova kodu ve asıl ilâve (adaptatsiya, RO/EN/FR tercümeleri, interfeys). `index.html` başlığındaki ve `LICENSE` içindeki MIT lisenziyası **tek** bu qısımğa tatbiq etile.
- **Üçünci taraflarnıñ payı:** sualler [deepcards.org](https://deepcards.org/) kart oyunından adaptatsiya etilgen (TROM ekosistemasından bir proyekt; ilova oña altbaşlıqta ve alt kısımda işaret ete). Asıllar öz aqq saiplerinde qala; **MIT lisenziyası olarnı qapsamay**. Üçünci taraf materiallerindeki aqlar saiplerine ait. Asılnıñ lisenziyası bu repozitoriyde tekşerilmegen.
- **Tüzetme / keri alma:** eger aqq saibi yaki tilge alınğan şahıs olsañız ve tüzetme yaki keri alma istesañiz, alexio@trom.tf adresine yazıñız; 7 kün içinde cevap bereriz.
- Bildirim ilovada da körüne (alt kısım, RO / EN / FR).

**HAL ETİLMEGEN (tek müellif):** adaptatsiya etilgen suallerni bu şekilde neşir etmege aqqı olğanınıñ (yaki alğanınıñ) tasdiqlanması, yaki deepcards.org'daki asıllarnıñ lisenziyasınıñ kösterilmesi.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, aloqa: alexio@trom.tf. İlova onı TROM könüllisi olaraq añdıra.

## Qısqa icmal

Profund ("Derin"), manalı laflar içün Romen, İngliz ve Fransuz tillerinde bir dosyalıq, trade-free sual kartı oyunıdır (150 kart). Dört oyun yolu, cevap berüv sırası kimde olğanını köstergen ihtiyariy (tek hafızada) oyuncı cedveli, klaviatura qısqa yolları, onlayn kart destesi, PDF'ke basılğan kartlar ve metin yüklemesi teklif ete. `localStorage` içinde tek saylanğan til saqlana; tışqı talap tapılmadı ve aloqa formı mailto qullana. deepcards.org esasında adaptatsiya etilgen. MIT Lisenziyası tek koda ve müellifniñ asıl ilâvesine tatbiq etile; asıl sualler aqq saiplerinde qala. Tüzetme/keri alma talapları: alexio@trom.tf (7 kün içinde cevap).
