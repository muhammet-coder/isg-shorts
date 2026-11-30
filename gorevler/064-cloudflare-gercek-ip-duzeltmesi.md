# Gorev 064: Cloudflare icin gercek ziyaretci IP duzeltmesi (KURULUM.md adim 0)

Muhammet onayi: Cloudflare kullanilacak (30 Kasim 2026). 061 ciktisindaki ciktilar dali cloudflare/KURULUM.md adim 0'i uygula: "Cloudflare icin gercek ziyaretci IP duzeltmesini uygula." Nameserver, DNS ve Cloudflare hesabina DOKUNMA (bunlari Muhammet kendi yapacak). Soru sorma. Siteyi bozma: once kopyada dene, sonra isg-pro-app yayin yoluyla yayinla; ana adreslerin 200 dondugunu dogrula (/, /rehber, /haberler, /videolar, /oyun, /forum, /app, /panel, sitemap.xml, robots.txt) ve kayit/giris/parola sifirlama akislarinin calistigini dogrula.

Yapilacak:
1. Uygulamada istemci IP'sini okuyan her yeri bul (kayit/parola sifirlama hiz limiti, denetim izi, sozlesme onayi kaydi, PayTR istekleri, sayac, vb.).
2. CF-Connecting-IP basligini YALNIZCA istek gercekten Cloudflare IP araligindan (cloudflare.com/ips-v4 ve ips-v6, listeyi koda gommek ya da periyodik guncellemek, hangisi guvenliyse) geliyorsa kabul et; baska durumda mevcut IP kaynagini kullan (baslik sahtekarligina karsi). Cloudflare disi dogrudan erisimde (simdiki durum, Cloudflare'siz) hicbir sey degismesin.
3. Test: Cloudflare IP araligindan gelmeyen sahte CF-Connecting-IP basligi ile istek at, IP'nin degismedigini dogrula; birim testle Cloudflare araligindan gelen istegi simule et.
4. 062 (sayac bot ayiklama) ile cakisma olmasin: sayac IP saklamaz, kuralini degistirme.
5. Sonucu ciktilar dali cloudflare/064-sonuc.md dosyasina yaz ve KURULUM.md'de adim 0'in durumunu "YAPILDI (tarih)" olarak guncelle. Git icin -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com. Anahtar yazdirma.
6. Bitince Telegram'a kisa ozet: adim 0 tamam mi, test sonucu, hangi dosyalar degisti. Mesaji SADECE dosyalar push edilip dogrulandiktan sonra gonder (&& ile bagla), hata olursa exit 1.
