# Gorev 206: 31 Aralik Mark sesi + site metni yeniden (Gorev 205 duzeltmesi)

Muhammet onayladi (18:41 TR). Gorev 205'te Mark sesi ESKI metinle uretildi (Kocaeli cumlesi eski kalmis). `gorevler/ref/mark_aralik31.txt` GUNCEL: (1) Kocaeli: "...Vural Ulker, yedi ayi asan suren tedavinin ardindan beyin olumu gerceklesip hayatini kaybetti. Olum haberi bugun duyuruldu." (2) Son cumle: "Sorusturma Tortum ve Erzurum Cumhuriyet Basavciliklari tarafindan yurutuluyor, bilirkisi heyetinde bir is guvenligi uzmani da yer aliyor." KISALTMADAN AYNEN, yeniden yazma, cumle cikarma.
1) SES: SADECE Mark'i yeniden uret (Gorev 205 ile birebir ayni yontem: edge-tts ~/mp2/venv tr-TR-AhmetNeural +0Hz, rate +0%, atempo YOK, WordBoundary vtt); `ciktilar` `bulten/2026-12-31/mark.mp3/.vtt/.txt` uzerine yaz. Muhammet'e DOKUNMA. 1.5 sn ustu sessizlik kalmasin; mark.txt'in guncel ref ile birebir ayni oldugunu diff ile dogrula.
2) SITE: 2026-12-31 haber sayfasindaki Mark metnini/Kocaeli ve sorusturma cumlelerini guncel metne gore duzelt, yeniden yayinla (haber.py yayinla). Slug degismesin.
3) ISTATISTIK: dokunma (Gorev 205 satirlari kalsin).
SONUC: ciktilar `kontrol/206-sonuc.md` (PUSH; yeni Mark suresi, diff sonucu, site dogrulamasi) + Telegram kisa (git -c user.name=isgpro-ajan; force yok). Yayin cron'una ve tg-okuyucuya dokunma. Silme yok. ONCELIKLI.
