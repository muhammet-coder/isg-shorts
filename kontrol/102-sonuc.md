# Görev 102 — Kaçak/yetkisiz giriş önleme (096'nın yeni numarası) — 06.12.2026

**Durum: canlıda.** `isg-pro-app` → `seo-guncelleme-v88`: birleştirme `0f657ca` + düzeltme birleştirmesi `1ac147d` (sunucu `.surum` = `1ac147d`, `durum.md` ile doğrulandı).
Dal `giris-096` (6 madde = 6 ayrı commit + belge) ve `giris-096-duzelt`. Yedek: `~/isg-site/086/yedek/app-102-oncesi-202612061430.tgz` (node_modules/data hariç).
**Geri alma:** `git revert -m 1 1ac147d && git revert -m 1 0f657ca && git push origin seo-guncelleme-v88` (yeni tablolar zararsız kalır, kod eski davranışa döner).
Kullanım belgesi: depoda `GIRIS-GUVENLIGI-096.md`.

## 1) Ne yapıldı

| # | Madde | Sonuç |
|---|---|---|
| 1 | **Oturum yönetimi** (`src/oturum.js`) | Her JWT'nin `jti`si sunucuda `oturumlar` kaydına bağlı. Hesap başına eşzamanlı oturum: **Starter 2 · Pro 3 · Enterprise/OSGB 5** (`.env` `OTURUM_SINIR_*` veya `guvenlik_ayar`). Fazlasında en eski oturum kapanır; o cihaz bir sonraki istekte `401 kod=baska-cihaz` + "Başka bir cihazdan giriş yapıldığı için bu oturum kapatıldı" mesajını giriş ekranında görür. Paketim/Parola çubuğunda **"Tüm cihazlardan çıkış"** + kendi oturum listesi. Parola değişimi / yönetici sıfırlaması / e-posta ile sıfırlama / pasife alma tüm oturumları kapatır (093'teki `oturum_surumu` ile birlikte). Platform paneli (089 sekmesi): hesap bazlı aktif oturumlar (IP, cihaz, son hareket, sınır) + **Oturumu kapat / Hesabın hepsi** (silinemez kayıt). Sahip/test hesapları sınırdan muaf. **Geçiş koruması:** canlıya alınmadan önce verilmiş jetonlar atılmaz (kayıtsız ama eski). |
| 2 | **Yeni cihaz/konum** (`src/yeni-cihaz.js`) | (cihaz sınıfı + bölge) ilk kez görülünce kullanıcıya **"Hesabınıza yeni bir cihazdan girildi"** e-postası (günde ≤3), oturum kaydı ve panelde "yeni cihaz" işareti + "Yeni cihaz girişleri (7 gün)" listesi. Bölge **harici servis yok**: Cloudflare'den gelen `CF-IPCountry` (+`CF-IPCity` varsa), yoksa IPv4 /24 (IPv6 /48). Tarayıcı sürümü sayılmaz; ilk giriş ve eski kullanıcının bilinen cihazı uyarı üretmez (geçmiş denetim izinden öğrenilir). 8 saatte ≥5 IP eşiği korundu; **24 saatte 3 şüphe olayı** (olaylar ≥2 saat arayla sayılır) → hesap otomatik **"inceleme"** (ENGEL YOK) + Telegram; panelde **Temizle / Kilitle / Kilidi aç** tek dokunuş (kilit = giriş kapanır, veri silinmez). |
| 3 | **Platform paneli** (`src/panel-guvenlik.js`) | IP başına **5 hata = 30 dk, tekrarda 24 saat** (yanlış anahtar *ve* yanlış kod); kilitliyken doğru anahtar da reddedilir. Her başarılı/başarısız giriş **silinemez kayda** ("yönetici panel girişi: …", mevcut tetikleyiciler korur) ve Telegram'a: başarılı → **her seferinde**, başarısız → **saatte bir özet**. Panel oturumu kısa ömürlü: **mutlak 2 saat, 30 dk hareketsizlikte kapanır**; tarayıcıda saklanmaz, ham anahtar her istekte gitmez. **İkinci faktör** = Telegram'a giden 6 haneli, 5 dk, tek kullanımlık, 5 denemelik kod; modlar `kapali / uyar / zorunlu`, **varsayılan "uyar"**: kod alınamazsa "Kodsuz devam" ile mevcut anahtarla girilir (kayıt + Telegram'a KODSUZ uyarısı düşer). "Zorunlu"ya geçiş, Telegram tanımlı **ve** son 30 günde bir kez kodla girilmiş değilse reddedilir (kilitlenme koruması); Telegram sonradan kaybolursa zorunlu mod otomatik "uyar"a düşer. Ayar kutuları (varsayılan **kapalı**): izinli IP listesi (açarken şimdiki IP otomatik eklenir) ve "son 30 günde görülmemiş IP'de kod zorunlu". Panelde Sistem Durumu → **Panel güvenliği** kartı (mod, kutular, son girişler). **Acil durum:** sunucuda `PANEL_GUVENLIK_KAPAT=1`. |
| 4 | **Parola politikası** (`src/parola-politikasi.js`) | Yeni parola/değişim/yönetici geçici parolası/sıfırlama: **en az 10 karakter**, **98.807 kayıtlı yaygın parola listesi** (SecLists 10k + NCSC 100k + Türkçe/ürün ekleri; "Sifre123!", "Password2026", "Istanbul34!!" kökten yakalanır; leet/Türkçe katlama), basit/ardışık/tekrar reddi, **e-posta, firma unvanı ve ad benzerliği** reddi. **Mevcut kullanıcı zorlanmaz**: girişte kural dışı parolaya sarı uyarı bandı + "Parolayı değiştir" (firma seçimli girişte de). Sıfırlama bağlantısı **30 dk** (eskiden 1 saat), tek kullanımlık, yeni istek eskisini iptal eder, zayıf parolada bağlantı tüketilmez, sıfırlama sonrası **tüm oturumlar kapanır**. |
| 5 | **Cloudflare Turnstile** (`src/turnstile.js`) | `TURNSTILE_SITE`/`TURNSTILE_SECRET` veya panelden (AES-GCM şifreli; **gizli anahtar hiçbir yanıtta/kayıtta/Telegram'da yok**). **Tanımsızsa KAPALI**: akış hiç değişmez (canlıda şu an böyle). Açıkken: kayıt ve şifre-sıfırlama isteğinde her zaman; girişte yalnız aynı e-posta/IP'den **2 hatalı denemeden sonra** (normal giriş uzamaz). Cloudflare'e ulaşılamazsa/gizli anahtar hatalıysa kullanıcı kilitlenmez (açık hata + saatte 1 Telegram uyarısı; IP hız sınırı ve e-posta doğrulaması sürer). CSP'ye `challenges.cloudflare.com` eklendi. |
| 6 | **Giriş güvenliği özeti** (`src/giris-ozet.js`) | Panel → Kullanıcılar & Hareketler → **"Giriş güvenliği"** (son 24 saat / 7 gün): başarılı/başarısız giriş, kilit olayı, kilitlenen hesap, engellenen IP, kayıt engelleri (bot, hız sınırı, Turnstile, parola, tekrar deneme), yeni cihaz, başka-cihaz kapanışı, paylaşım şüphesi, panel girişleri (kodsuz dahil); şu an kilitli IP/hesap; en çok hata alan IP ve (maskeli) hedeflenen hesaplar. |

## 2) Testler
Yeni: `npm run test:giris` = oturum **30** + cihaz **39** + panel **64** + parola **35** + turnstile **38** + özet **13** = **219 geçti, 0 kaldı**.
Eski paketler (birleştirme sonrası): guvenlik-093 **176/0** · cikti **82/0** · icerik-094 **54/0** · sistem-095 **26/0** · yillik-097 **39/0** · calisan-098 **28/0** · pro-099 **28/0** · sert-100 **33/0** · `npm test` **523 geçti, 8 kaldı (başlangıçtaki aynı 8 eski hata)**.
Eski testlerde **bilerek** değişen 3 yer (`guvenlik-093.test.js`): (a) platform anahtarı kilidi "20 hata" → "5 hata" (madde 3 gereği), (b) timingSafeEqual kaynak denetimi yeni `anahtarDogru` işlevine, (c) kayıt "oracle" testindeki tahmin parolası 7→8+ karakter. Başka eski test değişmedi. Parola politikası test ortamında (`NODE_ENV=test`) varsayılan kapalı (eski testler eski ≥8 kuralıyla koşar); yeni parola testi `PAROLA_POLITIKASI_TEST=1` ile açık koşar.
Yan not: 092 yeniden koşusu **kendi testlerimin kaçırdığı bir hatayı yakaladı** — `GET /api/platform/guvenlik` 500 veriyordu (`req` tanımsız; yalnız panel güvenlik kartını etkiliyordu, 15:03–15:10 UTC arası canlıda idi). `1ac147d` ile düzeltildi, GET + `/api/oturumlarim` testleri eklendi.

## 3) 092 bulgularının kalanı — yeniden koşu (kanıt: `kontrol/102-kanit/`)
Yerel (aynı kod, geçici veritabanı; `redteam-102.js` / `redteam-102-yerel.txt`) + canlı (anonim; `canli-102.txt`).

| 092 bulgusu | 092'de | Şimdi | Durum |
|---|---|---|---|
| Oturum sınırsız (S7: 6 eşzamanlı oturum) | 6×200 | Pro: 6 girişte `401,401,401,200,200,200`, "başka cihaz" kodu+mesajı; "tüm cihazlardan çıkış" → eski jetonlar `401,401` | **KAPANDI** (yerel) |
| Hesap paylaşımı/yeniden satış (madde 7) | yalnız işaret | oturum sınırı + yeni cihaz e-postası + 24 saatte 3 şüphe → inceleme | **KAPANDI/azaldı** (yerel) |
| Giriş kaba kuvvet (S1: 40 yanlış parola) | kilit yok | yerel `{401:4, 429:36}`; **canlı: 4×401, 5.'de 429 (15 dk)**; kilitliyken doğru parola da 429, başka IP girebilir | **KAPANDI** (093'te; canlıda yeniden doğrulandı) |
| Platform anahtarı kaba kuvvet (S6: 40 yanlış) | sınır yok | ham başlık: `403×4 → 429`; yeni giriş ucu: **canlı 4×403, 5.'de 429 (30 dk)**; kilitliyken anahtarsız tüm `/api/platform/*` 429 | **KAPANDI** (canlı doğrulandı) |
| Parola değişince eski jeton | açık | `401` (hem sürüm hem oturum kaydı) | **KAPANDI** (093+102) |
| Askıda/iptal/süresi dolmuş lisans + eski jeton | katalog 200 | katalog/riskler `401`, yeni giriş `402` | **KAPANDI** (093'te) |
| E-posta doğrulama / bot kaydı | doğrulama yok | 093 doğrulaması + parola politikası + Turnstile altyapısı | **Turnstile anahtar bekliyor** (aşağıda) |
| Numaralandırma | kayıt sızdırıyordu | zayıf parola yanıtı hesap var/yok'u ayırmaz (aynı gövde); giriş aynı; kayıtlı+yanlış parola genel `403` | **KAPANDI** |
| Zayıf parola | min 8 | canlı: `Kisa1!` 400/kısa, `Password123!` ve `Sifre12345!` 400/yaygın | **KAPANDI** (canlı doğrulandı) |

**Canlıda test hesabı AÇMADIM** (092'deki gerekçeyle aynı + yeni bir neden): canlıda hesap açmak üretim kaydı, patrona e-posta ve e-posta sağlığı sayaçlarını etkiler; ayrıca "test/sahip" adlı hesaplar oturum sınırından muaf olduğu için sınırı zaten göstermezdi, "gerçek müşteri gibi" adlı hesap ise silemeyeceğim kalıcı bir kayıt bırakırdı. Oturum/yeni cihaz senaryoları aynı kodla yerelde koşuldu; canlıda yalnız anonim ve geri alınabilir denemeler yapıldı. Canlı denemeler sırasında **bu sunucunun IP'si** panelde 30 dk, giriş formunda (e-posta+IP) 15 dk kilitlendi (yalnız bu IP); size bir "başarısız giriş özeti" Telegram'ı düşmüş olabilir — o benim denemem.

## 4) Davranış değişiklikleri (net)
1. Platform anahtarı: IP başına **5** yanlışta 30 dk, tekrarında 24 sa kilit (eskiden 15 dk'da 20). Ofis/NAT arkasında 5 hata o IP'deki herkesin panele girişini kilitler (doğru anahtar da reddedilir).
2. Panel artık anahtarı her istekte göndermez; giriş sonrası **2 saatlik/30 dk boşta** oturum. Ham `x-platform-key` "uyar/kapalı" modda eskisi gibi çalışır, "zorunlu"da çalışmaz.
3. Yeni parolalar **min 10** + yaygın/benzer reddi (kayıt, parola değişimi, yönetici geçici parolası, sıfırlama). **Platform sahibinin** `/api/platform/...` geçici parola uçları değişmedi (min 8). Eski parolalı kullanıcı 2. firma açarken (mevcut parola yolu) 10 karakterden kısa parola artık kabul edilmez → önce parolasını güncellemeli.
4. Sıfırlama bağlantısı 1 saat → **30 dakika**.
5. Hesap başına eşzamanlı oturum sınırı (Starter 2/Pro 3/Ent-OSGB 5): fazlası en eskiyi kapatır. Geçiş öncesi jetonlar sayıma girmez (8 saat içinde yeni girişlerle oturur).

## 5) Muhammet için adımlar (tablet dilinde)

### A) Turnstile'ı açmak (ücretsiz, ~5 dk) — anahtarları sohbete/Telegram'a YAZMAYIN
1. Tabletten `dash.cloudflare.com` aç, isg-pro.com'u yönettiğin hesapla gir.
2. Üstteki arama kutusuna **Turnstile** yaz, çıkan "Turnstile"e dokun.
3. **Add widget / Widget ekle** düğmesine dokun.
4. İsim: `isg-pro giris`. **Hostname**: `isg-pro.com` ekle (ve `www.isg-pro.com`).
5. **Widget Mode**: **Managed** seç. **Create** düğmesine dokun.
6. Ekranda iki kutu çıkar: **Site Key** (0x ile başlar) ve **Secret Key** (gizli). Birini kopyalayıp sırayla yapıştıracaksın.
7. `isg-pro.com/panel` aç → anahtarını yaz → (Telegram'dan gelen 6 haneli kodu yaz) → üstten **🔧 Sistem Durumu**.
8. **🤖 Robot doğrulaması** kutusunda: ilk kutuya **Site Key**, ikinci kutuya **Secret Key** yapıştır → **Kaydet ve aç**.
9. Kontrol: gizli sekmede `isg-pro.com/app` → "Ücretsiz Deneyin" → form altında küçük bir "başarılı" kutusu çıkmalı. Çıkmazsa panelde **Panel anahtarlarını kaldır**'a dokun; her şey eskisi gibi olur.
10. Secret Key'i kimseye göndermeyin; panel onu bir daha göstermez.

### B) Panel ikinci faktörünü "Zorunlu"ya almak
1. `isg-pro.com/panel` → anahtarını yaz → Telegram'a **6 haneli kod** gelir → kodu yaz. (Gelmezse **"Kodu alamadım — kodsuz devam"**: girersin ama Telegram'a uyarı düşer; Sistem Durumu → Panel güvenliği kartında "Telegram: tanımlı/tanımsız" yazar.)
2. En az **bir kez kodla** girdikten sonra Sistem Durumu → **Panel güvenliği** → ikinci faktör: **Zorunlu** → **Kaydet**. (Kodla hiç girmediysen sistem izin vermez — kilitlenmeni önler.)
3. Kilitlenirsen: sunucuda `.env` dosyasına `PANEL_GUVENLIK_KAPAT=1` yaz, uygulamayı yeniden başlat (IP listesi + zorunlu mod yok sayılır).
4. İzinli IP listesi ve "yeni IP'de kod zorunlu" kutuları **kapalı** duruyor; IP'n sık değişiyorsa açma.

### C) İsteğe bağlı: şehir bilgisi
Yeni cihaz uyarısında ülke zaten gelir. Şehir için Cloudflare → Rules → Transform Rules → **Managed Transforms** → "Add visitor location headers"i aç.

## 6) Açık kalanlar / riskler
- **"Uyar" modunda anahtarı bilen kişi kodsuz girebilir** (Telegram'a "KODSUZ" uyarısı düşer). Gerçek koruma için B adımıyla "Zorunlu"ya geçin. Telegram hesabı ele geçerse 2. faktör düşer.
- Canlıda `TELEGRAM_*` tanımlı mı doğrulayamadım; panel ilk girişte "Telegram: tanımlı/tanımsız" gösterir. Tanımsızsa kod hiç gitmez, "kodsuz devam" çalışır.
- Turnstile: anahtarlar girilene dek KAPALI; bu durumda koruma yalnız IP hız sınırı + e-posta doğrulaması + parola politikası.
- Yeni cihaz e-postası SMTP sağlığına bağlı (SMTP yoksa yalnız denetim izine "atlandı" yazılır).
- Parola politikası platform sahibi uçlarına uygulanmıyor (bilerek). Parola listesi yalnız yaygın parolaları yakalar; sızıntı veritabanı (HIBP) sorgusu yok.
- `tur` beyanı ile kota atlama (091/094) bu görevin kapsamı dışında, açık.
- CSP hâlâ `unsafe-inline`, rapor modu; Cloudflare tarafı hız sınırı/önbellek kuralları elle.
- Oturum listesi/IP'ler yalnız uygulama kayıtlarına dayanır; Cloudflare'de engellenen istekler özette görünmez.
