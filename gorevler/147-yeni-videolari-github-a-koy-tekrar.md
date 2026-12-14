# Gorev 147: Muhammet'in yeni gonderdigi videolari GitHub'a koy (145'in TEKRARI, SADECE KOPYALA + PUSH)

145'te videolar henuz Telegram'da yukleniyordu, bota ulasmamisti. Muhammet simdi yuklemenin bittigini
soyledi (17:24 TRT). 8 videoluk paket + haber videosu(ler)i artik bota dusmus olmali.
Claude bunlari kullanabilsin diye GitHub'a gonderilmeleri gerekiyor.

1) videolar/gelen-capcut/indeks.json ve klasoru kontrol et. Gelen yeni videolari bul (143'te kopyalanan
   17 video ve test dosyasi HARIC; bugun 09:42 UTC'den sonra kaydedilenler). Henuz dusmediyse
   gelen-capcut.py'yi elle bir kez calistir ve 2 dakika bekleyip tekrar bak. Hala yoksa dur,
   indekste "cok-buyuk-kaydedilmedi" kaydi var mi ve getUpdates'te bekleyen mesaj var mi yaz
   (offseti ilerletme), sonucu kontrol/147-sonuc.md'ye yaz, baska bir sey yapma.
2) Bulunan her videoyu KOPYALA (orijinal yerinde kalsin, tasima/silme yok). Hedef: "gelen-videolar-2"
   dali (ana dallara dokunma), videolar/ altinda 101.mp4, 102.mp4 ... gelme sirasiyla, yanina
   manifest.json: sira no, orijinal dosya adi, gelme zamani, sure, cozunurluk, ses var/yok,
   boyut (MB), Telegram'da yaninda yazi (caption) varsa onu da.
3) 100 MB ustu dosya varsa ffmpeg ile -c copy 40 MB'lik parcalara bol, manifest'e yaz;
   yeniden kodlama/sikistirma YAPMA.
4) Push sonrasi Telegram'a tek satir: "Yeni videolar GitHub'da: N video, toplam X MB".
5) Hicbir video yayina alinmaz, havuza eklenmez; yayin cron'una dokunulmaz.
6) Sonuc: ciktilar dalina kontrol/147-sonuc.md ve Telegram ozeti (&& ile bagla).
