# Gorev 139: Gun atlamali ISG-PRO / MBC World Dijital video yayini

Muhammet: "her gun gun atlamali olarak bir gun isg pro, bir gun mbcworlddijital videosunu youtube kanalina atsin ve yayinlasin; videolar hem sitede var hem sende var." (Videolar Claude'da yok; ajan bulsun. Bulamazsa Muhammet Netlify'dan indirip verecek.)

1) ENVANTER (yalniz oku, hicbir seyi silme/degistirme):
   a) MBC: https://mbcworlddijital.com ana sayfasini indir; <video>, <source>, .mp4 ve poster adreslerini cikar (yaklasik 5 video bekleniyor), her birini indir, sure/cozunurluk/ses var mi kaydet. Netlify site dosyalari sunucuda varsa onlari da tara.
   b) ISG-PRO: sunucudaki videolar/, shorts/arsiv, bulten ciktilari, ~/mp2 ve isg-pro.com/videolar. Kanalda (YouTube RSS) zaten yayinli olanlari isaretle, yayinli olani tekrar havuza alma.
   Iki havuz: A = ISG-PRO, B = MBC World Dijital. Listeyi kontrol/139-envanter.md'ye yaz.
2) YAYINCI: mevcut Shorts yayincisinin YouTube yukleme altyapisini kullan (yeni anahtar isteme). Her gun 12:30 TRT'de BIR video, gun atlamali A, B, A, B... Ilk yayin yarin 15 Aralik A (ISG-PRO). Havuzdan en eski, henuz yayinlanmamis videoyu al; yuklenenleri kayit dosyasina yaz, ayni videoyu iki kez yukleme.
3) BASLIK/ACIKLAMA: baslik en fazla 100 karakter, konu odakli. A videosunda aciklama https://isg-pro.com, B videosunda https://mbcworlddijital.com ile biter; ikisinde de "Bu videodaki goruntu ve sesler yapay zeka ile olusturulmustur." notu. B videolarinda ISG-PRO adi/bandi ve is guvenligi uzmanligi gecmesin. Shorts ise #Shorts ekle. Cok kisa (10 sn alti) sessiz klipleri kendi basina duzenleme, sadece raporla.
4) HAVUZ BOSSA ya da B havuzunda video yoksa o gunu atla, yukleme yapma, Telegram'a kisa not dus. videolar/DUR dosyasi varsa hicbir sey yukleme.
5) Sinav sorusu uretimi, LinkedIn ve Kissa isleri duraklatilmis kalir; onlara dokunma.
6) DOGRULAMA: crontab satirini kur, bir kuru deneme (yukleme yapmadan) calistir, ilk 6 gunluk yayin planini ve her videonun sure/ses bilgisini kontrol/139-sonuc.md'ye yaz; Telegram'a kisa ozet (&& ile bagla).
