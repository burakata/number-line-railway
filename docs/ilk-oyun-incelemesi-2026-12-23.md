# Number Line Railway

## 1. Oyun deneyimim

**İlk ürün ve oyun incelemesi · 23 Aralık 2026**

![Number Line oyunundaki sahil istasyonu ve yeşil lokomotif](../src/img/story.jpg)

Hem kaynak kodunu ve proje kararlarını inceledim hem de [yayındaki oyunu](https://number-line-railway.netlify.app/) oynadım. Bence ortaya oldukça iyi bir ürün çıkmış. Özellikle görsel kimliği, trenlerin hareketleri, maden mekaniği ve koleksiyon sistemi başarılı. Oyunun kendi dünyası olmaya başlamış.

**En büyük geliştirme fırsatı, kurduğunuz 3D dünyayı matematiği öğretmek için daha fazla kullanmak.**

Year 3 seviyesini seçtim. Bazı soruları özellikle yanlış cevapladım. Masaüstünde ve farklı telefon ekran boyutlarında oynadım.

| Oynadığım bölüm | Sonuç |
|---|---|
| Today's Train | 23/24 doğru. Owlbury istasyonu açıldı. |
| Coal Run | 11 kömür topladım. |
| Gem Mine | 9/10 doğru. Altı farklı taş buldum. |
| Mine Cart | İki taş yakaladım. |
| Clear the Line | Üç lambayı kaybederek oyunu bitirdim. |
| Kesirler ve saat | Soruları ve yanlış cevap geri bildirimlerini denedim. |
| For Grown-ups | Oynadığım soruların raporunu inceledim. |

> **Sürüm notu.** Bu belge ilk incelemeyi korur. Bulgular ve puanlar [23 Aralık'taki ilk sürüme](https://github.com/burakata/number-line-railway/tree/2c059da8972b80e4a747473e4d677ea6a0da4f4a) aittir. Sonraki değişiklikler [24 Aralık incelemesinde](https://github.com/burakata/number-line-railway/pull/11) ele alındı.

---

### Benim değerlendirmem

Bunlar kişisel ürün değerlendirmem. Henüz gerçek çocuklarla yapılmış bir kullanılabilirlik araştırmasına dayanmıyor.

| Alan | Puan |
|---|---:|
| Görsel tasarım ve atmosfer | 9/10 |
| Özgünlük | 9/10 |
| Eğlence | 8/10 |
| Matematik pratiği | 8/10 |
| Matematik öğretme | 5/10 |
| Uzun vadeli oynanabilirlik | 6/10 |
| Mobil deneyim | 7/10 |
| Teknik altyapı | 8/10 |

### Özellikle beğendiğim şeyler

- **3D tren dünyası.** Hareketli ağaçlar, duman, istasyonlar, ışıklar ve lokomotifler oyuna karakter kazandırmış.
- **Gem Mine.** Bence şu an en güçlü oyun modu. Çocuğun risk alabilmesi, soru seçmesi ve koleksiyon oluşturması çok iyi.
- **Today's Train.** Günlük, süresiz ve geçmiş hataları hatırlayan bir çalışma düzeni olması değerli.
- **Clear the Line.** Matematik cevabının görsel dünyada hemen bir karşılığı var. Doğru cevap verdiğimde buharın kütüğü raydan fırlatması tatmin edici.
- **Hesap açma zorunluluğunun olmaması.** Özellikle çocuklar ve okullar için büyük avantaj.
- **Kısa bonus oyunları.** Matematik seanslarının arasına güzel bir mola koyuyor.

**Bunları kesinlikle korurdum.**

---

## 2. Oynarken bulduğum somut problemler

### 1. Yanlış soruya yanlış matematik ipucu veriliyor

Bence öncelikle düzeltilmesi gereken konu bu. Madende **3/11 + 4/11 = ?** sorusu geldi. Bilerek yanlış cevap verdim. Oyun doğru sonucu gösterdi ancak şu ipucunu verdi.

> Divide by the bottom number, then multiply by the top.

Bu yöntem bir miktarın kesrini bulmak için kullanılır. Soruda ise aynı paydalı kesirler toplanıyordu. Günlük trende **10 ÷ 5** sorusunu yanlış cevapladığımda da şu ipucu çıktı.

> 5 times a number is half of 10 times it.

Matematiksel olarak doğru ama çocuğun yaptığı hatayı açıklamıyor. Her konu için tek bir sabit ipucu tanımlanmış. Her soru türü kendi çözüm yöntemini ve açıklamasını üretmeli.

[İlk sürümde soru üretimi](https://github.com/burakata/number-line-railway/blob/2c059da/src/questions.js#L183) · [Yanlış cevap ekranı](https://github.com/burakata/number-line-railway/blob/2c059da/src/game.js#L563)

### 2. Günlük trenden çıkıp dönünce yanlışlar kayboluyor

Bunu canlı sitede birebir yaşadım. İlk soruyu yanlış, ikinciyi doğru cevapladım. Oyundan çıktım. Kaldığım yerden devam ettim ve kalan bütün soruları doğru cevapladım.

| Gösterge | Aynı sonuç ekranında gördüğüm |
|---|---|
| Right answers | 23 of 24 |
| Yarın tekrar edilecek soru | 1 |
| No mistakes | Every answer was right. |

Veli ekranında ilk yanlışım doğru şekilde görünüyordu. Ayrıca çıkmadan önce karşıma çıkan üçüncü soru, geri döndüğümde değişmişti.

Kodda günlük ilerleme kaydedilirken gün, soru sayısı ve doğru sayısı tutuluyor. Turun yanlış listesi, bekleyen tekrarlar ve diğer bazı bilgiler korunmuyor.

[Günlük kayıt](https://github.com/burakata/number-line-railway/blob/2c059da/src/game.js#L523) · [Günlük soru üretimi](https://github.com/burakata/number-line-railway/blob/2c059da/src/memory.js#L100)

---

### 3. Gem Mine gerçek cevap hızını ölçmüyor

![Gem Mine oyununda taşın kayadan çıkışı](../src/img/mine.jpg)

Madende **dokuz doğru cevabımın dokuzu da parlak taş kazandırdı.** Soruları kaya seçmeden önce okuyup çözebiliyorum. Kayayı seçtikten sonra süre sıfırdan başlıyor.

| Küçük kaya | Orta kaya | Büyük kaya |
|---|---|---|
| 9 × 4 | 8 × 9 | □ × 3 = 30 |
| Fluorite | Garnet | Diamond |

İstediğim kadar düşünüp ardından elması seçerek hemen 10 yazabiliyorum. Bu durum çocuğun matematik hızının veli raporuna olduğundan daha iyi yansımasına neden olabilir.

**Önceden soru görme özelliğini korurdum.** Stratejik seçim yapmayı eğlenceli hale getiriyor. Ancak madenden gelen cevapları hız değerlendirmesinde ayrı tutardım. [Kaya seçimi ve zamanlama](https://github.com/burakata/number-line-railway/blob/2c059da/src/game.js#L435)

### 4. Saat sorularında üç kaya da aynı görünüyor

Tell the Time konusunu seçip madene girdiğimde üç seçenekte de yalnızca “What time is it?” yazıyordu. Saat görseli kayayı seçtikten sonra gösteriliyor.

Her kayanın üzerinde küçük bir analog saat ve zorluk göstergesi olması çok daha iyi olur. Aynı yaklaşımı para, nokta sayma ve sayı doğrusu sorularında da kullanabilirsiniz.

### 5. Küçük telefonlarda oynanabilirlik problemi var

568 × 320 yatay ekranda Go düğmesi ekranın altında kaldı. Sayı klavyesinin tamamını görmek için kaydırmak gerekti. Netlify rozeti bazı tuşların üzerine geldi.

Masaüstünde de rozetin bazı cevap düğmelerinin köşesini ve koleksiyon kartlarını kapattığını gördüm. Özellikle süreli oyunlarda ekranı kaydırmak zorunda kalmak önemli bir dezavantaj. [Mobil yerleşim kuralları](https://github.com/burakata/number-line-railway/blob/2c059da/src/styles.css#L285)

---

## 3. Matematiği daha iyi öğretmek için önerilerim

### A. Yanlış cevapları küçük bir derse dönüştürün

Bugün oyun daha çok çocuğun bildiği matematiği ne kadar hızlı hatırladığını çalıştırıyor. Bir sonraki aşamada çocuğun bilmediği matematiği öğrenmesini de sağlamalı.

Madende özellikle **8 × 9 = 64** cevabını verdim. Oyun doğru cevabı ve genel bir ipucunu gösterdi. Ben şöyle bir deneyim tasarlardım.

> **Almost there!**
> 8 × 8 = 64
> You need one more group of 8.
> **64 + 8 = 72**

Ardından iki veya üç soru sonra aynı işlemi yeniden sorardım. Bu tekrar mekanizması zaten kısmen mevcut. Daha önemlisi, çocuğun verdiği yanlış cevaba göre açıklama değişmeli.

| Soru | Cevap | Olası hata | Gösterilecek yardım |
|---|---|---|---|
| 8 × 9 | 64 | 8 × 8 ile karıştırmış olabilir | Bir grup daha 8 ekle. |
| 8 × 9 | 17 | Toplama yapmış olabilir | Sekizerli grupları göster. |
| 8 × 9 | 81 | 9 × 9 ile karıştırmış olabilir | Bir grup 9 çıkar. |
| 8 × 9 | 27 | Rakamları ters yazmış olabilir | Onluk ve birlikleri göster. |

Bunlar olası açıklamalar. Çocuğun nasıl düşündüğünü tek cevaptan kesin olarak bilemeyiz. Çocuğa doğrudan, sayılar arasındaki ilişkiyi gösterirdim.

Bunun için yapay zekâya ihtiyaç yok. Soru üreticisine eklenecek matematik kurallarıyla yapılabilir. Bu yaklaşım, hedefli geri bildirim, matematiksel yanılgılar ve görsel temsiller konusunda [EEF'nin matematik öğretimi önerileriyle](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/maths-ks-2-3) de uyumlu.

### B. Matematiği tren dünyasının içine taşıyın

**Benim en çok önem verdiğim öneri bu.** Oyunun mevcut 3D altyapısı matematiği somutlaştırmak için çok uygun.

**Çarpma.** Altı vagon geliyor. Her vagonda dört kasa var. Çocuk 6 × 4 işlemini çözüyor. İsterse yardım düğmesine basıyor ve vagonlar sırayla aydınlanıyor.

> **4 → 8 → 12 → 16 → 20 → 24**

---

### Vagonlarla üç örnek daha

**Bölme.** Çocuk 24 elmayı dört vagona eşit dağıtıyor. Elmaları sürükleyerek veya vagonlara dokunarak yerleştiriyor. Sonunda **24 ÷ 4 = 6** işlemini görüyor.

**Kesirler.** Bir yük vagonu sekiz eşit bölmeye ayrılmış. Çocuktan yükün 3/8'ini doldurması, ardından iki bölme daha doldurması isteniyor.

| Vagon | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Önce | ■ | ■ | ■ | □ | □ | □ | □ | □ |
| Sonra | ■ | ■ | ■ | + | + | □ | □ | □ |

**3/8 + 2/8 = 5/8.** Aynı büyüklükteki bölmeler yerinde kalıyor. Çocuk yalnızca dolu bölmelerin sayısının değiştiğini görüyor.

**Saat.** Tren saat 08.15'te kalkıyor. Yolculuk 35 dakika sürüyor. Çocuk analog saatin yelkovanını hareket ettirerek varış saatini buluyor.

### C. Öğrenme, pratik ve hız aşamalarını ayırın

| Aşama | Deneyim | Amaç |
|---|---|---|
| Learn | Görsel anlatım, etkileşim, yardım | Kavramı anlamak |
| Practise | Süresiz sorular, açıklamalı yanlışlar | Bağımsız çözebilmek |
| Master | Süreli oyunlar, yarışlar, zorlu görevler | Akıcı ve hızlı çözebilmek |

Mevcut oyunda Practise ve Master tarafı oldukça gelişmiş. En büyük eksik Learn tarafında.

### D. Çocuğun gerçekten öğrenip öğrenmediğini ölçün

Mevcut sistemde iki hızlı doğru seviye yükseltmeye yetebiliyor. İki yanlış da seviyeyi düşürebiliyor. Bir işlemin öğrenilmiş kabul edilmesi için farklı günlerde doğru cevaplama, ipucusuz çözme, cevabı kendisi yazma, ters işlemi çözme ve birkaç gün sonra yeniden hatırlama ölçütlerini denerdim.

Örneğin **7 × 8 = 56** öğrenildiyse zamanla şu sorular da gelmeli.

- 8 × 7 = ?
- 56 ÷ 7 = ?
- 7 × □ = 56
- 7 vagonda sekizer yolcu varsa toplam kaç yolcu vardır?

Mevcut soru motoru bunların bir kısmını destekliyor. Bunları tek bir öğrenme hedefi etrafında ilişkilendirirdim.

---

## 4. Oyunu daha eğlenceli hale getirmek için önerilerim

### 1. Railway World Map · İnteraktif dünya haritası

**Benim ilk ekleyeceğim büyük oyun özelliği bu olurdu.** Şu anda 36 istasyon ve altı farklı dünya var. Ancak çocuk bunların tamamını bir arada göremiyor. Hayalim şöyle bir yapı.

| Hat | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Meadow Line | ● | ● | ● | ● | ● | ● |
| Coast Line | ● | ● | ● | ● | ● | ● |
| Forest Line | ● | Tren | ○ | ○ | ○ | ○ |
| Town Line | ○ | ○ | ○ | ○ | ○ | ○ |
| Mountain Line | ○ | ○ | ○ | ○ | ○ | ○ |
| City Line | ○ | ○ | ○ | ○ | ○ | ○ |

Her istasyonun kendi binası, karakteri ve matematik konusu olur. Dolu noktalar açılan istasyonları, boş noktalar henüz açılmayanları gösterir.

Çocuk istasyonu açtığında binanın tahtaları sökülür. Işıkları yanar, insanlar görünmeye başlar, tren seferleri başlar ve haritada o bölge canlanır.

Aslında bunun birçok görsel bileşeni zaten yapılmış. Çocuğa oyuna tekrar dönmesi için uzun vadeli, görünür bir amaç verir.

### 2. Kendi trenini tasarlama

Şu an mil kazanarak yeni lokomotifler açılıyor. Bunu kişiselleştirmeyle genişletirdim. Çocuk lokomotif rengini, vagon türlerini, tren ismini, düdük sesini, bayrakları, tekerlekleri ve duman efektlerini seçebilir. Madende bulduğu taşlarla özel parçalar açabilir.

| Taş | Açılan özellik |
|---|---|
| Ruby | Kırmızı lokomotif kaplaması |
| Sapphire | Mavi vagon |
| Emerald | Yeşil fenerler |
| Diamond | Kristal süslemeler |
| Amber | Tarihî vagon |

**Taşlar harcanmasın.** Koleksiyonda kalıcı olarak dursun ve ilgili özelliklerin kilidini açsın.

---

### 3. Gem Mine'a ikinci bir amaç ekleyin

Şu anda 12 taşı topladıktan sonra ana koleksiyon hedefi tamamlanıyor. Ben koleksiyonu üç yönde genişletirdim.

- **Yeni maden bölgeleri.** Crystal Cavern, Ice Cave, Volcano Mine ve Underground River.
- **Müze.** Çocuk bulduğu taşlarla kendi müzesini kurabilir. Taşları yerleştirir, aydınlatır ve inceleyebilir.
- **Araştırma görevleri.** Bugün üç farklı renkte taş bulması veya bir taş kazanmak için daha önce yanlış yaptığı işlemi çözmesi gerekebilir.

Yeni taşların sayısını sürekli artırmadan mevcut koleksiyona değer kazandırabilirsiniz.

### 4. Günlük görevleri hikâyeye bağlayın

Today's Train'de doğum günü pastasını Owlbury'ye götürmem gerekiyordu. Bu güzel bir başlangıç. Bunu biraz daha ileri götürürdüm.

| Görev | Matematik |
|---|---|
| Fırına un götür | Ağırlık ve toplama |
| Yolcuları vagonlara yerleştir | Bölme |
| Hayvanat bahçesine yiyecek taşı | Çarpma |
| Hasarlı köprüyü onar | Uzunluk ve ölçme |
| Son trene yetiş | Saat ve süre |
| Bilet sat | Para üstü |

Günün görevi tamamlandığında çocuk sonucunu sahnede görmeli. Pasta teslim edildiyse istasyonda küçük bir doğum günü kutlaması gerçekleşebilir.

### 5. Zorlanan çocuğa da bonus oyun verin

Mevcut sistemde beş doğru cevaba ulaşamayan çocuk bonus oyunu kazanamıyor. Matematikte en çok zorlanan çocuk, oyunun eğlenceli kısmına en az erişen kişi olabilir. Ben şu ödül yapısını denerdim.

| Başarı | Ödül |
|---|---|
| Bir seti tamamlamak | Kısa bonus oyun |
| 5 doğru | Daha uzun bonus oyun |
| 8 doğru | Ekstra kömürler |
| Önceki yanlışını düzeltmek | Özel ödül |
| Kendi rekorunu geçmek | Kozmetik parça |

Özellikle **önceden yapamadığı bir soruyu artık yapabilmek** kutlanmalı.

---

## 5. Oynanabilirlik ve kullanıcı arayüzü

### Ana menüyü sadeleştirirdim

Year 3 seçtikten sonra aynı ekranda altı konu, sekiz oyun modu, sınıf seçenekleri, tren garajı ve veli ekranı bulunuyor. Bir yetişkin için anlaşılır. Yedi yaşındaki bir çocuk için fazla seçenek olabilir. İlk ekranda dört büyük seçenek denerdim.

| Seçenek | İşlev |
|---|---|
| Today's Adventure | Günlük matematik görevi |
| Explore Railway | Harita ve istasyonlar |
| Gem Mine | Maden ve koleksiyon |
| More Games | Yarışlar ve diğer modlar |

Konu seçimi her zaman erişilebilir kalabilir.

### Soru ekranında gereksiz tuşları kaldırırdım

Year 3 çarpım tablosu çalışırken eksi ve ondalık nokta tuşları görünüyordu. O soruda kullanılması mümkün olmayan tuşları gizlerdim. Kalan tuşlar daha büyük olabilir.

### Her sekiz soruda küçük bir yolculuk anı eklerdim

Günlük trende zaten üç bölüm bulunuyor. Geçişler şu anda küçük metin bildirimleriyle gösteriliyor. Sekizinci sorudan sonra tren istasyonda durabilir, birkaç yolcu binebilir ve çocuk bir sonraki bölgeye hareket edebilir.

> **First stop reached!**
> 7 out of 8. One tricky question to try again.

İki veya üç saniyelik, atlanabilir bir geçiş yeterli.

### Veli ekranını daha anlamlı hale getirirdim

Mevcut çarpım tablosu haritasına haftalık bir gelişim özeti eklerdim. Aşağıdaki sayılar kurgusal bir ekran örneğidir.

| Bu hafta | Sonuç |
|---|---|
| Çalışılan gün | 4 |
| Çözülen soru | 96 |
| İlk denemede doğruluk | %82 |
| Geçen haftaya göre gelişim | +%7 |
| Yeni öğrenilen işlem | 8 |
| En çok zorlanılan konu | 8'ler |
| Önerilen ev çalışması | 8 × 7, 8 × 9, 56 ÷ 8 |

İlk denemede doğru cevap ile yanlışın ardından gelen doğru cevabı ayrı raporlardım.

---

## 6. Teknik değerlendirmem

### Mevcut mimari

Projenin teknoloji seçimlerini genel olarak beğendim.

| Bileşen | İlk incelemedeki yapı |
|---|---|
| Uygulama | Vanilla JavaScript |
| 3D motoru | Three.js |
| Arayüz | HTML / CSS |
| Build | esbuild |
| Kayıt | localStorage |
| Test | Node.js test runner |
| Hosting | Netlify |
| Ses | Önceden üretilmiş kayıtlar |
| Yayın klasörü | Yaklaşık 2,62 MB |

Bu kadar görsel içeriğin bu boyutta olması başarılı. **Bu aşamada React, Next.js, Unity, veritabanı veya kullanıcı hesabı sistemine geçmenizi önermem.** Mevcut teknoloji bu oyun için yeterli.

### Teknik olarak iyi yapılmış noktalar

- Matematik soru motoru ve öğrenme hafızası ayrı modüllerde.
- 3D modeller kodla üretiliyor. Düşük performanslı cihazlarda grafik detayları otomatik azalıyor. WebGL çalışmadığında 2D alternatif bulunuyor.
- Sesler önceden oluşturulmuş.
- Matematik soruları otomatik test ediliyor.
- Üretim klasörü proje dokümanlarından ayrılmış.

### 1. Git ve otomatik kontroller

İlk inceleme sırasında proje klasöründe henüz Git deposu bulunmuyordu. Proje artık Git ile yönetilmesi gereken büyüklüğe ulaşmış. İlk teknik iş olarak şunları önerirdim.

- Özel bir GitHub deposu ve her özellik için ayrı dal.
- GitHub Actions ile otomatik test ve build kontrolü.
- Playwright ile tarayıcı testleri.
- Önizleme yayınları ve onaylı canlı yayınlar.

### 2. game.js dosyasını bölün

[İlk sürümdeki game.js](https://github.com/burakata/number-line-railway/blob/2c059da/src/game.js) yaklaşık 975 satıra ulaşmış. Menüler, oyun kuralları, kayıt sistemi, ses efektleri, klavye kontrolü, raporlar ve sonuç ekranları aynı dosyada yönetiliyor. Yeni özellikler eklendikçe bakım zorlaşacak.

---

### Önerdiğim dosya ayrımı

| Dizin | Sorumluluk ve örnek dosyalar |
|---|---|
| src/core/ | game-session.js, progress.js, scoring.js |
| src/maths/ | questions.js, memory.js, hints.js, mastery.js |
| src/modes/ | daily.js, mine.js, race.js, practice.js |
| src/ui/ | home.js, keypad.js, results.js, parent-report.js |
| src/scene3d/ | 3D sahne ve modeller |

Büyük bir yeniden yazıma girişmeden, yeni özellikler geliştirilirken ilgili parçaları aşamalı olarak ayırırdım.

### 3. Matematik sorularını daha zengin bir veri modeline taşıyın

Bu, gelecekteki en değerli teknik yatırımlardan biri olabilir. Bir soru aşağıdaki bilgileri taşıyabilir.

```javascript
{
  skill: "multiplication",
  operands: [8, 9],
  answer: 72,
  difficulty: 2,
  representation: "groups",
  strategy: "double-four-times",
  relatedFacts: ["4x9", "8x8", "72/8"],
  hints: [
    "What is 4 times 9?",
    "Now double 36."
  ],
  commonMistakes: {
    64: "one-group-short",
    17: "added-instead-of-multiplied"
  }
}
```

Aynı matematik sorusu farklı oyunlarda, görsellerde ve açıklamalarda kullanılabilir. [İlk sürümdeki memory.js](https://github.com/burakata/number-line-railway/blob/2c059da/src/memory.js#L19) bazı matematiksel ilişkileri soru metnini düzenli ifadelerle okuyarak belirliyor. Bu bilgilerin doğrudan soru üreticisinden gelmesi daha güvenilir olur.

### 4. Öğrenme verilerindeki tutarsızlıkları düzeltin

Clear the Line'daki çoktan seçmeli cevapların hızlı öğrenme olarak değerlendirilmemesi için önlem alınmış. Saat gibi kendi seçeneklerini üreten sorular aynı kontrolü kullanmıyor.

İki hızlı saat seçimi yaptırdığım yerel simülasyonda sistem bunu “quick” olarak kaydetti. Bu durum matematiksel bilgiyle seçenekler arasından tahmin etme becerisini karıştırabilir.

[Cevap değerlendirme](https://github.com/burakata/number-line-railway/blob/2c059da/src/game.js#L522) · [Öğrenme kaydı](https://github.com/burakata/number-line-railway/blob/2c059da/src/memory.js#L57)

---

### 5. Kayıt sistemini güçlendirin

Şimdilik localStorage ile devam ederdim. Kardeşler aynı cihazı kullanırsa öğrenme geçmişleri birbirine karışabilir. Aşağıdaki geliştirmeleri yapardım.

- Aynı cihazda birden fazla yerel oyuncu profili.
- İsim yerine avatar seçebilme.
- İlerlemeyi dosya olarak yedekleme ve geri yükleme.
- Kayıt formatını sürümleme.
- Kayıt başarısız olduğunda anlaşılır uyarı.
- Yarım kalan günlük seansın eksiksiz korunması.

### 6. Grafik performansı

3D tarafında otomatik detay düşürülmesi güzel bir karar. Ek olarak şu özellikleri öneririm.

- Ayarlardan High / Balanced / Low grafik seçimi.
- 30 FPS pil tasarrufu modu.
- Menü ve rapor ekranlarında daha düşük çizim sıklığı.
- İlk açılışta gerekli olmayan 3D içeriklerin ihtiyaç anında yüklenmesi.
- Eski iPad ve düşük bütçeli Android tabletlerde gerçek cihaz testi.

Özellikle okulda kullanılması düşünülüyorsa düşük performanslı tabletlerdeki deneyim önemli.

### 7. Test kapsamını genişletin

**İlk incelemede mevcut 39 testin tamamı geçti.** Buna rağmen canlı sitede yukarıdaki hataları buldum. Testler matematiksel doğruluğu ve oyun kurallarını güzel kontrol ediyor. Kullanıcının ekranlar arasında yaptığı işlemler için daha fazla teste ihtiyaç var.

| Test | Beklenen davranış |
|---|---|
| Yanlış cevap → çıkış → devam | Yanlış listesi korunmalı. |
| Günlük tur → sayfa yenileme | Aynı soru ve ilerleme korunmalı. |
| Kesir toplama → yanlış cevap | Kesir toplama ipucu gösterilmeli. |
| Çoktan seçmeli doğru cevap | Hız değerlendirmesi tahminden etkilenmemeli. |
| Maden önizlemesi | Önceden görülen işlem hız ölçümünü bozmamalı. |
| Küçük yatay ekran | Bütün cevap tuşları erişilebilir olmalı. |
| İki yerel oyuncu | Öğrenme kayıtları karışmamalı. |

---

## 7. Yeni oyun fikirleri

Mevcut fikir dokümanınızı da okudum. Özellikle Goods Yard fikrine katılıyorum. Benim öncelik sıram şöyle olurdu.

| Oyun | Öğreteceği konu | Eğlence potansiyeli | Efor |
|---|---|---|---|
| Goods Yard | Dört işlem, basamak değeri | Çok yüksek | Orta |
| Bridge Builder | Geometri, çevre, uzunluk | Çok yüksek | Yüksek |
| Train Dispatcher | Saat, süre, mantık | Yüksek | Orta |
| Ticket Office | Para, para üstü | Yüksek | Düşük |
| Railway Tycoon | Bütçe, planlama, dört işlem | Çok yüksek | Yüksek |
| Find the Mistake | Matematiksel muhakeme | Orta | Düşük |
| Family Challenge | Birlikte problem çözme | Çok yüksek | Orta |

### Benim favorim · Goods Yard

Bir yük istasyonunda çocuk vinç kullanıyor. Küçük kutu 1 birim, palet 10 birim, büyük konteyner 100 birim.

Örneğin **47 + 36** işlemini çözmesi gerekiyor. Çocuk önce 4 palet ve 7 kutu yüklüyor. Ardından 3 palet ve 6 kutu ekliyor. On kutuyu birleştirdiğinde yeni bir palet oluşuyor.

| Yükleme | Palet | Tek kutu |
|---|---|---|
| İlk yük | 4 | 7 |
| İkinci yük | 3 | 6 |
| Birleştirmeden önce | 7 | 13 |
| 10 kutu bir palete dönüşünce | 8 | 3 |

> **83.** Sonunda sekiz palet ve üç kutu kalıyor. Çocuk eldeli toplamanın neden yapıldığını fiziksel olarak görüyor.

Aynı mekanik daha sonra çıkarma, çarpma, bölme, ağırlık ve kesirler için de kullanılabilir.

---

## 8. Ben olsam hangi sırayla ilerlerdim?

| Öncelik | Çalışma | Beklenen katkı |
|---|---|---|
| P0 | Yanlış ipuçları, günlük kayıt, mobil problemler | Güvenilirlik |
| P0 | Git ve tarayıcı testleri | Teknik sürdürülebilirlik |
| P1 | Soruya özel açıklama ve görsel yardım | Matematik öğrenimi |
| P1 | Öğrenme ölçümünün iyileştirilmesi | Kişiselleştirme |
| P1 | Gerçek çocuklarla oyun testi | Doğru ürün kararları |
| P2 | İnteraktif dünya haritası | Uzun vadeli motivasyon |
| P2 | Tren kişiselleştirme | Sahiplenme ve eğlence |
| P2 | Goods Yard | Kavramsal matematik |
| P3 | Yeni madenler ve diğer oyunlar | İçerik çeşitliliği |

### Bir çocukla nasıl test ederdim?

Önce on dakika boyunca hiçbir yardım vermeden oynamasını izlerdim. Şunlara dikkat ederdim.

- İlk hangi oyunu seçiyor?
- Açıklamaları okuyor mu?
- Taşın güzelliğine göre mi, sorunun kolaylığına göre mi seçim yapıyor?
- Yanlış cevap verdiğinde doğru cevabı anlamaya çalışıyor mu?
- Trenin hareketlerini takip ediyor mu?
- Bonus oyunu kazanmak için mi matematik çözüyor?
- Kendi başına tekrar oynamak istiyor mu?
- Ertesi gün hatırlatmadan oyunu açıyor mu?

Bir hafta sonra oyun dışında, daha önce yanlış yaptığı beş matematik sorusunu kâğıt üzerinde tekrar sorardım.

Bu test oyunun öğretici etkisi hakkında ilk gözlemleri sağlar. Benim incelemem masaüstü tarayıcısı, simüle edilmiş telefon boyutları ve kod testleriyle sınırlı. Gerçek tablet performansını ve çocukların uzun vadeli davranışını henüz bilmiyoruz.

### Genel görüşüm

Bu aşamada daha fazla grafik detayı, yapay zekâ entegrasyonu veya çok sayıda yeni oyun eklemeye öncelik vermezdim. Elinizde zaten güzel bir dünya, çalışan bir matematik motoru ve eğlenceli oyun mekanikleri var.

> **Çocuk dün yapamadığı bir matematik işlemini bugün kendi başına çözebilsin, bunu başardığında da oyun dünyasında kalıcı ve görünür bir şey değişsin.**

Bence Number Line'ın en güçlü potansiyeli burada.
