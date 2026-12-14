# Gorev 142: Telegram botuna gonderilen videolari sunucuya kaydet (SADECE ALMA + KAYIT)

Muhammet CapCut'ta yaptigi videolari Claude sohbetine yukleyemiyor (uygulama yeni sohbet aciyor).
Videolari ajanin Telegram botuna gonderecek; ajan bunlari sunucuya kaydedecek, Claude oradan
alip Isg-Pro / MBC World icin duzenleyecek.

1) Telegram botunun Muhammet'ten gelen VIDEO ve dosya (document) mesajlarini almasini sagla.
   Yalnizca Muhammet'in kendi sohbet kimligi (chat_id) kabul edilsin; baska kimden gelen dosya
   kaydedilmesin. Botun mevcut islevlerini (bulten, uyarilar) BOZMA.
2) Gelen her videoyu videolar/gelen-capcut/ klasorune orijinal haliyle kaydet. Dosya adi:
   YYYYMMDD-HHMMSS-<telegram dosya adi veya sira>.mp4. Ayni video iki kez gelirse uzerine yazma.
   Telegram Bot API 20 MB indirme sinirini asan dosyalar icin uyar: Muhammet'e Telegram'dan
   "Dosya cok buyuk (X MB). Videoyu 20 MB altina sikistirip tekrar gonder ya da Netlify'a yukle"
   yaz. Sinir asilirsa yerel Bot API sunucusu / alternatif (varsa) dene, ama yeni anahtar isteme.
3) Her kayittan sonra Muhammet'e Telegram'dan tek satir onay: "Kaydedildi: <dosya adi>, <sure> sn,
   <cozunurluk>, ses var/yok". ffprobe ile sure/cozunurluk/ses bilgisini al.
4) Kaydedilen videolari ciktilar dalinda kontrol/142-gelen.md dosyasina listele (dosya, sure,
   cozunurluk, ses) ve bir DEGISMEYEN indeks dosyasi tut: videolar/gelen-capcut/indeks.json.
   Videolari OTOMATIK YAYINLAMA, havuza ALMA, duzenleme YAPMA. Yalnizca kaydet.
5) Sinirlar: hicbir dosya silinmez/tasinmaz; yayin cron'una, bulten ve mail islerine dokunulmaz;
   videolar/DUR varsa yine yalnizca kaydet. Yeni API anahtari isteme.
6) Dogrulama: botun video alma ayarini kontrol et; Muhammet'e Telegram'dan "Hazir, videolari
   gonderebilirsin" yaz ve bir kez kendi kendine kucuk bir test dosyasiyla kayit adimini dene
   (test dosyasini sonra indeks.json'dan cikarma, "test" olarak isaretle).
7) Sonuc: ciktilar dalina kontrol/142-sonuc.md (botun video aliyor mu, 20 MB siniri sorunu var mi,
   kayit klasoru, indeks) ve Telegram'a kisa ozet (&& ile bagla).
