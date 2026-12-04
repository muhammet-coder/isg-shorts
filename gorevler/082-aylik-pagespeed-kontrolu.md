# Gorev 082: Aylik PageSpeed kontrolu (otomatik, sadece olcum)

Muhammet siteyi degistirmek istemiyor; sadece ayda bir olcum ve rapor istiyor. SITEYE DOKUNMA.
YAP:
1) Sunucuda bir betik yaz: https://isg-pro.com/ ve https://isg-pro.com/haberler icin PageSpeed Insights API (v5, https://www.googleapis.com/pagespeedonline/v5/runPagespeed, strategy=mobile ve desktop, category=performance, accessibility, best-practices, seo) calistirsin. API anahtari gerekiyorsa anahtarsiz dene; kota hatasi olursa 1 dk bekleyip 3 kez tekrar dene; yine olmazsa Telegram'a "anahtar gerekli" yaz (anahtar uydurma, yazdirma).
2) Sonuclari ~/pagespeed/gecmis.csv dosyasina (tarih, url, strateji, 4 puan, FCP, LCP, TBT, CLS, Speed Index) ekle.
3) Her ayin 1'inde saat 10:00 (Europe/Istanbul) cron ile calistir. Telegram'a en fazla 5 satir ozet yaz: puanlar ve bir onceki aya gore degisim. Herhangi bir puan 90'in altina duserse veya bir onceki aydan 5 puandan fazla duserse basina "DIKKAT" yaz.
4) Hemen bir kez calistir (baslangic degeri), cron satirini ve sonucu ciktilar kontrol/082-sonuc.md'ye yaz, Telegram'a kisa yaz (&& ile bagla). Baslangic referansi (Muhammet'in 4 Aralik 22:58 olcumu): mobil 98/95/100/100, masaustu 100/92/100/100 (performans/erisilebilirlik/en iyi uygulamalar/SEO).
