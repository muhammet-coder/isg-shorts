# Gorev 065: Cloudflare gecisini dogrula (nameserver degisti, 1 Aralik 2026 10:26)

Muhammet GoDaddy'de nameserver'lari clay.ns.cloudflare.com ve samara.ns.cloudflare.com yapti. Cloudflare'da SSL/TLS Full (strict), Always Use HTTPS (HSTS KAPALI), Min TLS 1.2, Cache Rule (bypass /panel /api /app), www -> kok 301 yonlendirmesi, Bot Fight Mode kapali. DNS: 16 kayit, sadece A isg-pro.com ve CNAME www proxied, digerleri DNS only (GoDaddy e-posta DKIM CNAME'leri secureserver1/2._domainkey dahil). Nameserver, DNS ve Cloudflare hesabina DOKUNMA. Soru sorma.

Bu gorev yayilma (propagation) suresi icin beklemeli: ilk kontrolu hemen yap, sonra 30 dk arayla en fazla 6 saat tekrarla (NS tamamlanmadiysa bekle). Her turu tek dosyada biriktir.

Kontroller:
1. NS: `dig NS isg-pro.com +short` (ve 1.1.1.1, 8.8.8.8 uzerinden) Cloudflare adreslerini donuyor mu. Donmuyorsa "yayilma suruyor" yaz, bekle.
2. Siteye gercek ziyaretci gozuyle curl: https://isg-pro.com/ , /rehber, /haberler, /videolar, /oyun, /forum, /app, /panel, /sitemap.xml, /robots.txt -> 200 mu; yanit basliklarinda `server: cloudflare` ve `cf-ray` var mi; http:// -> https:// 301; https://www.isg-pro.com/xyz?a=1 -> https://isg-pro.com/xyz?a=1 301 (yol ve sorgu korunuyor mu).
3. /panel, /api ve /app yanitlarinda `cf-cache-status` BYPASS/DYNAMIC olmali, HIT OLMAMALI. Genel sayfalarda cache davranisi sorun yaratmiyor mu (eski icerik gostermiyor mu) kontrol et.
4. Gercek IP duzeltmesi (064) calisiyor mu: sayac, kayit/giris hiz limiti, denetim izi Cloudflare IP'si degil gercek ziyaretci IP'sini goruyor mu (loglardan dogrula, IP'yi raporda tam yazma, maskele).
5. PayTR odeme bildirimi (callback) URL'si ve odeme akisinin Cloudflare uzerinden calistigini dogrula (sadece GET/HEAD ile erisilebilirlik; gercek odeme yapma). IPv6 kaynakli bir istekte sorun var mi bak, PayTR IP kisiti varsa raporla.
6. Sertifika: sunucu sertifikasi Let's Encrypt isg-pro.com, bitis 24.01.2027. Cloudflare proxy arkasinda yenilemenin (HTTP-01 / TLS-ALPN) calisacagini dogrula (Caddy ayari, challenge yolunun /.well-known/acme-challenge/ Cloudflare'in Always Use HTTPS kuralindan etkilenmedigi); gerekirse dry-run ile test et. Sorun varsa duzeltme onerisini sonuca yaz, siteyi bozma.
7. E-posta: MX, SPF, DKIM (brevo1/2, secureserver1/2._domainkey), DMARC TXT kayitlari Cloudflare uzerinden cozuluyor mu (`dig` ile GoDaddy eski kayitlariyla birebir ayni mi).
8. Site-kontrol (GitHub Actions) bir sonraki turda 45/45 200 donuyor mu.

Sonuc: ciktilar dali cloudflare/065-sonuc.md (tablo: kontrol, sonuc, not). Basarisiz kalem varsa nedeni ve onerilen duzeltmeyi yaz; kendi basina guvenli ve geri alinabilir olanlari duzelt, riskli olanlari yazip birak. Git icin -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com. Anahtar yazdirma.
Bitince Telegram'a kisa ozet: gecis tamam mi, basarisiz kalem var mi. Mesaji SADECE dosyalar push edilip dogrulandiktan sonra gonder (&& ile bagla), hata olursa exit 1.
