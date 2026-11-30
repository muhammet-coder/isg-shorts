# 064: Cloudflare için gerçek ziyaretçi IP düzeltmesi (30.11.2026)

**Adım 0 tamam ve yayında.** isg-pro-app `seo-guncelleme-v88`, commit `02fd55a` (sunucu durum dosyasında doğrulandı). Nameserver, DNS ve Cloudflare hesabına dokunulmadı.

## Nasıl çalışıyor
- Yeni `src/istemci-ip.js`: bağlantı Cloudflare aralığından geliyorsa `req.ip` yerine `CF-Connecting-IP` kullanılır. Aksi hâlde hiçbir şey değişmez.
- "Bağlantı adresi", Caddy'nin yazdığı değerdir (`trust proxy = 1`).
- Aralık listesi (15 IPv4 + 7 IPv6) koda gömülü; site çalışırken dışarıdan liste çekilmez. 30.11.2026'da resmi listeyle aynı. Kontrol: `node test/cloudflare-liste-kontrol.js`. Liste eskirse yeni aralıktan gelenlerde Cloudflare IP'si görünür; sahtecilik açığı doğmaz.

## IP okunan yerler
| Yer | Durum |
|---|---|
| Kayıt ve parola sıfırlama hız limiti | `req.ip`, kapsandı |
| Denetim izi, sözleşme onayı kayıtları | `req.ip`, kapsandı |
| PayTR bildirimi günlüğü | `req.ip`, kapsandı |
| PayTR ödeme başlatma (`server.js`) | `X-Forwarded-For` elle okunuyordu, `req.ip` yapıldı |
| MBC siparişi: hız limiti, kayıt, PayTR (`mbc.js`) | aynı şekilde `req.ip` yapıldı |
| Sayaç (`trafik.js`) ve müşteri bildirimi | IP kullanmıyor, değiştirilmedi (062 kuralları aynı) |

## Değişen dosyalar
`src/istemci-ip.js` (yeni), `src/server.js`, `src/mbc.js`, `test/istemci-ip.test.js` (yeni), `test/cloudflare-liste-kontrol.js` (yeni)

## Testler
- `node test/istemci-ip.test.js`: 27/27 geçti. Cloudflare dışından sahte başlık IP'yi değiştirmiyor; Cloudflare aralığından benzetilen istekte ziyaretçi IP'si kullanılıyor; PayTR çağrıları taklit edildi.
- `npm test`: önce ve sonra 471 geçti, 8 kaldı (aynı 8; bu görevden önce de kalıyordu).
- Kopyada (üretim ayarı, geçici veritabanı): 10 adres 200; kayıt, giriş, parola sıfırlama isteği, yeni parola belirleme ve yeni parolayla giriş çalıştı.
- Canlı, yayından sonra: `/ /rehber /haberler /videolar /oyun /forum /app /panel /sitemap.xml /robots.txt` hepsi 200. Yanlış parola 401, onaysız kayıt 400, geçersiz sıfırlama jetonu 400.
- Canlı sahtecilik testi: her istekte farklı sahte `CF-Connecting-IP` ve `X-Forwarded-For` ile 6 parola sıfırlama isteği: 5 kez 200, 6. istek 429. Sahte başlıklar yok sayıldı.

## Denenmeyenler ve notlar
- Canlıda başarılı kayıt, giriş ve e-postayla parola sıfırlama **denenmedi** (gerçek hesap açmamak için). Bunlar kopyada denendi; e-posta teslimatı kopyada da denenmedi.
- Gerçek Cloudflare trafiği henüz yok. Nameserver değişince "Cloudflare geçişini doğrula" ile denetim izindeki IP'lere bakılmalı.
- Düzeltme, sunucudaki Caddy'nin varsayılan davranışına dayanır (dışarıdan gelen `X-Forwarded-For` ezilir). Sunucudaki Caddyfile'a ileride `trusted_proxies` eklenirse yeniden gözden geçirilmeli.
- Cloudflare IPv6'yı açık getirir: bazı ziyaretçiler IPv6 adresiyle görünecek. IPv6 ile PayTR ödeme başlatma denenmedi; geçişten sonra kontrol edilmeli. IPv6 kullanıcısı adres değiştirerek IP hız limitini daha kolay aşabilir.
