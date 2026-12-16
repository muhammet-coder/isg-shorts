# Gorev 154: @isgpro_asistan_bot'u TEK betik okusun (409 Conflict kalici cozum)

Muhammet onayladi (16 Aralik 12:39 TR, "gerekeni yap"). 153'te bulundu: besle.py (ilan beslemesi) getUpdates'te HTTP 409 Conflict aliyor; gelen-capcut.log'da da 409 izleri var. Ayni bota birden fazla surec getUpdates cagiriyor; bu hem hata mesaji uretir hem de offset yarisi yuzunden mesaj/video kaybina ya da gecikmesine yol acabilir.

1) Bota getUpdates (veya webhook) cagiran TUM betikleri ve cron satirlarini bul (crontab -l, ~/ altinda grep getUpdates/getWebhookInfo, calisan surecler). Listeyi rapora yaz (token degerlerini ASLA yazdirma).
2) Tek okuyucu kur: tek bir betik (ornek ~/tg-okuyucu/oku.py, python3 stdlib) getUpdates'i tek noktadan cagirsin, offset'i tek dosyada tutsun ve gelen her update'i mevcut isleyicilere dagitsin:
   - video/dosya -> gelen-capcut'in bugunku kaydetme mantigi (ayni klasor, ayni indeks.json, ayni 20 MB davranisi; numaralandirma bozulmasin),
   - Muhammet'in (from.id 821197798, private) metin mesajlari -> besle.py'nin site gonderme mantigi (153 kurallari: komut/bot mesaji atlanir, gunluk hata ozeti),
   - gorev/ajan mesajlarini bugun hangi betik isliyorsa (varsa) ona.
   Mevcut betiklerin isleme fonksiyonlarini yeniden kullan; davranisi degistirme, yalniz getUpdates cagrisini tek noktaya topla. Diger betiklerin kendi getUpdates cagrilarini devre disi birak (silme; bayrak/yorum ile kapat) ve cron satirlarini yeni okuyucuya cevir. Kesintisiz gecis: once offset'i mevcut en ileri degerden al, hicbir update iki kez islenmesin ve atlanmasin.
3) Yedek: degisen her dosya ve crontab icin .yedek-154. Hicbir dosya silinmez. Bulten, yayin (144/151), mail ve site islerine dokunma; isg-pro-app/Radore'ye dokunma.
4) Test: 2 cron kosusu boyunca 409 olmadigini dogrula. Kendi kendine Telegram'a gercek ilan gonderme; dagitimi sahte update'lerle (stub) dene. Muhammet'e tek satir "bota bir test mesaji yazabilirsiniz" deme yerine kendi logundan dogrula.
5) Sonucu ciktilar dalina kontrol/154-sonuc.md (bulunan okuyucular, yeni yapi, test) yaz; Telegram'a kisa ozet (&& ile bagla; git -c user.name=isgpro-ajan; force yok).
