# Görev 140 sonuç (14.12.2026) — 139 düzeltmesi
Betik: isgpro/yayin139/yayin140.py (139'un yayin139.py'si dokunulmadı, cron'dan çıkarıldı). Kayıt: yayin140-kayit.json, log: yayin140.log. Hiçbir dosya silinmedi/taşınmadı/üzerine yazılmadı; havuzlar kopyadır.

## Havuzlar (güncel)
**B — MBC World Dijital (6 video):** hero.mp4 (10 sn, sesli) + 5 kart klibi (web, ajan, asistan, muhasebe, ajans; 10 sn, sessiz). Sessiz/kısa klipler istek üzerine dahil, düzenleme yok. Başlıklar: "MBC World Dijital | Dijital Altyapı" ve "<kart adı> | MBC World Dijital"; açıklama https://mbcworlddijital.com ile biter, YZ notu var, ISG ifadesi denetimi çalışıyor. hero.mp4 (SYNAPSE.AI logolu) Muhammet onayıyla olduğu gibi kuyrukta.
**A — ISG-PRO (6 video + otomatik kuyruk):** isg-pro.com hero-video.mp4 (9,1 sn, sesli, canlı site ile aynı dosya) + sh2-sh6 oyun Shorts'ları. videolar/kuyruk-isgpro/ klasörüne atılan her .mp4 otomatik havuza girer (yanındaki aynı adlı .json = başlık/açıklama/etiket; json yoksa dosya adından başlık üretilir). Açıklama https://isg-pro.com ile biter; dikey ve ≤180 sn olanlara başlıkta #Shorts. A'da sessiz video reddedilir (ses var kuralı).
**Havuz dışı:** isgpro-tanitim.mp4 — MBC sitesindeki İSG Pro kartı, ISG-PRO hero videosunun kart sürümü (kare benzerliği SSIM 0,998, süre aynı) → ayrı sayılmadı, ayrıca B'ye alınmadı (B'de ISG-PRO adı geçmez).

## İlk 8 gün (gün atlamalı A, B, A, B...)
    2026-12-15 A 01-isgpro-hero.mp4 | İş Sağlığı ve Güvenliği Süreçleri Tek Panelde: Risk, Eğitim, Raporlama | 9.1s 1280x720 ses=var shorts=False
    2026-12-16 B 01-mbc-hero.mp4 | MBC World Dijital | Dijital Altyapı | 10.0s 1280x720 ses=var shorts=False
    2026-12-17 A 02-sh2-yuksekte-calisma.mp4 | Yüksekte Çalışmada Hatayı Bul! Çatı, İskele, Merdiven | İş Güvenliği Oyunu #Shorts | 171.2s 1080x1920 ses=var shorts=True
    2026-12-18 B 02-web.mp4 | Kendi Web Siteni Kur | MBC World Dijital | 10.0s 960x540 ses=yok shorts=False
    2026-12-19 A 03-sh3-kazi.mp4 | Kazı Çalışmasında Tehlikeleri Bul! Emniyet Şeridi ve Korkuluk | İş Güvenliği Oyunu #Shorts | 144.7s 1080x1920 ses=var shorts=True
    2026-12-20 B 03-ajan.mp4 | Ajan Altyapısı | MBC World Dijital | 10.0s 960x540 ses=yok shorts=False
    2026-12-21 A 04-sh4-elektrik-kisa.mp4 | Elektrik Panosunda Hata Var mı? Kaçak Akım 30/300 mA ve Priz | İş Güvenliği Oyunu #Shorts | 136.0s 1080x1920 ses=var shorts=True
    2026-12-22 B 04-asistan.mp4 | Çok Dilli Hasta Asistanı | MBC World Dijital | 10.0s 960x540 ses=yok shorts=False
Bir havuz boşsa o gün yükleme yok, Telegram notu düşer; günler kaymaz (sıra tarihe bağlı). Geçersiz bir video varsa Telegram uyarısı + havuzdaki sıradaki denenir.
Havuz ömrü: B 6 video = 12 gün (son B 26.12), sonra B günleri atlanır. A 6 video = 11 gün, sonra yalnız kuyruk-isgpro.

## Crontab (sunucu UTC; eski: ~/crontab.yedek-140)
    30 9 * * * cd /home/ajan/isgpro/yayin139 && /usr/bin/python3 -I yayin140.py >> /home/ajan/isgpro/yayin139/yayin140.log 2>&1
139 satırı #DEVRE-DISI-140 ile kapatıldı. videolar/DUR varsa hiçbir şey yüklenmez.

## Dikkat
- Başlangıç talimatındaki "ses var" kuralı ile "sessiz klipleri dahil et" çelişiyordu; B için sessiz serbest bırakıldı (görev metni), A'da ses şartı sürüyor.
- ISG-PRO hero-video.mp4 1280x720 yatay, üstte turuncu İSG-PRO.COM şeridi eklenmedi (olduğu gibi); istenirse ayrı iş.
- Gerçek yükleme henüz yok; ilk canlı koşu 15.12 12:30 TRT.
