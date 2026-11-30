# Profund

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.1.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı; hukuki durum: hak sahiplerinin (deepcards.org) yazar onayı DOĞRULANMADI — yazar tarafından açıklığa kavuşturulacak; 2026-10-27 tarihli inceleme uygulandı (bkz. CHANGELOG.md); birleşik yerel çok oyunculu mod **planlanmıştır**, henüz uygulanmamıştır · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Anlamlı sohbetler için "trade-free" bir soru oyunu — #FaraVorbeGoale (#NoSmallTalk).

**Canlı uygulama:** https://chiuta.github.io/Profund/

![Screenshot](screenshot.en.png)

## Nedir

Profund, sohbetleri açan sorular içeren 150 kartlık bir oyundur ve tek bir HTML dosyasından oluşur. Uygulamadaki metin onu, TROM ekosisteminden bir proje olan deepcards.org'dan uyarlanmış bir Romence / İngilizce / Fransızca uyarlama olarak tanımlar. Çevrimiçi (basınca çevrilen kartlarla) veya çevrimdışı, basılmış kartlarla oynanabilir.

## Özellikler

- 8 dilde arayüz (RO / EN / FR / IT / ES / PT / DE / HU düğmeleri); 150 soru Romence, İngilizce ve Fransızca olarak vardır (diğer diller İngilizce sürümü gösterir).
- Giriş: oyunun ne olduğu, üç fikri ve neler olabileceği.
- Dört oyun modu açıklanmıştır: "Ia & Răspunde" (Al ve Yanıtla, 2–6 kişi), "Ghicește" (Tahmin Et, 2–6), "Declanșator de conversații" (Sohbet Başlatıcı, 4–20), "FărăRăspuns – TreciLaAcțiune" (Yanıtsız – Eyleme Geç, 2–10).
- Çevrimiçi oyun: sorular 10'arlı bloklar halinde gelir; bir karta basarak onu çevirirsiniz. "Carte la întâmplare" (Rastgele kart), "Amestecă pachetul" (Desteyi karıştır), "Următoarea carte" (Sonraki kart) düğmeleri.
- Oyuncular (isteğe bağlı, yalnızca bellekte): isimleri virgülle ayırarak yazın; çekilen her kart sırayla kimin yanıtlayacağını gösterir.
- "Joacă online" (Çevrimiçi oyna) alanındaki klavye kısayolları: `Space` veya `→` = sonraki kart, `R` = rastgele kart, `S` = karıştır (oyun alanı dışında veya metin alanlarında etkin değildir).
- Favoriler ve zamanlayıcı ("Joacă online" alanında): "♡ Păstrează cartea" (Kartı sakla) çekilen kartı işaretler, "Descarcă favoritele (text)" (Favorileri indir (metin)) ise listeyi `profund-favorite.txt` olarak kaydeder; favoriler yalnızca bellekte bulunur, sayfa yeniden yüklenene kadar. İsteğe bağlı zamanlayıcı (30 / 60 / 120 sn) her çekilen kartla başlar ve sonunda "Timpul a expirat." (Süre doldu.) mesajını gösterir (ses yok). Metinler RO / EN / FR dillerindedir.
- Çevrimdışı oyun: "Printează cărțile (PDF)" (Kartları yazdır (PDF); 150 kart, satırda 3 adet, kesmeye hazır) ve "Descarcă întrebările (text)" (Soruları indir (metin)).
- Yazara bir e-posta (mailto) hazırlayan iletişim formu.

## Kullanım kılavuzu

1. Üstteki RO / EN / FR / IT / ES / PT / DE / HU düğmeleriyle dili seçin.
2. "Moduri de joc" (Oyun modları) bölümünü okuyun ve birini seçin.
3. "Joacă online" altında, kart için "Carte la întâmplare", karıştırmak için "Amestecă pachetul", ardından "Următoarea carte" düğmesine basın. Deste bittiğinde yeniden karıştırın.
4. Fiziksel oyun için, "Joacă offline" altında "Printează cărțile (PDF)" düğmesine basın, "Save as PDF" veya yazdırmayı seçin, ardından kartları kesin.
5. "Descarcă întrebările (text)" soruları bir metin dosyasına kaydeder.
6. "Contact" altında adınızı, e-postanızı, konuyu ve iletiyi doldurup "Trimite mesajul" (İletiyi gönder) düğmesine basarsınız: e-posta istemciniz alexio@trom.tf adresine bir ileti ile açılır (uygulamanın sunucusu yoktur).

## Gizlilik ve ağ

- Yerel: yalnızca seçilen dil, `localStorage` içinde saklanır (anahtar `profund_lang`).
- Ağ: hiçbir `fetch` çağrısı, harici betik veya yazı tipi bulmadım (yazı tipleri dosyaya gömülüdür). Uygulamadaki metin "no money, no data" (para yok, veri yok) der.
- Alt bilgi bağlantıları ve destek bağlantıları (deepcards.org, tiotrom.com, trade-free.org, Buy Me a Coffee) yalnızca bunlara bastığınızda açılır.
- İletişim formu verileri bir sunucu üzerinden göndermez; `mailto:` kullanır.

## Yerel olarak / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; internet olmadan çalışır (harici bağlantılar bağlantı gerektirir).

## Geçmiş / Değişiklik günlüğü

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, clickjacking karşıtı koruma

### 1.2.2 — 2026-10-22

mobil ve erişilebilirlik cilası: metin en az 12 px ve dokunma hedefleri en az 24 px. her denetimde görünür klavye odağı.

### 1.1.0 — 2026-10-14
- Yedekleme ve veri etiketleme (fff-kit).

### 12 Ekim 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir

### 11 Ekim 2026 (üçüncü kayıt)
- İngilizce mod başlığı düzeltildi: "LetGuess" → "Guess" (Romencedeki "Ghicește" ve Fransızcadaki "Devine" gibi).
- Favoriler (metin olarak indirilebilir) ve kart başına isteğe bağlı bir zamanlayıcı, 3 dilde.

### 11 Ekim 2026 (ikinci kayıt)
- CSP: `'unsafe-inline'` yerine karma (hash) içeren `script-src` (artık satır içi `on*` öznitelikleri yok).
- İsteğe bağlı "Oyuncular" alanı (çekilen kartta yanıtlayan oyuncunun satırı) ve klavye kısayolları; yeni RO / EN / FR metinleri.

### 11 Ekim 2026
- Erişilebilirlik: içerik <main> içine alındı, dil seçici etiketli bir <nav> olarak (axe: 0 ihlal).
- RO / EN / FR düğmeleri artık satır içi `onclick` öznitelikleri kullanmıyor (olay dinleyicileri).

## Lisans

MIT Lisansı — LICENSE dosyasına bakın

## Haklar ve atıf

- **Yazarın payı:** uygulama kodu ve özgün katkı (uyarlama, RO/EN/FR çevirileri, arayüz). `index.html` başlığındaki ve `LICENSE` içindeki MIT lisansı **yalnızca** bu kısım için geçerlidir.
- **Üçüncü tarafların payı:** sorular [deepcards.org](https://deepcards.org/) kart oyunundan uyarlanmıştır (TROM ekosisteminden bir proje; uygulama alt başlıkta ve alt bilgide ona yönlendirir). Orijinaller hak sahiplerine aittir; **MIT lisansı onları kapsamaz**. Üçüncü taraf materyallerindeki haklar sahiplerine aittir. Orijinallerin lisansı bu depoda doğrulanmamıştır.
- **Düzeltme / geri çekme:** bir hak sahibiyseniz veya adı geçen bir kişiyseniz ve düzeltme ya da geri çekme istiyorsanız, alexio@trom.tf adresine yazın; 7 gün içinde yanıt veririz.
- Bildirim uygulamada da görünür (alt bilgi, RO / EN / FR).

**ÇÖZÜLMEMİŞ (yalnızca yazar):** uyarlanmış soruları bu biçimde yayımlama hakkına sahip olduğunun (veya elde ettiğinin) doğrulanması ya da deepcards.org'daki orijinallerin lisansının belirtilmesi.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf. Uygulama onu bir TROM gönüllüsü olarak anar.

## Özet

Profund ("Derin"), anlamlı sohbetler için Romence, İngilizce ve Fransızca olarak tek dosyalık, trade-free bir soru kartı oyunudur (150 kart). Dört oynama biçimi, yanıtlama sırasının kimde olduğunu gösteren isteğe bağlı (yalnızca bellekte) bir oyuncu listesi, klavye kısayolları, çevrimiçi bir kart destesi, PDF'ye yazdırılabilir kartlar ve metin indirme sunar. `localStorage` içinde yalnızca seçilen dil saklanır; harici istek bulunmadı ve iletişim formu mailto kullanır. deepcards.org'dan uyarlanmıştır. MIT Lisansı yalnızca koda ve yazarın özgün katkısına uygulanır; özgün sorular hak sahiplerine aittir. Düzeltme/geri çekme talepleri: alexio@trom.tf (7 gün içinde yanıt).
