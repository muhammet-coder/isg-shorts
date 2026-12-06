# Görev 094 — 091/092 bulgularının içerik ve paket düzeltmeleri

Durum: **CANLIDA** (`seo-guncelleme-v88`: `f114417` → `d55bcff`). Depo `isg-pro-app`, dal `icerik-094` (4 commit, birleştirme `d55bcff`).
Kurallara uyuldu: hiçbir dosya silinmedi/taşınmadı/üzerine yazılmadı (yeni dosyalar eklendi, eski dosyalar yerinde); API anahtarı yazdırılmadı; Pollinations yok.

| Commit | Madde |
|---|---|
| `eb84585` 094-1 | Katalog: tek istekte tam katalog yok; indeks + parça parça; deneme = örnek; aktif = paket süzmeli; hız sınırlı |
| `c6e5184` 094-2/3 | Paket/modül/rol sunucuda; tür/içerik tutarlılığı, toplu çıktı hızı, işyeri unvanı zorunlu, yıllık işyeri tavanı (iki madde aynı dosyada iç içe olduğu için tek commit) |
| `1db992a` 094-4 | 7 Word/PDF → giriş + aktif lisans; filigranlı önizleme görselleri; tabela güçlü filigran |

**Testler (canlıya almadan önce ve birleştirmeden sonra):** `npm test` 523 geçti / **8 eski hata aynı** (Excel BOM, tablo kipi vb.; 094 ile ilgisiz) · `test:cikti` 82/0 · `test:guvenlik` 176/0 · yeni `test:icerik` **54/0** · tarayıcı `test/icerik-094.e2e.js` TAMAM (Playwright, 3 hesap tipi).
Eski testlerden yalnız `security.test.js` katalog bölümü (yeni parça biçimine) ve `cikti-izni.test.js` kota bölümü (hız sınırı o bölümde kapatıldı) uyarlandı; hiçbir kontrol gevşetilmedi.

---
## 1) /api/katalog — KAPANDI (kanıtlı)
- `GET /api/katalog` artık yalnız **indeks** döner (parça adı, adet, kilit; ~3 KB, içerik yok). İçerik `GET /api/katalog/parca?alan=…&grup=…` ile **talep başına tek bölüm** gelir (tam yükleme = 32 istek).
- **Deneme firması:** her bölümden yalnız ilk 3 madde (risk 77 → 58, acil 15 → 3, soru bankası 10 → 3, listeler 3). Çıktılar zaten ÖRNEKTİR bantlı. Tarayıcıda doğrulandı (`risk 58, acil 3`).
- **Aktif firma:** paket modülüne giren parçalar tam (Pro: 77 risk/15 acil/10 soru/9 KKD); paket dışı parça **403 `paket`** ve indekste `kilit` (Starter: KKD ve eğitim soru bankası gelmez — tarayıcıda `kkd=3 sinav=2` stub kaldı).
- **Hız sınırı:** kullanıcı başına saatte 150 parça, firma başına günde 400 (151. istek 429, denetim izine `RET-katalog-hiz`, saatte 1 Telegram özeti). `.env`: `KATALOG_KUL_SAAT`, `KATALOG_FIRMA_GUN`. İstemci oturum önbelleği tutar (yenilemede yeniden çekmez).
- Prototip/geçersiz alan (`__proto__` vb.) 404. `soru_bankasi.json` zaten servis edilmiyordu (091); `/api/evrak-turleri` küçük, kamu listesi — dokunulmadı.
- **Dürüst sınır:** aktif ücretli müşteri kendi paketindeki içeriği ekranda görür; kopyalanması teknik olarak engellenemez, yalnız yavaşlatılır ve izlenir. Asıl kazanım: deneme/yetkisiz hesaba tam içerik **hiç gitmiyor**.

## 2) Paket/mod sunucuda — KISMEN KAPANDI
Yeni `src/paket-mod.js` (tek kaynak): `PAKET_MOD` (starter/pro/ent), tür→modül, tür→rol izni, katalog alanı→modül. app.html'deki `PAKET` ile **birebir aynı olduğunu test doğrular** (biri değişirse test kırılır).
Sunucuda zorlanan uçlar:
- **Katalog parçaları** (modüle göre süzülür — konsolda `PAKET`/`$('paket').value` değişse de veri gelmez).
- **`/api/cikti-izni`:** tür paketin modülünde değilse **403 `paket-modul`** (Starter: KAZA, DOF, EGITIM, KKD, TASERON, PERIYODIK, AYLIK reddedilir; Pro: KONSOLIDE ve PKD reddedilir; deneme PKD'ye ÖRNEKTİR ile izin — istemci `paketVar` ile aynı). 090'ın PKD kapısı (`pkd-paket`) korundu.
- **Rol izni:** `calisan`/`taseron` gibi portal rolleri belge çıktısı alamaz (403 `yetki`); uzman/hekim kendi izin kümesine göre.
- **Bilinmeyen tür artık reddedilir** (`gecersiz`); yalnız bilinen türler + `LISTE:<ad>`.
**Açık kalan:** belgenin kendisi tarayıcıda üretildiği için premium modülün *ekranı* konsolla açılabilir; sunucudan **veri (katalog) ve çıktı izni/kodu** alamaz. Veri uçlarının çoğu (çalışan, ekipman, risk kayıtları) zaten her pakette var olan modüllere ait; premium modüle özel sunucu veri ucu yok. `req.oturum.paket` hâlâ doldurulmuyor (kapılar paketi doğrudan firmadan okur; ek ihtiyaç oluşmadı).

## 3) Çıktı kotası / "tür" beyanı — KISMEN KAPANDI, ASIL AÇIK KALDI
Eklenenler (testli):
- **Bilinen tür + paket modülü + rol** (madde 2).
- **İçerik sınıfı örtüşmesi (`ic_tur`):** istemci belgenin gerçek başlığından sınıfı (RISK/ACIL/PKD/DIGER; yalnız sınıf adı gider, metin gitmez — gizlilik metnine uygun) bildirir; Risk/Acil/PKD içerikli belge başka türle beyan edilirse **403 `tur-uyumsuz`**. Ayrıca **aynı içerik özeti (hash) bu firmada daha önce başka türle çıktıysa** farklı türle tekrar çıkamaz (yeni tablo `cikti_tur_hash`).
- **İşyeri unvanı zorunlu** (aktif firma, liste/yönetim ekranları hariç): eskiden unvansız çıktı işyeri sınırını ve hak izlemeyi atlatıyordu.
- **Toplu çıktı hız sınırı:** firma başına saatte 100 / günde 300 çıktı (403 `hiz`). `.env`: `CIKTI_HIZ_SAAT`, `CIKTI_HIZ_GUN`.
- **Yıllık farklı işyeri tavanı** (30 günlük sınıra ek): Starter 3, Pro 9, Ent sınırsız (403 `isyeri-yillik`). 30 günde bir "yeni unvan" yazarak yıllık hakları sıfırlama yolunu kapatır. **Bu yeni bir iş kuralı — Muhammet onaylamalı/ayarlamalı** (`YILLIK_ISYERI`, `src/cikti-izni.js`).
- 090'ın işyeri eşlemesi (unvan + vergi no + sicil + logo SHA/küçük özet) ve 30 günlük sınır **aynen devrede**.
- **Bilerek yapılmadı:** bulanık (yazım uzaklığı) unvan eşleme — "A Şantiye / B Şantiye" gibi gerçekten ayrı işyerlerini birleştirip müşteriyi haksız yere sınırlıyor (denedim, 090 testi kırdı, geri aldım).

**AÇIK KALAN (kanıt `094-kanit/tur-sonra.txt`):** doğrudan API'ye `tur: DOF` yazıp `ic_tur` göndermeyen (veya `DIGER` yazan) kullanıcı için **Risk içeriğini DOF diye çıkarma hâlâ mümkün** (12×200 → 12×200, 092'deki gibi). Sebep: belge tarayıcıda üretiliyor; sunucu içeriği göremez, `ic_tur`/hash de istemci beyanı. Bu kodla kapanamaz; yalnız sıradan kullanıcı (arayüzle) ve aynı belgeyi sonradan tür değiştirerek çıkarma kapandı; toplu yığma hız sınırıyla, farklı işyeri sayısı 30 gün + yıllık tavanla sınırlı. `ic_tur` yoksa eski önbellekli istemciler bozulmasın diye reddedilmiyor.
**Yol haritası (sunucu tarafı üretim):**
1. **Risk Değerlendirmesi (en çok hak/değer):** istemci yalnız yapılandırılmış veriyi (risk satırları, işyeri, tarih) `POST /api/uret/risk` ile gönderir; sunucu aynı şablondan HTML→PDF (Chromium/Puppeteer) ve DOCX üretir, belge kodunu/filigranı/logo'yu **kendisi** basar, türü ve içerik özetini kendisi hesaplar → hak, kota ve "tür" artık sunucunun bildiği veri. Tahmini 1–1,5 hafta (şablonun sunucuya taşınması + PDF hattı).
2. **Acil Durum Planı** (aynı hat, +3–4 gün) ve **PKD** (+3–4 gün; zaten Enterprise).
3. Üç belgede istemci üretimi kapatılır (yalnız önizleme kalır); diğer 15 tür aşamalı taşınır. Çevrimdışı çıktı bu üçü için kalkar.
Toplam yaklaşık 3–4 hafta (092 tahminiyle uyumlu); önce Risk, sonra diğerleri.

## 4) Ücretsiz indirilen belgeler — KAPANDI (7/7 seçenek (a))
Hiçbir dosya silinmedi/taşınmadı; yeni `src/belge-koruma.js` statikten ÖNCE `/ornekler/` ve `/talimatlar/` altındaki **her** dosyayı kapıya aldı: oturumsuz **401** (tarayıcı gezintisinde üyelik sayfası), deneme **403 `aktif-lisans`**, **yalnız giriş + aktif ücretli lisans** dosyayı alır (denetim izine yazılır). Kodlama (`%70df`), `//`, `..`, büyük harf, `?x=1` ile atlatma denemeleri testle kapalı (7 yol, hiçbiri 200 değil).
| Dosya | Uygulanan |
|---|---|
| `ornekler/gecici-gorevlendirme-belgesi.docx` + `.pdf` | (a) önizleme görseli + üyelik/aktif lisans |
| `ornekler/is-kazasi-inceleme-raporu-formu.docx` + `.pdf` | (a) |
| `talimatlar/mutfak-ve-yemekhane-talimati.docx` | (a) |
| `talimatlar/santiye-giris-ziyaretci-kurallari.docx` | (a) |
| `talimatlar/yatakhane-kurallari-talimati.docx` | (a) |
Hepsi (a): sunucuda PDF/Word işleme aracı yok (LibreOffice/PDF kütüphanesi yok), docx/pdf'e güvenilir çapraz filigran basıp görsel doğrulamak mümkün değildi; (b) yerine daha güvenli olan (a) seçildi.
- **Önizleme görselleri** (`public/belge-onizleme/*.jpg`, 5 adet): belgenin yalnız ilk %30'u, sayfaya basılmış **büyük çapraz "ÖRNEK · isg-pro.com"** (üst/alt yazı değil), üstte turuncu İSG-PRO.COM şeridi, "Tam belge için üyelik" kutusu. Görsel olarak kontrol edildi (`094-kanit/onizleme-is-kazasi.jpg`). Rehber/talimat sayfalarında artık görsel + "🔒 Word/PDF dosyası (üyelere)" bağlantısı var (`belge-indir.js`: oturumdaki aktif kullanıcıya dosyayı jetonla indirir; anonimde üyelik kutusu — ekran görüntüsü `rehber-onizleme.png`). Aktif hesapla rehberden PDF'in gerçekten indiği tarayıcıda doğrulandı.
- **Tabela JPG'leri** (3 adet): eski silik tek filigran yerine **yoğun, koyu dolgulu + beyaz kenarlıklı çapraz "isg-pro.com ÖRNEK"** (görsel her arka planda okunur, kırpmayla temizlenemez) + üst ve alt turuncu bant (iki konum). Yeni dosyalar `public/tabelalar-f/`; `/tabelalar/<ad>.jpg` adresi (kodlanmış yazımlar dahil) artık bunu servis eder, eski dosyalar diskte duruyor. Görsel doğrulandı (`tabela-*-yeni-filigran.jpg`). Canlıda `/tabelalar/yatakhane-kurallari.jpg` yeni boyutta (261986 B) geliyor.
- Not: yatakhane tabelasının kaynak görselinde zaten üçüncü taraf bir site filigranı (onlinelevha…) var; telif açısından ayrıca bakılmalı.

---
## Canlı doğrulama (anonim, salt okuma; UA `isgpro-ajan dogrulama`; canlıda hesap açılmadı)
| Senaryo | Önce (091/092) | Şimdi (canlı) |
|---|---|---|
| `/ornekler/*.pdf,docx`, `/talimatlar/*.docx` | anonim 200 indirme | **401** (tarayıcıda üyelik sayfası) |
| `/belge-onizleme/*.jpg` | yok | 200, filigranlı |
| `/tabelalar/*.jpg` | silik filigran | güçlü filigran sürümü |
| `/api/katalog` anonim | 401 | 401; girişli indeks + parça (yerel kanıt: deneme 58 risk, aktif 77) |
| Rehber sayfaları | doğrudan indir bağlantısı | görsel + `data-belge`, `belge-indir.js` 200 |
Deneme/aktif katalog ve paket kapıları **yerel kopyada aynı kodla** (canlıda hesap açmak üretim verisi yaratırdı; 088 engeli) doğrulandı.
Yerel 092 betikleri (`tur.js`, `redteam.js`) yeniden çalıştırıldı (`094-kanit/tur-sonra.txt`): 093 düzeltmeleri (eski jeton 401, giriş 429, sahte kod 404, başlıklar vb.) görünüyor; **DOF×12 beyanı hâlâ 200** (yukarıdaki açık madde).

## 091/092 senaryoları — kapanan / açık
| # | Bulgu | Durum |
|---|---|---|
| 091-1 | Ücretsiz kayıt → tam katalog | **KAPANDI** (deneme örnek; aktif parça parça + hız sınırı) |
| 091-2 | Paket sunucuda yok | **KISMEN** (katalog + çıktı izni + rol sunucuda; ekran konsolla açılır ama veri/çıktı alamaz) |
| 091-3 | 5 docx + 2 pdf ücretsiz | **KAPANDI** (7/7 giriş + aktif lisans) |
| 091-4 | Zayıf filigran | **KAPANDI** (önizleme + tabela) |
| 091-5 | Lisans yalnız girişte | 093'te kapandı |
| 091-6 | Talimat/rehber sayfalarında tam metin HTML | **AÇIK** (görev dışı; talimat metni sayfada okunuyor/kopyalanıyor) |
| 091-8 | Yerel demo modu (parola sayfada, bantsız) | **AÇIK** (görev dışı) |
| 092-1 | Kota/bant/tür beyanı istemciye bağlı | **KISMEN** — arayüz yolu ve aynı belgeyi tür değiştirme kapandı; doğrudan API ile yanlış tür **açık** (sunucuda üretim gerekir) |
| 092-1 | `denemeMi`/`$('paket').value` konsol ezme | **KISMEN** — bant/menü istemcide ezilebilir; veri ve çıktı izni sunucuda |
| 092-1 | Farklı işyeri adıyla hak sıfırlama | **KISMEN** — 30 gün + yıllık tavan + vergi/sicil/logo eşlemesi; serbest unvan + logosuz işyeri özel logo ile hâlâ ayrı işyeri sayılabilir (tavana kadar) |
| 092-2/3/4/5/7/8/9 | jeton, kaba kuvvet, XSS, başlıklar, sahte kod | 093'te kapandı (redteam yeniden koşusunda doğrulandı) |

## Yapılandırma / geri alma
`.env` (hepsi isteğe bağlı): `KATALOG_KUL_SAAT`(150) `KATALOG_FIRMA_GUN`(400) `CIKTI_HIZ_SAAT`(100) `CIKTI_HIZ_GUN`(300).
Geri alma (tek komut): `git revert -m 1 d55bcff && git push origin seo-guncelleme-v88`. DB değişiklikleri yalnız ekleme (`katalog_cekim`, `cikti_tur_hash`); geri almada veri kaybı yok.
**Elle yapılacak (bende yetki yok):** Cloudflare'de **Purge Cache** — `/ornekler/*`, `/talimatlar/*`, `/tabelalar/*`, `/rehber*`. Eski dosyalar `max-age=7 gün` ile kenarlarda önbellekte kalmış olabilir; temizlenene kadar bazı bölgelerden eski indirme/silik tabela görünebilir. (Not: kendi yayın yoklamam yeni `/belge-indir.js`'in 404'ünü birkaç dakika önbelleğe aldı; kendiliğinden düzeldi, kalıcı sorun yok.)
Davranış değişiklikleri (müşteri geri bildirimi gelirse buraya bakın): aktif firmada işyeri unvanı boşsa belge çıktısı reddedilir; yıllık işyeri tavanı; saatte 100 çıktı sınırı; katalog ilk yüklemede 32 istek.
