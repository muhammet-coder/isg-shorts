# isg-pro.com yayın yolu ve sunucu incelemesi (30.11.2026)

## Yayın yolu: zip DEĞİL, git push
1. `muhammet-coder/isg-pro-app` deposunun `seo-guncelleme-v88` dalına push (`main` eski).
2. n8n akışı "GitHub Otomatik Güncelleme" 3 dakikada bir, SSH ile `deploy/guncelle.sh` çalıştırır.
3. Betik: git çek → kodu yedekle (`/root/yedekler`, son 10) → rsync (`.env`, `data/`, `deploy/Caddyfile` hariç) → `docker compose -f docker-compose.prod.yml up -d --build` → ana sayfa 200 değilse geri al.
4. Sonuç Telegram'a; sunucu durumu `durum` dalında `durum.md`.

Ajanın Radore sunucusuna doğrudan erişimi (SSH/FTP/panel) kullanılmadı; tek yol bu push'tur.

## Dışarıdan inceleme (değişiklik öncesi)
| Konu | Gözlem |
|---|---|
| Barındırma | 185.184.208.245, RIPE kaydı Radore Veri Merkezi |
| Yığın | `via: 1.1 Caddy` + `x-powered-by: Express`. Apache/LiteSpeed/Nginx değil; Docker içinde Caddy 2 → Node.js. `.htaccess` işlemez |
| HTTP sürümü | HTTP/2, HTTP/3 duyuruluyor (`alt-svc: h3`) |
| Server başlığı | HTTPS 200 yanıtında yok; HTTP yönlendirmesinde `Server: Caddy` |
| Cache-Control | `/` no-cache; css, görsel, video, `/app`, `/panel`: `public, max-age=0` |
| Set-Cookie | İncelenen yanıtlarda yok |
| Content-Encoding | Yok (br/gzip istense de sıkıştırma yapılmıyor) |
| HTTPS yönlendirmesi | `http://isg-pro.com` → 308 → `https://isg-pro.com/` (Caddy otomatik) |
| www | www → apex yönlendirmesi **yok**. `http://www` → 308 → `https://www`, orada TLS el sıkışması başarısız (Caddyfile'da www bloğu yok) |
| Sertifika | Let's Encrypt, yalnız `isg-pro.com`, 26.10.2026 – 24.01.2027 |

## Yapılan önbellek değişikliği (commit 16b0667, `src/server.js`)
- css/js 1 gün; görsel/video/pdf/docx 7 gün; font 30 gün; `hero.jpg`, `tanitim.mp4`, `robots.txt` 1 saat.
- `/panel`, `/app`, `/api` (ve `app.html`, `panel.html`): `no-store`. Giriş ve kayıt uçları `/api` altındadır.
- Herkese açık `/api/ilanlar` (300 sn) ve `/api/istatistik` (900 sn) kendi kısa önbelleğini korur.
- HTML ayarı değişmedi (no-cache, 10 dk veya 1 saat).
- Bilinen yan etki: `/app` (yaklaşık 560 KB) artık her açılışta yeniden iner; önceden değişmemişse 304 dönüyordu.
- Yerel kopyada denendi; `npm test` önce ve sonra 471 geçti / 8 kaldı (aynı eski hatalar).
- Geri alma: `git revert 16b0667` ve push. Tarayıcıların sakladığı statik kopyalar süreleri dolana kadar kalır.

## Canlı doğrulama
| Adres | Kod | Cache-Control |
|---|---|---|
| / | 200 | no-cache |
| /rehber | 200 | public, max-age=3600 |
| /haberler | 200 | no-cache |
| /videolar | 200 | public, max-age=600 |
| /oyun | 200 | no-cache |
| /panel | 200 | no-store |
| /app | 200 | no-store |
| /rehber/risk-degerlendirmesi-nasil-yapilir | 200 | public, max-age=3600 |
| /sitemap.xml | 200 | no-cache |
| /robots.txt | 200 | public, max-age=3600 |
| /app.html | 200 | no-store |
| /panel.html | 200 | no-store |
| /api/site-ayar | 200 | no-store |
| /api/saglik-durum | 200 | no-store |
| /api/ilanlar | 200 | public, max-age=300 |
| /mobil.css | 200 | public, max-age=86400 |
| /sw.js | 200 | no-cache |
| /manifest.webmanifest | 200 | no-cache |
| /icon-192.png | 200 | public, max-age=604800 |
| /apple-touch-icon.png | 200 | public, max-age=604800 |
| /hero-video.mp4 | 200 | public, max-age=604800 |
| /hero.jpg | 200 | public, max-age=3600 |
| /tanitim.mp4 | 200 | public, max-age=3600 |

Uyumsuz: 0
