# Gorev 145: Muhammet'in yeni gonderdigi 8 haber/bulten videosunu GitHub'a koy (SADECE KOPYALA + PUSH)

Muhammet bu aksamki haber bulteni ve diger isler icin Telegram'dan 8 video gonderdi.
Claude bunlari kullanabilsin diye GitHub'a gonderilmeleri gerekiyor.

1) Telegram'dan gelen en yeni 8 videoyu bul (videolar/gelen-capcut/ ya da botun kaydettigi
   klasor; 143'te kopyalananlar HARIC, test dosyasi HARIC). Her birini KOPYALA (orijinal
   yerinde kalsin, tasima/silme yok). Hedef: "gelen-videolar-2" dali (ana dallara dokunma),
   videolar/ altinda 101.mp4, 102.mp4 ... sirasiyla, yanina manifest.json: sira no, orijinal
   dosya adi, gelme zamani, sure, cozunurluk, ses var/yok, boyut (MB), Telegram'da yaninda
   yazi (caption) varsa onu da.
2) 100 MB ustu dosya varsa ffmpeg ile -c copy 40 MB'lik parcalara bol, manifest'e yaz;
   yeniden kodlama/sikistirma YAPMA.
3) Push sonrasi Telegram'a tek satir: "Yeni videolar GitHub'da: N video, toplam X MB".
4) Hicbir video yayina alinmaz, havuza eklenmez; yayin cron'una dokunulmaz.
5) Sonuc: ciktilar dalina kontrol/145-sonuc.md ve Telegram ozeti (&& ile bagla).
