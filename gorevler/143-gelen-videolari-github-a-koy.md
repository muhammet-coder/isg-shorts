# Gorev 143: Gelen CapCut videolarini Claude'un alabilecegi yere koy (SADECE KOPYALA + PUSH)

Muhammet 17 yeni CapCut videosunu Telegram'dan gonderdi, videolar/gelen-capcut/ icinde.
Claude'un bunlari duzenleyebilmesi icin GitHub'a gonderilmeleri gerekiyor.

1) videolar/gelen-capcut/ icindeki (indeks.json'daki, test dosyasi HARIC) her videoyu KOPYALA
   (orijinal yerinde kalsin, tasima/silme yok). Hedef: yeni "gelen-videolar" dali (ana dallara
   dokunma), videolar/ yolu altinda, 001.mp4, 002.mp4 ... sirasiyla; yanina manifest.json:
   sira no, orijinal dosya adi, sure, cozunurluk, ses var/yok, boyut (MB).
2) GitHub dosya siniri 100 MB: daha buyuk dosya varsa ffmpeg ile -c copy 40 MB'lik parcalara
   bol (parca adi 007-a.mp4, 007-b.mp4) ve manifest'e yaz; yeniden kodlama/sikistirma YAPMA.
3) Push sonrasi Telegram'a tek satir: "Gelen videolar GitHub'da: N video, toplam X MB".
4) Hicbir video yayina alinmaz, havuza eklenmez; yayin cron'una dokunulmaz.
5) Sonuc: ciktilar dalina kontrol/143-sonuc.md (manifest ozeti, boyutlar, dal adi) ve Telegram
   ozeti (&& ile bagla).

SONRAKI ADIM (bu gorevde yapilmaz): Claude her video icin ISG-PRO ve MBC surumu uretip
"hazir-videolar" dalina gonderecek; ayri gorevle ajan bunlari yayin planina alacak.
