# make-better-ui: tasarım dokümanı

Tarih: 2026-12-24. Durum: kullanıcı kontrolü devretti, uygulanıyor.

İşaretler: **[K]** kullanıcının kararı, **[Ö]** bizim önerimiz (itiraza açık).

## Amaç

AI agent'lar arayüz tasarlarken aynı birkaç kalıba düşüyor. Bu skill, agent'ın klişe arayüzler yerine tasarımcı elinden çıkmış gibi duran arayüzler üretmesini sağlar. **[K]**

Kapsamlı olacak, aceleye gelmeyecek ve `aclxkatirant/make-better-ui` reposuna düzenli push edilecek. **[K]**

Herkesin kurabileceği açık bir skill olarak düşünüldü. **[Ö]**

## Neden mevcut skill'ler yetmiyor?

Yüklü üç skill (frontend-design, unslop, ui-ux-pro-max) okundu.

1. **Yasak listeleri eskir ve iyi işi de eler.** Kullanıcının beğendiği resend.com simsiyah zemin, serif ana başlık ve gradient yazı kullanıyor. Bunların her biri bu listelerin en az birinde klişe sayılıyor. Oysa Resend'deki gradient beyazdan yarı saydam beyaza gidiyor ve ışık etkisi veriyor. Sorun tekniğin kendisi değil, gerekçesiz kullanılması.
2. **Sabit değerler ve kategori paletleri yeni şablon üretir.** Sonuç temizdir ama her ürün birbirine benzer.
3. **Görsel kontrol zayıf.** Agent çoğu zaman ekrana bakmadan işi bitmiş sayar.

## Hedefler

- Tasarım tek bir fikirden doğar ve bu fikir en küçük detaya kadar taşınır.
- Farklı ürünler gözle görülür biçimde farklı sonuç verir.
- Agent sonucu gerçekten görür, eleştirir ve düzeltir.
- Sıfırdan tasarımda da mevcut ekranı iyileştirmede de çalışır.
- İşe yaradığı, skill'siz sonuçlarla karşılaştırılarak gösterilir.

## Hedef olmayanlar (ilk sürüm)

- Native iOS ve Android bileşenleri. Mobil web kapsamda.
- Logo, sunum, poster ve basılı iş.
- Bileşen kütüphanesi ya da hazır tema dağıtmak.
- Belirli bir framework'e bağlanmak.

## Kaçınılacak sonuçlar

Şunlardan biri olursa, teknik olarak çalışsa bile skill başarısızdır:

- Çıktılar Resend, Vercel ya da Claude kopyası gibi görünüyorsa.
- Skill kendi klişesini yaratıyorsa: farklı ürünlerde aynı font, renk ya da düzen.
- Hatasız ama akılda kalmayan ekranlar çıkıyorsa.
- Tek bir butonu değiştirmek için bütün süreç çalışıyorsa.
- Kullanıcının var olan markası sorulmadan eziliyorsa.

## Yaklaşımlar

| | Ne | Bedeli |
|---|---|---|
| **A. Karar süreci** (seçildi **[K]**) | Agent üründen fikir çıkarır, alternatifleri karşılaştırır, kararlarını yazar, kodlar, bakar, düzeltir | Daha yavaş, yazması zor |
| B. Stil kütüphanesi | 15-20 hazır yön | Herkes aynı görünümleri üretir |
| C. Denetim aracı | Kodu tarayıp puanlayan script | Hata yakalar, güzellik üretmez |

A'nın seçilme nedeni: hedef "hatasız" değil "tasarımcı işi". C'nin script'i A'nın içinde yardımcı araç olarak yer alır.

## Agent'ın izlediği süreç

### 0. İşin boyunu seç

- **Dokunuş** (bir bileşen, küçük düzeltme): mevcut sisteme uy, değiştir, bak. Yön arama yok.
- **Ekran** (var olan üründe yeni ekran): mevcut kararları çıkar, 3. adımdan devam et.
- **Yeni yön** (yeni ürün ya da baştan tasarım): bütün adımlar.

### 1. Anla

Ürün ne, kim hangi durumda kullanıyor, bu ekranın tek asıl işi ne? Önce proje dosyalarına bakılır. Cevap yoksa makul bir varsayım yapılır ve açıkça söylenir. Var olan gerçek marka öğeleri korunur.

### 2. Yön bul

- Önce **refleks cevap** yazılır: "Bu istek için hiç düşünmeden ne yapardım?" Bu, elenecek adaydır.
- Ürünün dünyasından (malzemeleri, araçları, belgeleri, dili, ritmi) **üç farklı yön** çıkarılır. Farklılık yalnızca renkte olamaz: her çift en az yerleşim, tipografi ve karakteri taşıyan öğe bakımından ayrışmalıdır.
- Her yön tek cümlelik bir fikirdir ve o fikri taşıyan **tek bir ana öğe** söyler: tipografi, malzeme, veri, görsel, hareket ya da düzen.
- Seçim üç soruyla yapılır: Bu ürüne özgü mü? Ekranın asıl işine yardım ediyor mu? Elimdeki araçlarla iyi uygulanabilir mi?
- Refleks cevap yalnızca bu ürüne özgü bir gerekçeyle geri dönebilir.

Agent yönü kullanıcıya kısaca bildirir ve devam eder. Kullanıcı seçmek istediğini söylediyse durup sorar. **[Ö]**

### 3. Kararları yaz

Projede `DESIGN.md` oluşturulur ya da güncellenir. İçeriği: fikir, tipografi, renk, boşluk ve düzen, malzeme (kenar, gölge, köşe), hareket, metin dili ve bilinçli olarak yapılmayanlar. Her karar "çünkü" ile gerekçelendirilir. Sonraki ekranlar bu dosyayı okur. Projede zaten bir tasarım dokümanı varsa ona yazılır.

### 4. Kur

Projenin kendi teknolojisiyle, gerçekçi içerikle. Uygulanabilen yerlerde boş, yükleniyor, hata, uzun metin ve klavye odağı durumları da yapılır.

### 5. Bak ve düzelt

- Masaüstü ve mobil ekran görüntüsü alınır, varsa koyu ve açık tema ayrı ayrı.
- Agent önce gördüğünü anlatır, sonra yargılar. Sorular: Göz önce nereye gidiyor? Fikir görünüyor mu? Ürün adını değiştirsem başka bir ürüne uyar mı? En zayıf yer neresi?
- En zayıf üç şey düzeltilir ve tekrar bakılır. En az iki tur, en fazla dört. **[Ö]**
- Ekran görüntüsü alınamıyorsa bu açıkça söylenir; bakılmış gibi yapılmaz.

### 6. Teslim et

Fikir, önemli kararlar, varsayımlar ve doğrulanmayanlar kısaca bildirilir.

## Paket

```
skills/make-better-ui/
  SKILL.md                süreç ve hangi rehberin ne zaman okunacağı
  references/
    direction.md          fikir bulma, refleks cevap, üç yön, çalışılmış örnekler
    typography.md         font seçimi, ölçek, optik ayar, harf aralığı
    color.md              palet kurma, kontrast, koyu ve açık tema
    composition.md        hiyerarşi, ızgara, boşluk, yoğunluk, ritim
    material.md           kenar, gölge, köşe, ikon, doku, bileşen durumları
    imagery.md            görsel üreticisi varken ve yokken ana görsel
    motion.md             ne zaman, ne kadar, azaltılmış hareket
    writing.md            arayüz metni, gerçekçi içerik, Türkçe gibi diller
    critique.md           bakma ve düzeltme yöntemi
    tells.md              güncel klişeler: "bunu neden seçtin?" soruları
    redesign.md           mevcut ekranı iyileştirme
    surface-landing.md, surface-dashboard.md, surface-forms.md, surface-mobile.md
    studies.md            iyi işlerin neden çalıştığına dair incelemeler
  scripts/
    look.mjs              ekran görüntüsü
    check.mjs             ölçülebilir hatalar
  assets/DESIGN.template.md
evals/                    istekler, ölçüt, sonuçlar
README.md, README.tr.md
```

- Skill dosyaları İngilizce, README iki dilde. **[Ö]**
- `SKILL.md` en fazla yaklaşık 2.000 kelime. Rehberler yalnızca gerektiğinde okunur, çünkü uzun metin agent'ın dikkatini dağıtır. **[Ö]**
- Rehberler karar vermeyi öğretir: ilke, neden, iyi ve kötü örnek, ne zaman bozulabileceği. Tek doğru değer dayatılmaz.
- `tells.md` tarihli olur ve her madde üç parçadan oluşur: refleks neden oluşuyor, ne zaman meşru, yerine ne düşünülmeli.

## Script'ler

- Node ile çalışır, npm paketi gerektirmez, bilgisayardaki Chrome ya da Edge'i kullanır. **[Ö]**
- `look.mjs`: bir URL ya da HTML dosyasının istenen genişliklerde ve temalarda görüntüsünü alır.
- `check.mjs`: açılmış sayfada kontrast, yatay taşma, kesilen metin, küçük dokunma alanı, görünmeyen klavye odağı, eksik etiket ve kullanılan font, boyut, renk, boşluk dökümünü çıkarır.
- Kesin hatalar ile "bir bak" uyarıları ayrı listelenir. Klişe izleri yalnızca soru olarak raporlanır. Estetik puanı verilmez, çünkü agent puana oynar.

## İncelemeler

Resend ve Vercel için yayındaki CSS'ten ölçülen değerler kullanılır. claude.ai bot koruması nedeniyle ölçülemedi; ölçülmeden değer yazılmaz, yalnızca gözlem olarak işaretlenir. Her inceleme "bunu kopyala" değil "bu fikir hangi kararlarla taşınmış" sorusuna cevap verir. Sitelerin kodu, metni ve görselleri repoya konmaz.

## İşe yaradığını nasıl anlarız?

1. **Önce skill'siz deneme.** Birbirinden uzak en az beş istek seçilir (örneğin geliştirici aracı, mahalle fırını, hastane vardiya ekranı, kişisel finans, müze sergisi). Skill yazılmadan önce sonuçlar kaydedilir ve gerçek hatalar görülür.
2. **Skill ile aynı istekler**, aynı model ve aynı koşullarla.
3. **Kör karşılaştırma.** Hangisinin skill'li olduğunu bilmeyen ayrı bir agent iki görüntüyü karşılaştırır. Ölçüt: özgünlük, hiyerarşi, tipografi, detay, işe uygunluk.
4. **Benzerlik testi.** Skill'li sonuçlar yan yana konur. Aynı font, palet ya da düzen tekrar ediyorsa skill kendi klişesini üretmiştir ve düzeltilir.
5. **Son söz kullanıcının.** Görüntüler kullanıcıya gösterilir.

Başarı eşiği: beş istekten en az dördünde skill'li sonuç tercih edilir ve benzerlik testinde ortak görünüm çıkmaz. **[Ö]** Eşik tutmazsa sonuç olduğu gibi raporlanır.

## Çalışma düzeni

- Her anlamlı parça ayrı commit olur ve `main` dalına push edilir. **[Ö]**
- Sıra: script'ler, skill'siz denemeler, ana dosya ve yön rehberi, ilk karşılaştırma, kalan rehberler, son karşılaştırma, README.
- Lisans repodaki MIT olarak kalır. Diğer skill'lerin metni kopyalanmaz.

## Yazana bırakılanlar

Rehberlerin iç düzeni ve uzunluğu, script'lerin komut seçenekleri, deneme isteklerinin son hali ve örneklerin konusu.

## İnceleme sonrası netleşenler [Ö]

- **Dördüncü iş boyu: iyileştirme.** Var olan ekranı güzelleştirme isteği ayrı bir yoldur. İşlev, içerik ve bilgi yapısı korunur; görünüşte bilinçli seçilmiş olan kalır, varsayılan olan değişir. Yön, ekranın zaten yapmaya çalıştığı şeyden çıkarılır.
- **Marka nasıl anlaşılır?** Logo dosyası, marka dokümanı ya da özel seçilmiş ve tutarlı kullanılan font ve renk markadır. Framework'ün varsayılan paleti marka değildir. Belirsizse logo ve ana renk korunur ve bu varsayım kullanıcıya söylenir. Agent bunun için durmaz.
- **Karşılaştırmanın tarafı** hiçbir tasarım skill'i kullanmayan agent'tır. README bundan fazlasını iddia etmez.
- **Düzeltme bütçesi** en fazla iki turdur. Eşik yine tutmazsa sonuç olduğu gibi yazılır.
- **Desteklenen agent'lar:** SKILL.md biçimini okuyan her agent için taşınabilir yazılır, yalnızca Claude Code'da denenir.
