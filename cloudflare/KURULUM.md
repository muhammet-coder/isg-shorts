# Cloudflare (Free) kurulum kontrol listesi: isg-pro.com

Hazırlık: 30.11.2026. Kayıt listesi: [dns-kayitlari.md](dns-kayitlari.md). Menü adları Cloudflare/GoDaddy tarafından zaman zaman değiştirilebilir.

## 0. BAŞLAMADAN ÖNCE (zorunlu): gerçek ziyaretçi IP'si — YAPILDI (30.11.2026)

**Durum: YAPILDI (30.11.2026)**, commit `02fd55a`, ayrıntı: [064-sonuc.md](064-sonuc.md). (c) adımı için bu engel kalktı. Aşağıdaki "Etkisi" listesi düzeltmenin neden gerektiğini anlatır.

Cloudflare araya girince uygulama herkesin IP'sini **Cloudflare IP'si** olarak görür. Etkisi:
- Kayıt ve parola sıfırlama hız limiti farklı ziyaretçileri aynı kişi sayar; gerçek müşteriler engellenebilir.
- Denetim izine, sözleşme onayı kayıtlarına ve PayTR'ye yanlış IP gider.

Uygulanan çözüm: CF-Connecting-IP yalnız istek gerçekten Cloudflare IP aralığından geliyorsa kabul edilir. Sizin yapmanız gereken bir şey yok.

## Sıra

**a → b → d → e → f → g → en son c.** Ayarlar nameserver değişmeden hazır olursa site yanlış ayarla bir an bile yayında kalmaz. Ayrıca başlamadan GoDaddy'deki DNS sayfasının ekran görüntüsünü alın (geri dönüş yedeği).

### (a) Cloudflare hesabı aç
- `dash.cloudflare.com/sign-up` → e-posta + güçlü parola → e-postayı doğrula → iki adımlı doğrulamayı aç.
- E-posta olarak **isg-pro.com uzantılı olmayan** bir adres kullanın.
- Yanlış olursa: DNS sorununda hesabın e-postasına ulaşamayabilirsiniz. Geri alma: Profil → e-posta değiştir.

### (b) Siteyi ekle
- "Add a site / Add a domain" → `isg-pro.com` → **Free** plan → mevcut kayıtları tarat.
- "AI bot engelleme / robots.txt yönetimi" sorulursa kapalı bırakın (arama görünürlüğünü etkileyebilir).
- Yanlış olursa: yanlış alan adı veya ücretli plan. Geri alma: site Overview → "Remove from Cloudflare"; plan Billing'den Free'ye indirilir. Nameserver değişmediği sürece canlı siteye etkisi yoktur.

### (d) DNS kayıtlarını birebir kontrol et
- DNS → Records. [dns-kayitlari.md](dns-kayitlari.md) tablosundaki **13 kayıt** olmalı. Tarama bazılarını kaçırabilir; özellikle şunlara bakın:
  - Search Console TXT (`google-site-verification=...`)
  - 2 MX, SPF TXT, `_dmarc` TXT, brevo TXT
  - `brevo1._domainkey`, `brevo2._domainkey`, `email` CNAME ve `_autodiscover._tcp` SRV
- Bulut rengi: yalnız `@` (A) ve `www` **turuncu**; geri kalan her şey **gri (DNS only)**.
- Yanlış olursa: MX eksikse **e-posta gelmez**; SPF/DKIM eksik veya turuncuysa gönderilen postalar spama düşer ya da reddedilir; Search Console TXT eksikse mülk doğrulaması düşer. Geri alma: eksik kaydı "Add record" ile tablodan ekleyin, turuncu bulutu griye çevirin.

### (e) SSL/TLS: Full (strict)
- SSL/TLS → Overview → **Full (strict)**.
- Radore sunucusundaki sertifika şu an geçerli: Let's Encrypt, yalnız `isg-pro.com`, bitiş **24.01.2027**. Bu yüzden strict seçilir.
- Yanlış olursa: "Flexible" seçilirse sonsuz yönlendirme döngüsü olur (site açılmaz). Strict'te 526 hatası çıkarsa sunucu sertifikası geçersizdir; geçici olarak **Full** yapın.
- **Takip:** Cloudflare arkasında sertifika yenilemesinin çalıştığı denenmedi. Aralık sonunda ajana "sunucu sertifikası yenilendi mi kontrol et" deyin. Yenilenmezse: `@` kaydını geçici olarak gri yapın, yenilenince tekrar turuncu.

### (f) Always Use HTTPS: açık
- SSL/TLS → Edge Certificates → **Always Use HTTPS** → On.
- HSTS'yi şimdilik **açmayın** (geri alınması zordur).
- Yanlış olursa: döngü görürseniz önce (e)'yi kontrol edin. Geri alma: anahtarı Off yapın.

### (g) Cache Rules: panel, API, uygulama önbelleğe alınmasın
- Caching → Cache Rules → Create rule → "Edit expression":
  ```
  (starts_with(http.request.uri.path, "/panel")) or (starts_with(http.request.uri.path, "/api")) or (starts_with(http.request.uri.path, "/app"))
  ```
- Cache eligibility: **Bypass cache** → Deploy.
- Caching → Configuration → **Browser Cache TTL: Respect Existing Headers**.
- "Cache Everything" kuralı **eklemeyin**.
- Yanlış olursa: giriş/panel yanıtı önbelleğe alınırsa başka birine eski ya da kişisel içerik görünebilir. Geri alma: kuralı kapatın, Caching → Configuration → **Purge Everything**.

### (g2) www yönlendirmesi (önerilir)
- Rules → Redirect Rules → "Redirect from WWW to root" şablonu → 301, yol ve sorgu korunsun → Deploy.
- Neden: `https://www.isg-pro.com` şu an sertifika hatası veriyor. Bu kural olmadan Cloudflare arkasında **525** hatası verir. Kuralla sunucuya dokunmadan düzelir.
- Yanlış olursa: hedef de www ise döngü olur. Geri alma: kuralı kapatın.

### Kapalı kalacaklar
**Bot Fight Mode, Under Attack Mode, Rocket Loader**: PayTR ödeme bildirimi, iş ilanı beslemesi ve site yoklaması otomatik isteklerdir; engellenirse ödemeler onaylanmaz, ilanlar düşmez.

### (c) EN SON: nameserver değiştir (GoDaddy)
- Registrar: **GoDaddy**. Giriş: `dcc.godaddy.com` → Domain Portfolio → `isg-pro.com` → DNS → **Nameservers** → Change → "I'll use my own nameservers".
- `ns45.domaincontrol.com` ve `ns46.domaincontrol.com` yerine **Cloudflare'in ekranda verdiği 2 adresi** yazın → Save.
- Yayılma genelde birkaç saat, en fazla 24-48 saat. Cloudflare "Active" e-postası gönderir.
- Yanlış olursa: harf hatasında **site ve e-posta birlikte durur**. Geri alma: aynı ekrandan "GoDaddy varsayılan nameserver'ları" (ns45/ns46) seçin; ardından GoDaddy DNS kayıtlarını ekran görüntüsüyle karşılaştırın.

## Geçişten sonra kontrol (ajana: "Cloudflare geçişini doğrula")
- Site, `/app` girişi, kayıt, `/panel`, ödeme bildirimi
- Gelen ve giden e-posta testi
- Search Console doğrulaması
- Yanıt başlığında `server: cloudflare` ve statik dosyalarda `cf-cache-status: HIT`

**Acil geri dönüş (nameserver'a dokunmadan):** DNS → `@` ve `www` bulutlarını griye çevirin (trafik doğrudan Radore'ye gider; www yine sertifika hatası verir) veya Overview → "Pause Cloudflare on Site".

## Radore panelinde / sunucusunda
- `.htaccess` **geçerli değil**: sunucuda Apache/LiteSpeed değil, Caddy + Node.js (Express) çalışıyor.
- Önbellek başlıkları uygulama kodundan ayarlandı; Radore panelinde yapılacak zorunlu bir iş yok.
- İsteğe bağlı: sunucu şu an sıkıştırma yapmıyor. `deploy/Caddyfile` içine `encode zstd gzip` eklenebilir (otomatik yayın bu dosyaya dokunmaz, elle yapılır). Cloudflare ziyaretçiye zaten sıkıştırarak gönderir.

## Beklenti ve notlar
- Cloudflare Free, HTML'i varsayılan olarak önbelleğe almaz. Yük azalması esas olarak görsel, video, css/js dosyalarındadır.
- Free planda Türkiye'deki ziyaretçiler her zaman Türkiye'deki noktadan karşılanmayabilir; hız kazancını geçişten sonra ölçmek gerekir.
- Trafik Cloudflare üzerinden (yurt dışı dahil) geçeceği için gizlilik/KVKK metninin güncellenmesi gerekip gerekmediğini değerlendirin.
- `mobil.css` veya bir görsel aynı adla değiştirilirse eski kopya 1-7 gün görülebilir; Cloudflare'de "Purge Everything" yalnız Cloudflare kopyasını temizler, ziyaretçinin tarayıcısındakini temizlemez.
