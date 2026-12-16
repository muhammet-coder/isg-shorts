# Gorev 157: HASAT videosunu Google Drive linkinden indir, kucult, GitHub'a koy (156'nin yerine)

Muhammet videoyu Drive'a yukledi ve link verdi (16 Aralik 16:57 TR). 156 (YouTube'dan indirme) hala calisiyorsa birak/iptal et, raporuna "157 ile degistirildi" yaz. Video Muhammet'in YouTube'unda liste disi duruyor; ona DOKUNMA.

Link (herkese acik): https://drive.google.com/file/d/1_-Jq6-X0_8sJdjkZS_sub3tUGV8F2rV7/view
Dosya id: 1_-Jq6-X0_8sJdjkZS_sub3tUGV8F2rV7  (~117 MB, ~5 dk 23 sn, 720x1280 dikey)

1) Indir: curl -L "https://drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t" (buyuk dosya onay sayfasi gelirse confirm/uuid parametresiyle tekrar) veya gdown (pip --user). Indirilen dosyanin gercekten video oldugunu ffprobe (tam yol) ile dogrula (HTML gelirse tekrar dene, en fazla 3 kez).
2) GitHub 100 MB siniri icin kucult: ffmpeg -vf scale=-2:854 -c:v libx264 -preset veryfast -crf 28 -c:a aac -b:a 96k (hedef < 45 MB; buyukse crf 30). Sesi koru.
3) `hasat-video` dalina (yoksa orphan olustur; ana dallara dokunma) `videolar/hasat-01.mp4` + manifest.json (kaynak: drive, sure, cozunurluk, boyut) koy. Orijinal 117 MB dosyayi sunucuda ~/isgpro/videolar/hasat/ altinda tut (silme).
4) Sonuc: ciktilar kontrol/157-sonuc.md; Telegram'a tek satir (&& ile bagla; git -c user.name=isgpro-ajan; force yok). Hicbir dosya silinmez.
