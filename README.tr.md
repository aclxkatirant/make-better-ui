# Make better UI

Arayüz yapan yapay zekâ agent'ları için bir skill. Sayfaların, uygulamaların ve dashboard'ların üretilmiş gibi değil, düşünülmüş gibi görünmesini sağlar.

[English](README.md)

![Aynı istek ve aynı modelle yapılmış dört dashboard, skill'siz ve skill'li](docs/images/dashboards.webp)

*Aynı istek, aynı model, birer deneme. Solda ikinci sıradaki boş kutular agent'ın teslim ettiği hâl: sayfayı hiç açıp bakmamıştı.*

## Neden?

Bir agent'tan tanıtım sayfası istersen krem kâğıt zemin, süslü bir serif, solda yazı, sağda kutu gelir. Dashboard istersen dört kart, bir grafik, bir tablo gelir. İlk testimizde sekiz sayfanın sekizi de krem zeminliydi. Ürünün fırın ya da hastane servisi olması fark etmedi.

Modele yasak listesi vermek onu yalnızca bir sonraki alışkanlığına götürüyor. Bu yüzden skill bir süreç öğretir:

1. **Anla.** Ekranı kim, hangi iş için kullanıyor? Ürün aslında ne *yapıyor*?
2. **Fikri bul.** Fikir mesleğin görüntüsünden değil, ürünün yaptığı işten çıkar. Agent aklına ilk gelen tasarımı yazıp kenara koyar. Küçük bir betik ona alışkanlıklarının dışından başlangıç kısıtları dağıtır.
3. **Yazarak karar ver.** `DESIGN.md` her seçimi, yalnızca bu ürün için geçerli bir gerekçeyle kaydeder.
4. **Yap.** Önce fikri taşıyan parça yapılır.
5. **Bak ve düzelt.** Agent ekran görüntüsü alır, açar, en zayıf üç şeyi yazar ve değiştirir. En az iki kez.

## Kurulum

**Claude Code**

```
/plugin marketplace add aclxkatirant/make-better-ui
/plugin install make-better-ui@make-better-ui
```

**Diğer agent'lar ya da elle kurulum:** `skills/make-better-ui` klasörünü agent'ının skill'leri aradığı yere kopyala, örneğin `~/.claude/skills/` ya da `~/.agents/skills/`.

Betikler için [Node.js](https://nodejs.org) 22 veya üstü, ekran görüntüleri için de bilgisayarda Chrome ya da Edge gerekir. Başka bir şey kurulmaz. Bunlar yoksa rehberler yine çalışır, ama agent sonucu göremez.

## Kullanım

Her zamanki gibi iste:

> Yedekleme servisimiz için koyu temalı, profesyonel bir yönetim paneli tasarla. Her gece 24 sunucu yedekliyoruz.

> Bu ayarlar sayfası çok sıradan duruyor. Güzelleştir ama menüye dokunma.

- **Sade, temiz** ya da **profesyonel** dersen veya beğendiğin bir siteyi söylersen tasarım sakin kalır: nötr zemin, tek vurgu rengi, ince işçilik. Dashboard'lar kendiliğinden sakindir.
- Senin istediğin skill'den önce gelir. Koyu tema, marka rengi ya da yan menü istersen öyle olur.
- Küçük düzeltmelerde agent var olan tasarımına uyar ve süreci atlar.

## İçinde ne var?

| Parça | Ne işe yarar |
|---|---|
| [SKILL.md](skills/make-better-ui/SKILL.md) | süreç |
| [references](skills/make-better-ui/references) | gerektiğinde okunan rehberler: yön, yazı, renk, düzen, malzeme, görsel, grafik, hareket, metin, sakin tasarım, bitiş, eleştiri, yenileme |
| ekran rehberleri | tanıtım sayfası, dashboard, uygulama, form, telefon |
| [studies.md](skills/make-better-ui/references/studies.md) | resend.com, vercel.com, cloudflare.com, apple.com, netflix.com ve başka sitelerin neyi nasıl yaptığı (kodlarından okundu) |
| [motion-recipes.html](skills/make-better-ui/assets/motion-recipes.html) | örnek alınacak animasyonların çalıştığı sayfa: menü, sekme, pencere, sütun değiştiren kart, dönen rakam |
| `deal.mjs` | modelin alışkanlıklarının dışından başlangıç kısıtları |
| `look.mjs` | masaüstü ve telefon boyunda, dilimli ve bulanık ekran görüntüleri |
| `film.mjs` | animasyonu kare kare çeker, böylece agent ona bakabilir |
| `check.mjs` | kontrast, taşma, kesilen ya da çakışan yazı, grafik, odak ve font denetimi, ayrıca alışkanlıklar hakkında sorular |
| `fonts.mjs` | Google fontunun gerçekten var olduğunu ve ğ, ş, İ gibi harfleri içerdiğini kontrol eder |

Denetim ve film betikleri tek başına da çalışır:

```
node skills/make-better-ui/scripts/check.mjs https://example.com
node skills/make-better-ui/scripts/film.mjs sayfa.html --click "#menu"
```

### Animasyon

Agent ekran görüntüsünde hareketi göremez, bu yüzden yaptığı animasyonlar çoğu zaman ortasında bozuktur. `film.mjs` sayfayı yavaşlatır ve kareleri yan yana dizer:

![Aynı kartın bir sonraki sütuna geçişi, kare kare, skill'siz ve skill'li](docs/images/motion.webp)

*Aynı istek, skill'siz ve skill'li. Üstte kart sütununun kenarında kesiliyor ve kararmış bir sayfanın altında kalıyor. Altta bütün hâlde ilerliyor. Filmde kartın yanında beliren fazladan nokta, tarifte sonradan düzeltildi.*

## İşe yarıyor mu?

Aynı isteği aynı modele skill'li ve skill'siz verdik. Hangisinin hangisi olduğunu bilmeyen iki hakem seçti. Hakemler de yapay zekâ modeliydi.

| Tur | İstekler | Skill'li olan seçildi |
|---|---|---|
| İlk sürüm | 8 (beş konu, iki model) | 6 |
| Üçüncü sürüm | 4 yeni konu | 4 |
| Dashboard'lar ve sakin bir sayfa | 4 | 4 |
| Değişikliklerden sonra yine dashboard'lar | 4, biri yeni konu | 4 |
| Son sürüm: tanıtım sayfası ve animasyonlu iş panosu | 2 yeni konu | 2 |

İki hakem her seferinde aynı kazananı seçti.

Bunu temkinli oku: her istek için tek deneme yapıldı, istek sayısı az, hakemler yapay zekâ ve skill turlar arasında geliştirildi. Karşılaştırma, **hiç** tasarım skill'i kullanmayan bir agent'la yapıldı, başka skill'lerle değil. Güçlü bir model, ayrıntılı bir tasarım isteğiyle skill olmadan da iyiydi. Skill'in kaybettikleri dahil bütün ayrıntılar [evals/results.md](evals/results.md) dosyasında (İngilizce).

![Koro, geliştirici aracı ve müze sayfaları, skill'siz ve skill'li](docs/images/pages.webp)

![Bir izleme servisi için sakin sayfa, skill'siz ve skill'li](docs/images/quiet.webp)

## Sınırları

- Daha uzun sürer ve daha çok token harcar. Sonnet ile denemelerimizde ortanca süre 1 dakika yerine 8 dakikaydı, token yaklaşık iki katına çıktı.
- Kullanıcılarını tanımanın yerini tutmaz. Tasarımdaki örnek sayı, isim ve fiyatlar sen değiştirene kadar uydurmadır. Agent'a bunları listelemesi söylenir.
- `check.mjs` ölçülebilen hataları bulur. Bir şeyin güzel olup olmadığını söyleyemez.

## Teşekkür

Bu skill yazılırken herkese açık birkaç skill ve rehber okundu. Her birinden ne öğrenildiği [docs/sources.md](docs/sources.md) dosyasında.

[MIT](LICENSE)
