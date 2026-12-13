# Görev 133 – "Haberler arşivi HATA: HTTP Error 503" teşhisi (yalnız okuma)

Ölçüm: 13 Aralık 2026 ~09:30–09:35 TR (06:30–06:35 UTC), Hetzner/Helsinki ajan makinesi.

## Kısa sonuç
**503, isg-pro.com'dan gelmiyor; YouTube'un RSS sunucusundan geliyor** (`server: YouTube RSS Feeds server`, gövde "Error 503 (Server Error)!!1"). Radore/Cloudflare tarafında bir kesinti bulgusu YOK. (Kesin: betik kodu + canlı tekrar ile doğrulandı.)

## 1) Ölçüm tablosu (5 tur, ~30 sn arayla; kod/süre)
| Sayfa | Sonuç (5 turda) | Süre |
|---|---|---|
| /haberler | 200 ×5 | 0,11–0,19 sn |
| / | 200 ×5 | 0,11–0,24 sn |
| /haberler/2026-12-12-amasra-…-isg2-sinavi | 200 ×5 | 0,10–0,16 sn |
| /istatistik | 200 ×5 | 0,11–0,19 sn |
| **youtube.com/feeds/videos.xml?channel_id=… (RSS)** | **503 çoğunlukla, ara sıra 200** (ilk 4 turda 503,503,200,503; ayrı denemelerde 200/503/503, 200/503) | 0,03–0,31 sn |

isg-pro.com başlıkları: `HTTP/2 200`, `server: cloudflare`, `cf-cache-status: DYNAMIC`, cf-ray …-HEL; retry-after yok.
YouTube 503 gövdesi (ilk 300 karakter): `<!DOCTYPE html><html lang=en> … <title>Error 503 (Server Error)!!1</title> …` (Google hata sayfası; Cloudflare/nginx/uygulama değil). Anahtar/token yok.

## 2) Betik analizi (kod DEĞİŞTİRİLMEDİ)
- Betik: `/home/ajan/isgpro/haber-arsivi/haber.py`, cron `*/20 * * * * … haber.py gunluk` (log: `isgpro/logs/haber-arsivi.log`).
- Hata nereden çıkıyor: `gunluk()` → videosu henüz eşleşmemiş (son 7 gün) bülten için `video_bul()` → `getir('https://www.youtube.com/feeds/videos.xml?channel_id=UCDJ3…', deneme=3)`. `getir()` zaman aşımı 30 sn, 3 deneme, denemeler arası 5 sn; 3'ünde de 503 gelirse hata yukarı fırlar.
- `main()` hatayı log'a `HATA: …` yazar, çıkış kodu 1 ile biter; Telegram uyarısını günde 1 kez gönderir (`durum/hata-<tarih>` işareti). Başka bir şey yapmaz; 20 dk sonra cron yeniden dener.
- isg-pro.com'u okuyan `getir` çağrıları (`dogrula()` ve `/videolar`) hataları kendi içinde yakalayıp 15 sn arayla 48 kez dener; bunlar bu hatayı Telegram'a taşımaz. Yani uyarı metni "Haberler arşivi" olsa da kaynağı site değil, YouTube RSS.
- Salt-okunur tekrar: aynı RSS isteği tekrar atıldı → kısmen 200, kısmen 503 (aralıklı). isg-pro.com/haberler her seferinde 200.

## 3) Zaman çizgisi (haber-arsivi.log, saatler TR)
| Tarih | 503 kayıtları |
|---|---|
| 9 Ara | 09:20, 10:20 |
| 12 Ara | 07:40, 08:00, 08:20, 09:20, 10:00, 10:20, 10:40 |
| 13 Ara | 09:20 (şikâyet edilen) |
Aralarda koşular başarılı ("yayında ve doğrulandı"): arşiv 13 Ara itibarıyla 18 bülten sayfası, 12 Aralık bülteni canlıda ve videoyla eşleşmiş. Yani aralıklı, kendiliğinden geçiyor; kalıcı değil. 11 Aralık'ta bu log'da 503 yok.
- 11 Aralık 14:35–15:25 TR ECONNABORTED kesintisi: `site-nobetci.log`'da 10–13 Aralık için "OK" dışında kayıt yok (yalnız 10 Ara 4 kez "OK (deneme 2, geçici)"; 11 Ara 11:00–13:00 UTC satırları OK). Bu nedenle bugünkü uyarı 11 Aralık olayıyla **aynı değil, ilgisiz** görünüyor (o olayın izi bu nöbetçi logunda yok; dış tarafta olmuş olabilir – bu görevde doğrulanamadı).
- Diğer 5xx/zaman aşımı kaydı (isg-pro.com için) 11–13 Aralık ajan loglarında bulunmadı.

## 4) Ajan makinesi / ağ
Disk %52 (18 GB boş), RAM 1,1/3,8 GB kullanımda (2,7 GB kullanılabilir), yük 0,32, uptime 31 gün. DNS `dig isg-pro.com`: 1 ms (Cloudflare 104.21.90.224, 172.67.205.173). mtr 5 paket: Hetzner→Cloudflare %0 kayıp, son atlama ~1,6 ms. Hetzner tarafında sorun yok. (Not: önceki not "ajan diski %97" idi; şimdi %52, sorun yok.)

## 5) Sebep
- **Kesin:** 503'ün kaynağı YouTube RSS (başlık `server: YouTube RSS Feeds server`), betik 3 denemede de 503 alınca hata verip Telegram'a "Haberler arşivi HATA" yazdı. isg-pro.com 5/5 turda 200 ve hızlı; nöbetçi logunda arıza yok.
- **Muhtemel (kanıtsız):** YouTube RSS'in bu IP'ye (Hetzner veri merkezi) aralıklı 503 vermesi, yani oran sınırlama/yoğunluk. Nedeni YouTube dışından doğrulanamaz.
- Radore/Cloudflare'da arıza kanıtı yok; "sorun site sunucusunda" denemez.

## 6) Muhammet için önerilen sonraki adım
- Radore'de yapılacak bir şey YOK; siteye dokunma/yeniden başlatma gerekmez.
- Uyarı geldiğinde sitenin açık olduğunu telefondan kontrol et: isg-pro.com/haberler açılıyorsa uyarıyı yok say. Arşiv bir sonraki 20 dk'lık koşuda kendiliğinden tamamlanıyor.
- İstersen ayrı bir görevde (onayınla) betiğin YouTube RSS hatasını site hatasından ayrı ve sessiz geçmesi (daha çok deneme / sadece kalıcı olursa uyarı) düzenlenebilir; bu görevde hiçbir şey değiştirilmedi.
