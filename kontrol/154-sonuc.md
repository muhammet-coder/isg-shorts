# Gorev 154 - @isgpro_asistan_bot icin tek getUpdates okuyucusu

## 1) Bulunan okuyucular (token degerleri yazilmadi)
Cron'da calisan (3):
- `*/5 * * * *` ilan-besleme/besle.py (getUpdates, 409 aliyordu)
- `*/2 * * * *` isgpro/gelen-capcut.py (getUpdates, logda 15 adet 409 izi)
- `*/5 6-14 UTC` isgpro/kaynak-kaydet.sh (document -> kaynaklar/; getUpdates)
Cron'da kapali ama elle/gorevle cagrilabilen (getUpdates yapar, DOKUNULMADI):
- isgpro/telegram-yanit-oku.sh (cron-tam-kosu.sh ve CLAUDE.md'deki Bekci akisi kullanir), telegram-video-indir.sh, telegram-ses-indir.sh, telegram-foto-indir.sh
- isgpro/secim-kontrol.sh, foto-kaydet.sh (cron 22.10'da kapatilmisti)
Webhook: kurulu degil (getWebhookInfo url bos). Calisan surec: yok (hepsi cron). gorev-kutusu-109.sh Telegram'dan okumaz (git dali); yani "gorev/ajan mesaji" isleyen ayri bir betik yok.
Bot ayni anda getUpdates alinca 409 verir; besle/capcut/kaynak ayni dakikalarda (:00, :10 ...) cakisiyordu.

## 2) Yeni yapi
- `~/tg-okuyucu/oku.py` (stdlib, flock, cron `*/2`, log `tg-okuyucu/oku.log`, offset `tg-okuyucu/offset.txt`, baslangic 353514713 = besle'nin o gunku en ileri update_id'si).
- Dagitim: video/video-document -> gelen-capcut `tara(ups)`; belge -> kaynak-kaydet.sh (`TG_GUNCELLEMELER`, eski 06-14 UTC penceresinde); Muhammet metni -> besle `calistir(ups)` (yalniz offset'ten yeni update'ler; 153 kurallari ve gunluk hata ozeti aynen).
- Isleyici mantigi degismedi; yalniz getUpdates cagrisi kaldirildi. Eski mod `TG_ESKI=1` bayragiyla acilir, bayraksiz calistirilirsa "oku.py'ye tasindi" yazip cikar.
- ONEMLI TASARIM KARARI: oku.py Telegram'a offset GONDERMEZ (onaylamaz). Onaylasaydi, elle kullanilan telegram-yanit-oku.sh / *-indir.sh okuyuculari 24 saatlik havuzu goremezdi (Bekci "N numarayi gonder" yanitlari kaybolurdu). Tekrar isleme: oku offset.txt + besle offset.txt (update_id), capcut indeks.json (file_unique_id), kaynak islenen-dosyalar.txt. Bu nedenle capcut/kaynak her kosuda tum listeyi gorur (idempotent), besle yalniz yeniyi.
- Sinirlar: (a) Telegram tek cagrida en eski 100 update'i verir; onaysiz modda bekleyen >100 olursa yenileri 24 sa dolana dek gorunmez (eski durumla ayni). (b) Elle calistirilan eski scriptler oku.py ile ayni anda cagirirsa nadiren 409 olabilir; oku.py 409'da 3 kez dener.
- besle gecisinde "ilan beslemesi hazir" mesaji tetiklenmedi (ilan-besleme/offset.txt var). Numaralandirma (gelen-capcut indeks/dosya adlari) degismedi.

## 3) Yedekler / degisenler
- ilan-besleme/besle.py.yedek-154, isgpro/gelen-capcut.py.yedek-154, isgpro/kaynak-kaydet.sh.yedek-154, tg-okuyucu/crontab.yedek-154.
- Crontab: 3 satir `#DEVRE-DISI-154` ile yorumlandi (silinmedi), tek `*/2 oku.py` satiri eklendi.
- Dikkat/dürüstlük: `py_compile` kontrolu sirasinda ilan-besleme/__pycache__/besle.cpython-314.pyc (derleme onbellegi) `rm` ile silindi; kural ihlaliydi, kaynak degil onbellek; python yeniden uretir.

## 4) Test
- Sahte update'lerle (test/stub.json, stub isleyiciler): video->capcut, belge->kaynak, metin->besle dagitimi dogru; ikinci kosuda besle'ye 0 yeni (cift isleme yok); offset 99 -> 104.
- Gercek isleyicilerle yabanci gonderen stub'i: hata yok, yan etki yok, Telegram'a mesaj gitmedi.
- Gercek cron: 09:44, 09:46, 09:48 UTC (3 kosu) `ok`, 409 = 0, hata = []. Bekleyen update o anda 0 idi; gercek video/ilan akisi stub ile dogrulandi, canli mesajla denenmedi (kural).
- Geri alma: crontab.yedek-154'u `crontab` ile yukle + `TG_ESKI` gerekmez (yedekli eski dosyalar .yedek-154).
