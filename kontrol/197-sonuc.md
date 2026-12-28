# Gorev 197 sonuc

## 1) Kapatilan cron satiri (tek satir)
Eski: `30 9 * * * cd /home/ajan/isgpro/yayin139 && /usr/bin/python3 -I yayin144.py ...` (12:30 TR Shorts, A/B)
Yeni: satirin basina `# KAPATILDI 28.12.2026 (Muhammet: Shorts yayini durduruldu)` eklendi. Silme yok.
- Aksam bulteni ayri betik/satir (`youtube-yukle.py`, 05:30 ve 15:00 UTC); yayin144'te bulten kodu yok, DOKUNULMADI.
- Onceden kapali duran shorts-kuyruk-doldur ve eski yayin139/140/141 satirlari oldugu gibi. Kuyruk dosyalarina dokunulmadi.
- Yedek: ~/crontab.yedek-197

## 2) Sabah raporu (~/gorunurluk/youtube_tara.py, yedek .yedek-197)
Cron saati (08:00 TR) ayni. Son 30 gun videolarinin izlenme/begeni/yorum sayilari `durum_tepki.json`'da saklanir, her sabah onceki gunle karsilastirilir.
Mesaj yalniz tepki alan videolari icerir (en cok artan ustte, baslik <=60 krk, link yok).
Isim/marka aramasi suruyor; mesaja yalniz baska kanalda YENI sonuc varsa tek satir girer (daha once goruleler `gorulen` listesinde), hata olursa `arama calismadi (kod)`.

Ornek (biçim, uydurma sayilar):
```
Dun toplam: +42 izlenme, +3 begeni, +1 yorum
Abone: 25 (dunden +1)
Ornek video basligi en fazla altmis karakter: +30 izlenme, +2 begeni, +1 yorum
Baska ornek baslik: +12 izlenme, +1 begeni, +0 yorum
```
Tepki yoksa: `Abone: N (dunden +K)` ve `Son 24 saatte yeni tepki yok.`

## 3) Ilk calisma (28.12.2026 08:40 TR, gercek)
Telegram'a gonderildi: `Baz kaydi alindi: 78 video, toplam 823 izlenme, abone 24`
Kota ~305 birim. Ilk karsilastirma yarin 08:00 TR. Anahtar yazdirilmadi.
