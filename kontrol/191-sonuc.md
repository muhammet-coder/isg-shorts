# 191 sonuc: YouTube yorum takibi ve cevap taslaklari (YAYIN YOK)

## Yetki durumu: YETERSIZ (force-ssl YOK)
- Mevcut OAuth (Gorev 173/haber arsivi) kapsamlari: `youtube.readonly`, `youtube.upload`. `youtube.force-ssl` yok.
- Dogrulama: commentThreads.list (allThreadsRelatedToChannelId) -> 403 "insufficient authentication scopes". Kanal okuma (channels.list) calisiyor.
- Cihaz akisi (mevcut OAuth istemcisi "TV ve sinirli giris") `youtube.force-ssl` kapsamini REDDEDIYOR (invalid_scope). Cihaz akisinin kabul ettigi `youtube` kapsami (yorum okuma/yazmayi da kapsar, force-ssl'den genis) denendi: kabul ediliyor.
- Mevcut token ve ~/isgpro/.env DEGISMEDI; haber arsivi/yayin cron'lari etkilenmedi. Yeni token ayri dosyaya (~/yorum191/token.env, 0600) yazilir.

## Muhammet'ten gereken (tek adim, secim)
- A (en kolay, daha genis yetki): sunucuda `python3 -I ~/yorum191/yetki.py --kapsam=youtube` -> ekrandaki adres ve kodu tabletten onayla (kod 30 dk gecerli; komut calisinca uretilir). Kapsamlar: upload + readonly + youtube (mevcutlar korunur).
- B (gorev metnindeki dar kapsam): Google Cloud'da "Masaustu uygulamasi" turunde yeni OAuth istemcisi acilmali (force-ssl icin yonlendirmeli akis gerekir); sonra yetki.py o akisa uyarlanir.
- Onaydan sonra baska bir sey gerekmez: cron her gun otomatik okur. Ilk basarili calistirma icin `cd ~/yorum191 && python3 -I yorum_oku.py`.

## Kurulan cron satiri (yalniz bu is icin YENI; digerlerine dokunulmadi, yedek ~/crontab.yedek-191)
`0 16 * * * cd /home/ajan/yorum191 && ... python3 -I yorum_oku.py >> /home/ajan/yorum191/cron.log 2>&1` (16:00 UTC = 19:00 TR)

## Hat
- ~/yorum191/yorum_oku.py: commentThreads (tum kanal, sayfalama), durum.json ile tekrar isleme yok; kanalin kendi yorumu, link, reklam/spam, kanalin zaten cevapladigi yorumlar elenir; kalanlar icin `claude -p` (yalniz WebFetch/WebSearch) ile taslak (kurallar ~/yorum191/taslak_yonerge.txt); `yorumlar/YYYY-MM-DD.md` ciktilar dalina push (force yok, ayni gun ikinci calisma "Ek" bolumu ekler). Yazma/cevap yayinlama cagrisi KODDA YOK.
- Taslak uretilemezse yorum "goruldu" sayilmaz, ertesi gun yeniden denenir.

## Ilk calistirma (26.12.2026 22:41 TR)
- Okunan yorum: 0 (izin olmadigi icin OKUNAMADI). Olusan taslak: 0.
- `yorumlar/2026-12-26.md` izin bekleniyor notuyla yazildi.
- Taslak kalitesi (mevzuat dogrulama dahil) gercek yorumla henuz denenmedi; izin gelince ilk koşuda gozden gecirilmeli.
