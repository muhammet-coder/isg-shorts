# Gorev 067: 1 Aralik ziyaret artisinin (201) kaynagini bul, bot ise filtrele

Admin istatistik sayfasinda 1 Aralik 2026 icin 201 ziyaret (bot/otomasyon: 500) gorunuyor. Son gunler 40-80 idi. Tarayici imzalarinda su uc kayit neredeyse esit sayida: iPhone OS 13_2_3 Safari/Version 13.0 (69), Windows NT 10.0 Chrome/124 (68), Macintosh Chrome/130 (60); toplam 197. Bunlar tek bir tarayici taklidi yapan bot olabilir. Cloudflare'e bugun 10:26'da gecildi. Soru sorma. Kod disinda hicbir seyi bozma; siteyi durdurma.

Yap:
1. Sunucu/uygulama loglarindan (ve varsa analytics tablosundan) bugunku bu uc imzanin: gercek ziyaretci IP'si (raporda maskele, son oktet gizli), ASN/ulke (whois veya ip-api benzeri, erisim yoksa yaz), girdikleri sayfalar, saat dagilimi, istek araligi, JS calistirip calistirmadiklari (sayac tetiklendi mi), referrer.
2. Bu ziyaretler arasinda Cloudflare IP'sinin gercek IP yerine kaydedilip kaydedilmedigini kontrol et (064 duzeltmesi calisiyor mu).
3. Sonuca gore karar ver: bot ise bu imza kalibini veya IP/ASN kalibini mevcut bot/otomasyon filtresine ekle, deploy yolu (isg-pro-app dalina push) ile yayinla ve onceki gunlerin sayilarini DEGISTIRME. Gercek ziyaretci gibi gorunuyorsa filtre ekleme, nedenini yaz.
4. Gercek insan olabilecek ziyaretleri (Google, Ana sayfa disi gezinenler) ayri say ve raporla.

Sonuc: ciktilar dali trafik/067-sonuc.md (kaynak, bot mu, kanit, yapilan degisiklik). Git icin -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com. Anahtar yazdirma. Bitince Telegram'a kisa ozet; mesaji SADECE push dogrulandiktan sonra gonder (&& ile bagla), hata olursa exit 1.
