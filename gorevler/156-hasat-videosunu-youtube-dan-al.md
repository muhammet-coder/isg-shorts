# Gorev 156: HASAT videosunu kanaldan bul, indir, GitHub'a koy (155'in devami; Telegram'da 20 MB ustu oldugu icin)

Muhammet 16 Aralik 16:02 TR'de (13:02 UTC) kendi YouTube kanalina "Liste disi" (unlisted) bir HASAT 2026 videosu yukluyor (2-3 dk'da biter). Claude izleyip degerlendirecek. Yalniz TASIMA; videonun ayarlarina, basligina, gizliligine DOKUNMA, yorum yapma, baska yere yukleme.

1) 13:08 UTC'den sonra basla. YouTube Data API ile kanalin son yuklemelerini listele; 12:55 UTC sonrasi yuklenen, privacyStatus=unlisted olan ve bizim 144/151 yayin betiginin YUKLEMEDIGI (yuklenen listesinde olmayan) videoyu bul. Bulamazsan 5 dk arayla en fazla 3 kez tekrar dene; yine yoksa raporla. Birden fazla aday varsa hepsini listele, en yenisini al.
2) Indir: yt-dlp (yoksa pipx/pip --user ile kur; baska paket kurma) ile video id'den indir, en fazla 720p, mp4 (gerekirse -f "bv*[height<=720]+ba/b[height<=720]" --merge-output-format mp4). Bot engeli/oturum hatasi alirsan cookie/sifre DENEME; hatayi aynen raporla.
3) ffprobe (tam yol) ile sure/cozunurluk/ses kontrol et. `hasat-video` dalina (yoksa olustur, orphan; ana dallara dokunma) `videolar/hasat-01.mp4` + manifest.json (video id, baslik, yukleme saati, sure, boyut) koy. 100 MB ustuyse 720p'den 480p'ye dusurerek tekrar indir (yeniden kodlama yapma).
4) Hicbir dosya silinmez. Sonuc: ciktilar kontrol/156-sonuc.md; Telegram'a tek satir (&& ile bagla; git -c user.name=isgpro-ajan; force yok).
