# Gorev 081: isg-pro.com renk kontrasti (erisilebilirlik) + onbellek suresi duzeltmesi

PageSpeed (4 Aralik 23:00): Erisilebilirlik mobil 95, masaustu 92; "Arka plan ve on plan renkleri yeterli kontrast oranina sahip degil" uyarisi iki ekranda da var. Ayrica "Verimli onbellek surelerini kullanin" (~2.895 KiB) ve video icin `<track kind="captions">` eksik.
YAP (once yedek al; marka renkleri turuncu #FF8C00 / lacivert #0D1B2A / kirmizi logo korunacak, tasarimi degistirme):
1) Anasayfa, /haberler, /rehber, /istatistik ve en az bir bulten sayfasinda Lighthouse veya kendi kontrast hesabinla (WCAG AA: normal metin 4.5:1, buyuk metin 3:1) kontrasti gecmeyen eleman ciftlerini bul. Her biri icin: sayfa, CSS secici, mevcut renk cifti, mevcut oran.
2) Sadece gecmeyenlerin metin rengini (veya acik/koyu tonunu) en az degisiklikle AA'yi gececek tona cek. Turuncu buton/etiket uzerindeki beyaz yazi gecmiyorsa yaziyi lacivert yap. Gorsel kimligi bozma; degisen her renk icin eski -> yeni degeri raporla. Hem acik hem koyu tema varsa ikisini de kontrol et.
3) Onbellek: Statik dosyalar (gorsel, font, css, js, video) icin uzun Cache-Control (en az 30 gun; dosya adinda surum yoksa 7 gun) ayarla; sunucu veya Cloudflare tarafinda hangisi uygunsa. HTML sayfalarina uzun onbellek VERME. Mevcut basliklari once yaz, degisiklikten sonra dogrula.
4) Sitedeki `<video>` ogelerine bos da olsa `<track kind="captions">` ekleme (altyazi dosyasi varsa bagla, yoksa ekleme ve raporla).
5) Bitince PageSpeed'i (pagespeed.web.dev) mobil ve masaustu icin tekrar calistir/hesapla ve oncesi-sonrasi puanlari yaz. Site calismazsa yedegi geri yukle.
6) Sonucu ciktilar kontrol/081-sonuc.md'ye yaz (degisen dosyalar, renk tablosu, oncesi/sonrasi puan) ve Telegram'a 3 satirdan uzun olmayan ozet yaz (&& ile bagla).
