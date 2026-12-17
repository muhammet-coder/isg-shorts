# Gorev 163 - YouTube gorunurluk taramasi (sonuc)

## Betik
- `~/gorunurluk/youtube_tara.py` (yeni dosya; yalniz OKUMA: channels, search, playlistItems, videos, commentThreads).
- Kimlik: yayin betiginin mevcut OAuth kimligi (`~/isgpro/.env`; degerler hicbir yere yazilmaz). Yorum yedegi icin istege bagli `YT_API_KEY`.
- Aramalar: "Muhammet Celikel", "ISG-PRO" (ISG PRO / isg-pro.com), "MBC World Dijital"; search.list type=video, 7 gun, order=date, TR/tr, 50 sonuc, en fazla 2 sayfa.
- Eleme: baslik+aciklama+kanal adinda Turkce-karakter ve buyuk/kucuk duyarsiz tam ifade ("Celikel" sart; "Muhammet Celik" elenir).
- Business Channel TV (UCLPc5p...) uploads listesi son 7 gun; Muhammet/Perspektif programi en ustte.
- Kendi kanal (OAuth kanali): ana listeden ayri, adet + en cok izlenen 3.
- Hata: "arama calismadi (HTTP kodu, neden)"; sonuc yoksa "son 7 gunde bulunamadi (arama calisti)". Telegram 3900 karakterlik parcalar.

## Cron
`0 5 * * * cd /home/ajan/gorunurluk && /usr/bin/python3 -I youtube_tara.py >> /home/ajan/gorunurluk/cron.log 2>&1` (08:00 TR). Eski crontab: `~/crontab.yedek-163`.

## Ilk calisma (17.12.2026 10:11 TR)
- Muhammet Celikel: arama calisti, ana listede 0 (Business Channel'daki program videosu BC bolumunde).
- ISG-PRO: 1 video (baska kanal: "ISG PRO", 10.12).
- MBC World Dijital: arama calisti, 0 (1 video kendi kanalda).
- Business Channel TV: 39 video (1 program videosu, "Muhammet Celikel" eslesti).
- Kendi kanal: 1 video.
- Telegram: 3 parca gonderildi.
- Kota: ~311 / 10.000.

## Acik sorun
- Yorumlar okunamadi: mevcut OAuth izni (youtube.readonly + upload) commentThreads icin 403 insufficientPermissions veriyor. Cozum: API anahtari (`YT_API_KEY`, ~/isgpro/.env) veya OAuth'a youtube.force-ssl kapsami eklenip yeniden yetkilendirme. Not: yorum metinleri bu rapora yazilmadi.
