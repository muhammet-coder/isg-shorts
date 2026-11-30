# Gorev 062: site sayacindan bot ayiklama + deneme musterisi etkinlik bildirimi

Not: isg-pro.com Hetzner'de DEGIL, Radore hosting'inde (Muhammet'in sozu esas). Siteyi yayinlama yolunu once 061 gorevinin ciktilar/cloudflare/yayin-yolu.md dosyasindan oku; yoksa kendin bul (site guncellemelerini nasil yayinliyoruz). Calismayan sey varsa soru sorma, kok nedeni bul. Siteyi bozma: once kopyada dene, sonra yayinla, ana sayfalarin 200 dondugunu dogrula (/, /rehber, /haberler, /videolar, /oyun, /forum, /app, sitemap.xml, robots.txt).

## A. Site sayacinda bot ayiklama
Patron Paneli "Site Trafigi (kendi sayacimiz)" bolumunde son 3 gun tarayici imzalarinin basinda n8n (842), "Mozilla/5.0 olcum" (40), "Mozilla/5.0 dogrulama" (36) var; bunlar bizim ajan/kontrol isteklerimiz. "Dogrudan" kaynagi 30 gunde 4304 ile toplamin %92'si; gunluk sayi 20 Kasim'da 107'den 422'ye cikmis. Gercek ziyaretci sayisi sismis gorunuyor.
1. Sayaci bul (kod/tablo), bot ve kendi isteklerimizi ayirt eden kural ekle: User-Agent icinde n8n, olcum, dogrulama, curl, python, bot, spider, crawl, headless, GitHub Actions kontrolu (site-kontrol) gibi imzalari SAYMA. Googlebot vb. arama botlarini da gercek ziyaret sayma. Kural tek yerde, kolay genisletilebilir bir listede olsun.
2. Eski kayitlari SILME. Sadece "bot/otomasyon" etiketiyle isaretle ya da panelde ayri satir olarak goster ("Bot/otomasyon: N"), gercek ziyaretci toplamlari bunlari dislasin.
3. Panelde bugun / 7 gun / 30 gun ve gunluk liste GERCEK ziyareti gostersin; altina bir satir: "Bot/otomasyon (sayilmadi): N". Eski ve yeni sayiyi ayni tarihler icin karsilastirip Telegram ozetinde yaz.
4. IP, cerez ve tarayici bilgisi SAKLAMA kuralini degistirme (panel notu: saklanmaz). Sadece sayma kararinda anlik User-Agent'a bak.

## B. Deneme musterisi etkinlik bildirimi
Sistem yeni deneme kaydini zaten Muhammet'e bildiriyor ("Yeni deneme kaydi: ONATIR MUHENDISLIK ... Deneme bitisi: 2026-12-13", baslik "ISGPRO", "Patron Paneli" baglantisi). Ayni kanaldan, deneme (ve ileride odemeli) musteriler icin su olaylarda kisa bildirim gonder:
- Kayittan sonra ILK giris
- Ilk belge isteme, ilk calisan/belge/termin ekleme, ilk dosya yukleme (her tur icin sadece ilk kez)
- Ayni firma bir gun icinde yine geldiyse gunde en fazla 1 ozet ("ONATIR bugun 3 belge istedi, 2 termin ekledi")
- Deneme bitimine 3 gun ve 1 gun kala hatirlatma (firma adi, bitis tarihi, simdiye kadar yaptiklari)
- Hicbir sey yapmadan 2 gun gecen denemeler icin tek hatirlatma
Kurallar: bildirimde sifre, tam e-posta ya da kisisel veri YAZMA (firma adi ve sayilar yeterli); URL parametresine kisisel veri koyma; bildirim gonderilemezse siteyi etkilemesin (sessiz hata, log). Ayni olay icin tekrar bildirim gonderme (olay kaydi tut). Bu veri firma hesabinin kendi kayitlarindan okunur, yeni izleme (IP/cerez) EKLEME. Patron Paneli'ne "Deneme musterileri" bolumu ekle: firma, kayit tarihi, bitis tarihi, son giris, belge/calisan/termin sayisi, durum.
Not: e_onatr@yahoo.com adresi "onatir" yerine "onatr" yazilmis gorunuyor; hesabin e-postasini DEGISTIRME, sadece Telegram ozetinde "adres yazim hatasi olabilir" uyarisi ver.

## Teslim
Git icin -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com. Anahtar yazdirma. Sonucu ciktilar dali seo/062-sonuc.md dosyasina yaz (ne degisti, once/sonra sayac karsilastirmasi, bildirim ornegi). Bitince Telegram'a kisa ozet: bot ayiklama sonrasi gercek ziyaretci sayisi (bugun/7 gun/30 gun), bildirim kurallari acik mi, Radore yayin yolu. Mesaji SADECE dosyalar push edilip dogrulandiktan sonra gonder (&& ile bagla), hata olursa exit 1.
