# Dış inceleme: ne yapalım, ne yapmayalım

23 Aralık 2026, Claude. Burak oyunu ChatGPT'ye inceletti ve önerilerin çoğunu istediğini söyledi. Her öneri kodda ya da oyun oynanarak kontrol edildi. **1. adım aynı gün yapıldı ve siteye yüklendi. 2. adım yapıldı, sitede değil. Burak 3. adımın haritasını örnek ekrandan onayladı. 4. ve 5. adım öneridir.**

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
| game.js'i bölmek | Yavaş yavaş | Dokunduğumuz parçayı ayırırız. Oyun çift tıklamayla açılmaya devam etmeli |
| Zengin soru modeli | Kullanılan kadar | İpucu, ilgili işlem, sık yanlışlar. Kullanılmayan alan eklenmez |
| Göreve özel matematik (un tartmak, bilet satmak) | Şimdilik hayır | Ağırlık ve para üstü soruları henüz yok. Onlar gelince |
| High / Balanced / Low, 30 FPS, sonradan yükleme | Şimdilik hayır | Ayrıntı zaten kendiliğinden düşüyor. Gerçek tablette yavaşsa bakarız |
| Yeni madenler, müze, günlük taş görevi | Şimdilik hayır | Çocuk vitrini doldurunca |
| Bridge Builder, Dispatcher, Tycoon, Ticket Office, Family Challenge | Şimdilik hayır | Önce Goods Yard |
| Find the Mistake | Sonra | Küçük iş, açıklamalar bitince kolaylaşır |
| Önizleme yayınları, dallar, onay akışı | Kısmen | Burak'ın kararıyla her iş GitHub'da PR olarak açılıyor. Önizleme yayını yok |

## Sıra

1. **Güvenilir temel. Yapıldı.** Hataların tümü, ölçüm kuralları, tuşlar, Git, tarayıcı testleri. İki yerel oyuncu testi, oyuncular 3. adımda gelince yazılacak.
2. **Yanlıştan öğrenme. Yapıldı.** Yanlışa özel açıklama, resimler, "Show me", ilişkili işlemler. Year 3 ve 4.
3. **Herkes için eğlence.** Bonus kuralı, duraklar, teslim sahnesi, harita ve sade ana ekran, yedekleme, oyuncular, haftalık özet.
4. **Taşlarla tren süsleme.**
5. **Goods Yard**, yalnızca eldeli toplama ve onluk bozma.

1. adımdan sonra çocuk on dakika yardımsız oynasın. Gördüğümüz şey sıralamayı değiştirebilir.

## Dayanaklar

- [EEF matematik rehberi](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/maths-ks-2-3): yanılgıları ele almayı ve temsilleri destekliyor, aynı anda çok fazla temsilin kafa karıştırabileceğini söylüyor. Arama özetinden okundu, belgenin tamamı değil.
- Safari'nin yedi gün kuralı: [WebKit kaydı](https://bugs.webkit.org/show_bug.cgi?id=209501), [haber](https://www.theregister.com/2020/03/26/apple_relax_were_not_totally/). Arama özetinden. iPad'de denenmedi.
