# Görev 141 sonuç (14.12.2026) — Oyunlar ISG-PRO havuzundan çıkarıldı
Hiçbir dosya silinmedi/taşınmadı/üzerine yazılmadı. sh2-sh6 yalnız havuz ve plandan çıkarıldı; kayıt: isgpro/yayin139/cikarildi-141.json ("cikarildi-141" listesi; geri almak için adı listeden kaldırmak yeter). Yeni betik yayin141.py (yayin140.py aynen duruyor, 140 cron satırı #DEVRE-DISI-141). Eski crontab: ~/crontab.yedek-141. Daha önce yüklenmiş oyun videosu yok (kayıt boş), dokunulacak bir şey çıkmadı.

## Güncel havuzlar
**A — ISG-PRO:** yalnız isg-pro.com hero-video.mp4 (9,1 sn, sesli) + videolar/kuyruk-isgpro/ klasörüne sonradan gelen .mp4'ler (şu an klasör boş).
**B — MBC World Dijital (6):** hero (sesli) + web, ajan, asistan, muhasebe, ajans klipleri (sessiz). Değişmedi.

## Kural
A gününde havuzda yüklenecek video yoksa o gün yükleme yok, Telegram'a "ISG-PRO havuzu boş…" notu. Gün sırası tarihe bağlı, B günleri kaymaz. 15.12 (A): hero var → yüklenir.

## İlk 8 gün (kuru deneme)
    2026-12-15 A 01-isgpro-hero.mp4 | İş Sağlığı ve Güvenliği Süreçleri Tek Panelde: Risk, Eğitim, Raporlama | 9.1s ses=var
    2026-12-16 B 01-mbc-hero.mp4 | MBC World Dijital | Dijital Altyapı | 10.0s ses=var
    2026-12-17 A ATLANIR (havuz boş) + Telegram notu
    2026-12-18 B 02-web.mp4 | Kendi Web Siteni Kur | MBC World Dijital | 10.0s ses=yok
    2026-12-19 A ATLANIR (havuz boş) + Telegram notu
    2026-12-20 B 03-ajan.mp4 | Ajan Altyapısı | MBC World Dijital | 10.0s ses=yok
    2026-12-21 A ATLANIR (havuz boş) + Telegram notu
    2026-12-22 B 04-asistan.mp4 | Çok Dilli Hasta Asistanı | MBC World Dijital | 10.0s ses=yok

## Dikkat
- ISG-PRO hero 1280x720 yatay, turuncu İSG-PRO.COM şeridi yok (140'tan beri açık nokta); 15.12'de olduğu gibi çıkar. Şerit istenirse yüklemeden önce ayrı iş gerekir.
- A havuzu hero'dan sonra boş; A günleri her 2 günde bir "boş" notu düşer. Yeni ISG-PRO videosu kuyruk-isgpro/ klasörüne atılınca otomatik girer.
