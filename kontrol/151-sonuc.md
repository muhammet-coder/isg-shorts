# Görev 151 sonuç: yayın betiği ffprobe bulamıyor

## Neden (doğrulandı)
- ffmpeg ve ffprobe yalnızca `/home/ajan/.local/bin/` içinde (`ffmpeg`, `ffprobe`). `/usr/bin` ve `/usr/local/bin` içinde yok; apt kurulumu gerekmedi, hiçbir paket kurulmadı.
- Cron ortamında PATH `/usr/bin:/bin`. `yayin144.py` `["ffprobe", ...]` diye çağırdığı için `FileNotFoundError: 'ffprobe'` çıktı. Betik bunu "kural dışı" sayıp 6 videoyu `gecersiz-atlandi` yazdı, ardından `atlandi-havuz-bos` kaydı düştü. Bugünkü yükleme bu yüzden yapılmadı.

## Yapılan değişiklik (yedekler: `yayin144.py.yedek-151`, `~/crontab.yedek-151`)
`~/isgpro/yayin139/yayin144.py`:
1. `FFPROBE = "/home/ajan/.local/bin/ffprobe"` tam yoluyla çağrılıyor. PATH'in başına `/home/ajan/.local/bin` da ekleniyor.
2. Bugün için "bugün zaten işlendi" denetimi `atlandi-havuz-bos` kaydını saymıyor. Aksi halde 12:30'daki hatalı kayıt bugünkü yüklemeyi engellerdi. Gerçek yükleme (`video_id`) veya başka kayıtlar yine engeller.
Crontab'e dokunulmadı. Hiçbir dosya silinmedi, taşınmadı. Kayıt dosyasına yalnızca betik kendi yoluyla ekleme yaptı.

## Kuru deneme (env -i, PATH=/usr/bin:/bin, `python3 -I yayin144.py --kuru`)
6 A videosu da `hazirla()` kontrolünden geçti:
- 01-isgpro-hero 9.1s 1280x720 ses var
- 001_isgpro 24.0s 1080x1920 ses var
- 002_isgpro 49.8s 1080x1920 ses var
- 003_isgpro 36.5s 1080x1920 ses var
- 005_isgpro 19.5s 1080x1920 ses var
- 012_isgpro 30.0s 1080x1920 ses var

Plan çıktısı aşağıda.

## Yüklenen video (aynı cron benzeri ortamda, `yayin144.py` ile)
Bugün (15 Aralik) A: 01-isgpro-hero, "İş Sağlığı ve Güvenliği Süreçleri Tek Panelde: Risk, Eğitim, Raporlama"
https://youtu.be/7odsaHR1tpc (durum: public). Başlık, açıklama ve etiketler yan json'dan geldi. `yayin140-kayit.json`'a `video_id` ile işlendi, bu yüzden tekrar yüklenmez.

## Sonraki 6 günün planı (sıra kaymaz)
| Gün | Havuz | Video |
|---|---|---|
| 16 Ara | B | 01-mbc-hero (MBC World Dijital \| Dijital Altyapı) |
| 17 Ara | A | 001_isgpro |
| 18 Ara | B | 02-web |
| 19 Ara | A | 002_isgpro |
| 20 Ara | B | 03-ajan |
| 21 Ara | A | 003_isgpro |

Sonrası: 22 B 04-asistan, 23 A 005_isgpro, 24 B 05-muhasebe, 25 A 012_isgpro. Cron aynı: `30 9 * * *` (12:30 TR).

## Notlar
- `videolar/DUR` yok, yükleme engellenmedi.
- Sınav sorusu, LinkedIn ve Kıssa duraklatılmış kaldı.
- Hero 1280x720 (daha önce hazırlanmış video). Bu görevde görüntüsü değiştirilmedi.
