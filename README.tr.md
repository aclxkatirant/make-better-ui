<div align="center">

<img src="docs/images/logo.svg" width="192" alt="Make better UI logosu: içinde bakan bir göz olan piksel çizimi tarayıcı penceresi">

# Make better UI

**Yapay zekâ agent'ları için arayüz tasarım skill'i.**<br>
Birbirinin aynısı AI tasarımları yerine güzel ve profesyonel arayüzler, çünkü agent yaptığı şeye dönüp bakıyor.

[Kurulum](#kurulum) · [Nasıl çalışır](#nasıl-çalışır) · [Neleri kapsar](#neleri-kapsar) · [Sonuçlar](#işe-yarıyor-mu) · [English](README.md)

</div>

<br>

Bir agent'tan tanıtım sayfası istersen herkesinkiyle aynı sayfa gelir. Dashboard istersen dört kart, bir grafik, bir tablo gelir.

Make better UI agent'a bir tasarım süreci öğretir: ürünün gerçekten yaptığı işten tek bir fikir çıkar, her kararı gerekçesiyle yaz, sayfayı yap, sonra tarayıcıda açıp zayıf yerlerini düzelt. Dashboard, tanıtım sayfası, web uygulaması, form, grafik ve arayüz animasyonları için kullanılır. HTML, CSS, Tailwind, React, Vue ve Svelte ile çalışır.

## Kurulum

**Claude Code**

```
/plugin marketplace add aclxkatirant/make-better-ui
/plugin install make-better-ui@make-better-ui
```

**Codex, Cursor, Gemini CLI ve diğer agent'lar**

```
npx skills add aclxkatirant/make-better-ui
```

**Elle:** [`skills/make-better-ui`](skills/make-better-ui) klasörünü agent'ının skill'leri aradığı yere kopyala, örneğin `.agents/skills/` ya da `.claude/skills/`.

Sonra her zamanki gibi iste:

> Yedekleme servisimiz için koyu temalı, profesyonel bir yönetim paneli tasarla. Her gece 24 sunucu yedekliyoruz.

> Bu ayarlar sayfası çok sıradan duruyor. Güzelleştir ama menüye dokunma.

## Nasıl çalışır?

<table>
<tr>
<td width="84" align="center"><img src="docs/images/step-understand.svg" width="54" alt=""></td>
<td><b>Anla.</b> Bu ekranı kim, hangi iş için kullanıyor? Ürün aslında ne yapıyor?</td>
</tr>
<tr>
<td align="center"><img src="docs/images/step-idea.svg" width="54" alt=""></td>
<td><b>Fikri bul.</b> Agent aklına ilk gelen tasarımı yazıp kenara koyar. Küçük bir betik ona alışkanlıklarının dışından başlangıç sınırları dağıtır.</td>
</tr>
<tr>
<td align="center"><img src="docs/images/step-decide.svg" width="54" alt=""></td>
<td><b>Yazarak karar ver.</b> <code>DESIGN.md</code> her yazı tipi, renk, düzen ve hareket kararını, yalnızca bu ürün için geçerli bir gerekçeyle tutar.</td>
</tr>
<tr>
<td align="center"><img src="docs/images/step-build.svg" width="54" alt=""></td>
<td><b>Yap.</b> Önce fikri taşıyan parça gelir: tam kalitede, gerçek içerikle ve bütün durumlarıyla.</td>
</tr>
<tr>
<td align="center"><img src="docs/images/step-look.svg" width="54" alt=""></td>
<td><b>Bak ve düzelt.</b> Agent sayfanın ekran görüntüsünü açar, en zayıf üç şeyi yazar ve değiştirir. En az iki kez.</td>
</tr>
</table>

Senin istediğin her zaman önce gelir. Koyu tema, marka rengin ya da yan menü istersen öyle olur. *Sade*, *temiz* ya da *profesyonel* dersen veya beğendiğin bir siteyi söylersen tasarım sakin kalır. Küçük düzeltmelerde agent var olan tasarımına uyar ve süreci atlar.

## Neleri kapsar?

| Konu | Rehberler |
|---|---|
| **Ekranlar** | [dashboard ve yönetim paneli](skills/make-better-ui/references/surface-dashboard.md), [tanıtım sayfası](skills/make-better-ui/references/surface-landing.md), [web uygulaması](skills/make-better-ui/references/surface-app.md), [form](skills/make-better-ui/references/surface-form.md), [telefon](skills/make-better-ui/references/surface-mobile.md) |
| **İşçilik** | [yazı](skills/make-better-ui/references/typography.md), [renk ve koyu tema](skills/make-better-ui/references/color.md), [düzen](skills/make-better-ui/references/composition.md), [grafik](skills/make-better-ui/references/charts.md), [görsel](skills/make-better-ui/references/imagery.md), [arayüz metni](skills/make-better-ui/references/writing.md) |
| **Animasyon** | [neyin ne zaman hareket edeceği](skills/make-better-ui/references/motion.md) ve [çalışan örnekler](skills/make-better-ui/assets/motion-recipes.html): menü, sekme, pencere, sütun değiştiren kart, dönen rakam |
| **Var olan sayfalar** | [iyi yanlarını bozmadan yenileme](skills/make-better-ui/references/redesign.md), [bitiş](skills/make-better-ui/references/finish.md), [eleştiri](skills/make-better-ui/references/critique.md) |

### Agent'a göz olan araçlar

| Betik | Ne yapar |
|---|---|
| `look.mjs` | masaüstü ve telefon boyunda, dilimli ve bulanık ekran görüntüsü alır |
| `check.mjs` | kontrast, taşma, kesilen yazı, grafik etiketi, odak ve font ölçer |
| `film.mjs` | animasyonu kare kare çeker, çünkü ekran görüntüsünde hareket görünmez |
| `deal.mjs` | başlangıç sınırları dağıtır, böylece iki ürün aynı sayfaya dönüşmez |
| `fonts.mjs` | web fontunun gerçekten var olduğunu ve ğ, ş, İ gibi harfleri içerdiğini kontrol eder |

[Node.js](https://nodejs.org) 22 veya üstü ve bilgisayarda Chrome ya da Edge gerekir. Kurulacak paket yoktur. Tek başlarına da çalışırlar:

```
node skills/make-better-ui/scripts/check.mjs https://example.com
```

## İşe yarıyor mu?

Aynı model aynı isteği skill'li ve skill'siz yaptı. Hangisinin hangisi olduğunu bilmeyen iki hakem daha iyi tasarımı seçti.

| | Skill'siz | Skill'li |
|---|---|---|
| 22 karşılaştırmada iki hakemin de seçtiği | 2 | **20** |
| Ölçülebilir hatası olan sayfa | 19'da 13 | **22'de 1** |
| Sayfa başına ortanca süre | **1 dakika** | 8 dakika |

Hakemler yapay zekâ modeliydi, her istek bir kez denendi ve skill turlar arasında geliştirildi. Karşılaştırma hiç tasarım skill'i kullanmayan bir agent'la yapıldı, başka skill'lerle değil. Büyük modeller zaten iyi tasarladığı için onlarda kazanç daha az. Kaybettikleri ve görselleriyle bütün turlar [evals/results.md](evals/results.md) dosyasında (İngilizce).

## Sorular

**Hangi agent'larla çalışır?** Açık `SKILL.md` biçimini okuyan her agent'la. Claude Code ile denendi. Kurulum aracı Codex, Cursor ve Gemini CLI için de yerleştiriyor, ama oralarda tasarım denemesi yapılmadı.

**Hazır bileşen ya da sabit bir stil getiriyor mu?** Hayır. Senin teknolojini ve bileşenlerini kullanır, görünüm ürününden çıkar.

**Daha pahalı mı?** Evet, yaklaşık iki kat token harcar, çünkü agent yaptığına bakıp düzeltir.

**Neyi yapmaz?** Bir şeyin güzel olup olmadığını söyleyemez, yalnızca bozuk olup olmadığını söyler. Tasarımdaki isim, fiyat ve sayılar sen değiştirene kadar örnektir.

## Teşekkür

Herkese açık diğer tasarım skill'lerinden ne öğrenildiği [docs/sources.md](docs/sources.md) dosyasında. Piksel çizimler [codixel](https://github.com/mankidev/codixel) ile yapıldı.

[MIT](LICENSE)
