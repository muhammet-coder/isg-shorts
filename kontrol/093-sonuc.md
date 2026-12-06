# Görev 093 (ACİL) — 092 red-team bulgularının güvenlik düzeltmeleri

Durum: **TAMAM, canlıda.** Depo `muhammet-coder/isg-pro-app`, özellik dalı `guvenlik-093` (her madde ayrı commit), canlı dal `seo-guncelleme-v88`:
birleştirme **`7ff11da`** (madde 1–7) ve **`f114417`** (madde 8: platform anahtarı sınırı). Önceki canlı sürüm `5b14e14`.
092 raporu önce `ciktilar` dalına `kontrol/092-sonuc.md` olarak (yalnız yeni dosya) gönderildi (`e263d60`).

## Test kanıtı (canlıya almadan önce ve sonra yeniden)
| Takım | Sonuç |
|---|---|
| `npm test` (086/088/089/090 dahil) | **523 geçti, 8 kaldı** — kalan 8, görev öncesiyle **birebir aynı eski hata** (BOM / yönetim kipi / PDF düğmesi / boş liste; `diff` ile doğrulandı). 1 eski test bilinçli güncellendi (aşağıda, madde 2) |
| `npm run test:guvenlik` (yeni, 093) | **176 geçti, 0 kaldı** |
| `npm run test:cikti` (090) | 82 geçti (3 satır yeni davranışa uyarlandı, madde 7) |
| istemci-ip 27/27 · bot-imzaları 15/15 | geçti |
| Tarayıcı (Playwright): `xss-093` | 10/10 · `csp-093` (enforce ve report) 18/18, **0 CSP ihlali** · 088/090 e2e'leri geçti |
| **Yükseltme testi** (`isg-site/093/yukselt.js`) | ESKİ canlı kodla oluşturulmuş veritabanı YENİ kodla açıldı: eski oturum jetonu çalışıyor, veri duruyor, giriş/çıktı izni 200, mevcut kullanıcılar "doğrulanmış" sayıldı |

Veritabanı değişiklikleri **yalnız ekleme** (yeni sütun/tablo); canlı veri değişmedi, kimse oturumdan atılmadı (eski jeton `sv`'siz = sürüm 0 sayılır).

---
## 1) kimlik()/JWT sertleştirme — `82e68de`
**Ne değişti:** `kimlik()` her istekte (önbelleksiz, SQLite'ta ~0,1 ms) şunları denetler: kullanıcı var/aktif mi, **oturum sürümü** (`kullanicilar.oturum_surumu` ↔ JWT `sv`), çıkışla iptal edilmiş jeton mu (`iptal_jetonlar`), **firma lisansı** (askıda/iptal/süresi dolmuş), silinmiş firma, e-posta doğrulama süresi. Başarısızsa 401 (katalog ve **tüm** iş uçları dahil). Oturum sürümü parola değişince (kendi / yönetici / e-posta bağlantısı / platform), kullanıcı pasife alınınca/yeniden açılınca ve "tüm cihazlardan çıkış"ta artar. Yeni `POST /api/auth/cikis` (bu cihaz; `{hepsi:true}` tüm cihazlar); uygulamadaki Çıkış düğmesi bunu çağırır. Kendi parolasını değiştiren kullanıcı **yeni jetonla** oturumda kalır, diğer cihazlar düşer. Firma-seçim geçici jetonu iş ucunda artık geçmez. Forum jetonu da aynı denetimden geçer.
**İstisna (bilinçli):** yalnız ödeme/yenileme uçları (`/api/odeme/durum|baslat|gecmis`, `/api/paket-talep`) askıda/süresi dolmuş lisansta açık kalır — müşteri lisansını yenileyebilsin. **İptal** edilmiş lisansta bunlar da kapalı.
**Kanıt (092'ye göre):** askıda/iptal/süresi dolmuş → katalog **200→401**, riskler 200→401, me 200→401; pasif kullanıcıyla `POST riskler` **201→401**; parola değişimi sonrası katalog 200→401. Testte 30 senaryo (`guvenlik-093.test.js` bölüm 1).
**Müşteri etkisi:** oturumdayken lisansı biten/askıya alınan kullanıcı bir sonraki istekte giriş ekranına döner; giriş ekranı eskisi gibi "Lisans geçersiz…" (402) mesajını verir.
**Kalan risk:** jeton ömrü hâlâ 8 sa (iptal artık anında etkili olduğu için kısaltılmadı); jeton `localStorage`'da (XSS olursa çalınır — bkz. madde 3); eşzamanlı oturum sayısı sınırsız (092 madde 7, bu görevde değil).
**Geri alma:** `git revert 82e68de` (DB sütunu kalır, zararsız).

## 2) Giriş kaba kuvveti, kayıt ve sıfırlama sınırları — `2521389`
**Ne değişti:** `src/hiz-siniri.js` (kalıcı, veritabanında): e-posta+IP için 5 hatada, yalnız e-posta için 20 hatada (dağıtık saldırı), yalnız IP için 30 hatada (e-posta tarama) **15 dk kilit; her yeni kilitte iki katı (30, 60 … en çok 24 sa)**. Kilitliyken parola hiç denenmez (doğru parola da reddedilir, 429 + Retry-After); yanıt hesabın var olup olmadığını ele vermez (var olmayan e-posta için de sahte bcrypt). Hesabın sahibi başka IP'den girebilir. `bcrypt.compare` **async**. Başarısız girişler denetim izinde (`RET-kimlik`, kilit `RET-kilit`). **Telegram yalnız yoğunlukta** (saatte ≥25 hatalı giriş ya da ≥3 kilit) ve **saatte en çok 1 özet** (kalıcı sayaç: yeniden başlatmada da). Kayıt: her **deneme** sayılır (IP başına 3×KAYIT_LIMIT/sa, e-posta başına 5/sa); kayıtlı e-postayla yanlış parola yolu artık giriş kilidine tabi (parola tahmin aracı olamaz). Sıfırlama: e-posta başına 3/sa — aşılırsa **aynı** başarılı yanıt döner, posta gitmez (limit sezilmez). **Kayıt numaralandırması kapandı:** "kayıtlı e-posta" ve "deneme engeli" aynı jenerik 403 yanıtını verir ("…daha önce deneme kullanıldı ya da bu e-posta zaten kayıtlı olabilir… Şifremi unuttum…"); "aynı e-posta + mevcut parola ile ikinci firma" akışı bozulmadı.
**Kanıt:** 40 yanlış parola: 092'de **40×401** (5,4 sn, kilit yok) → şimdi **4×401 + 36×429**; kilitliyken doğru parola 429; 15 dk sonra açılır; ikinci kilit ≥30 dk. 25 test (bölüm 2).
**Değişen eski test (bilinçli):** "Kayıtlı e-postayla YANLIŞ parola → 400" artık **403** (jenerik yanıt; numaralandırma kapandığı için).
**Müşteri mesajı:** "Çok fazla hatalı deneme yapıldı. Güvenliğiniz için bu işlem geçici olarak kapatıldı — yaklaşık N dakika sonra tekrar deneyin."
**Kalan risk:** saldırgan 20 dağıtık hatayla bir e-postayı 15 dk kilitleyebilir (hizmet engelleme; karşılığında parola doldurma çözülür). Cloudflare tarafında `/api/auth/login` ve `/api/parola-sifirla-istek` için hız sınırı kuralı önerilir (uygulama içi sınır yerine geçmez, tamamlar).
**Geri alma:** `git revert 2521389`.

## 3) XSS / enjeksiyon — `37d03c9`
**Ne değişti:** `app.html` `esc()` artık `& < > " '` kaçırır. **Önemli ayrıntı:** `onclick="fn('…')"` içindeki JS dizgesinde tek başına `esc()` YETMEZ (tarayıcı öznitelikteki `&#39;`'yi önce çözer); bu yüzden yeni `escJ()` (önce JS-kaçış, sonra HTML-kaçış) ve eski `esc(…).replace(/'/g,'')` kalıbı (11 yer) `escJ()`'e çevrildi. **092'nin kaçırdığı ek açık:** `panel.html` (platform paneli, 089/090) aynı kalıpla 5 yerde (`parolaVer`, `hesapAc`, `suresizYap`, `kodGoster`, `metniAc`) **müşteri e-postası/firma unvanı** ile onclick'ten çıkılabiliyordu — platform sahibinin panelinde XSS (platform anahtarı çalınabilirdi). Kapatıldı. Belge/uyarı kutularındaki kullanıcı adları (`uyar.push`, stok tablosu) `esc`'lendi. E-posta şablonlarının tümü (hoş geldin, patron bildirimi, ödeme, deneme hatırlatma, sıfırlama, doğrulama, MBC) kullanıcı girdisini HTML-kaçışlar; bağlantı `href`'leri kaçışlı; **Host başlığına güvenilmez** (sıfırlama/doğrulama bağlantısı `SITE_KOK`/`SITE_URL`/sabit alan adı); e-posta konusu tek satıra indirilir.
**Kanıt (gerçek tarayıcı, 092 yükleriyle):** 092 `xss-kanit.js` — öznitelikler **[onclick, onmouseover, x] → [onclick]**, `calisti:false`. `xss-093.e2e.js`: 6 yük (`" onmouseover=…`, `'); …//`, `<img onerror>`, `\'); …`, birleştirme, `</script>`) uygulamanın **gerçek** `firmaSecGoster / kulCiz / ekFirmaListeCiz / osgbCiz` ve panel kalıbında → hiçbiri çalışmaz, onclick'e ulaşan değer girdiyle **birebir** aynı. E-posta testleri: 092'deki `<a href="https://kotu.example">…` yükü ham basılmaz. 10 tarayıcı + 15 sunucu testi.
**Kalan risk:** `app.html`'de 197 `innerHTML` var; hepsi satır satır denetlenmedi — yalnız onclick kalıpları, kullanıcı adı/unvan alanları ve belge/uyarı kutuları. İleride `innerHTML` → `textContent`/şablon temizliği ve CSP'den `unsafe-inline`'ı kaldırma (madde 5).
**Geri alma:** `git revert 37d03c9`.

## 4) E-posta doğrulama ve alan adı sertleştirme — `0cd12ff`
**Ne değişti:** Kayıt sonrası hoş geldin e-postasında **tek kullanımlık doğrulama bağlantısı** (`/app?dogrula=…`, SHA-256 özeti saklanır, 72 sa geçerli). **Kayıt anında oturum yine açılır** (deneyim bozulmadı); doğrulanana dek **`/api/cikti-izni` ve `/kuyruk` 403** (neden `eposta-dogrulanmadi`), üstte "✉️ E-posta adresinizi doğrulayın" bandı + "Bağlantıyı yeniden gönder". **24 saat içinde doğrulanmazsa hesap beklemede**: giriş 403 (`eposta-dogrulama`) ve açık oturum 401; girişte "Doğrulama bağlantısını yeniden gönder" düğmesi (e-posta+parola, giriş kilidine tabi). Mevcut müşteriler ve platformdan açılanlar **doğrulanmış** sayılır. Aynı e-posta daha önce doğrulanmışsa (ikinci firma yolu) yeniden sorulmaz. Platform sahibi elle doğrulayabilir (`PUT /api/platform/kullanicilar/:id/eposta-dogrula`).
**⚠ SMTP bağımlılığı:** e-posta gönderimi yapılandırılmamışsa (panel → Sistem durumu "KAPALI") doğrulama **zorunlu tutulmaz** (kullanıcı kilitlenmesin); açılışta Telegram uyarısı gider. Canlıda SMTP'nin açık olup olmadığını **bu oturumdan göremedim** — Muhammet panelden kontrol etmeli; kapalıysa madde 4'ün doğrulama kısmı etkisizdir (diğer kısımlar çalışır).
**Tek kullanımlık alan adı listesi:** depoya `src/veri/tek-kullanimlik-alanlar.txt` (**10.520 alan adı**, kaynak disposable-email-domains, CC0; güncelleme komutu dosya başında) + yerleşik liste; alt alan adları da (`x.y.mailinator.com`). 092'de kaçan **`guerrillamail.info` artık 403**. Meşru alan adları (gmail/outlook/hotmail.com.tr/firma) engellenmiyor (testli).
**Ortak alan adı:** ücretsiz posta sağlayıcıları hariç aynı alan adından **3. ve sonraki kayıt "incelemede"** açılır (201 döner, mesaj net: "Hesabınız açıldı. Güvenlik gereği kaydınız kısa bir inceleme için bekletiliyor; belge çıktısı onaydan sonra açılır"), çıktı kapalı; **Telegram'a saatte en çok 1 özet**. Liste: `GET /api/platform/bekleyen-kayitlar`; onay: `PUT /api/platform/firmalar/:id/onay` (**panelde ekran yok, yalnız API**).
**Engellenen denemeler:** artık **IP sayacına girer** (30 engelli denemede 429; 092'de sınırsızdı) ve Telegram **saatte en çok 1 özet** (28+ engelden 1 mesaj; eskiden her biri ayrı mesaj).
**Kanıt:** 35 test (bölüm 4): SMTP kapalı→eskisi gibi; doğrulanmadan çıktı 403, doğrulayınca aynı oturumla 200; 24 sa sonrası giriş 403→yeniden gönder→açılır; 3. kayıt inceleme + onay; hotmail ×4 incelemeye girmez.
**Kalan risk:** aynı alan adından 2 kayıt serbest; CAPTCHA/SMS yok; tek kullanımlık liste her hafta yenilenmeli; doğrulanmış sahte adres (ücretsiz gerçek posta kutusu) hâlâ mümkün (doğrulama yalnız "adres erişilebilir" kanıtıdır).
**Geri alma:** `git revert 0cd12ff` (yeni sütunlar kalır; eski kod yok sayar). Acil kapatma kodsuz: `.env` → `EPOSTA_DOGRULAMA=0`.

## 5) Güvenlik başlıkları — `217e3aa`
**Ne değişti:** tüm yanıtlarda HSTS (1 yıl, alt alanlar; `preload` YOK), `nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (kamera/mikrofon/konum/usb/bluetooth kapalı), **`X-Powered-By` kapalı**. **CSP iki parçalı:** (a) **zorlanan** `frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'` (satır içi betikleri bozmaz: tıklama gizleme, `<base>`/eklenti/form kaçırma kapanır); (b) kaynak politikası (`script/style/img/connect/worker/frame…`, cdnjs ve Cloudflare Analytics izinli) **Report-Only**, ihlaller `POST /api/csp-rapor`'a gelir ve denetim izine `CSP` olarak yazılır (gürültü sınırlı, adresin sorgu dizisi kaydedilmez). Zorlamak için `.env` → `CSP_MOD=enforce` (kapatmak `off`).
**Kaynak taraması / bozulan kaynak:** 10 sayfa (`/ /app /panel /osgb /dogrula /sozlesmeler /rehber /haberler /en /oyun`) + oturumlu `/app`, gerçek Chromium'da **hem Report-Only hem ENFORCE modda 0 ihlal, 0 JS hatası**. Dış kaynak yalnız `cdnjs.cloudflare.com` (xlsx/jszip/pdf.js içe aktarma) — politikaya eklendi. Düzeltilecek kaynak çıkmadı.
**Canlı doğrulama (yayından sonra, anonim):** `/`, `/app`, `/panel`, `/api/me` yanıtlarında HSTS, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy, CSP **var**; `X-Powered-By` **yok**; CORS başlığı yok. (092: hepsi YOKTU.)
**Cloudflare çakışması:** CF "HSTS" açıksa kendi başlığını da ekler (çift başlık zararsız; ilki geçerli). CF Transform Rule ile eklenen başlıklar sunucununkini ezer — iki yerde farklı değer tutmayın. Express'in kendi 404/hata sayfası `Content-Security-Policy: default-src 'none'` verir (zararsız; JSON/HTML hata gövdeleri). Cloudflare Bot Fight / rate-limit kuralları hâlâ elle yapılacak iş (092 madde 10).
**Kalan risk:** CSP'de `'unsafe-inline'` (sayfalar satır içi betik kullanıyor) → XSS'e karşı asıl koruma madde 3; nonce'a geçiş ayrı iş. Kaynak politikası zorlanana dek (CSP_MOD=enforce) `connect-src` ile veri sızdırma engeli yok.
**Geri alma:** `git revert 217e3aa`; kodsuz: `CSP_MOD=off` (diğer başlıklar kalır).

## 6) Ödeme modu (PAYTR_TEST), /donus, iade — `16db1ea`
**Ne değişti:** Üretimde (`NODE_ENV=production`; Dockerfile'da zaten öyle) **test/sandbox ödeme REDDEDİLİR**: `PAYTR_TEST` `0` değilse `/api/odeme/baslat` **503** (`odeme-test-modu`; PayTR'ye hiç istek gitmez), test kartıyla (`test_mode=1` ya da yapılandırma test) gelen "başarılı" bildirim **lisansı uzatmaz** (kayıt `basarisiz`, PayTR'ye yine "OK"), Telegram'a uyarı (saatte en çok 1, kalıcı). Aynı kural MBC mağazası (`MBC_PAYTR_TEST`), `ODEME_MOD=test` (üretimde yok sayılır — ödemesiz lisans uzatırdı) ve iyzico sandbox için. **Açılışta** (üretimde) Telegram'a tek özet: ödeme test modu, SMTP kapalı, `SITE_KOK` yok, Telegram ayarı yok (değer yazılmaz). **Platform paneli → Sistem durumu**: "Ödeme modu: CANLI / TEST / ENGELLİ" göstergesi (anahtar/değer YOK; testle doğrulandı: yanıtta anahtar/salt geçmez). **`/api/odeme/donus` düzeltildi:** yalnız iyzico kayıtları için çalışır; PayTR kaydını artık 'başarısız' yapmaz; iyzico'da geçici doğrulama hatası kaydı bozmaz. PayTR'de önce "failed" sonra aynı ödemeye imzalı "success" gelirse lisans uzar (mükerrer uzatma yine imkânsız — testli).
**İade/chargeback:** PayTR iadeyi bildirmez. Platform paneli: lisans **⏸ Askıya al** (vardı) + yeni **⛔ İptal** düğmesi (onaylı, "Aç" ile geri alınır; iptalde açık oturumlar anında kapanır — test) ve ödeme listesinde **"↩ İade işle"** (kayıt `iade` olur, lisans askıya alınır; API `POST /api/platform/odemeler/:id/iade`, tekrarı zararsız).
**Kanıt:** 30 test (bölüm 6). **Canlıda PAYTR_TEST'in değerini göremiyorum** → Muhammet: PayTR canlıysa `.env` `PAYTR_TEST=0` olmalı; **değilse yayından sonra müşteri ödemesi 503 "geçici olarak kullanılamıyor" verir ve Telegram'a uyarı düşer** (bu bilinçli; test modunda zaten gerçek para alınmıyordu).
**Kalan risk:** iade bildirimi otomatik değil (elle işlem); PayTR panelinden iade edilen ödemeyi panelde de "İade işle" ile işlemek gerekir.
**Geri alma:** `git revert 16db1ea`.

## 7) Sahte doğrulama kodu / çevrimdışı çıktı — `838fc8b`
**Ne değişti:** `/api/cikti-izni/kuyruk` yalnız **sunucunun önceden verdiği** jetonları kabul eder; jetonsuz/uydurma kod reddedilir. Sunucu **oturum açılışında** (giriş yanıtı `cevrimdisi` + `POST /api/cikti-izni/cevrimdisi-jeton`) aktif firmaya **en çok 3**, **12 saat**, **tek kullanımlık**, HMAC imzalı jeton verir (`ISG-C-XXXXXXXX`); günde kullanıcı başına en çok 6 üretim; **deneme firmasına, logosuz firmaya, e-postası doğrulanmamış/incelemedeki hesaba hiç verilmez**. Jeton yalnız sahibi (kullanıcı+firma) tarafından, süre + 72 sa eşitleme penceresinde kullanılabilir; zaman damgası jeton penceresine kenetlenir. İstemci artık kod **uydurmaz** (jeton yoksa "hazır çevrimdışı çıktı hakkınız yok" der; eski "1 kez yerel çıktı" yolu kalktı). `/dogrula`: çevrimdışı kodda **işyeri adı gösterilmez**, "çevrimdışı üretildi — içerik doğrulanmadı" notu çıkar.
**Kanıt:** 092'deki `ISG-C-ABCD2345` + "Buyuk Holding A.S." saldırısı: kuyruk `ok:false`, `/api/dogrula/…` **200 → 404** (deneme ve aktif hesapta; 20'li toplu istek de 0 kayıt). Başka kullanıcı/firma jetonu kullanamaz; reddedilen deneme jetonu yakmaz; DB'de `bitis` oynanırsa HMAC uyuşmaz; 24 test (bölüm 7). Eski testler ve `deneme-kopya.e2e` yeni davranışa uyarlandı.
**Müşteri etkisi:** çevrimdışı çıktı artık yalnız internet varken girişte hazırlanan haklarla çalışır (en çok 3 / 12 sa); hiç hak yoksa açık mesaj verilir.
**Kalan risk:** günde 6 çevrimdışı çıktı kotasız/kayıtsız eşitlenmeden basılabilir (hak sayımı eşitlemede yapılmaz); `tur` beyanı ile kota atlama (091/092 madde 1) **bu görevde yok, açık**.
**Geri alma:** `git revert 838fc8b`.

## 8) Ek: platform anahtarı — `ea294e0` (092 madde 9'daki "anahtar `!==`, sınır yok")
`timingSafeEqual` + yanlış anahtar **denemesine** (dolu başlık) IP başına 15 dk'da 20 hata → 429 (doğru anahtar da o IP'de geçici reddedilir; başka IP'den çalışır; başlıksız tarama sayılmaz). 092: 40 yanlış anahtar → 40×403 → şimdi 403…429. **Dikkat:** panelde yanlış/eski anahtar kayıtlıysa 20 istekte 15 dk kilitlenebilirsiniz.

---
## Canlıya alma sonrası: 092 kanıt senaryolarının tekrarı
Yöntem (yıkıcı değil): (a) canlı kodla **aynı** (`f114417`) yerel kopyada 092'nin `redteam.js`, `ek.js`, `tur.js`, `xss-kanit.js` betikleri (geçici veritabanı, yalnız 127.0.0.1) — çıktılar `kontrol/093-kanit/`; (b) canlıya yalnız **anonim, salt-okuma** istekler (UA `isgpro-ajan dogrulama`; **canlıda hesap açılmadı**, yanlış parola/anahtar denenmedi, veri yazılmadı). 092'nin betiği parola değiştirdikten sonra eski jetonla devam ettiği için IDOR bölümü 401 görüyordu; tekrar betiği (`isg-site/093/redteam-093.js`) parola değişiminden sonra yeniden giriş yapar — 092 betiği değiştirilmedi.

| 092 senaryo | 092 sonucu | Şimdi | Durum |
|---|---|---|---|
| 2a askıda/iptal/süresi dolmuş + eski jeton | katalog 47 KB 200, riskler 200, me 200 | **tümü 401** (çıktı izni 403→401); yeni giriş 402 | **KAPANDI** |
| 2b parola değişimi sonrası eski jeton | katalog 200 | **401** | **KAPANDI** |
| 2b pasif kullanıcı, eski jeton | okuma 200, **yazma 201** | **401 / 401**, yeniden girişte 401 | **KAPANDI** |
| 3 giriş kaba kuvvet (40 deneme) | 40×401, kilit yok | **4×401 + 36×429**, kilitliyken doğru parola 429 | **KAPANDI** |
| 4 hoş geldin e-postasında HTML | ham basılıyordu | kaçışlı (test) | **KAPANDI** |
| 5 `esc` tırnak / onclick XSS | `[onclick,onmouseover,x]`, kod çalıştı | `[onclick]`, `calisti:false`; panel de | **KAPANDI** |
| 6 088 aşma: guerrillamail.info | 201 | **403** | **KAPANDI** |
| 6 088 aşma: aynı alan adı, 5 e-posta | 5×201 | 5×201 AMA 3.→ incelemede (çıktı kapalı) + doğrulama | **KISMEN** |
| 6 engellenen deneme IP sayacı / Telegram | sayılmıyor / mesaj yağmuru | sayılıyor (30→429) / saatte 1 özet | **KAPANDI** |
| 7 güvenlik başlıkları (canlı) | hiçbiri yok, `X-Powered-By: Express` | **canlıda var**, X-Powered-By yok | **KAPANDI** (CSP kaynak politikası Report-Only) |
| 8 sahte `/dogrula` kodu | 200 `geçerli:true` + işyeri | **404** | **KAPANDI** |
| 9 PAYTR_TEST varsayılanı | canlı değer doğrulanamadı | üretimde test modu ödeme reddi + panel göstergesi + açılış uyarısı | **KAPANDI (kod); canlı değer Muhammet'te** |
| 9 `/donus` bekleyen ödemeyi bozma | evet | hayır (testli) | **KAPANDI** |
| 9 iade/chargeback | işlenmiyor | panelde İptal + "İade işle" | **KAPANDI (elle akış)** |
| 9 platform anahtarı sınırı/`!==` | 40×403, sınır yok | 20'de 429, timingSafeEqual | **KAPANDI** |
| 10 kayıt e-posta numaralandırma | 400/403/201 farkı | kayıtlı = engelli = aynı jenerik 403 | **KAPANDI** |
| 10 sıfırlama e-posta başına sınır | yok | 3/sa (aynı yanıt) | **KAPANDI** |
| 2d IDOR/tenant (15 uç) | temiz | temiz (geriye dönük bozulma yok) | **SAĞLAM KALDI** |
| 1 kota/paket/`tur` beyanı atlama (DOF ×12 → 200) | açık | **hâlâ 200** (tur.js) | **AÇIK** (091 kapsamı) |
| 7 eşzamanlı oturum sınırı (6×200) | yok | yok | **AÇIK** |
| 2MB firma unvanı / 40 MB gövde | 201 / 40 MB | 201 (2MB unvan) | **AÇIK** (alan sınırı) |
| logo: PNG sihirli bayt + gövde | 200 | 200 | **AÇIK** (düşük: yalnız `<img data:>`) |
| 10 Cloudflare önbellek / hız sınırı / bot | `DYNAMIC` | değişmedi | **AÇIK** (Cloudflare işi) |

## Muhammet için yapılacaklar (kısa)
1. Panel → Sistem durumu: **"Ödeme modu"** CANLI mı? PayTR canlıysa `.env`'e `PAYTR_TEST=0` (MBC ayrı mağazaysa `MBC_PAYTR_TEST=0`), sonra yeniden başlat. ENGELLİ görünüyorsa müşteri ödemesi şu an 503.
2. Panel → Sistem durumu: **SMTP AÇIK mı?** Kapalıysa e-posta doğrulaması zorunlu değildir.
3. `.env`: `SITE_KOK=https://isg-pro.com` (şart değil; yoksa sabit alan adı kullanılır).
4. 3–7 gün sonra denetim izinde `sonuc='CSP'` satırlarına bakılıp temizse `.env` `CSP_MOD=enforce`.
5. Cloudflare: `/api/auth/login`, `/api/parola-sifirla-istek`, `/api/kayit` için rate-limit kuralı; HTML için kısa önbellek/Bot Fight.
6. İncelemede bekleyen kayıtlar Telegram'da özetlenir; liste/onay şimdilik API (`/api/platform/bekleyen-kayitlar`, `/api/platform/firmalar/:id/onay`).

## Geri alma komutları
Tümü (canlı dal): `cd /home/ajan/isg-site/086/app && git checkout seo-guncelleme-v88 && git revert -m 1 f114417 && git revert -m 1 7ff11da && git push origin seo-guncelleme-v88` (≈3 dk'da yayınlanır).
Tek madde: `git revert <commit>` (yukarıdaki sha'lar; madde 4 ve 6, 2'deki `hiz-siniri`/`bildirim` modüllerine dayanır → önce onları değil, ters sırayla geri alın). Veritabanına geri alma gerekmez (yalnız eklemeler).
Yapılandırma ile anlık: `CSP_MOD=off`, `EPOSTA_DOGRULAMA=0`.

## Dosyalar
`src/hiz-siniri.js`, `bildirim.js`, `eposta-dogrulama.js`, `guvenlik-baslik.js`, `veri/tek-kullanimlik-alanlar.txt` (yeni); `server.js`, `db.js`, `cikti-izni.js`, `odeme.js`, `deneme-engel.js`, `eposta.js`, `mbc.js`, `public/app.html`, `public/panel.html`; testler `test/guvenlik-093.test.js`, `xss-093.e2e.js`, `csp-093.e2e.js` (+ uyarlanan `security.test.js` 1 satır, `cikti-izni.test.js`, `deneme-kopya.e2e.js`); `GUVENLIK-093.md` (.env anahtarları + geri alma). Kanıt dosyaları: `isg-site/093/` ve `kontrol/093-kanit/`.
