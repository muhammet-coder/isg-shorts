# Gorev 083: isg-pro.com'u PWA yap ("ana ekrana ekle" destegi) - gorunumu degistirme

Muhammet onayladi; sonucu gorup tekrar degerlendirecek. Sitenin gorunumu, renkleri, sayfa yapisi DEGISMEYECEK. Sadece PWA katmani eklenecek. Once sunucu/depo yedegi al (isg-pro-app, seo-guncelleme-v88 dalindan ayri bir dal ac: pwa-deneme; canli dali dogrudan bozma). Hata olursa geri al.
YAP:
1) /manifest.webmanifest: name "ISG-PRO", short_name "ISG-PRO", start_url "/app" (yoksa "/"), display "standalone", background_color #0D1B2A, theme_color #FF8C00, lang "tr", icons 192x192 ve 512x512 (mevcut logo/favicon'dan uret; kirmizi kutu "Isg Pro" kimligi), maskable ikon da ekle. Tum sayfalarin head'ine `<link rel="manifest">`, `<meta name="theme-color">` ve iOS icin apple-touch-icon + apple-mobile-web-app-capable ekle.
2) Basit bir service worker (/sw.js): sadece statik dosyalari (css, js, ikon, font) onbellege alsin; HTML ve /app icindeki veri/API isteklerini ASLA onbellege alma (guncel veri ve oturum bozulmasin). Cevrimdisi iken sade bir "internet yok" sayfasi gostersin. Service worker'i yalnizca production'da kaydet.
3) /sw.js ve manifest dosyalarinin Cloudflare/sunucuda dogru Content-Type ile ve onbelleksiz (sw.js icin no-cache) servis edildigini dogrula.
4) Dogrula: Lighthouse PWA/kurulabilirlik kontrolu (installable) gecmeli; PageSpeed puanlari (mobil 98/95/100/100, masaustu 100/92/100/100) dusmemeli, onceki-sonraki degerleri yaz. Giris (/app) ve odeme/lisans akislarini aç-kapa test et, bozulmus bir sey varsa degisikligi geri al.
5) Sorunsuzsa canli dala al. Sonucu ciktilar kontrol/083-sonuc.md'ye yaz (degisen dosyalar, puanlar, test sonuclari, "ana ekrana ekle" adimlari), Telegram'a 3 satirdan uzun olmayan ozet yaz (&& ile bagla).
