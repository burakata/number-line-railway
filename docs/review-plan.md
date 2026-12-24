# Dış inceleme: ne yapalım, ne yapmayalım

23 Aralık 2026, Claude. Burak oyunu ChatGPT'ye inceletti ve önerilerin çoğunu istediğini söyledi. Her öneri kodda ya da oyun oynanarak kontrol edildi. **1. adım aynı gün yapıldı ve siteye yüklendi. 2. adım da aynı gün yapıldı ve siteye yüklendi. 3. adımın haritası yapıldı, henüz sitede değil. Burak oyuncular, yedekleme ve haftalık özet ile Goods Yard'ın örneklerini de onayladı. Goods Yard 24 Aralık 2026'da oyuna bağlandı, birleştirme onayı bekliyor. 4. adım öneridir.**

## Somut hatalar

| Bulgu | Doğru mu | Kontrol |
| --- | --- | --- |
| Yanlış ipucu | Evet, söylenenden geniş | Konu başına tek ipucu var. Tüm soru türleri ipuçlarıyla yan yana okundu: 36 konunun en az 15'inde bazı sorulara uymuyor. Günün treninde ipucu sorudan önce de çıkıyor |
| Günün treninden çıkınca yanlışlar kayboluyor | Evet | Aynı şekilde oynandı: 23/24 ile birlikte "No mistakes" yazdı, üçüncü soru değişti. Yanlışın üç soru sonraki tekrarı da kayboluyor. Ertesi gün geri gelme bozulmuyor |
| Madende hız yanlış ölçülüyor | Evet | Altı saniye düşünüp taş seçildi. Oyun 0,3 saniye yazdı ve parlak taş verdi |
| Saat konusunda üç kaya aynı | Evet | Üçünde de "What time is it?" yazıyor. Para, nokta ve sayı doğrusu da resimli |
| 568 × 320 ekranda Go görünmüyor | Evet | Go tuşu 444. pikselde bitiyor, ekran 320. 667 × 375, 844 × 390 ve 320 × 568'de sığıyor |
| Saat düğmeleri hızlı bilgi sayılıyor | Evet | İki hızlı dokunuş "quick" oldu |

İncelemede olmayan, kontrol ederken çıkanlar:

- Aynı işlem bir dakika içinde iki kez hızlı yapılınca "Going well" oluyor.
- Yanlıştan hemen sonra, cevabı az önce görülmüş soru büyükler sayfasındaki günlük doğru sayısını artırıyor.
- 10 soruda ortalama 4 doğru yapan bir çocuk setlerin yaklaşık üçte ikisinde bonus oyunu kaçırıyor (hesap).
- iPad'de Safari, siteye dokunulmadan geçen 7 kullanım gününden sonra kaydı silebiliyor. Taşlar da gider.

## Öneri öneri karar

| Öneri | Karar | Nasıl |
| --- | --- | --- |
| Soruya özel ipucu | Yapalım | Her soru kendi ipucunu üretir |
| Yanlışa özel açıklama | Yapalım, küçük farkla | "Topladın" gibi bir teşhis koymayız, tahmin yanlış olabilir. Her zaman doğru olan bağı gösteririz: "8 × 8 = 64. One more 8 makes 72." |
| Matematiği tren dünyasına taşımak | Yapalım | Vagonlarda kasalar (× ve ÷), bölmeli vagon (kesir), sayı doğrusu, saat. Bir yanlışta tek resim |
| Learn, Practise, Master | Yapalım | Her konuya "Show me". Önce Year 3 ve 4, 12 konu. Aşamalar kilitli olmaz |
| Öğrenmeyi daha iyi ölçmek | Yapalım | "Going well" için iki ayrı gün. İlk deneme ve tekrar ayrı sayılır. Seviye yükselmesi şimdiki gibi hızlı kalır |
| Aynı işlemi farklı biçimde sormak | Yapalım | 7 × 8, 56 ÷ 7, 7 × □ birbirine bağlanır. Sözel problem sonra |
| Düğmeli cevap hızlı sayılmasın | Yapalım, ek kuralla | Tek başına yapılırsa saat konusu hiçbir zaman "Going well" olamıyor (59 gün hep doğru ile denendi). Saat elle yazılsın, asal sayılarda ayrı günlerde doğru yetsin |
| Madende hız ayrı tutulsun | Yapalım | Süresiz madenin hızı kayda girmez. Parlak taş, eski bir yanlış düzeltilince kesin çıkar |
| Kayalarda resim | Yapalım | Saat, para, nokta ve sayı doğrusu kayanın üstünde |
| Gereksiz tuşlar | Konuya göre | Soruya göre gizlersek eksi tuşunun görünmesi cevabın eksi olduğunu ele verir. Rakamların yeri değişmez |
| Zorlanan çocuğa bonus | Yapalım, sade | Beş satırlık ödül tablosu yerine iki kural: seti bitiren herkes kısa oyun alır, doğru sayısı süreyi uzatır |
| Her sekiz soruda kısa durak | Yapalım | 2-3 saniye, atlanabilir |
| Pasta teslim sahnesi | Yapalım | Günün treni bitince istasyonda kısa kutlama |
| Harita ve sade ana ekran | Yapalım, birlikte | Harita konu seçiminin yerini alır. Dört büyük seçenek kalır. Önce örnek ekran gösterilir |
| Taşlarla tren süsleme | Yapalım | Dört beş parça yeter. Taş harcanmaz |
| Yanlış soruyu çözüp taş kazanmak | Yapalım | Eski yanlışlar madendeki kayalara da girer |
| Yedekleme ve oyuncular | Yapalım | Dosyaya kaydet ve geri yükle. İsim yerine resimli oyuncular |
| Kayıt başarısızsa uyarı | Yapalım | Şu an sessizce geçiyor |
| Haftalık özet | Kısmen | Gün, soru, ilk denemede doğru, yeni öğrenilenler. "+%7 gelişim" olmaz: sorular zorlaştıkça yüzde düşebilir |
| Git ve tarayıcı testleri | Yapalım | Önce bu bilgisayarda Git. İncelemenin yedi testi yazılır |
| Goods Yard | Yapalım, en son büyük iş | Bizim listemizde de birinciydi |
| game.js'i bölmek | Yapalım | Burak istedi, bütün dosyalar için. Ayrıntı aşağıda. Oyun çift tıklamayla açılmaya devam etmeli. `game.js` bölündü |
| Zengin soru modeli | Kullanılan kadar | İpucu, ilgili işlem, sık yanlışlar. Kullanılmayan alan eklenmez |
| Göreve özel matematik (un tartmak, bilet satmak) | Şimdilik hayır | Ağırlık ve para üstü soruları henüz yok. Onlar gelince |
| High / Balanced / Low, 30 FPS, sonradan yükleme | Şimdilik hayır | Ayrıntı zaten kendiliğinden düşüyor. Gerçek tablette yavaşsa bakarız |
| Yeni madenler, müze, günlük taş görevi | Şimdilik hayır | Çocuk vitrini doldurunca |
| Bridge Builder, Dispatcher, Tycoon, Ticket Office, Family Challenge | Şimdilik hayır | Önce Goods Yard |
| Find the Mistake | Sonra | Küçük iş, açıklamalar bitince kolaylaşır |
| Önizleme yayınları, dallar, onay akışı | Kısmen | Burak'ın kararıyla her iş GitHub'da PR olarak açılıyor. Önizleme yayını yok |

## Sıra

1. **Güvenilir temel. Yapıldı.** Hataların tümü, ölçüm kuralları, tuşlar, Git, tarayıcı testleri. İki yerel oyuncu testi 3. adımda oyuncularla birlikte yazıldı.
2. **Yanlıştan öğrenme. Yapıldı.** Yanlışa özel açıklama, resimler, "Show me", ilişkili işlemler. Year 3 ve 4.
3. **Herkes için eğlence.** Bonus kuralı, duraklar, teslim sahnesi, harita ve sade ana ekran (yapıldı), yedekleme, oyuncular, haftalık özet (yapıldı).
4. **Taşlarla tren süsleme.**
5. **Goods Yard**, yalnızca eldeli toplama ve onluk bozma. **Yapıldı, birleştirme onayı bekliyor.** Ana ekranda dördüncü afiş, yalnızca 2, 3 ve 4. sınıflarda. Sırada gözlem var: çocuk önce 47 + 36'yı burada yapsın, sonra 38 + 25'i kâğıtta.

Kod bölme (aşağıda) haritadan sonra, 4. ve 5. adım oyuna bağlanmadan önce yapılır.

1. adımdan sonra çocuk on dakika yardımsız oynasın. Gördüğümüz şey sıralamayı değiştirebilir.

## Kodu bölmek

Burak'ın isteği: işler paralel yürüyebilsin ve kod temiz kalsın. 23 Aralık 2026'da bütün kod dosyaları ölçüldü. Bölme ölçütü uzunluk değil, bir dosyanın birbirinden ayrı kaç iş yaptığı ve kaç işin aynı anda ona dokunduğu.

| Dosya | Durum | Karar |
| --- | --- | --- |
| `src/game.js` | 1.039 satır, 15 ayrı iş | **Bölündü.** `src/game/` içinde 18 parça, en uzunu `run.js` (266 satır). Liste [mühendislik notunda](engineering.md) |
| `src/styles.css` | 361 uzun satır, her ekranın kuralı burada, telefon kuralları sonda | **Bölündü.** Temel, giriş, soru, maden, sonuçlar, büyükler ve açıklamalar. Harita ve oyuncular zaten ayrıydı. Telefon kuralı ait olduğu ekranın yanında |
| `tests/browser/game.test.js` | 270 satır, her yeni iş buraya ekliyor | **Bölündü.** Ortak yardımcılar, günün treni, soru ve oyunlar, maden, yanlıştan sonra, harita, oyuncular, 3D. Ekrana sığma testi ait olduğu ekranın yanında |
| `src/scene3d/index.js` | `create` tek başına 259 satır: kamera, istasyon, engeller, kömür, maden | Böl, 4. adım trene dokunmadan önce |
| `src/scene.js` (düz sahne) | `create` 211 satır, aynı karışım | Aynı biçimde böl |
| `src/scene3d-bundle.js` | Üretilen dosya, iki dal 3D'ye dokununca hep çakışır | Bölünmez. Çakışınca `npm run build` ile yeniden üretilir |
| `src/questions.js` | 524 satır, tek iş: soru üretmek | Şimdilik kalsın. 5. ve 6. sınıf açıklamaları gelince konulara göre ayrılabilir |
| `explain`, `memory`, `gems`, `coal`, `story`, `voice`, öteki `scene3d` dosyaları | Her birinin tek işi var | Bölme |

Uzun satırlar da paralel çalışmayı zorlaştırıyor: `game.js` içinde 112, `styles.css` içinde 109 satır 160 karakterden uzun. İki iş aynı satıra dokununca çakışır. Bölerken satırlar da kısalır. Bunun için otomatik biçimlendirici (Prettier) öneridir, yalnızca geliştirmede kullanılır.

Kurallar:

- Harita birleşince, başka kimse `game.js`'e dokunmazken yapılır. Yalnızca taşıma: çocuğun gördüğü hiçbir şey değişmez, testlerin hepsi aynı kalır.
- Her PR bir dosyayı böler: önce `game.js` (yapıldı), stiller (yapıldı), testler (yapıldı), sonra sahneler.
- Oyun çift tıklamayla açılmaya devam eder: düz `script` dosyaları, modül yok.
- O zamana kadar yeni işler kendi dosyasında başlar, oyuna sonra bağlanır.

## Dayanaklar

- [EEF matematik rehberi](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/maths-ks-2-3): yanılgıları ele almayı ve temsilleri destekliyor, aynı anda çok fazla temsilin kafa karıştırabileceğini söylüyor. Arama özetinden okundu, belgenin tamamı değil.
- Safari'nin yedi gün kuralı: [WebKit kaydı](https://bugs.webkit.org/show_bug.cgi?id=209501), [haber](https://www.theregister.com/2020/03/26/apple_relax_were_not_totally/). Arama özetinden. iPad'de denenmedi.
