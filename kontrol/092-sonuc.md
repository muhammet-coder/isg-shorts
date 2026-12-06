# Görev 092 — "En uyanık kötü niyetli kullanıcı ne yapar" suistimal denetimi

Durum: TAMAM. Kod değişikliği YOK, canlıya alma YOK, canlıda hesap/kayıt AÇILMADI, canlı veriye dokunulmadı.

## Yöntem ve sınırlar (dürüstlük notu)
- **Dinamik saldırı testleri YEREL kopyada** (aynı kod, 5b14e14 = canlı dal; geçici veritabanı, yalnız 127.0.0.1) yapıldı. Canlıda hesap açmak üretim verisi doğurur, 088 engeline ve patrona Telegram bildirimine takılır; bu yüzden canlıya yalnız **anonim, salt-okuma ≈ 40 istek** (UA `isgpro-ajan dogrulama`) atıldı: başlıklar, CORS, hata gövdesi, kaynak sızıntısı yolları, test-ödeme uçları. 086/088 engelleri kapatılmadı.
- Canlı ortam değişkenleri (PAYTR_TEST, SITE_KOK, e-posta açık mı) okunamadı; bunlar "kodda böyle, canlıda doğrulanmalı" diye işaretli.
- Betikler (değişmeden tekrar çalıştırılabilir): `/home/ajan/isg-site/092/` → `redteam.js` (+ `redteam-cikti.txt` ham çıktı), `ek.js`, `tur.js`, `xss-kanit.js`. 091 ile çakışan kısım tekrarlanmadı: **091 (katalog bantsız çekme, paketin sunucuda zorlanmaması, ücretsiz docx/pdf, zayıf filigran, demo modu) aynen geçerli**; aşağıda yalnız yeni/doğrulanan kısım var.
- **Özet hüküm:** canlı müşteri verisi SIZINTISI kanıtlanmadı (IDOR temiz, platform uçları kapalı, kaynak dosyalar kapalı). Ama **lisans/kota atlama VAR** ve birkaç yüksek riskli açık 1 gün içinde kapatılmalı → ACİL (lisans atlama), veri sızıntısı değil.

---
## EN KRİTİK 10 BULGU (risk sıralı)

### 1. YÜKSEK/ACİL (ticari) — Çıktı kotası, paket ve deneme bandı yapısal olarak istemciye bağlı; dürüst olmayan kullanıcı hepsini atlar
Kanıt (yerel, `tur.js`): aktif Pro firmada Risk 3. belge `403` (kota çalışıyor), PKD `403`; **aynı belgeyi `tur: DOF` diye beyan edince `200`, 12 kez üst üste `200`**. Sunucu belgenin ne olduğunu bilemez: belge tarayıcıda üretiliyor, `tur`/işyeri adı/içerik özeti istemcinin beyanı. Ek yollar (kod, app.html): (a) sunucuya ulaşılamayınca aktif firmaya 1 çevrimdışı çıktı (`ciktiCevrimdisi`); kuyruk yalnız `localStorage`'da → istek engellenip anahtar silinince sınırsız, kotasız, logosuz, kodsuz çıktı; (b) `denemeMi` global fonksiyon, `$('paket').value` seçim kutusu, `API.yerel` demo modu konsoldan ezilir (ÖRNEKTİR bandı, paket menüsü, `ornekChk` yalnız istemcide); (c) kopyalanan app.html'den kontrol kodu silinebilir.
Sunucu tarafı gerçekten **çalışan** kapılar: giriş (402), `/api/cikti-izni` (askıda/iptal/süresi dolmuşta 403), logo zorunluluğu, işyeri sınırı (dürüst istemciye).
Risk: "satın almadan sınırsız belge" ve "Starter'a Enterprise" mümkün; gerçek koruma yok, yalnız sürtünme.
Önlem (kademeli): ① çevrimdışı yolu kapat (aktife de yalnız son 1 saatte başarılı izin alınmışsa; ya da hiç) 2–3 sa; ② değerli şablon/katalog içeriğini lisanslı API'den ver (paket süzmeli) 5–8 gün; ③ gerçek çözüm = belge üretimini sunucuda yapıp PDF dönmek (Puppeteer/Chromium) 3–5 hafta. Gerçekçi hedef: "bilgili kullanıcı için pahalı, sıradan kullanıcı için imkânsız".

### 2. YÜKSEK — Lisans askıda/iptal/süresi dolmuş, kullanıcı pasif, parola değişmiş: eski jeton 8 saat TAM yetkili (091-5 doğrulandı + genişledi)
Kanıt (yerel): lisans askıda/iptal/2020'de bitmiş → **eski jetonla `/api/katalog` 200 (47 KB), `/api/riskler` 200, `/api/me` 200**, yeni giriş 402. Yönetici bir kullanıcıyı pasife alınca o kullanıcının eski jetonuyla `GET riskler 200`, **`POST riskler 201` (yazma da)**. Parola değiştirince eski jeton `/api/katalog` 200. Aynı hesapla 6 eşzamanlı oturum 200 (oturum sınırı yok; "oturumu sonlandır" yok; çalışan işten çıkınca erişim 8 saat sürer).
Önlem: `kimlik()` içinde zaten yapılan kullanıcı sorgusuna `aktif`, `oturum_surumu` (parola/pasif/çıkışta artar, JWT'ye yazılır), firma lisans durumu (60 sn önbellek) eklemek; jeton 2 saat. **3–4 saat.** Oturum listesi/çıkış için ek 0,5 gün.

### 3. YÜKSEK — Giriş kaba kuvvet / parola doldurma (credential stuffing) engeli YOK
Kanıt (yerel): aynı hesaba 40 yanlış parola → 40×`401`, 5,4 sn, kilit/429/gecikme yok; sonra doğru parola `200`. Uygulamada hiçbir hız sınırlayıcı yok (kodda `rateLimit` yok; yalnız kayıt 10/sa, sıfırlama 5/sa, belge doğrula 30/dk, MBC 8/sa). Parola politikası: en az 8 karakter, karmaşıklık yok. bcrypt `compareSync` ≈135 ms olay döngüsünü bloklar → saniyede ~7 deneme tek çekirdeği doldurur. Hesaplarda TC kimlik ve sağlık kaydı var → asıl risk.
Önlem: e-posta+IP başına kademeli gecikme/kilit (5 hata → 15 dk), `bcrypt.compare` (async), Cloudflare rate-limit kuralı `/api/auth/login` ve `/api/parola-sifirla-istek`, yaygın-parola listesi reddi. **3–4 saat** (CF kuralı 30 dk).

### 4. YÜKSEK — Hoş geldin e-postasında HTML enjeksiyonu + doğrulanmamış e-postayla hesap açma → "resmi" gönderenden oltalama + posta yağdırma
Kanıt (kod, `src/eposta.js:89-101`): `firma`, `ad`, `eposta` HTML'e **ham** yazılıyor (aynı dosyada `esc()` var, kullanılmıyor). Kayıtta e-posta doğrulaması yok (`/api/kayit`). Saldırgan, mağdurun e-postasıyla `firma = <a href="https://kotu.example">Hesabınızı doğrulayın</a>` kaydederse mağdura İSG-PRO şablonuyla, üstelik **patron e-postasına da** ("Yeni kayıt", Patron Paneli düğmesinin yanında) enjekte bağlantı gider. Ek sonuç: mağdurun adresi saldırgan tarafından "deneme kullanıldı" olarak 088 tablosuna yazılır → mağdur sonradan gerçekten kayıt olamaz ("Bu bilgilerle daha önce deneme kullanıldı"). IP başına 10/sa, IP çevirerek sınırsız. Canlıda e-posta gönderimi açık mı doğrulanamadı (yerelde kapalı).
Önlem: `esc()` (10 dk) + **e-posta doğrulama bağlantısı** (hesap doğrulanana kadar deneme başlamaz; bu madde 6'yı da kapatır). **0,5–1 gün.**

### 5. ORTA-YÜKSEK — app.html `esc()` tırnakları kaçırmıyor → öznitelik enjeksiyonu (XSS)
Kanıt: `app.html:2839` `esc` yalnız `& < >` çevirir (panel.html'deki `esc` `" '` da çevirir). Uygulamada 197 `innerHTML`, `onclick="…'+esc(x)+'…"` kalıbı 11, `value="${esc(…)}` 7 yerde. **Gerçek tarayıcıda kanıt** (`xss-kanit.js`, Playwright, yerel): `m.unvan` kalıbıyla (app.html:4334, `'` siliniyor ama `"` değil) `" onmouseover="window.__xss=1" x="` → öznitelikler `[onclick, onmouseover, x]`, **kod çalıştı**. Etki: aynı firmada düşük yetkili kullanıcı/taşeron, yöneticinin göreceği alana yük yazarsa yöneticinin `localStorage.isg_token` (8 saat tam yetki) çalınır; OSGB'de müşteri firmalar/personel adı gibi alanlar. 089 platform paneli (panel.html) tırnak kaçırıyor, ayrı bir açık bulunmadı.
Önlem: `esc`'e `"` ve `'` ekle (**15 dk**, regresyon `npm test`), inline `onclick` değerlerini `data-` + olay dinleyicisine taşı (1–2 gün), CSP ek (madde 7). Jeton `localStorage`'da; httpOnly çerez geçişi büyük iş (3–4 gün) — şimdilik gerek yok.

### 6. ORTA-YÜKSEK — 088 deneme engeli kolayca aşılıyor; doğrulama yok
Kanıt (yerel): aynı kişi, **aynı catch-all alan adında 5 yeni e-posta + farklı unvan + farklı telefon → 5×`201`** (14 gün Pro ×5). Gmail nokta/+etiket doğru yakalanıyor (`403`); `mailinator`, `yopmail.fr` `403` ama `guerrillamail.info` `201` (liste eksik, ~50 alan adı; yenileri her hafta çıkar). E-posta/telefon doğrulaması YOK, vergi no formda yok, CAPTCHA yok (yalnız `website` bal küpü alanı: basit botu yakalar, hedefli botu değil). IP sınırı 10/sa → mobil veri/VPN ile sınırsız zincir. İkinci yan etki: **engellenen denemeler IP sayacına girmiyor** (sayaç yalnız başarılı kayıtta artıyor) → saldırgan aynı engelli e-postayla sınırsız istek atar; her biri denetim izine satır + **patrona Telegram mesajı** yazar (bildirim yağmuru / iz şişirme).
Önlem: e-posta doğrulama (madde 4 ile birlikte), Cloudflare Turnstile (ücretsiz) kayıt formuna, engellenen deneme için de IP sayacı + Telegram özeti (günlük tek mesaj), "tek kullanımlık alan adı" listesini dış listeyle büyüt, ödeme yöntemi/kart parmak izi gerektiren "gerçek" deneme (isteğe bağlı), SMS doğrulama (maliyet). **1–1,5 gün** (SMS ayrıca 1 gün + maliyet).

### 7. ORTA — Güvenlik başlıkları tamamen yok; bilgi sızdıran başlık
Kanıt (canlı, `curl -I`): `/`, `/app`, `/api/me`'de **HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy YOK**; `X-Powered-By: Express` açık. `/app` ve `/panel` başka sitede `<iframe>`'e alınabilir (tıklama gizleme; `/panel` platform anahtarı giriş kutusu). CORS kapalı (`Access-Control-Allow-Origin` yok) → iyi. Canlı hata gövdesi yığın göstermiyor ("Bad Request") → iyi (yerelde test modunda yığın görünüyor, üretimde değil). Canlıda `/.env`, `/.git/HEAD`, `/src/*`, `/package.json`, `/data/isg.db`, `/deploy/*` hep 404; `/api/platform/*` 403.
Önlem: Cloudflare Transform Rule (başlık ekleme, kod gerektirmez) ya da Express'e 10 satır: `X-Frame-Options: DENY` (`/oyun` gömme gerekmiyorsa), `nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, HSTS (Cloudflare "Always Use HTTPS"+HSTS), `app.disable('x-powered-by')`. **2–3 saat.** CSP: önce yalnız rapor modunda (inline script çok, enforce 1–2 gün).

### 8. ORTA — Sahte "doğrulanmış belge" kodu üretilebilir (/dogrula)
Kanıt (yerel): giriş yapmış herhangi bir kullanıcı (deneme dahil) `POST /api/cikti-izni/kuyruk` ile `ISG-C-ABCD2345` + istediği işyeri adı gönderdi → `GET /api/dogrula/ISG-C-ABCD2345` → `200 {"gecerli":true, "isyeri":"Buyuk Holding A.S.", "uretici":"ISG-PRO ile üretilmiştir"}` (deneme hesabında "(DENEME - ÖRNEKTİR)" etiketi var; **aktif hesapta etiket de yok**). Geçici kodlar HMAC'siz; kuyruk kota/logo/izin denetiminden geçmiyor; istek başına 20 kod, sınırsız istek. Etki: İSG-PRO adını taşıyan sahte doğrulama; itibar/hukuk riski.
Önlem: geçici kodlarda "çevrimdışı üretildi — içerik doğrulanmadı" etiketi, işyeri adını göstermeme, günlük üst sınır, gerçek kodlarla karışmayan ön ek. **1–2 saat.**

### 9. ORTA — Ödeme/lisans: temel doğru, üç boşluk
Doğru olanlar: fiyat yalnız sunucuda (istemciden `tutar/brut` gönderimi yok sayılıyor), PayTR bildirim HMAC + zamanlama-güvenli karşılaştırma, aynı ödeme iki kez işlenmez, tutar eşleşmesi, `testonay` **canlıda 404** (test modu kapalı), platform uçlarına müşteri jetonu/yanlış anahtarla 403, ücretsiz uzatma yolu yok (`paket-talep` yalnız talep).
Boşluklar: (a) `PAYTR_TEST` varsayılanı `1` (kod: `process.env.PAYTR_TEST === '0' ? '0' : '1'`); canlıda `0` değilse test kartıyla "başarılı" bildirim lisans uzatır — **canlı değeri doğrulayamadım, Muhammet kontrol etmeli**; (b) **iade/chargeback/iptal bildirimi işlenmiyor** (`tamamla` yalnız `bekliyor` kaydı işler; lisans bitişe kadar açık kalır, uyarı da yok); (c) `/api/odeme/donus` PayTR modunda iyzico doğrulamasına düşüp bekleyen kaydı `basarisiz` yapabilir → sonradan gelen gerçek başarılı bildirim yok sayılır (ödeyen müşteri lisans alamaz; yalnız kendi kaydı, ama destek yükü). Ayrıca platform anahtarı `!==` ile karşılaştırılıyor ve hız sınırı yok (40 yanlış deneme 403; ≥16 karakter zorunlu → pratik risk düşük).
Önlem: panelde "ödeme modu: TEST/CANLI" göstergesi + açılışta `PAYTR_TEST` uyarısı (30 dk); iade/chargeback için PayTR bildirimini işle veya haftalık elle kontrol listesi (2–3 sa); `donus`'a sürücü kontrolü (30 dk); `timingSafeEqual` + yanlış anahtar sınırı (30 dk).

### 10. ORTA-DÜŞÜK — Kamuya açık içerik: hız sınırı yok, her istek kaynağa gidiyor; hesap numaralandırma (kayıt)
Kanıt (canlı): `/app.html` 583 KB, `/panel` 74 KB, docx şablonları (091) anonim; HTML'de `cf-cache-status: DYNAMIC` (Cloudflare önbelleği yok; her bot isteği sunucuya düşer); robots yalnız `/api/` kısıtlıyor; `/api/istatistik`, `/api/ilanlar`, `/api/mbc/katalog`, `/api/site-ayar` (künye, vergi no dahil, sözleşme gereği açık) toplu çekilebilir; uygulama içinde hız sınırı yok. Telif/kopya: rehber ve talimat HTML'i kopyalanabilir.
Hesap numaralandırma: **giriş ve parola sıfırlama TUTARLI (iyi; yerelde aynı gövde)**. Ama `/api/kayit` kayıtlı e-postayı ele veriyor (kayıtlı: `400 "Bu e-posta zaten kayıtlı"` veya `403 "…deneme kullanıldı"`; yeni: `201`) ve yan etki olarak hesap yaratıyor. Sıfırlama IP başına 5/sa; **e-posta başına sınır yok** → farklı IP'lerle bir adrese posta yağdırılabilir. Sıfırlama bağlantısı `SITE_KOK` yoksa `Host` başlığından kuruluyor (canlıda `SITE_KOK` doğrulanamadı; Cloudflare/Caddy yalnız isg-pro.com'u geçirdiği için pratik risk düşük).
Önlem: Cloudflare cache kuralı (statik/HTML kısa TTL) + rate limiting + Bot Fight (1–2 sa, aynı zamanda hız kazandırır); kayıtta e-posta numaralandırmasını kapatmak için "doğrulama postası gönderildi" tek yanıt (madde 4 ile birlikte); sıfırlamada e-posta başına 3/saat (30 dk); `SITE_KOK` ayarla (5 dk). app.html'i girişten sonra yükleme: monolit 583 KB'yi (6400 satır, ortak global) bölmek **3–5 gün**; yine de ücretsiz kayıtlı biri kopyalayabilir → asıl koruma içeriğin (katalog/şablon) sunucuda tutulması (madde 1②).

---
## Senaryo matrisi (1–10)
| # | Senaryo | Çalışıyor mu | Kanıt (kısa) | Risk | Önlem |
|---|---|---|---|---|---|
| 1 | Konsoldan `denemeMi`/`PAKET`/`ROLYETKI`/`ornekChk`/kota atlama | **Evet** (bant, menü, kota; sunucu yalnız çıktı iznini ve girişi reddediyor) | `denemeMi` global fn (app.html:5457), `$('paket').value`, `tur` beyanı → DOF 12×200 | Yüksek | Madde 1 |
| 2a | Askıda/iptal/süresi dolmuş token ile API | **Evet** (veri uçları açık; yalnız çıktı izni 403, yeni giriş 402) | katalog 200/47 KB, riskler 200 | Yüksek | Madde 2 |
| 2b | Eski JWT (parola değişimi, pasif kullanıcı) | **Evet** (pasifte yazma da) | `POST riskler 201` | Yüksek | Madde 2 |
| 2c | Deneme bitince veri/çıktı | Kısmen: çıktı kapalı (403), **veri okuma/yazma/katalog açık 8 sa** | cikti-izni 403 | Orta | Madde 2 |
| 2d | IDOR / tenantScope atlama (15 uç, B jetonu, A kayıt idleri) | **Hayır (iyi)** | hepsi 404/403; A verisi bozulmadı; JWT `alg:none` ve imzasız firma_id 401 | — | — |
| 3 | Şablon/içerik kopyalama (anonim) | Kısmen: `/app.html` 583 KB + docx anonim; katalog_data/soru_bankasi **kapalı** (canlıda 404) | 091 + canlı sondalar | Orta | Madde 10, 091 |
| 4 | Deneme tekrarı | **Evet** (catch-all, alias, farklı telefon/unvan, VPN); gmail normalizasyonu çalışıyor | 5×201; guerrillamail.info 201 | Orta-yüksek | Madde 6 |
| 5 | Çıktı suistimali (HTML/Word yeniden kullanım, filigran/kod silme) | **Evet** (Word/HTML düzenlenebilir; kod ve bant DOM'da; sahte geçici kod) | 091 + madde 8 | Orta-yüksek | 091 + madde 1/8 |
| 6 | Ödeme atlama / tutar manipülasyonu | **Hayır (iyi)**; iade/chargeback ve `PAYTR_TEST` boşluğu var | testonay 404 (canlı); sahte hash 400 | Orta | Madde 9 |
| 7 | Hesap paylaşımı / yeniden satış | **Evet** (6 eşzamanlı oturum, sınır yok; 090 yalnız "şüpheli" işaretliyor, engellemiyor) | 6×200 | Orta | Madde 2 + oturum sınırı |
| 8 | Enjeksiyon/sızıntı | XSS: **evet** (esc); e-posta HTML: **evet**; SSRF/yol geçişi: **hayır**; logo: kısmen sağlam; başlıklar: **yok**; CORS: kapalı (iyi); hata: sızıntı yok (canlı) | Playwright; curl; kod | Yüksek | Madde 4,5,7 |
| 9 | Numaralandırma / posta yağdırma | Giriş+sıfırlama: **hayır (iyi)**; kayıt: **evet**; sıfırlamada e-posta başına sınır **yok** | yerel + kod | Orta | Madde 10 |
| 10 | Toplu çekme / rakip | **Evet** (hız sınırı, önbellek, bot koruması yok) | cf-cache DYNAMIC | Orta-düşük | Madde 10 |

## Bu denetimde SAĞLAM çıkanlar (değiştirmeyin)
IDOR/tenant izolasyonu (15 uç temiz), JWT imza doğrulaması, platform uçlarının anahtar kapısı, PayTR bildirim imzası ve mükerrer işlem koruması, sunucuda fiyat, SSRF yok (sunucu yalnız Telegram/PayTR sabit adreslerine istek atıyor), kaynak/`.env`/veritabanı dosyaları dışarı kapalı, CORS kapalı, giriş/sıfırlama yanıtlarında numaralandırma yok, `/dogrula` yalnız ürün bilgisi veriyor ve hız sınırlı, logo yüklemede SVG/HTML reddi. Diğer notlar: firma unvanı/ad alanlarında uzunluk sınırı yok (2 MB unvanla kayıt `201`), kimliksiz uçlarda 40 MB'a kadar gövde okunuyor (5 MB `login` gövdesi işlendi) → depolama/bellek kötüye kullanımı; şantiye anlık görüntüsüne firma başına boyut sınırı yok. Giderme 1–2 saat (alan sınırı + `express.json` uç başına küçük limit).

---
## ÖNCE YAPILACAK 5 İŞ (toplam ≈ 1,5–2 gün)
1. **`kimlik()` sertleştirme** (aktif kullanıcı + oturum sürümü + lisans durumu, jeton 2 sa) — 3–4 sa. Madde 2.
2. **Giriş/sıfırlama hız sınırı + kilit** (uygulama + Cloudflare kuralı) — 3–4 sa. Madde 3, 10.
3. **`esc()` düzelt (app.html, `" '`) ve e-posta şablonunda `esc()`**; ardından **e-posta doğrulama + Turnstile** — 15 dk + 10 dk + 1 gün. Madde 4, 5, 6.
4. **Güvenlik başlıkları + `x-powered-by` kapat** (Cloudflare kuralı ya da 10 satır) ve **`PAYTR_TEST=0` / `SITE_KOK` canlıda doğrula** — 2–3 sa. Madde 7, 9.
5. **Çevrimdışı çıktı yolunu ve geçici kod doğrulamasını kapat/etiketle** (+ `tur` beyanı sınırı için sunucuda şablon-katalog bağlama planı) — 3–4 sa; sonra içerik katmanı (091 madde 1+2, 1–2 gün) ve uzun vadede sunucuda belge üretimi. Madde 1, 8.

## Tahmini toplam iş yükü
Hızlı kazanımlar (1–5 arası): ≈ 1,5–2 iş günü. Orta vade (paket süzmeli katalog API'si, inline `onclick` temizliği, app.html bölme): 8–12 gün. Uzun vade (sunucuda belge üretimi): 3–5 hafta. Kod değişikliği yapılmadı; sıra Muhammet'in onayına bağlı.
