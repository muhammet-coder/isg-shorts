# Gorev 079: isg-pro.com Search Console "dizine eklenmedi" denetimi (sadece site tarafi)

Google Search Console (30.11 guncellemesi): 30 sayfa dizinde, 20 degil. Nedenler: "Tarandi - su anda dizine eklenmis degil" 11 (dogrulama BASARISIZ oldu), Bulunamadi (404) 3, robots.txt engelledi 3, "noindex" 2, Yonlendirmeli sayfa 1. Muhammet'in Search Console listesi bu gorevde yok; sen siteyi kendin tara.
YAP (sadece oku ve raporla; robots.txt/noindex'i degistirme; sunucu dosyalarinin yedegini al):
1) https://isg-pro.com/sitemap.xml icindeki TUM adresleri tek tek cek (HTTP kodu, noindex meta/header, canonical, yonlendirme, sayfa metin uzunlugu). 404/yonlendirme/noindex olup sitemap'te olanlari listele.
2) robots.txt'i oku: hangi yollar engelli, bunlar bilerek mi (yonetim/api/oturum) yoksa engellenmemesi gereken icerik mi? Sitemap'teki hangi adresler robots ile engelli?
3) Sitede ic baglantisi olup 404 veren adresleri bul (anasayfa, /haberler, /rehber, /istatistik, bulten sayfalari). Kirik ic baglanti varsa duzelt (sadece baglanti hedefini; icerik silme), yedegini al.
4) "Tarandi - dizine eklenmedi" icin: sitemap'teki sayfalar arasinda en kisa metinli, birbirine en cok benzeyen (ayni sablon, ayni baslik/aciklama) ve ic baglanti almayan sayfalari bul. Her biri icin tek satir oneri yaz (metni zenginlestir, baska sayfadan baglanti ver, birlestir). Sadece ic baglanti eklemek ve title/description cesitlendirmek gibi guvenli duzeltmeleri uygula; metin yazma/uydurma yapma.
5) Sonucu ciktilar kontrol/079-sonuc.md'ye yaz (sayilarla: kac sayfa tarandi, 404/noindex/robots/yonlendirme listesi, hangileri duzeltildi, hangileri Muhammet'in karari), Telegram'a 3 satirdan uzun olmayan ozet yaz (&& ile bagla).
