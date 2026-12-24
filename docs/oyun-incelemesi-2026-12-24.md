# Number Line Railway · İkinci oyun incelemesi

**24 Aralık 2026** · [İncelenen sürüm](https://github.com/burakata/number-line-railway/tree/d6e64132317212f70191fe94647148c6cc7a2dd3) · [Canlı oyun](https://number-line-railway.netlify.app/) · [Önceki incelemenin planı](review-plan.md) · [İki incelemeye yanıtlar](inceleme-yanitlari.md)

**İlk iş, çocuğun kaldığı yeri ve cevap verebilmesini korumak.** Eski bir sekmede sesi değiştirmek, diğer sekmede kaydedilmiş günlük seferi geri alabiliyor. Küçük yatay ekranda ise Go düğmesinin ortasına dokununca dokunuşu Netlify rozeti alıyor. Bu ikisinin ardından en değerli değişiklik, Show me örneğini çocuğun takıldığı işlemle eşleştirmek.

Bu belge geliştiricinin güncelleyebileceği bir inceleme kaydıdır. Öncelikler öneridir. [Alınmış kararlar](decisions/active.md) ayrıca tutuluyor. Bir madde kapandığında son sütuna PR bağlantısını, doğrulanan sürümü ve test sonucunu ekleyin. Yerel doğrulamayı ve canlı doğrulamayı ayrı yazın.

| Sıra | İş | Kanıt | Durum ve doğrulama |
| --- | --- | --- | --- |
| 1 | [Eski sekmenin kaydı geri almasını önle](#kayit) | Canlı oyun ve yerel kayıt motoru | Düzeltildi: [PR 13](https://github.com/burakata/number-line-railway/pull/13), `a7c6e33`. Yerelde doğrulandı: inceleme adımlarını izleyen test `main` üzerinde aynı hatayı verdi, bu dalda geçti. 24 Aralık 2026 günü yayına alındı ve canlı sitede aynı adımlarla doğrulandı |
| 2 | [Dokunuşları oyun düğmelerine ulaştır](#dokunus) | Canlı 3D görüntüler ve hedef ölçümü | Kapandı: Netlify rozeti 24 Aralık 2026'da kapatıldı. Canlı sayfada altı ekran boyunda hiçbir düğmenin üstünü örtmüyor. Kod değişmedi |
| 3 | [Show me dersini işlemle eşleştir](#ders) | Canlı kesir sorusu | Düzeltildi: [PR 14](https://github.com/burakata/number-line-railway/pull/14), `07002f7`. Yerelde doğrulandı: toplama ve miktarın kesri ayrı ayrı denendi, 12 konunun her soru türünün kendi örneği var. 24 Aralık 2026 günü yayına alındı ve canlı sitede aynı adımlarla doğrulandı |
| 4 | [Veli raporunda hangi günlerin sayıldığını netleştir](#rapor) | Yerel veri simülasyonu | Düzeltildi: [PR 15](https://github.com/burakata/number-line-railway/pull/15), `0fdd83f`. Kural onaylandı: konu da yalnızca başarılı günleri sayıyor. Yerelde bu belgedeki örnek ve istenen üç durumla doğrulandı. 24 Aralık 2026 günü yayına alındı |
| 5 | [Görsel soruların ipuçlarını sesli erişime aç](#erisim) | Kod incelemesi | Düzeltildi: [PR 16](https://github.com/burakata/number-line-railway/pull/16). Yerelde doğrulandı: 720 saatin ve sayı doğrularının cevabı yalnızca etiketten bulunabiliyor, hiçbir etiket cevabı söylemiyor. Gerçek bir ekran okuyucuyla denenmedi. 24 Aralık 2026 günü yayına alındı |

## Önceki incelemeden bu yana

| Önceki sorun veya öneri | Bu sürümde gördüğüm sonuç |
| --- | --- |
| Yanlış ipucu | Kesir toplamada eş parçalar, payların toplamı ve değişmeyen payda doğru açıklanıyor. Madende 4 × 12 için iki kez ikiye katlama, 12 kasalık dört vagonla gösterildi. |
| Günlük trende çıkıştan sonra kaybolan yanlış | Aynı sınıfta çıkıp dönünce üçüncü soru korunuyor. İlk yanlış dördüncü soruda dönüyor. [23/24 senaryosu](../tests/browser/today.js) yanlış listesini ve hatalı “No mistakes” mesajının çıkmadığını da denetliyor. İki sekme ayrı bir sorun. |
| Madende haksız hız puanı | [Yanıt kaydı](../src/game/run.js) madendeki süreyi hız kanıtı olarak kullanmıyor. Parlak taş için üç doğru üst üste veya bir yanlışı düzeltme kuralı var. Kayayı seçmeden düşünmek serbest kalmış. |
| Saatlerde üç aynı seçenek | Canlı madende üç ayrı saat yüzü göründü. Çocuk zamanı kendisi yazıyor. Clear the Line seçenekli kalıyor. |
| Küçük ekran | Tuşlar 568 × 320 içine sığıyor. Canlı sitede üstlerine gelen rozet hâlâ girişe engel oluyor. |
| Menü ve ilerleme | Altı istasyonlu harita, günlük sefer ve üç oyun kartı ilk kararı sadeleştiriyor. Masaüstünde yatay, telefonda dikey hat aynı istasyon sırasını koruyor. |
| Ortak cihaz ve altyapı | Aynı tarayıcıda dört oyuncu resimle ayrılabiliyor. İki oyuncuyu tek dosyadan geri yükleme, bozuk dosyayı reddetme ve tarayıcı kaydedemediğinde kopya alma testleri geçti. [Kayıt](../src/save.js), [haftalık özet](../src/memory.js) ve [oyuncu testleri](../tests/browser/players.js) ayrı dosyalarda. |

<a id="kayit"></a>
## 1. Eski sekme yeni ilerlemeyi geri alıyor

**Tekrar üretme.** Boş bir test profilinde aynı oyuncuyla oyunu A ve B sekmelerinde açın. B açılış ekranında beklesin. A'da Today's train'in ilk sorusunu yanıtlayın, ikinci soruda çıkın. Harita ikinci soruyu beklediğini söylüyor. B'de yalnızca sesi değiştirin. A'yı yenileyip haritaya dönün.

**Gözlem.** Canlı oyunda tamamlanmış soru sayısı 1'den 0'a düştü. Devam mesajı yerini yeni bir 24 soruluk sefere bıraktı. Ayrı bir bellek içi denemede iki kayıt okuyucusu aynı başlangıçtan yola çıktı. A'nın kaydettiği 100 mil, B'nin eski kopyayı yazmasından sonra 0 oldu. İki yazma da başarılı döndü.

**Nedeni ve öneri.** [Ses düğmesi](../src/game/dialogs.js) tüm oyuncu kaydını yazıyor. [store](../src/save.js) oyuncunun varlığını kontrol ediyor. Dosyadan geri yüklemedeki değişiklik kontrolü normal kayıtta yok. Her oyuncu için son okunan sürümü takip edin. Eski görünümden yazmadan önce değişikliği algılayın. Sadece ses değiştiyse bu alanı güncel kayda uygulayın. İki ayrı sefer çakışırsa sessizce birini seçmeyin. Kaydedilmemiş ilerleme için mevcut kopya alma yolunu sunun.

**Kapanış testi.** Aynı tarayıcı bağlamında iki sayfa açın. Yukarıdaki adımlardan sonra ikinci soru, puan ve bekleyen tekrarlar korunmalı. Farklı iki oyuncunun ayrı sekmelerde oynaması gereksiz bir uyarı üretmemeli. Geri yükleme sonrasında açık kalan eski sekmeyi de deneyin.

<a id="dokunus"></a>
## 2. Düğme ekranda olsa bile dokunuşu rozet alabiliyor

Canlı sayfada düğme merkezindeki en üst öğeyi ölçtüm. Koordinatlar sol üst köşeden itibaren CSS pikselidir. Bunlar tek bir ölçümün sonucu, testte sabit konum olarak kullanılmamalı.

| Ekran | Düğme | Merkez (x, y) | Dokunuşu alan |
| --- | --- | --- | --- |
| 1280 × 800 | Grown-ups | 1185, 772 | Netlify çerçevesi |
| 768 × 1024 | Grown-ups | 693, 996 | Netlify çerçevesi |
| 390 × 844 | Grown-ups | 251, 822 | Netlify çerçevesi |
| 568 × 320 | Grown-ups | 213, 24 | Oyun düğmesi |
| 568 × 320 | Fast games | 423, 295 | Netlify çerçevesi |
| 568 × 320 | Practice → Go | 447, 288 | Netlify çerçevesi |

568 × 320 maden görüntüsünde rozet ayrıca Show me yazısını örtüyor. [Tarayıcı yardımcısı](../tests/browser/open.js) cevabı doğrudan düğmenin `click()` metoduyla gönderiyor. Bu nedenle [canlı sürüm kontrolü](../scripts/verify.js) geçerken oyuncunun dokunuşu başka öğeye gidebiliyor.

**Öneri.** Yayın ayarları izin veriyorsa rozetin kapatılmasını değerlendirin. Rozet kalacaksa oyun kontrollerine ayrı yer ayırın. Yatay ekranda Grown-ups bağlantısının üst sıraya taşınması işe yaramış. Özellikle Go, Fast games ve Show me için alt sağ köşeyi boş bırakın.

**Kapanış testi.** Canlı sayfada rozet yüklendikten sonra düğmenin güncel sınırlarından merkezini bulun. `button.contains(document.elementFromPoint(x, y))` doğru olmalı. Ardından gerçek işaretçi girdisiyle Go'ya basıp yalnızca bir cevabın işlendiğini ve diğer düğmelerin doğru ekranı açtığını doğrulayın. Merkez başka bir siteye aitse tıklamadan testi durdurun.

<a id="ders"></a>
## 3. Show me yanlışın ardından konuyu değiştiriyor

**Tekrar üretme.** Year 3 → Fractions → Practise. Beşinci soruda paydaları eşit iki kesrin toplamını yanlış yanıtlayın. Düzeltmeyi okuyup Show me'ye dokunun.

Canlı denemede **5/9 + 1/9** için 7/9 girdim. Oyun 6/9'u gösterdi. Vagonda beş yeşil ve bir sarı bölme vardı. Açıklama paydanın neden 9 kaldığını gösteriyordu. Ardından Show me, **20'nin 3/4'ünü** bulmayı anlattı. İki anlatım kendi içinde doğru. İkinci anlatım, çocuğun az önce takıldığı toplama işlemini bırakıyor.

[Ders seçimi](../src/game/show-me.js) yalnızca istasyon numarasını alıyor. [Kesir dersi](../src/explain.js) istasyonun bütün soru türleri için aynı. Haritadan açılan genel örnek kalabilir. Bir yanlışın ardından açıldığında sorunun işlem türünü de iletin.

**Örnek akış.** Dokuz eş bölme gösterin. Önce beşini, ardından birini daha renklendirin. Çocuktan boyalı bölmeleri saymasını isteyin. Sonra aynı fikirle yeni bir işlem verin, örneğin 2/7 + 3/7. İlk yardımın ardından çözülen örneği bağımsız hız başarısı saymayın.

**Kapanış testi.** Toplama ve bir miktarın kesrini bulma sorularından ayrı ayrı Show me'yi açın. Örnekler ilgili işlemde kalmalı. Carry on ile dönüldüğünde tur ve puan korunmalı. [Yanlış cevap testlerine](../tests/browser/mistakes.js) iki yolu ekleyin.

<a id="rapor"></a>
## 4. Veliye “Going well” demek için hangi iki gün sayılıyor?

[Ölçüm kararı](decisions/active.md) iki farklı günde hızlı doğru yanıtı esas alıyor. [Hafıza kodunda](../src/memory.js) tek işlem için başarılı günler, konu içinse oynanan günler sayılıyor. Bu fark, hızın yalnızca bir gün gözlendiği bir konuya olumlu etiket verebiliyor.

**Yerel örnek.** Aynı 7 × 8 işlemini ilk gün bir kez yanlış, ikinci gün dokuz kez hızlı doğru olarak `Memory.record` ile kaydettim. Hepsi ayrı ilk denemelerdi. Bu, soru dağıtıcısının üreteceği tipik bir turu temsil etmiyor. Amaç gün hesabını tek değişkenle sınamaktı.

| Gösterge | Sonuç |
| --- | --- |
| 7 × 8 hücresi | Getting there |
| 3, 4 ve 8 çarpım tabloları konusu | Going well |
| Haftalık öneri | 7 × 8 için farklı iki günde hızlı doğru henüz yok |

**Öneri.** Bir konu birçok işlemi içerir ve tek bir işlemden farklı değerlendirilebilir. Ancak birinci gündeki tek yanlış, ikinci bir başarı günü yerine geçmemeli. Konu düzeyinde de gerçekten başarı görülen günleri sayın. Hızı ölçülmeyen maden yanıtlarını ve yalnızca seçenekle cevaplanan konuları ayrı değerlendirin. Eski kayıtlarda bilinmeyen günleri başarılı varsaymanın etkisini ayrıca kontrol edin.

**Kapanış testi.** [Hafıza testlerinde](../tests/memory.test.js) bu örneği, ertesi gün bir hızlı doğruyu, yalnızca madende oynanan günleri ve yalnızca düğmeyle yanıtlanan konuları ayrı sınayın. Her durumda haftalık öneriyle konu etiketinin birlikte nasıl okunacağı açık olmalı.

<a id="erisim"></a>
## 5. Görsel sorularda cevap için gereken bilgiyi erişilebilir yapın

[Çizim kodunda](../src/game/draw.js) saat için “An analogue clock”, sayı doğrusu için “A number line with an arrow” etiketi kullanılıyor. Bu ifadeler akrep ve yelkovanın yerini veya okun hangi çizgide olduğunu aktarmıyor. Para sorusunun madeni paraları tek tek sayan etiketi daha yararlı bir örnek.

**Öneri.** Örneğin 08.05 için “The short hand is just past 8. The long hand points to 1.” bilgisini verin. Sayı doğrusunda başlangıç değeri, adım ve okun işaret ettiği aralık anlatılabilir.

**Kapanış testi.** Bir ekran okuyucuyla üç farklı saati ve iki sayı doğrusunu ekrana bakmadan çözün. Madendeki üç seçeneğin de birbirinden ayırt edilebildiğini ve doğru cevabın doğrudan okunmadığını doğrulayın.

## Bir sonraki oyun denemesi

Haritada istasyonun açılması uzun vadeli hedefi, madende kayayı seçmek de anlık kararı görünür kılıyor. Bu iki güçlü yönü koruyun. Aşağıdaki fikirleri tek tek deneyin. Her satır ayrı bir ürün önerisidir.

| Deneme | En küçük değişiklik | Ne gözlemlenmeli? |
| --- | --- | --- |
| Zorlanan oyuncuya da kısa bir oyun | Önce sadece 10 soruluk Practice turunu bitirenlere kısa bir Coal Run verin. Beş ve üzeri doğru için mevcut süreler kalsın. [Bugünkü eşik](../src/coal.js) beş doğru. | 4/10 sonrasında çocuk yeniden deniyor mu? Bonusa yetişmek için rastgele cevap verme artıyor mu? |
| İstasyonun açılmasını görünür kılma | Tek istasyonda 7/10 alan çocuğa bir sonraki sette 8/10 hedefini ve zorlandığı bir örneği gösterin. Karışık sette istasyon açılmayacağını baştan belirtin. | Çocuk bir sonraki adımını yardımsız tarif edebiliyor mu? |
| Yük istasyonunda matematik | Goods Yard için önce tek görev deneyin. 47 ve 36 kasayı birleştirin. Çocuk 13 tek kasadan 10'unu bir palete dönüştürsün. Sonuç sekiz palet ve üç kasa. | Ardından ekransız 38 + 25 sorusunda yeni onluğun nereden geldiğini açıklayabiliyor mu? |

### İlk çocuk oturumu için 10 dakikalık gözlem

1. **İlk 2 dakika.** 7–9 yaşındaki oyuncuya haritayı açın. İlk dokunduğu yeri ve ne olmasını beklediğini gözlemleyin. Yönlendirmeyin.
2. **Sonraki 5 dakika.** Bir kesir sorusunda takılırsa açıklama ve Show me ile ne yaptığını izleyin. Bir sonraki benzer soruda kullandığı yöntemi kendi sözleriyle anlatmasını isteyin.
3. **Son 3 dakika.** Seçimi oyuncuya bırakın. Yeni taş, yeni istasyon veya önceki bir yanlışı düzeltme hedeflerinden hangisini seçtiğini ve nedenini sorun.
4. **Ertesi gün.** Aynı fikri farklı sayılarla kâğıtta sorun. İpucusuz çözümü, yardım gerektiren adımı ve oyuna kendiliğinden dönüp dönmediğini ayrı değerlendirin.

Tek oturum öğrenme etkisini kanıtlamaz. İlk karar için en yararlı gözlem, çocuğun bir sonraki benzer soruyu nasıl çözdüğüdür. Kişisel gözlemleri ve oyuncu kayıtlarını herkese açık depoya koymayın.

## Doğrulama kapsamı

- **Canlı.** `npm run verify -- --live mine` dosya karşılaştırmasını ve 1280 × 800, 390 × 844, 568 × 320 boyutlarındaki 3D oyun akışlarını geçti. Günlük tren, madende doğru ve yanlış yanıtlar, çıkış ve seferin beklemesi kontrol edildi. Üç görüntü dizisi de incelendi. İlk denemedeki sayfa yükleme zaman aşımı ayrı çalıştırmada tekrarlanmadı.
- **Ek canlı denemeler.** Boş tarayıcı profilleri ve düz sahneyle iki sekme, dokunma hedefleri, kesirlerde Show me ve madendeki üç saat sınandı. Kayıt kaybı ve düğme engeli yukarıdaki adımlarla gözlendi. Canlı ayarlar değiştirilmedi.
- **Yerel.** 91 birim testi ve 56 tarayıcı testi geçti. İlk tarayıcı denemesinde iki zaman aşımı ve üç iptal edilen indirme vardı. Son çalıştırmada [test yürütücüsünün](../tests/browser/game.test.js) eşzamanlılığı yalnızca bellekte 5'ten 1'e indirildi. Kontroller ve süre sınırları aynı kaldı. Tüm tarayıcı testleri sırayla yaklaşık 8 dakika 43 saniyede tamamlandı. Kayıt çakışması ve iki günlük konu değerlendirmesi ayrıca kurgusal verilerle sınandı.
- **Sınırlar.** Ekran ölçüleri tarayıcıda canlandırıldı. Fiziksel telefon, okul tableti, Safari, Firefox, ekran okuyucu, ses ve çocuklarla kullanım bu turda denenmedi. Görsel anlatımların öğrenme üzerindeki etkisi henüz ölçülmedi.

## Benim değerlendirmem

İlk sütundaki puanlar [23 Aralık raporundan](ilk-oyun-incelemesi-2026-12-23.md) geliyor. İkinci sütunu 24 Aralık incelemesinin bulgularına göre sonradan puanladım. Bunlar kişisel ürün değerlendirmelerim. Çocuklarla öğrenme veya kullanılabilirlik araştırması yapılmadı.

| Alan | 23 Aralık | 24 Aralık | Fark | Puanın gerekçesi |
| --- | ---: | ---: | ---: | --- |
| Görsel tasarım ve atmosfer | 9/10 | 9/10 | 0 | Harita, tren dünyasının görsel dilini koruyor. |
| Özgünlük | 9/10 | 9/10 | 0 | Madende soruyu seçmek ve taş biriktirmek hâlâ oyunun en ayırt edici fikri. |
| Eğlence | 8/10 | 8/10 | 0 | Kaya seçimi güçlü. Beş doğrunun altında kalan oyuncu hâlâ bonusu kaçırıyor. |
| Matematik pratiği | 8/10 | 9/10 | +1 | Yarım kalan soru korunuyor. Yanlış işlem yeniden karşıma çıkıyor. |
| Matematik öğretme | 5/10 | 7/10 | +2 | Eş parçaları vagonda görebiliyorum. Show me bazen farklı bir işleme geçiyor. |
| Uzun vadeli oynanabilirlik | 6/10 | 7/10 | +1 | Harita sıradaki hedefi gösteriyor. Ortak cihazda herkes kendi hattına dönebiliyor. |
| Mobil deneyim | 7/10 | 7/10 | 0 | Tuşlar ekrana sığıyor. Rozet, yatay ekranda Go düğmesine dokunmayı engelledi. |
| Teknik altyapı | 8/10 | 8/10 | 0 | Yedekleme ve geri yükleme başarılı. Eski sekme yeni ilerlemeyi silebildi. |

**Puanların kapsamı.** 24 Aralık sütunu [inceleme anındaki sürümü](https://github.com/burakata/number-line-railway/tree/d6e64132317212f70191fe94647148c6cc7a2dd3) değerlendiriyor. Aynı gün daha sonra yapılan düzeltmeler bu puanlara dahil değil.
