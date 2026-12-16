# Gorev 159: HASAT videosunu Drive'dan TEKRAR indir (uzanti .heic -> .mp4 yapildi)

Muhammet 16 Aralik 17:30 TR: 158'de "uzantisi heic oldugu icin video degil" hatasi alindi; Muhammet Drive'daki dosyanin adini .mp4 yapti. Ayni dosya id: 1_-Jq6-X0_8sJdjkZS_sub3tUGV8F2rV7 (paylasim: baglantiya sahip herkes).

ONEMLI: Dosya ADINA/uzantisina gore karar verme; ICERIGE bak. 
1) Indir (157'deki yol: drive.usercontent.google.com/download?id=...&export=download&confirm=t; onay sayfasi gelirse uuid/confirm ile tekrar). Kaydederken adi sen ver: ~/isgpro/videolar/hasat/hasat-orijinal.bin
2) `file` ve ffprobe (tam yol) ile gercek turu bul. Video akisi varsa (mp4/mov/hevc/h264 vb., uzantisi ne olursa olsun) videodur: devam et. Gercekten HEIC/JPEG resimse (video akisi yoksa) DUR ve raporla: boyutu, turu, cozunurlugu; Muhammet'e "Drive'daki dosya video degil fotograf; dogru dosyayi yukleyin" de.
3) Video ise: ffmpeg -i ... -vf scale=-2:854 -c:v libx264 -preset veryfast -crf 28 -c:a aac -b:a 96k -movflags +faststart -> < 45 MB (buyukse crf 30). HEVC/10-bit ise -pix_fmt yuv420p ekle. Sesi koru.
4) `hasat-video` dalina (yoksa orphan olustur; ana dallara dokunma) videolar/hasat-01.mp4 + manifest.json (kaynak drive, gercek tur, sure, cozunurluk, boyut). Orijinal sunucuda kalsin.
5) Sonuc: ciktilar kontrol/159-sonuc.md + Telegram tek satir (&& ile bagla; git -c user.name=isgpro-ajan; force yok). Hicbir dosya silinmez.
