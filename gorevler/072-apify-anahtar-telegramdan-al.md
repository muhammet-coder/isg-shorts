# Gorev 072: Apify anahtarini Muhammet'in Telegram mesajindan al (070'in devami)

BAGLAM: 070'te ~/isg-mail-ajan/.env icindeki APIFY_TOKEN 12.11'den beri 401 veriyor. Muhammet yeni anahtari tabletten Telegram'a yazacak, Termius/komut kullanmak istemiyor. Mevcut Telegram okuma duzenine (028'deki ilan besleme, getUpdates + offset dosyasi) ZARAR VERME; webhook veya baska tuketici varsa onlarla cakisma yaratma: ilan besleme betigini genislet veya ayni offset duzenini paylas, ayni update'i iki kez isleme.

YAP:
1) Sadece from.id == 821197798 ve chat.type == "private" mesajlarini isle. Mesaj "APIFY:" ile basliyorsa (buyuk/kucuk harf fark etmez) gerisini (bosluk/satir sonu kirp, tirnak varsa sil) anahtar say. Diger mesajlari OLDUGU GIBI mevcut akisa birak.
2) Anahtari ~/isg-mail-ajan/.env icinde APIFY_TOKEN olarak guncelle (yedegini al, diger satirlara dokunma). Degeri ASLA log'a, Telegram yanitina, commit'e, ciktilar'a yazma.
3) Gecerlilik testi: Apify'da GET https://api.apify.com/v2/users/me ile (sadece 200/401 ve kalan kredi bakiyesini oku, deger yazdirma). 200 ise bakiyeyi ve kota yenilenme tarihini oku.
4) Telegram mesajini Bot API deleteMessage ile SIL (sohbette anahtar kalmasin). Silinemezse bunu Telegram'a yaz.
5) Telegram'a tek mesaj: "Apify anahtari guncellendi, gecerli/gecersiz, kalan kredi X $, cekim yarin 04:30'da baslar" ya da gecersizse "anahtar gecersiz, yenisini yaz". 070'deki `durdur` bayragi varsa kaldir (anahtar sorunu yuzunden konmussa).
6) Ayni "APIFY:" desenini kalici kil: ileride Muhammet yeni anahtar yazdiginda ayni sekilde calissin.
7) Sonucu ciktilar dalina kontrol/072-sonuc.md olarak yaz (degersiz); push dogrulaninca Telegram'a bildir.
