# İndirim ajanı raporu — 2026-12-05

## Eklenen / güncellenen
- **Efsane Cuma / Black Friday (güncellendi):** Milli Gazete'nin 26-27 Kasım haberi okundu. Inditex online indirimleri 26 Kasım'da başladı; Zara %40, Bershka %50'ye varan (27 Kasım'a kadar), Pull&Bear %40'a varan (28 Kasım'a kadar). Durum "duyuruldu" yapıldı. Kampanya zaten bitti, takvimden kendiliğinden düşer.
- **Inditex kış sezon sonu (güncellendi, hâlâ tahmini):** Türkiye tarihi açıklanmadı. Not'a İspanya'da 2026 Ocak'ında online 6, mağaza 7 Ocak başladığı eklendi (marketingdirecto.com). Türkiye için aynı olduğu doğrulanmadı.
- Yeni giriş eklenmedi: Aralık için doğrulanmış, tarihi ve oranı okunmuş yeni bir erkek giyim kampanyası bulunamadı.

## Baktım ama eklemedim
- **Sarar:** sarar.com okundu; erkek ürünlerinde %30, Robin Yayla'da %50 görünüyor ama bitiş tarihi yok. Otomatik taramada zaten var. Kadın koleksiyonundaki 31 Aralık bitişi erkek için geçerli değil.
- **LC Waikiki "5 al %5, 7 al %10" (11 Ekim-1 Ocak 2027):** İndigo haberinde var. Adet şartlı sepet indirimi olduğu için kapsam dışı bıraktım, marka sayfası 403 verdi.
- **Tergan (2. ve 3. ürüne %50, 31 Aralık):** Yalnızca ayakkabı ve çanta, "ikinci ürün" tipi. Atlandı.
- **Network "Büyük Kış İndirimi":** Kaynak haber 27 Ocak 2026 tarihli, yani geçen sezon. Kullanılmadı.
- **Trendyol Efsane Günler:** Haberlerde 26/27 Kasım-2 Aralık deniyor, bitti. Türkiye Gazetesi/DHA haberleri 2025'e ait çıktı. Trendyol sayfası da okunamadığı için eklenmedi.
- **Hepsiburada Efsane Kasım:** 1 Aralık tarihli haber Kasım'da bittiğini ima ediyor ama kesin bitiş yazmıyor. Mevcut girişte bitiş boş; tarihi uydurmadım. Aralık kampanyası duyurulmamış (Yılbaşı Pazarı 2024'te 16-22 Aralık'tı, 2025/2026 doğrulanamadı).
- **Amazon "Yılın Son Fırsatları":** Geçmiş yıllarda Aralık ortası-25/27 Aralık arası. Yıl bazlı doğrulanmış tarih bulunamadı, tahmini giriş açmadım. **Doğrulanamadı.**
- **Nike (%30'a kadar), adidas (%35'e kadar, 19-26 Kasım):** İndigo Kasım haberinde. Dönem bitti veya bitiş yok. Aralık için duyuru yok.
- **Mavi:** 29 Kasım'da bitti. Mavi sitesi okundu, aktif kampanya göstermiyor.
- **Boyner, Beymen, Koton:** Koton ana sayfası okundu, %30/40/50 bölümü var ama tarih yok. Boyner 403.

## Ulaşılamayan siteler
lcw.com, www2.hm.com, boyner.com.tr, shop.mango.com (hepsi 403). Trendyol ve Zara denenmedi, önceki notlara göre bot koruması var.

## Basiclink için paylaşım fikirleri
1. **Inditex kış sezon sonu (Ocak başı):** Tarih açılınca en güçlü içerik. Zara/Pull&Bear/Bershka'dan 1.500 TL altı tam kombin. Ocak başı yeni tarih beklerken "ne almalı" listesi hazırlanabilir.
2. **Sarar erkek %30 ve Koton %30-50:** Şu an geçerli, ucuz erkek kombini için uygun. Önce bitiş tarihini kontrol edin.

## Test notu
`npm test`: 22 testten 2'si başarısız (anasayfa.test.cjs "newest outfit missing", basiclink-merkez.test.cjs "zara-indiriminden-blazer-kombinleri"). Aynı 2 hata origin/main'de de var; indirim verisiyle ilgisi yok, dokunulmadı.
