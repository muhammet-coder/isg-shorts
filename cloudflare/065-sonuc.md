# 065: Cloudflare geçiş doğrulaması (isg-pro.com)

**Sonuç: Geçiş TAMAM. Site çalışıyor, e-posta DNS kayıtları yerinde. 1 ayar düzeltilmeli (Browser Cache TTL). Bazı maddeler dışarıdan doğrulanamadı (aşağıda).**

Tur 1: 01.12.2026 saat 07:30 UTC (10:30 TR) ve hemen sonrası. Yayılma ilk kontrolde tamamdı; 30 dakikalık tekrar turu gerekmedi. Nameserver, DNS, Cloudflare hesabı ve sunucuya dokunulmadı. Kod değiştirilmedi.

## Tablo

| Kontrol | Sonuç | Not |
|---|---|---|
| 1. NS (varsayılan, 1.1.1.1, 8.8.8.8) | GEÇTİ | Üçü de clay / samara.ns.cloudflare.com |
| 2. `/ /rehber /haberler /videolar /oyun /forum /app /panel /sitemap.xml /robots.txt` | GEÇTİ | Hepsi 200, `server: cloudflare`, `cf-ray` var (HEL noktası) |
| 2. http → https | GEÇTİ | 301, yol ve sorgu korunuyor |
| 2. `https://www.../xyz?a=1` | GEÇTİ | 301 → `https://isg-pro.com/xyz?a=1`. `http://www` iki adımda gider (önce https://www, sonra kök). Eski www TLS hatası kalktı |
| 2. IPv4 / IPv6 / TLS | GEÇTİ | İkisi de 200; TLS 1.1 reddediliyor, 1.2 kabul; HSTS başlığı yok |
| 3. `/panel /app /api` önbelleği | GEÇTİ | `cf-cache-status: DYNAMIC`, HIT yok, `no-store` korunuyor (`/api/ilanlar`, `/api/istatistik` DYNAMIC) |
| 3. Eski içerik | GEÇTİ | `/ /haberler /videolar /rehber /sitemap.xml /robots.txt /mobil.css /sw.js /hero.jpg` Cloudflare ve doğrudan sunucu içeriği birebir aynı. HTML'e betik eklenmiyor |
| 3. Tarayıcı önbellek süresi | **BAŞARISIZ (küçük)** | Cloudflare bazı dosyalarda süreyi 4 saate yükseltiyor (aşağıda) |
| 4. Gerçek IP (hız limiti) | GEÇTİ (davranış testi) | Aşağıda |
| 4. Denetim izindeki IP | **DOĞRULANAMADI** | Denetim izi veritabanında; ajanın erişimi yok, sunucu durum dalında uygulama günlüğü yok |
| 4. Sayaç | GEREK YOK | Sayaç IP kullanmıyor (064) |
| 5. PayTR bildirim adresi erişimi | GEÇTİ (sınırlı) | GET/HEAD 404 (yalnız POST tanımlı, beklenen), IPv4 ve IPv6; OPTIONS 200 `allow: POST`. Doğrulama sayfası (challenge) yok |
| 5. Gerçek POST bildirimi / ödeme | **DENENMEDİ** | Ödeme yapılmadı |
| 5. PayTR IP kısıtı | Kodda yok | Bildirim yalnız imza (hash) ile doğrulanıyor. PayTR panelindeki ayarlar görülemedi |
| 6. Sunucu sertifikası | GEÇTİ | Let's Encrypt, `isg-pro.com`, bitiş 24.01.2027, doğrulama kodu 0. Ziyaretçi Cloudflare sertifikasını görüyor (`*.isg-pro.com`, bitiş 01.03.2027) |
| 6. Yenileme yolu | UYGUN görünüyor, **yenileme denenmedi** | Aşağıda |
| 7. MX, SPF, DMARC, TXT, brevo1/2, secureserver1/2, email, _domainconnect, SRV | GEÇTİ | Cloudflare ve 8.8.8.8 yanıtı GoDaddy (ns45) ile birebir aynı; DKIM hedefleri anahtara çözülüyor; DS yok |
| 7. www / A kaydı | Beklenen fark | Proxied olduğu için Cloudflare IP'leri döner (www CNAME görünmez) |
| 7. Gerçek e-posta gönderme / alma | **DENENMEDİ** | Yalnız DNS kontrol edildi |
| 8. site-kontrol | GEÇTİ | Elle tetiklendi (07:31 UTC, run 46599065617): sitemap 45 adres + ana sayfa = 46 satırın hepsi 200, hatalı 0; www 301, http 301 |

## 3. Tarayıcı önbellek süresi
| Dosya | Sunucunun verdiği | Cloudflare'in ziyaretçiye verdiği |
|---|---|---|
| /robots.txt | public, max-age=3600 | public, max-age=14400 |
| /hero.jpg | public, max-age=3600 | public, max-age=14400 |
| /sw.js | no-cache | max-age=14400 |

`mobil.css` (1 gün), ikonlar (7 gün) ve `manifest.webmanifest` değişmemiş.

- Neden: Caching → Configuration → **Browser Cache TTL** büyük olasılıkla varsayılan "4 hours" kalmış.
- Düzeltme (Muhammet): bu ayarı **Respect Existing Headers** yapın, ardından **Purge Everything**. Geri alınabilir.
- Etki: değişen hero.jpg / robots.txt 4 saate kadar eski görülebilir. Cloudflare hesabına dokunulmadı.

## 4. Gerçek IP testi (parola sıfırlama limiti, olmayan e-posta ile)
- IPv4, her istekte farklı sahte `X-Forwarded-For`: 5 kez 200, sonra 429.
- Hemen ardından IPv6: yine 5 kez 200, sonra 429. İki bağlantı ayrı ziyaretçi sayılıyor.
- Aynı IPv4'ten Cloudflare'i atlayıp doğrudan sunucuya: 429. Yani Cloudflare üzerinden gelen istek, ziyaretçinin kendi IPv4 adresiyle sayılmış.
- Doğrudan sunucuya sahte `CF-Connecting-IP`: yine 429 (başlık yok sayılıyor). Cloudflare üzerinden aynı başlığı göndermek Cloudflare tarafından 403 (error 1000) ile reddediliyor.
- Kayıt limiti ve denetim izi aynı `req.ip` değerini kullanıyor; kayıt limiti ayrıca denenmedi. Cloudflare IP listesi resmi listeyle aynı (22/22).
- **Muhammet kontrolü:** panelde denetim izine bakın. 01.12 saat 10:30 civarındaki "parola sıfırlama: kayıtsız e-posta denendi" ve "RET-hiz-limiti" satırları (ajan testi, e-posta gönderilmedi) `104.x`, `172.64-71.x`, `162.158.x` ile başlamamalı.

## 5. PayTR: kontrol edilmesi gerekenler
- **PayTR mağaza panelinde Bildirim URL tam olarak `https://isg-pro.com/api/odeme/paytr-bildirim` olmalı.** `http://` veya `www` yazılıysa artık 301 döner; PayTR bildirimi ulaşmayabilir ve ödeme onaylanmaz. Panel görülemediği için doğrulanamadı.
- IPv6: ödeme başlatırken ziyaretçinin IP'si PayTR'ye `user_ip` olarak gidiyor. Artık IPv6 ziyaretçilerde bu IPv6 adresi olacak. PayTR'nin kabul edip etmediği **doğrulanmadı** (token isteği gönderilmedi). Öneri: telefon mobil verisinden bir ödeme sayfası açmayı deneyin (ödemeyi tamamlamadan); "PayTR: ..." hatası çıkarsa PayTR'ye IPv6 desteğini sorun veya ajana IPv6 için çözüm hazırlatın.
- PayTR'ye giden istekler sunucudan doğrudan çıkıyor; Cloudflare bu yönü etkilemez.

## 6. Sertifika yenileme
- Caddyfile'da yalnız `isg-pro.com { reverse_proxy isg:3000 }` (depodaki kopya); Caddy sertifikayı kendi yeniliyor.
- `http://isg-pro.com/.well-known/acme-challenge/...` Cloudflare'in 301'ine takılmıyor: yanıt sunucudaki Caddy'nin 308'i (ana sayfada ise Cloudflare 301 veriyor). Yani istek sunucuya ulaşıyor. Sunucu günlüğünde de HTTP challenge işleyicisinin bu yola gelen isteklere baktığı görülüyor.
- HTTP-01 proxy arkasında çalışması beklenir. TLS-ALPN-01 çalışmaz (TLS'i Cloudflare sonlandırıyor); Caddy diğer yönteme geçebilir.
- Dry-run yapılamadı: sunucuya erişim yok.
- Sunucu günlüğündeki yenileme penceresi: **24-26.12.2026** (seçilen an değişebiliyor; örnek 25.12).
- **Takip: 27.12.2026'da** "sunucu sertifikası yenilendi mi" kontrolü. Yenilenmediyse 24.01.2027'den önce `@` kaydını geçici olarak gri (DNS only) yapın, yenilenince tekrar turuncu. Strict modda süresi dolan sertifika siteyi 526 hatasıyla kapatır.
- `www` için sunucuda sertifika yok; yönlendirme Cloudflare'de yapıldığı için sorun değil. Cloudflare yönlendirme kuralı kapatılırsa www bozulur.

## Muhammet'in yapacakları (öncelik sırasıyla)
1. PayTR panelinde Bildirim URL'sini kontrol et.
2. Cloudflare → Browser Cache TTL → Respect Existing Headers → Purge Everything.
3. Panelde denetim izi IP'sine bak.
4. Bir e-posta gönder, bir e-posta al (isg-pro.com adresiyle).
5. 27.12.2026'da sertifika yenileme kontrolü iste.
