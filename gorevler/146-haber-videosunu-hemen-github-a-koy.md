# Gorev 146: Tam inmis haber videosunu HEMEN GitHub'a koy (SADECE KOPYALA + PUSH)

Muhammet'in Telegram'dan gonderdigi 8 videonun yuklemesi uzun suruyor (145 bunlari bekliyor).
Aksamki bulten icin gereken HABER VIDEOSU ise ajana ulasti. Bunu ayri ve hizli al.
145 gorevi calismaya devam etsin; ona dokunma, onu bekleme.

1) Telegram'dan bugun (14 Aralik) gelen videolar icinde TAM INMIS olanlari bul (boyutu son 2 dakikadir
   degismeyen, ffprobe ile acilabilen, 143'te kopyalananlar HARIC, test dosyasi HARIC).
   Hepsini KOPYALA (orijinal yerinde kalsin, tasima/silme yok).
2) Hedef: "haber-videosu" dali (ana dallara ve 145'in "gelen-videolar-2" dalina dokunma),
   videolar/ altinda h1.mp4, h2.mp4 ... ve manifest.json: sira no, orijinal dosya adi, gelme zamani,
   sure, cozunurluk, ses var/yok, boyut (MB), Telegram'da yaninda yazi (caption) varsa onu da.
3) 100 MB ustu dosya varsa ffmpeg ile -c copy 40 MB'lik parcalara bol, manifest'e yaz;
   yeniden kodlama/sikistirma YAPMA.
4) Push sonrasi Telegram'a tek satir: "Haber videosu GitHub'da: N video, toplam X MB".
5) Hicbir video yayina alinmaz, havuza eklenmez; yayin cron'una dokunulmaz.
6) Sonuc: ciktilar dalina kontrol/146-sonuc.md ve Telegram ozeti (&& ile bagla).
