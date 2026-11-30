# Gorev 060: Search Console "Tarandi - dizine eklenmemis" dogrulama basarisiz: gercek durumu olc, eksikleri kapat

Baglam: Search Console'da bu sorun icin dogrulama 28.11.2026'da "basarisiz" bitti (9 sayfa: 7 asil + 2 www kopyasi). Sayfalarin son tarama tarihleri 9-26 Kasim, yani Google eski icerigi gordu. Gorev 042 (icerik genisletme) 29 Kasim'da verildi. Muhammet bir sey yapmayacak; hepsini sen yap, bana soru sorma.

Asil 7 sayfa:
1. /rehber/guvenlik-bilgi-formu-msds-nasil-olmali  (042'de YOKTU, yeni sayfa)
2. /talimatlar-ve-tabelalar/santiye-giris-ve-ziyaretci-kurallari
3. /talimatlar-ve-tabelalar/mutfak-ve-yemekhane-is-guvenligi-talimati
4. /rehber/gecici-gorevlendirme-gecici-is-iliskisi-isg
5. /rehber/is-kazasi-bildirimi-sure-ve-sorumluluk
6. /rehber/cephe-iskelesi-guvenligi-kurulum-kontrol-listesi
7. /rehber/risk-degerlendirmesi-nasil-yapilir
(ayrica http://www.isg-pro.com/ ve https://www.isg-pro.com/ : sadece 301 kontrolu)

Yap:
1. Once 042 gercekten yayinlandi mi olc: 7 sayfayi curl ile cek, her biri icin goster: HTTP kodu, kelime sayisi (govde metni), h1 sayisi, title, meta description, canonical, SSS var mi, ic baglanti sayisi, JSON-LD (Article/FAQPage) var mi. Tabloyu Telegram'a degil bu gorevin sonuc dosyasina yaz (ciktilar dali: seo/060-olcum.md).
2. 700 kelime altinda veya SSS/ic baglanti eksik olan HER sayfayi (ozellikle MSDS rehberi, ayrica 042'nin kacirdiklari) 042'deki kurallarla tamamla: ozgun, madde madde kontrol listesi, dogrulanmis mevzuat atfi (6331 Kanun maddesi ile Yonetmelik maddesini karistirma), 5-6 SSS, sayfa sonunda isg-pro.com cozumu. Baska sayfadan kopya cumle kullanma (benzer icerik riski).
3. Ic baglanti: ana sayfa ve /rehber + /talimatlar-ve-tabelalar liste sayfalarindan 7 sayfaya aciklayici baglanti; en cok tiklanan yeni sayfalardan (haberler, iki yeni rehber) da bu 7 sayfaya baglanti ver. Her sayfadan en az 3 ilgili sayfaya baglanti.
4. sitemap.xml: 7 sayfa dahil, lastmod bugun. robots.txt engellemiyor mu, noindex etiketi/baslik yok mu (X-Robots-Tag dahil) kontrol et.
5. www (http ve https) -> https://isg-pro.com 301 dogrula (curl -sI). Canonical hepsinde www'suz.
6. IndexNow protokolunu kur (Bing/Yandex icin hizli bildirim): anahtar dosyasi siteye, 7 adresi ve yeni sayfalari gonder. (Google IndexNow kullanmaz; bunu belirt.)
7. Yayinla, sonra 7 adresi tekrar curl ile dogrula (200, yeni icerik, canonical).
8. Sonuc raporunu yaz: ciktilar dali seo/060-sonuc.md: sayfa basina onceki/sonraki kelime sayisi, eklenen baglanti, kalan eksik. Git icin -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com. Anahtar yazdirma/commit etme.
9. Telegram'a 7 satirlik ozet + "Muhammet: Search Console'da bu 7 adres icin 'Dizine eklenmesini iste' gunde 2-3 sayfa" yaz; SADECE yayin dogrulandiktan sonra (&& ile bagla), hata olursa exit 1.
