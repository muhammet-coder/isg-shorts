# 066: Ajan ve n8n nerede çalışıyor? (01.12.2026, salt okuma)

**Sonuç:** Ajan Hetzner'de (Helsinki) bir bulut sunucusunda çalışıyor. Hetzner'de sunucu VAR.

## Makine
| Konu | Bulgu |
|---|---|
| Sağlayıcı | Hetzner Online GmbH (AS24940), Hetzner vServer (KVM) |
| Sunucu adı | `ubuntu-4gb-hel1-2` |
| Instance ID | 166612716 |
| Konum | eu-central, hel1-dc2 (Helsinki) |
| Genel IPv4 | 2.29.36.xxx |
| Boyut | 2 vCPU, 4 GB RAM, 40 GB disk (plan adı metadata'da yok) |
| İşletim sistemi | Ubuntu 26.04.1 LTS |
| Çalışma süresi | 19 gün 14 saat (son açılış 11.11.2026 17:14 UTC) |
| Kurulum | Bu sunucudaki ilk açılış 20.09.2026 10:56 UTC. Dosya sisteminin 26.08 tarihi hazır imaja ait görünüyor (çıkarım) |

## Süreçler
| Bileşen | Bu makinede mi? | Not |
|---|---|---|
| Ajan (`claude -p`) | Evet | cron, `gorev-kutusu.sh`, 30 dakikada bir |
| Telegram işleri | Evet | Sürekli çalışan ayrı bot süreci görülmedi; cron betikleri (görev bildirimi, `besle.py`, `kaynak-kaydet.sh`) |
| mbc-muhasebe, mbc-asistan | Evet | PM2 (`pm2-ajan.service`) |
| nginx, PostgreSQL 18 | Evet | systemd |
| Diğer cron işleri | Evet | mail ajanları, YouTube yükleme, yedek, kıssalar, haber arşivi |
| n8n | **Hayır** (süreç, servis, kurulum izi yok) | Aşağıya bakın |
| Docker | Yok | `docker` komutu kurulu değil |

## n8n nerede?
- Depodaki belgelere göre (`cloudflare/yayin-yolu.md`, `deploy/n8n`) n8n, siteyi SSH ile güncelliyor ve Docker ile çalışacak şekilde hazırlanmış. Bu makinede değil.
- Büyük olasılıkla site sunucusunda (Radore), ama o sunucuya girilmediği için **doğrulanmadı**.
- Görev 016'da sözü geçen eski, deneme süresi biten n8n akışı ayrı bir kurulum; nerede olduğu bu makineden anlaşılmıyor.

## isg-pro.com ile aynı makine mi?
**Farklı.** Site Radore'de (185.184.208.xxx, önünde Cloudflare); ajan Hetzner'de (2.29.36.xxx). Bu makineden Radore'ye her gece muhasebe yedeği kopyalanıyor.

## Hetzner Cloud API
Bu makinede Hetzner API anahtarı bulunamadı (ortam değişkenleri ve ev klasöründeki dosyalarda `HCLOUD`/`HETZNER` tanımı yok), bu yüzden hesaptan sunucu listesi **alınamadı**. Sunucunun varlığı metadata servisinden kesin; hangi Hetzner hesabına/projesine ait olduğu buradan görülemiyor.

## Fatura için kontrol listesi (Hetzner panelinden)
1. Projelerde `ubuntu-4gb-hel1-2` (ID 166612716, IP 2.29.36.xxx) var mı? Yoksa sunucu başka bir hesapta olabilir.
2. Kasım kullanımının faturası henüz kesilmemiş olabilir (bugün 1 Aralık); fatura tarihi panelden doğrulanmalı.
3. Ödeme yöntemi ve bakiye hangi hesaba bağlı, bakılmalı. Bu makineden fatura/bakiye görülemez.
