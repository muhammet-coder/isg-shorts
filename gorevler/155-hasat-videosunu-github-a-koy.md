# Gorev 155: Muhammet'in bugun (16 Aralik ~15:45-15:55 TR) Telegram'a attigi videoyu GitHub'a koy

Muhammet HASAT 2026'dan (Teknopark Istanbul) bir video gonderdi; Claude izleyip degerlendirecek. Yalniz TASIMA isi; videoyu yayinlama, havuza/kuyruga alma.

1) tg-okuyucu (gorev 154) -> gelen-capcut kaydi: 16 Aralik 12:40 UTC sonrasi kaydedilen video(lar)i indeks.json'dan bul. Kaydedilmediyse (20 MB ustu "cok-buyuk-kaydedilmedi" vb.) bunu acikca yaz: dosya boyutu, sure, cozunurluk; indirmeyi zorlama.
2) Bulunan video(lar)i ffprobe (tam yol) ile kontrol et (sure, cozunurluk, ses var mi) ve AYRI bir dala koy: `hasat-video` (yeni dal, orphan; ana dallara dokunma), dosya adi `videolar/hasat-01.mp4` (birden fazlaysa -02...), yanina manifest.json (orijinal dosya adi, kayit saati, boyut, sure). 100 MB ustu tek dosya GitHub'a sigmaz: o durumda yeniden kodlama YAPMA, raporla.
3) Orijinaller yerinde kalir; hicbir dosya silinmez. Sonuc: ciktilar dalina kontrol/155-sonuc.md; Telegram'a tek satir (&& ile bagla; git -c user.name=isgpro-ajan; force yok).
