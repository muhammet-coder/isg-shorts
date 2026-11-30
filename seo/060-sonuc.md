# 060 sonuç (30.11.2026)

Yayın doğrulandı (site commit 71939c2): 7 adres 200, canonical www'suz, noindex/X-Robots-Tag yok, robots izinli, sitemap lastmod 2026-11-30.

| Sayfa | Kelime önce → sonra | SSS | Eklenen giden bağlantı (gövde) | Yeni gelen bağlantı | Not |
|---|---|---|---|---|---|
| /rehber/guvenlik-bilgi-formu-msds-nasil-olmali | 800 → 1337 | 4 → 6 | +4 | +3 (/, /rehber/isg-egitimi-yenileme-suresi, /talimatlar-ve-tabelalar) | genişletildi |
| /talimatlar-ve-tabelalar/santiye-giris-ve-ziyaretci-kurallari | 907 → 907 | 6 → 6 | +0 | +1 (/rehber/korkuluk-yuksekligi-yuksekte-calisma) | metin değişmedi (üst şerit eklendi) |
| /talimatlar-ve-tabelalar/mutfak-ve-yemekhane-is-guvenligi-talimati | 1308 → 1308 | 6 → 6 | +0 | +1 (/rehber/isg-egitimi-yenileme-suresi) | metin değişmedi (üst şerit eklendi) |
| /rehber/gecici-gorevlendirme-gecici-is-iliskisi-isg | 1283 → 1283 | 6 → 6 | +0 | +0 | metin değişmedi (üst şerit eklendi) |
| /rehber/is-kazasi-bildirimi-sure-ve-sorumluluk | 1006 → 1006 | 6 → 6 | +0 | +0 | metin değişmedi (üst şerit eklendi) |
| /rehber/cephe-iskelesi-guvenligi-kurulum-kontrol-listesi | 1040 → 1040 | 6 → 6 | +0 | +0 | metin değişmedi (üst şerit eklendi) |
| /rehber/risk-degerlendirmesi-nasil-yapilir | 1012 → 1020 | 6 → 6 | +1 | +0 | şerit + MSDS bağlantısı |

## Yapılanlar
- MSDS rehberi: kısa özet, teslim alma kontrol listesi, güncelleme adımları, Kanun / Yönetmelik ayrımlı mevzuat, 6 SSS, isg-pro.com çözüm kutusu, kısa title, BreadcrumbList.
- Diğer 6 sayfa zaten 700+ kelime, 6 SSS ve en az 5 ilgili bağlantıya sahipti; metinleri yeniden yazılmadı.
- Bağlantı: ana sayfa ve talimat listesine MSDS; eğitim yenileme, korkuluk ve risk rehberlerine yeni bağlantılar. /rehber listesi 7 sayfaya zaten bağlıydı.
- 7 sayfaya üstte turuncu İSG-PRO.COM şeridi. Mobil taşma testi yayın öncesi yerelde: 44 sayfa, 0 hata.
- Haber betiği (haber.py) bağlantı listesine MSDS rehberi eklendi (yedek: haber.py.yedek-060).

## Mevzuat doğrulaması (MSDS)
- Kimyasal Maddelerle Çalışmalarda Yönetmelik m.6, 8, 9: yerel konsolide metin (7.5.18709).
- KKDİK m.27, 28, 31: mevzuat.gov.tr PDF (mevzuatNo 23694), 30.11.2026. m.32: aynı metin.
- 6331 m.10, 16, 17: yerel konsolide metin (1.5.6331).
- Diğer 6 sayfanın mevzuat atıfları bu görevde yeniden doğrulanmadı (042'de yapılmıştı).

## IndexNow
Doğrulama dosyası site kökünde (herkese açık olması protokol gereği; depoda da duruyor, rapora yazılmadı). 20 adres gönderildi, yanıt HTTP 202 (202 = alındı, anahtar doğrulaması beklemede olabilir). IndexNow Bing, Yandex vb. içindir; **Google IndexNow kullanmaz**.

## Kalan eksikler
1. **www yönlendirmesi çalışmıyor (görevin 5. maddesi karşılanmadı).**
- `http://www.isg-pro.com/` → 308 → `https://www.isg-pro.com/` (www'suz adrese DEĞİL)
- `https://www.isg-pro.com/` → **açılmıyor (TLS hatası)**
- `http://isg-pro.com/` → 308 → `https://isg-pro.com/`; `https://isg-pro.com/` → 200

   Sebep: depodaki `deploy/Caddyfile` içinde www bloğu yok ve otomatik yayın sunucudaki Caddyfile'a dokunmuyor. Sunucuda elle yapılmalı:
```
cd /root/isg-platform && cp deploy/Caddyfile deploy/Caddyfile.yedek-www
printf '\nwww.isg-pro.com, http://www.isg-pro.com {\n    redir https://isg-pro.com{uri} permanent\n}\n' >> deploy/Caddyfile
docker compose -f docker-compose.prod.yml restart caddy
```
2. Google'ın dizine alması garanti değil; Search Console'da yeniden tarama istenmeli.
3. 042'de not edilen mutfak Word dosyasındaki "portör" ifadesi bu görevde değiştirilmedi.
