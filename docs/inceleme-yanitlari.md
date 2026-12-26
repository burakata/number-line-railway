# Üç incelemeye yanıtlar

**24 Aralık 2026, Claude.** Bu belge [23 Aralık](ilk-oyun-incelemesi-2026-12-23.md) ve [24 Aralık](oyun-incelemesi-2026-12-24.md) incelemelerindeki ve [Goods Yard incelemesindeki](goods-yard-live-review-2026-12-24.md) her konu için ne yapıldığını, nerede olduğunu ve nasıl denetlenebileceğini söyler. Yeni bir inceleme buradan başlayabilir.

Raporlar yazıldıkları günün kaydıdır, içlerindeki puanlar ve bulgular değiştirilmedi.

## İncelenecek sürüm

- **Oyun:** https://number-line-railway.netlify.app, [`1ad244c`](https://github.com/burakata/number-line-railway/tree/online-2026-12-24-yard-fixes) (etiket `online-2026-12-24-yard-fixes`). Üç incelemenin düzeltmelerini ve Goods Yard'ı içerir. `main` dalında sonradan yalnızca notlar değişti.
- **Karşılaştırmak için:** ilk incelemenin sürümü [`2c059da`](https://github.com/burakata/number-line-railway/tree/2c059da), ikincinin sürümü [`d6e6413`](https://github.com/burakata/number-line-railway/tree/d6e6413), Goods Yard'dan önceki son sürüm [`f40f352`](https://github.com/burakata/number-line-railway/tree/online-2026-12-24-review-fixes), üçüncünün sürümü [`e21bd74`](https://github.com/burakata/number-line-railway/tree/online-2026-12-24-goods-yard).
- **İncelemelerden sonra eklenen:** [Goods Yard](#goods-yard). Üçüncü inceleme onu inceledi.

**Durum sözcükleri.** *Yapıldı*: oyunda, yayında ve testi var. *Kısmen*: bir bölümü yapıldı, eksiği yazıyor. *Yapılmadı*: istendi, sırada. *Yapmıyoruz*: şimdilik bilerek dışarıda.

## Henüz yayında değil, 25 Aralık

| Konu | Ne değişti | Nerede | Denetleyen test |
| --- | --- | --- | --- |
| Goods Yard cevabı kendisi yazıyordu, son adım kopyalamaktı | Çocuk cevabı yazılı işlemin altındaki kutulara yazar. Oyun yalnızca elle yapılanı gösterir: eldeki 1, üstü çizilen rakam, taşan sütun. Bir seviyenin ilk işlemi örnektir: sonuç gri dolar, çocuk üstüne yazar | [game/yard.js](../src/game/yard.js), [yard.js](../src/yard.js), [yard.css](../src/yard.css) | [yard.test.js](../tests/yard.test.js) "the worked example", [tests/browser/yard.js](../tests/browser/yard.js) "the child writes the answer" ve sonrakiler |

## Üçüncü inceleme, Goods Yard, 24 Aralık

[Raporun](goods-yard-live-review-2026-12-24.md) altı bulgusu da canlı sitede yinelendi ve gerçekti. Hepsi [PR 24](https://github.com/burakata/number-line-railway/pull/24) ile düzeldi. Her düzeltmenin, düzeltmeden önce kırmızı olan bir testi var. Mil, seviye sayısı ve ziyaret uzunluğu değişmedi.

| Bulgu | Durum | Ne değişti | Nerede | Denetleyen test |
| --- | --- | --- | --- | --- |
| 1. Aynı ipucunu yeniden okumak sonraki işlemi kolaylaştırıyor | Yapıldı | Bir yönerge bir işlemde bir kez sayılır. Dört kez basmak iki kez basmakla aynıdır. Adımı yapıp geri almak da yeniden saydırmaz. H tuşunu basılı tutmak bir kez sorar. Üç ayrı adımda tam yardım işlemi yine zor sayar | [yard.js](../src/yard.js), [game/yard.js](../src/game/yard.js) | [yard.test.js](../tests/yard.test.js) "help:" ile başlayanlar, [tests/browser/yard.js](../tests/browser/yard.js) "reading one hint again" |
| 2. Başka seviyenin işlemi yükselmeye sayılıyor | Yapıldı | İşlem 10 milini her zaman verir. Seviyeyi yalnızca kayıttaki seviyeyle aynıysa etkiler. Sonraki işlem güncel seviyeden gelir | [game/yard.js](../src/game/yard.js) | [tests/browser/yard.js](../tests/browser/yard.js) "a sum from another level", iki yönde |
| 3. Övgü doğru değil | Yapıldı | Yazı artık yalnızca "Harder sums come next." Kural aynı kaldı, onu olduğundan sıkı anlatan notlar düzeltildi | [game/yard.js](../src/game/yard.js), [20. karar](decisions/active.md) | [tests/browser/yard.js](../tests/browser/yard.js) "going up after a hint or a mistake" |
| 4. Undo sayıyı siliyor ama onayı tutuyor | Yapıldı | Erken verilen doğru cevap Undo'dan sonra kutuda kalır. Ardından yanlış sayı gönderilirse onay kalkar ve doğru sayı yeniden istenir. Mil bir kez verilir | [yard.js](../src/yard.js), [game/yard.js](../src/game/yard.js) | [yard.test.js](../tests/yard.test.js) ve [tests/browser/yard.js](../tests/browser/yard.js) "an early right answer" |
| 5. Kopya geri yüklenince ziyaret sayacı sürüyor | Yapıldı | Dosya bir oyuncunun kaydının yerine geçince o oyuncunun ziyareti biter: ilk nokta, yeni işlem, dosyadaki seviye ve mil. Haritaya bakmak, vazgeçmek ya da başka oyuncuyu geri yüklemek işlemi bozmaz | [copies.js](../src/game/copies.js), [game/yard.js](../src/game/yard.js) | [tests/browser/yard.js](../tests/browser/yard.js) "a copy put back", "a copy of another player" |
| 6. Veli bütün bir ziyareti göremeyebilir | Yapıldı | Kayıtlı alıştırması olmayan oyuncunun sayfası, Goods Yard'ın mil verdiğini ama burada görünmediğini ve sayfayı neyin doldurduğunu söyler. "Last played" yerine "Last recorded practice" yazar. Goods Yard konulara yine katılmaz | [grown-ups.js](../src/game/grown-ups.js), [copies.js](../src/game/copies.js), [players.css](../src/players.css) | [players.js](../tests/browser/players.js) "grown-ups: a player without recorded practice", "the players' pages fit" |

Kanıt: `npm test` 128, `npm run test:browser` 101 test. Hepsi hem GitHub'da hem bu bilgisayarda geçti. Yayından sonra `npm run verify -- --live yard` üç boyutta geçti ve altı durum canlı sitede gerçek fare ve klavyeyle yeniden oynandı, altısı da düzelmişti.

Raporun oyun önerileri (yazılı toplam dolmadan önce tahmin sormak, beşinci işlemden sonra teslim sahnesi) yapılmadı: önce bir çocuğun oynaması bekleniyor.

## İkinci inceleme, 24 Aralık

| Bulgu | Durum | Ne değişti | Nerede | Denetleyen test |
| --- | --- | --- | --- | --- |
| 1. Eski sekme yeni ilerlemeyi geri alıyor | Yapıldı | Eski pencerede ses gibi bir ayar değişince yalnızca o ayar yazılır. Oyunda olmayan pencere yeni ilerlemeyi kendiliğinden alır. Aynı oyuncu iki pencerede oynarsa oyun hangisinin kalacağını sorar ve kopya almayı sunar | [PR 13](https://github.com/burakata/number-line-railway/pull/13), [save.js](../src/save.js), [progress.js](../src/game/progress.js), [players.js](../src/game/players.js) | [players.js](../tests/browser/players.js) içinde "two windows" ile başlayanlar, [save.test.js](../tests/save.test.js) |
| 2. Rozet dokunuşu alıyor | Yapıldı | Netlify rozeti site ayarından kapatıldı. Kod değişmedi | Netlify ayarı | Otomatik testi yok. Canlı sayfada altı ekran boyutunda betikle ölçüldü |
| 3. Show me başka bir işlem anlatıyor | Yapıldı | Yanlıştan sonra aynı tür soru, başka sayılarla anlatılır. Haritadan açılan genel örnek aynı kaldı | [PR 14](https://github.com/burakata/number-line-railway/pull/14), [explain.js](../src/explain.js), [show-me.js](../src/game/show-me.js) | [mistakes.js](../tests/browser/mistakes.js) "Show me stays with the kind of question that was missed", [explain.test.js](../tests/explain.test.js) |
| 4. "Going well" hangi günleri sayıyor | Yapıldı | Konu yalnızca başarılı günleri sayar: ilk denemede hızlı doğru olan iki gün, hız bilinmiyorsa doğru olan üç gün | [PR 15](https://github.com/burakata/number-line-railway/pull/15), [memory.js](../src/memory.js), [15. karar](decisions/active.md) | [memory.test.js](../tests/memory.test.js) içinde "topics" ile başlayanlar |
| 5. Görsel sorular ekran okuyucuya kapalı | Kısmen | Saat, sayı doğrusu ve noktalar cevabı söylemeden sözcüklerle anlatılır. Kaya seçilince işlemi de okunur. **Eksik:** gerçek bir ekran okuyucuyla denenmedi | [PR 16](https://github.com/burakata/number-line-railway/pull/16), [draw.js](../src/game/draw.js) | [draw.test.js](../tests/draw.test.js), [play.js](../tests/browser/play.js) "rocks: sums are read out in whole words" |

Aynı incelemedeki üç oyun önerisi:

| Öneri | Durum | Not |
| --- | --- | --- |
| Zorlanan oyuncuya da kısa oyun | Yapılmadı | Eşik hâlâ beş doğru ([coal.js](../src/coal.js)). Onaylı sırada |
| İstasyonun açılmasını görünür kılma | Kısmen | İstasyon kartı ve sonuç sayfası, ışığı yakmak için 10'da 8 gerektiğini söylüyor. Zorlanılan örneği göstermiyor, karışık setin istasyon açmadığını da baştan söylemiyor |
| Goods Yard | Yapıldı | Tek görev yerine kolaydan zora giden altı seviye. Eldesiz işlemlerle başlar, 47 + 36 gibi eldeli toplama üç temiz işlemden sonra gelir. Ayrıntı [aşağıda](#goods-yard) |

## İlk inceleme, 23 Aralık

### Bulunan hatalar

| Bulgu | Durum | Ne değişti | Denetleyen test |
| --- | --- | --- | --- |
| 1. Soruya uymayan ipucu | Yapıldı | Her soru kendi ipucunu üretir. Year 3 ve 4'te yanlış, sorunun kendi sayılarıyla ve çoğu kez bir resimle açıklanır | [questions.test.js](../tests/questions.test.js) "tips", [explain.test.js](../tests/explain.test.js) "after a mistake" |
| 2. Günlük trenden çıkınca yanlışlar kayboluyor | Yapıldı | Tren aynı soruda, aynı sayıyla ve bekleyen tekrarlarla sürer | [today.js](../tests/browser/today.js) |
| 3. Maden gerçek hızı ölçmüyor | Yapıldı | Madendeki süre hız sayılmaz. Parlak taş üç doğru üst üste ya da düzeltilen bir yanlış için çıkar | [mine.js](../tests/browser/mine.js), [gems.test.js](../tests/gems.test.js) |
| 4. Saat sorularında üç kaya aynı | Yapıldı | Saat, para, nokta ve sayı doğrusu kayanın üstünde görünüyor. Yayında olmayan yeni sürümde kaya taşını ve zorluğunu gösterir, soru seçince gelir ([bölümü](#madende-önce-taş-sonra-soru)) | [mine.js](../tests/browser/mine.js) "a rock tells its stone", [play.js](../tests/browser/play.js) "clock: read out once" |
| 5. Küçük ekranda Go görünmüyor | Yapıldı | Bütün cevap tuşları yedi ekran boyutunda sığar, en küçüğü 568 × 320 ve 320 × 568 | [play.js](../tests/browser/play.js) "every answer key fits" |
| Düğmeli cevap hızlı bilgi sayılıyor | Yapıldı | Saat artık elle yazılır. Dört seçenekten seçilen cevap hız kanıtı değildir | [memory.test.js](../tests/memory.test.js) |

### Öğretme

| Öneri | Durum | Not |
| --- | --- | --- |
| Yanlış cevabı küçük bir derse çevirmek | Yapıldı, Year 3 ve 4 | Yakın bir işlemden açıklanır (10 × 7, bir 7 eksik). Çocuğun ne düşündüğünü tahmin eden açıklamalar bilerek yok: tek cevaptan bilinemez ([18. karar](decisions/active.md)). Öteki yıllarda ipucu var, resimli açıklama yok |
| Matematiği tren dünyasına taşımak | Kısmen | Çarpma, bölme ve kesirler açıklamalarda vagonlarla çizilir. Toplama ve çıkarmada çocuk yükü Goods Yard'da kendisi taşır. Bölme, kesir ve saat için böyle bir oyun yok |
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
| `game.js` dosyasını bölmek | Yapıldı | Tek dosya 18 parçaya ayrıldı. Bugün `src/game/` içinde 23 dosya var, en uzunu 288 satır. Stiller ve tarayıcı testleri de bölündü. **Eksik:** iki sahne dosyası ([scene.js](../src/scene.js), [scene3d/index.js](../src/scene3d/index.js)) |
| Zengin soru modeli | Kısmen | Kullanılan kadar: ipucu, açıklama, ilişkili işlem. Kullanılmayan alan eklenmedi |
| Oyuncular, yedekleme, kayıt uyarısı | Yapıldı | Dört oyuncu, isim yerine resim, dosyaya kopya, kaydedilemeyince uyarı ([save.test.js](../tests/save.test.js)) |
| Grafik ayarları, 30 FPS, sonradan yükleme | Yapmıyoruz | Ayrıntı zaten kendiliğinden düşüyor. Gerçek tablette yavaş çıkarsa bakılacak |
| Önerilen yedi test | Yapıldı | Hepsinin karşılığı `tests/` altında var |
| Bridge Builder, Dispatcher, Ticket Office, Tycoon, Family Challenge | Yapmıyoruz | Önce Goods Yard'ın bir çocukla denenmesi |
| Find the Mistake | Yapmıyoruz | Küçük iş, sonra yeniden bakılacak |

<a id="goods-yard"></a>
## Yeni: Goods Yard

İki inceleme de önermişti. 24 Aralık'ta [PR 21](https://github.com/burakata/number-line-railway/pull/21) ile eklendi ve yayında. Onaylanan biçimi [20. kararda](decisions/active.md).

**Ne yapıyor.** Çocuk alt alta toplama ve çıkarmayı kasa (1), palet (10) ve vagon (100) taşıyarak yapar. On kasayı palete kendisi çevirir, gerekince paleti kendisi açar. Yazılı işlem yanında çocuğun yaptığını gösterir, cevabı çocuk yazar. Süre yok.

| Kural | Ayrıntı |
| --- | --- |
| Nerede | Year 2, 3 ve 4'ün ana ekranında dördüncü kart |
| Ziyaret | 5 işlem. Haritaya her an dönülür. Yarım işlem oyun açık kaldıkça bekler, sayfa yenilenince beklemez |
| Seviye | 3 temiz işlem zorlaştırır, üst üste 2 çok zorlanılan işlem kolaylaştırır. Temiz: yanlış cevap yok ve ipucunun ne yapılacağını söyleyen ikinci adımı açılmadı. Arada biraz yardım almak ya da bir yanlış yapmak birikeni silmez, yani üçünün üst üste olması gerekmez. Çok zorlanılan bir işlem sayımı baştan başlatır. Sınıfa göre değil, oyuncuya göre saklanır |
| Mil | Biten her işlem 10 mil, yardım alınsa da |
| Yanlış cevap | Yazılan sayının kaç palet ve kasa edeceği, sahadaki yükle yan yana söylenir |
| Bilerek yok | İstasyon ışığı yakmaz ve veli sayfasındaki konulara katılmaz. Alıştırması olmayan oyuncunun sayfası bunu söyler |

**Nerede.** Kurallar [yard.js](../src/yard.js), ekran [game/yard.js](../src/game/yard.js) ve [yard-art.js](../src/game/yard-art.js), görünüm [yard.css](../src/yard.css), kayıt [save.js](../src/save.js).

**Denetleyen testler.** [yard.test.js](../tests/yard.test.js) kurallar, [tests/browser/yard.js](../tests/browser/yard.js) dokunma, sürükleme, klavye, mil, seviye, oyuncular ve ekrana sığma, [save.test.js](../tests/save.test.js) kayıt.

**Açık sorular.** Yazılı işlemin alt satırı da kendiliğinden doluyor: çocuk düşünmeden oradan mı kopyalıyor? 320 × 568 ekranda her şey sığıyor ama yazılar küçük. Beş işlemlik ziyaret denenmiş bir sayı değil.

## Madende önce taş, sonra soru

25 Aralık'ta yapıldı, **henüz yayında değil**. Onaylanan biçimi [14. kararda](decisions/active.md).

- Kaya artık sorusunu göstermez. Taşı, adı ve zorluğu (bir, iki ya da üç kazma) görünür. Soru kaya seçilince gelir.
- Yanlış yapılan kaya hemen koyu çatlar. O soru iki seçim sonra geri gelince çatlaklar parlar ve kartta "Glowing rock" yazar, aynı anda en çok bir tane. Düzeltilince taş parlak çıkar. Yanlış cevap bir şey götürmez.
- Büyük kaya her zaman konunun en zor sorusunu sorar. İki konuda (Three-digit numbers, Make 100) sıra yanlıştı, yedi konuda en zor sorular arasına kolay olanlar karışıyordu, Year 3 ve 4'ün beş tablo konusunda da 2 ve 10 katları (□ × 7 = 14). Aşamalar öteki oyunlarda da kullanılır, orada da değişti. Kayıtlı ilerleme geçerli kalır.
- Madendeki süre hâlâ hız sayılmaz.

**Nerede.** [gems.js](../src/gems.js) kurallar, [memory.js](../src/memory.js) `missed`, [questions.js](../src/questions.js) aşamalar, [game/board.js](../src/game/board.js) kart, [scene3d/mine.js](../src/scene3d/mine.js) çatlaklar.

**Denetleyen testler.** [gems.test.js](../tests/gems.test.js), [memory.test.js](../tests/memory.test.js) "old mistakes for a visit", [questions.test.js](../tests/questions.test.js) "stages", [tests/browser/mine.js](../tests/browser/mine.js).

## Kanıt

Üçüncü incelemenin düzeltmelerinin kanıtı [kendi bölümünde](#üçüncü-inceleme-goods-yard-24-aralık). Aşağıdakiler ondan önceki yayında (`e21bd74`) yapıldı.

- `npm test`: 125 test geçti. `npm run test:browser`: 94 test hem GitHub'da hem bu bilgisayarda geçti.
- `npm run verify -- --live yard`: yayındaki dosyalar depodakiyle aynı. Harita, günün treni ve Goods Yard 1280 × 800, 390 × 844 ve 568 × 320 boyutlarında 3D oynandı.
- İki inceleme adımı bu sürümde canlıda yinelendi: eski sekmede sesi değiştirmek bekleyen treni silmedi, yanlış yapılan 4/11 + 2/11'den sonra Show me 2/7 + 3/7'yi anlattı.
- 4. bulgunun örneği canlı sitenin kendi koduyla yinelendi: ilk gün bir yanlış, ikinci gün dokuz hızlı doğru konuyu artık "Going well" yapmıyor, üçüncü gündeki hızlı doğru yapıyor.
- 5. bulgu için canlıda 08.05 saatinin etiketi okundu: "A clock. The short hand is just past 8. The long hand points to 1".
- Goods Yard canlıda gerçek fare tıklamalarıyla 568 × 320 boyutunda beş işlem oynandı: 50 mil verdi, tuşların üstü açıktı, hata çıkmadı. Bir pencerede Goods Yard oynamak, ötekinde bekleyen günün trenini silmedi. Kart yalnızca Year 2, 3 ve 4'te görünüyor.
- Goods Yard yayından ve miller eklenmeden önce 1280 × 800, 390 × 844 ve 320 × 568 boyutlarında da aynı biçimde oynandı.
- İki tarayıcı testi yavaş bilgisayarda ya da belirli sorularda rastgele kırmızı oluyordu. Hata testlerdeydi, [PR 19](https://github.com/burakata/number-line-railway/pull/19) ile düzeldi.

## Bilinen sınırlar

- **Hiç denenmedi:** bir çocuk ya da öğretmen, gerçek telefon ve tablet, Safari, Firefox, gerçek ekran okuyucu.
- "Clear all progress" Goods Yard'ın beş noktasını sayfa yenilenene kadar silmez. Bir kopya geri konunca ikinci açık pencere de eski sırasını korur. İkisi de mili etkilemez.
- "Next question" düğmesi çift dokunmayı önlemek için ilk yarım saniyede basılmaz. Çok yavaş cihazda bu süre uzar ve ilk dokunuş boşa gidebilir.
- Dosyaya alınan kopya, yarım kalmış günlük trenin sorularını içermez.
- Eski kayıtlar hangi günün iyi geçtiğini söylemez. 15. karardaki kural bu günleri tahmin eder.
- Safari, site uzun süre açılmazsa kaydı silebilir. Bu yüzden kopya alma var, ama gerçek iPad'de denenmedi.

## Yeni inceleme için öneri

En yararlı bakış, testlerin göremediği yerlerdir. Öncelik sırasıyla:

1. **Goods Yard.** Üçüncü incelemenin altı düzeltmesini yeniden deneyin. Eldeli işlemlere ulaşmak için önce üç işlemi yardımsız ve yanlışsız bitirin. Sonra 47 + 36 gibi işlemleri bilerek yanlış sırada yapın. Oyun nedenini anlaşılır söylüyor mu, ipucu fazla mı yardım ediyor, seviyeler doğru zamanda mı değişiyor?
2. **Kayıt.** İki pencerede, iki oyuncuyla, kopyayı geri yüklerken ilerleme kaybettirmeyi deneyin.
3. **Açıklamalar.** Year 3 ve 4'ün 12 konusunda bilerek yanlış yapın. Açıklama, resim ve Show me aynı soruyu anlatıyor mu, bir çocuk anlar mı?
4. **Dokunma.** Küçük ekranlarda gerçek işaretçiyle basın. Test yardımcısı cevapları düğmenin `click()` yöntemiyle verir, üstünü örten bir şeyi göremez.
5. **Veli sayfası.** Birkaç günlük kurgusal kayıtla "Going well", haftalık özet ve öneri birbiriyle çelişiyor mu?

Çalıştırmak için `index.html` dosyasını açmak yeterli. `?debug` test için `__run()` ve `__yard()` işlevlerini açar, `?flat` 3D yerine düz sahneyi gösterir. Bir konunun testleri: `node tests/browser/game.test.js mine`.

Yeni bulguları ayrı bir rapora yazın ve bu belgedeki satırla eşleştirin. Yalnızca kurgusal veri kullanın: depo herkese açık.
