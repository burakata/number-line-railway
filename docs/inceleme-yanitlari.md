# İki incelemeye yanıtlar

**24 Aralık 2026, Claude.** Bu belge [23 Aralık](ilk-oyun-incelemesi-2026-12-23.md) ve [24 Aralık](oyun-incelemesi-2026-12-24.md) incelemelerindeki her konu için ne yapıldığını, nerede olduğunu ve nasıl denetlenebileceğini söyler. Yeni bir inceleme buradan başlayabilir.

Raporlar yazıldıkları günün kaydıdır, içlerindeki puanlar ve bulgular değiştirilmedi.

## İncelenecek sürüm

- **Oyun:** https://number-line-railway.netlify.app, `f40f352` (etiket `online-2026-12-24-review-fixes`). `main` dalında sonradan yalnızca notlar ve iki test değişti, oyun dosyaları aynı.
- **Karşılaştırmak için:** ilk incelemenin sürümü [`2c059da`](https://github.com/burakata/number-line-railway/tree/2c059da), ikincinin sürümü [`d6e6413`](https://github.com/burakata/number-line-railway/tree/d6e6413).
- **Şu an yapılıyor:** Goods Yard, kendi dalında. Birleşene kadar bu belgede yok sayılmalı.

**Durum sözcükleri.** *Yapıldı*: oyunda, yayında ve testi var. *Kısmen*: bir bölümü yapıldı, eksiği yazıyor. *Yapılmadı*: istendi, sırada. *Yapmıyoruz*: şimdilik bilerek dışarıda.

## İkinci inceleme, 24 Aralık

| Bulgu | Durum | Ne değişti | Nerede | Denetleyen test |
| --- | --- | --- | --- | --- |
| 1. Eski sekme yeni ilerlemeyi geri alıyor | Yapıldı | Eski pencerede ses gibi bir ayar değişince yalnızca o ayar yazılır. Oyunda olmayan pencere yeni ilerlemeyi kendiliğinden alır. Aynı oyuncu iki pencerede oynarsa oyun hangisinin kalacağını sorar ve kopya almayı sunar | [PR 13](https://github.com/burakata/number-line-railway/pull/13), [save.js](../src/save.js), [progress.js](../src/game/progress.js), [players.js](../src/game/players.js) | [players.js](../tests/browser/players.js) içinde "two windows" ile başlayanlar, [save.test.js](../tests/save.test.js) |
| 2. Rozet dokunuşu alıyor | Yapıldı | Netlify rozeti site ayarından kapatıldı. Kod değişmedi | Netlify ayarı | Otomatik testi yok. Canlı sayfada altı ekran boyutunda betikle ölçüldü |
| 3. Show me başka bir işlem anlatıyor | Yapıldı | Yanlıştan sonra aynı tür soru, başka sayılarla anlatılır. Haritadan açılan genel örnek aynı kaldı | [PR 14](https://github.com/burakata/number-line-railway/pull/14), [explain.js](../src/explain.js), [show-me.js](../src/game/show-me.js) | [mistakes.js](../tests/browser/mistakes.js) "Show me stays with the kind of question that was missed", [explain.test.js](../tests/explain.test.js) |
| 4. "Going well" hangi günleri sayıyor | Yapıldı | Konu yalnızca başarılı günleri sayar: ilk denemede hızlı doğru olan iki gün, hız bilinmiyorsa doğru olan üç gün | [PR 15](https://github.com/burakata/number-line-railway/pull/15), [memory.js](../src/memory.js), [15. karar](decisions/active.md) | [memory.test.js](../tests/memory.test.js) içinde "topics" ile başlayanlar |
| 5. Görsel sorular ekran okuyucuya kapalı | Kısmen | Saat, sayı doğrusu ve noktalar cevabı söylemeden sözcüklerle anlatılır. Kayalardaki işlemler de okunur. **Eksik:** gerçek bir ekran okuyucuyla denenmedi | [PR 16](https://github.com/burakata/number-line-railway/pull/16), [draw.js](../src/game/draw.js) | [draw.test.js](../tests/draw.test.js), [play.js](../tests/browser/play.js) "rocks: sums are read out in whole words" |

Aynı incelemedeki üç oyun önerisi:

| Öneri | Durum | Not |
| --- | --- | --- |
| Zorlanan oyuncuya da kısa oyun | Yapılmadı | Eşik hâlâ beş doğru ([coal.js](../src/coal.js)). Onaylı sırada |
| İstasyonun açılmasını görünür kılma | Kısmen | İstasyon kartı ve sonuç sayfası, ışığı yakmak için 10'da 8 gerektiğini söylüyor. Zorlanılan örneği göstermiyor, karışık setin istasyon açmadığını da baştan söylemiyor |
| Goods Yard | Yapılıyor | Kuralları ve örneği onaylandı, oyuna bağlanıyor |

## İlk inceleme, 23 Aralık

### Bulunan hatalar

| Bulgu | Durum | Ne değişti | Denetleyen test |
| --- | --- | --- | --- |
| 1. Soruya uymayan ipucu | Yapıldı | Her soru kendi ipucunu üretir. Year 3 ve 4'te yanlış, sorunun kendi sayılarıyla ve çoğu kez bir resimle açıklanır | [questions.test.js](../tests/questions.test.js) "tips", [explain.test.js](../tests/explain.test.js) "after a mistake" |
| 2. Günlük trenden çıkınca yanlışlar kayboluyor | Yapıldı | Tren aynı soruda, aynı sayıyla ve bekleyen tekrarlarla sürer | [today.js](../tests/browser/today.js) |
| 3. Maden gerçek hızı ölçmüyor | Yapıldı | Madendeki süre hız sayılmaz. Parlak taş üç doğru üst üste ya da düzeltilen bir yanlış için çıkar | [mine.js](../tests/browser/mine.js), [gems.test.js](../tests/gems.test.js) |
| 4. Saat sorularında üç kaya aynı | Yapıldı | Saat, para, nokta ve sayı doğrusu kayanın üstünde görünür | [play.js](../tests/browser/play.js) "clock: shown on each rock" |
| 5. Küçük ekranda Go görünmüyor | Yapıldı | Bütün cevap tuşları yedi ekran boyutunda sığar, en küçüğü 568 × 320 ve 320 × 568 | [play.js](../tests/browser/play.js) "every answer key fits" |
| Düğmeli cevap hızlı bilgi sayılıyor | Yapıldı | Saat artık elle yazılır. Dört seçenekten seçilen cevap hız kanıtı değildir | [memory.test.js](../tests/memory.test.js) |

### Öğretme

| Öneri | Durum | Not |
| --- | --- | --- |
| Yanlış cevabı küçük bir derse çevirmek | Yapıldı, Year 3 ve 4 | Yakın bir işlemden açıklanır (10 × 7, bir 7 eksik). Çocuğun ne düşündüğünü tahmin eden açıklamalar bilerek yok: tek cevaptan bilinemez ([18. karar](decisions/active.md)). Öteki yıllarda ipucu var, resimli açıklama yok |
| Matematiği tren dünyasına taşımak | Kısmen | Çarpma, bölme ve kesirler açıklamalarda vagonlarla çizilir. Çocuğun yükü kendisinin taşıdığı oyun Goods Yard ile gelecek |
| Learn, Practise, Master | Kısmen | Learn yerine 12 konuda üç adımlı "Show me" var. Aşamalar kilitli değil. Year 1, 2, 5 ve 6'da Show me yok |
| Öğrenmeyi günlere yayarak ölçmek | Yapıldı | Ayrı günler, ilk deneme ile ikinci deneme ayrı. Seviye yükselmesi bilerek hızlı kaldı |
| Aynı bilgiyi başka biçimde sormak | Yapıldı | 7 × 8 düzeltilince 56 ÷ 7 ya da 7 × □ olarak bir kez döner. Sözel problem yok |

### Eğlence

| Öneri | Durum | Not |
| --- | --- | --- |
| Harita | Kısmen | Seçilen yılın altı istasyonu gerçek ilerlemeyle görünür. 36 istasyonun tek ekranda olduğu bir dünya haritası yok |
| Tren süsleme | Yapılmadı | Taşlar harcanmadan, dört beş parça. Önce örnek ekran gösterilecek |
| Madene ikinci amaç | Kısmen | Aynı ziyarette yanlış yapılan soru kayalara geri döner. **Planda olan ama yapılmayan:** önceki günlerin yanlışlarını kayalara koymak. Yeni maden bölgeleri, müze ve taş görevleri şimdilik yok |
| Günün görevini sahnede göstermek | Yapılmadı | Teslim sahnesi onaylı sırada. Un tartma ve bilet satma gibi göreve özel sorular şimdilik yapılmıyor |
| Bonusu herkese vermek | Yapılmadı | Onaylı sırada. İki basit kural olacak: seti bitiren kısa oyun alır, doğru sayısı süreyi uzatır |

### Ekranlar

| Öneri | Durum | Not |
| --- | --- | --- |
| Sade ana ekran | Yapıldı | Harita ve altında dört seçenek. Beş süreli oyun tek kartta toplandı |
| Gereksiz tuşları kaldırmak | Yapıldı, değiştirilerek | Eksi, nokta ve iki nokta konuya göre görünür. Soruya göre gizlenseydi tuşun görünmesi cevabı ele verirdi |
| Sekiz soruda bir yolculuk anı | Yapılmadı | Şu an kısa bir yazı çıkıyor. Atlanabilir durak onaylı sırada |
| Haftalık özet | Yapıldı, değiştirilerek | Gün, soru, ilk denemede doğru, yeni öğrenilenler ve tek öneri. "+%7 gelişim" yok: sorular zorlaştıkça yüzde düşebilir |

### Teknik

| Öneri | Durum | Not |
| --- | --- | --- |
| Git, otomatik kontroller, tarayıcı testleri | Yapıldı | Herkese açık depo, her iş PR ile. Önizleme yayını yok |
| `game.js` dosyasını bölmek | Yapıldı | 18 parça, en uzunu 267 satır. Stiller ve tarayıcı testleri de bölündü. **Eksik:** iki sahne dosyası ([scene.js](../src/scene.js), [scene3d/index.js](../src/scene3d/index.js)) |
| Zengin soru modeli | Kısmen | Kullanılan kadar: ipucu, açıklama, ilişkili işlem. Kullanılmayan alan eklenmedi |
| Oyuncular, yedekleme, kayıt uyarısı | Yapıldı | Dört oyuncu, isim yerine resim, dosyaya kopya, kaydedilemeyince uyarı ([save.test.js](../tests/save.test.js)) |
| Grafik ayarları, 30 FPS, sonradan yükleme | Yapmıyoruz | Ayrıntı zaten kendiliğinden düşüyor. Gerçek tablette yavaş çıkarsa bakılacak |
| Önerilen yedi test | Yapıldı | Hepsinin karşılığı `tests/` altında var |
| Bridge Builder, Dispatcher, Ticket Office, Tycoon, Family Challenge | Yapmıyoruz | Önce Goods Yard |
| Find the Mistake | Yapmıyoruz | Küçük iş, sonra yeniden bakılacak |

## Kanıt

- `npm test`: 111 test geçti. `npm run test:browser`: 71 test GitHub'da geçti.
- `npm run verify -- --live`: yayındaki dosyalar depodakiyle aynı. Oyun 1280 × 800, 390 × 844 ve 568 × 320 boyutlarında 3D oynandı.
- Canlı sitede ayrıca iki inceleme adımı yinelendi: eski sekmede sesi değiştirmek bekleyen treni silmedi, yanlış yapılan 1/5 + 2/5'ten sonra Show me 2/7 + 3/7'yi anlattı.
- 4. ve 5. bulgunun düzeltmesi canlıda ayrıca denenmedi, testlerden geçti.
- İki tarayıcı testi yavaş bilgisayarda ya da belirli sorularda rastgele kırmızı oluyordu. Hata testlerdeydi, [PR 19](https://github.com/burakata/number-line-railway/pull/19) ile düzeldi.

## Bilinen sınırlar

- **Hiç denenmedi:** bir çocuk ya da öğretmen, gerçek telefon ve tablet, Safari, Firefox, gerçek ekran okuyucu.
- "Next question" düğmesi çift dokunmayı önlemek için ilk yarım saniyede basılmaz. Çok yavaş cihazda bu süre uzar ve ilk dokunuş boşa gidebilir.
- Dosyaya alınan kopya, yarım kalmış günlük trenin sorularını içermez.
- Eski kayıtlar hangi günün iyi geçtiğini söylemez. 15. karardaki kural bu günleri tahmin eder.
- Safari, site uzun süre açılmazsa kaydı silebilir. Bu yüzden kopya alma var, ama gerçek iPad'de denenmedi.

## Yeni inceleme için öneri

En yararlı bakış, testlerin göremediği yerlerdir. Öncelik sırasıyla:

1. **Kayıt.** İki pencerede, iki oyuncuyla, kopyayı geri yüklerken ilerleme kaybettirmeyi deneyin.
2. **Açıklamalar.** Year 3 ve 4'ün 12 konusunda bilerek yanlış yapın. Açıklama, resim ve Show me aynı soruyu anlatıyor mu, bir çocuk anlar mı?
3. **Dokunma.** Küçük ekranlarda gerçek işaretçiyle basın. Test yardımcısı cevapları düğmenin `click()` yöntemiyle verir, üstünü örten bir şeyi göremez.
4. **Veli sayfası.** Birkaç günlük kurgusal kayıtla "Going well", haftalık özet ve öneri birbiriyle çelişiyor mu?

Çalıştırmak için `index.html` dosyasını açmak yeterli. `?debug` test için `__run()` işlevini açar, `?flat` 3D yerine düz sahneyi gösterir. Bir konunun testleri: `node tests/browser/game.test.js mine`.

Yeni bulguları ayrı bir rapora yazın ve bu belgedeki satırla eşleştirin. Yalnızca kurgusal veri kullanın: depo herkese açık.
