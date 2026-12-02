# Gorev 074: Apify'da ayni yer iki kez ucretlenmesin (073'un devami)

073 raporu: deneme partisi ile buyuk parti AYNI aramalari cektigi icin bazi yerler iki kez ucretleniyor. Muhammet bosa giden her kurus icin rahatsiz. Kurallara/limitlere dokunma, yedek al.

YAP (apify_otomasyon.py, apify_liste.py):
1) Buyuk parti, denemede zaten cekilen yerleri tekrar CEKMESIN: denemede kullanilan arama/sehir/kategori kombinasyonlarini kaydet; buyuk parti sadece henuz hic cekilmemis kombinasyonlari ceksin (ya da denemenin kaldigi yerden devam etsin). Maps aktoru atlama destekliyorsa kullan, desteklemiyorsa kombinasyon duzeyinde atla.
2) Daha once (arsiv dahil) cekilmis her aramayi kaydet (aranan_kombinasyonlar dosyasi); ayni kombinasyonu ayni ay icinde tekrar ucretlendirme.
3) Bugun ucret odenmis/cekilmis firmalar zaten firmalar.csv/elenenler.csv'de oldugundan, buyuk partinin ucretini once KESTIR: beklenen maliyet - zaten bilinen yer maliyeti; en kotu durum hesabi hala gunluk kalan butceyi gecmesin.
4) Her koşu sonunda: cekilen yer sayisi, bunun kaci zaten kayitli (cift ucret), toplam maliyet. Cift ucret orani %10'u gecerse Telegram'a yaz.
5) Sonucu kontrol/074-sonuc.md (ciktilar dalinin kontrol/ klasoru, wt_ciktilar_071 degil; 073'un dosyasini da oraya tasi). Telegram'a tek satir.
