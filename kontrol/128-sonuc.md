# 128: isg-pro.com aralıklı kesintisi (11.12.2026): teşhis

Saatler UTC; TR = UTC+3.

## Sonuç
- **Sunucu çökmüş ya da aşırı yüklenmiş değil.** 14:39–15:24 TR uyarısı sırasında site sunucusu (Radore) kendi adresine (https://isg-pro.com) bağlanamadı; aynı saatlerde Finlandiya'daki dış nöbetçi siteyi açık gördü.
- **Muhtemel sebep (kesin değil):** Radore ile Cloudflare arasındaki ağ yolunda geçici bir sorun. Türkiye'deki ziyaretçilerin o sırada etkilenip etkilenmediği bilinmiyor.
- **Düzeltme yapılmadı.** Yeniden başlatmayı ya da temizliği gerektiren bir sebep görülmedi. Bu makineden Radore'ye giriş de yok.

## Önce bir düzeltme
isg-pro.com Hetzner'de değil, **Radore**'de (Docker: Caddy + uygulama + n8n), Cloudflare arkasında. Hetzner makinesi (ubuntu-4gb-hel1-2) yalnız ajanın makinesi; buradaki cron/mail/Apify işleri site sunucusunun CPU ve belleğini kullanmaz.

## Bulgular
### Radore (kaynak: isg-pro-app `durum` dalı, durum.md, 13:00)
| Zaman | Kayıt |
|---|---|
| 11:30:01 | site=200, yük 0.07, bellek 986/1920 MB |
| 11:35:02 – 12:20:01 | **10 ardışık ölçüm site=000**; github=OK dns=OK ping=OK; yük 0.00–0.13; bellek 973–1002 MB |
| 12:25:01 → 13:00:01 | site=200 |

- Örnek satır: `2026-12-11T11:35:02+00:00 site=000 github=OK dns=OK ping=OK yuk=0.00 bellek=993/1920MB`
- Bot 14:39 TR'de "açılmıyor", 15:24 TR'de "açıldı" dedi; kayıtla örtüşüyor.
- Konteynerler: yeniden başlama 0, oom=false. Disk %69, swap 2 GB (167 MB kullanımda), sunucu 3 haftadır açık.
- Caddy günlüğünün görülen son 60 satırında kesinti saatine ait hata yok (Caddy erişim günlüğü kapalı: 499/504 sayımı, istek yapan IP ve yavaş istek analizi yapılamadı).
- n8n günlüğü satırlarında zaman damgası yok; kesinti saatine ait hata ayırt edilemedi.
- Kesinti sırasında yayın/deploy yok (son commit 10.12 16:20).

### Dış nöbetçi (Hetzner Helsinki, isgpro/logs/site-nobetci.log)
- 11.12, 10:00–13:00 arasındaki 5 dakikalık ölçümlerin hepsi OK (`/` ve `/rehber` 200).
- 10.12'de kısa takılmalar var ("OK (deneme 2, gecici)"): 10:10, 11:10, 12:25, 12:40. Bunlardan 10:10 ve 12:25'te Radore de site=000 yazmış (12:25'te github=FAIL ile birlikte).

### İkinci uyarı (15:50 TR civarı = 12:50)
Bu saatte iki kayıtta da hata yok (Radore 12:50 ve 12:55 site=200; nöbetçi OK). 5 dakikalık ölçümler arasına sığan kısa bir kopma olabilir; doğrulanamadı.

### Bot ayarı
n8n "Site Yoklama": 5 dakikada bir, zaman aşımı 15 sn, tekrar deneme yok (depodaki site-yoklama.json). Tek başarısız ölçümde uyarır. 15 sn kısa değil ve bu kez ~45 dk süren hata gerçek; ama kısa kopmalarda gereksiz uyarı üretebilir. Bot da siteyle aynı sunucudan yokluyor. Ayar değiştirilmedi.

### Şu anki ölçüm (Hetzner → https://isg-pro.com)
13:00: 200 / 0.28 sn, 0.13 sn, 0.45 sn. IPv4 ile: 200 / 0.25, 0.23, 0.11 sn.
`http://localhost` ölçümü anlamsız olduğu için yapılmadı (site bu makinede değil).

### Ayrı risk: ajan makinesinin diski dolu (kesintiyle ilgisi yok)
`/` %97 dolu, 1.2 GB boş (inode %11, RAM 2.5 GB uygun, swap yok). Büyükler: ~/yedek 11 GB, ~/.cache 4.8 GB, ~/isg-site 3.3 GB, /var/log 2.2 GB. Dolarsa görevler, mail ajanı kayıtları ve video üretimi durabilir.

## Yapılan değişiklik
Yok (yalnız bu rapor). Hiçbir servis yeniden başlatılmadı, dosya silinmedi, cron/ayar/kod değişmedi.

## Yapılamayanlar
- Radore'de dmesg, journalctl, erişim logu, `ps`: giriş yok; yalnız durum.md'nin verdiği kadarı görüldü.
- Cloudflare analitiği, Radore ve Hetzner panelleri: erişim yok.
- Diskte önbellek temizliği: kesintinin sebebi değil ve "silme yok" kuralı var.

## Öneriler (uygulanmadı)
1. **Tekrar ederse, o anda:** siteyi telefonda mobil veriyle aç (açılıyorsa sorun büyük olasılıkla ziyaretçi tarafında değil, sunucunun kendi yolunda).
2. **Radore'ye destek kaydı (ücretsiz):** "11.12.2026 11:35–12:25 UTC arasında sunucudan Cloudflare üzerindeki alan adımıza HTTPS bağlantısı kurulamadı; ağ/yönlendirme olayı var mıydı?"
3. **Cloudflare panelinde:** aynı saat aralığında 52x hataları ve trafik düşüşü var mı bak.
4. **Ücretsiz kod işi (ayrı görev + onay):** durum-gonder.sh hata anında curl çıkış kodunu, bağlantı süresini, hedef IP'yi ve ayrıca Cloudflare'i atlayan yerel isteği (`--resolve isg-pro.com:443:127.0.0.1`) yazsın. Böylece "sunucu mu, yol mu" kesin ayrılır.
5. **n8n botu (onayla):** uyarı için 2 ardışık hata şartı.
6. **Ajan diski (onayla):** önbellek/log temizliği ve ~/yedek için ayrı görev.

Maliyetli bir adım (sunucu büyütme vb.) önerilmiyor.
