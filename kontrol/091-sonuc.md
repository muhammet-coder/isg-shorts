# Görev 091 — Abonelik olmadan erişilen/indirilen içerik denetimi

Durum: TAMAM (salt okuma; kod, veri, canlı ve üretim verisine dokunulmadı). İncelenen: repo `haber-arsivi/site` (dal seo-guncelleme-v88, 46c24df), src/server.js ve yan modüller, public/, src/rehber|talimatlar, katalog_data.js, app.html. Canlıya istek atılmadı; bulgular KOD OKUMASINA dayanır, canlıda ayrıca doğrulanmadı.

## EN KRİTİK 5
1. **YÜKSEK — Ücretsiz kayıtla tüm içerik kataloğu bantsız JSON olarak çekilebilir.** `/api/kayit` e-posta doğrulaması istemez, IP başına saatte 10 kayıt, her kayıt 14 gün *Professional* verir. `GET /api/katalog` yalnız `kimlik` ister; paket/lisans/deneme ayrımı yok. Tek istekte: risk kataloğu TPL(8)+EXTRA(12), tespit şablonları(5), 15 acil durum senaryosu, özlük/KKD/periyodik/taşeron evrak listeleri (~45 KB). Bu, 086'daki "ÖRNEKTİR" bandını tamamen atlar (bant yalnız belge çıktısında, API'de değil). Çözüm: deneme firmasına kısaltılmış katalog (ilk N madde) ver; `/api/katalog` için firma başına hız sınırı + deneme için e-posta doğrulaması + tek-kullanımlık e-posta alan adı engeli. İş yükü: 0,5–1 gün.
2. **YÜKSEK — Paket (Starter/Pro/Ent) ve ROLYETKI sunucuda UYGULANMIYOR; yalnız app.html'de.** `PAKET.mod`, `paketVar()`, `$('paket').value` tamamen istemcide; sunucuda `firmalar.paket` yalnız ödeme/panel için okunur, hiçbir uçta paket kapısı yok (yalnız `max_kullanici` sayısı ve OSGB hesap tipi sunucuda). Starter ödeyen, konsolda `PAKET`/seçimi değiştirip Pro/Ent modüllerini açar; üstelik katalog zaten tam gelir (madde 1). `req.oturum.paket` hiç doldurulmuyor (server.js:632, undefined). Rol izinleri (`izinGerek`) sunucuda var — bu iyi. Çözüm: `paketGerek('pro')` ara katmanı + katalogu pakete göre süz; modül başına hangi veri uçları premium belirle. İş yükü: 1–2 gün.
3. **YÜKSEK — Kural ihlali: satılan içerik ücretsiz indirilebilir (Word/PDF).** `/ornekler/` ve `/talimatlar/` altındaki 5 .docx + 2 .pdf anonim ve düzenlenebilir indirme olarak sunuluyor: gecici-gorevlendirme-belgesi (docx+pdf), is-kazasi-inceleme-raporu-formu (docx+pdf), mutfak-ve-yemekhane-talimati.docx, santiye-giris-ziyaretci-kurallari.docx, yatakhane-kurallari-talimati.docx. Bu belgeler uygulamanın ürettiği çıktıların aynısı niteliğinde; indirme linkleri rehber/talimat sayfalarında ve /rehber dizininde. Filigran durumu madde 4'te. Çözüm: Word'ü kaldır (yalnız PDF), PDF'te çapraz filigran + kısmi/kilitli içerik; tam Word yalnız abonelere (giriş arkası). İş yükü: 0,5 gün (docx kaldırma + PDF filigran).
4. **ORTA-YÜKSEK — İndirilebilir belgelerde filigran zayıf/eksik (kural ihlali).** DOCX'lerde yalnız üst bilgi "isg-pro.com" ve alt bilgi "isg-pro.com · İSG-PRO ile hazırlanmıştır" metni var: çapraz/silik filigran yok, Word'de tek tıkla silinir (5/5 docx). 2 PDF'te metin katmanında "isg-pro" bulunamadı (görüntü olarak filigran olabilir; pdf araçları sunucuda yok, GÖRSEL DOĞRULANMADI — elle açıp bakılmalı). Tabela JPG'leri (3 adet) çapraz silik "isg-pro.com" + sağ alt yazı taşıyor: kural karşılanıyor ama çapraz yazı çok silik, kırpma/yeniden boyama ile temizlenebilir. Çözüm: koyu çapraz filigran, her sayfada; JPG'de iki konumlu filigran. 0,5 gün.
5. **ORTA — Lisans sunucuda yalnız girişte kontrol ediliyor.** `lisansDurum` sadece `oturumVer` (login) ve asistan içinde; `kimlik()` ara katmanı lisansa bakmaz. JWT 8 saat. Süresi dolan/askıya alınan/iptal edilen firma, açık oturumuyla 8 saate kadar tüm API'leri (katalog, snapshot, çalışanlar vb.) kullanmaya devam eder; yenilenen jeton gerekmez. Ayrıca askıya alınanda anlık kesme yok. Çözüm: `kimlik()`'e `lisansDurum` kontrolü (önbellekli, 60 sn) → 402; jeton süresi 2 saate. 2–3 saat.

## 1) ANONİM erişim envanteri
| Uç/Dosya | Ne veriyor | Ticari değer | İndirilebilir | Filigran | Kopyalanabilir |
|---|---|---|---|---|---|
| `/` (index.html), `/en`, `/osgb`, `/mbc`, `/basin`, `/sozlesmeler` | vitrin, fiyat, sözleşmeler | düşük | hayır | yok (gerekmez) | evet (halka açık metin) |
| `/rehber/*` (20 sayfa) | mevzuat rehberleri, SEO içeriği | orta (içerik emeği, ticari sır değil) | hayır (sayfa) | yok | evet |
| `/talimatlar-ve-tabelalar/*` (3 talimat sayfası) | talimat metinleri tam HTML | orta-yüksek (tam metin sayfada okunuyor) | kopyala-yapıştır | yok | **evet, tam metin** |
| `/talimatlar/*.docx` (3) | tam düzenlenebilir talimat Word dosyası | yüksek | evet | yalnız üst/alt metin | evet |
| `/ornekler/*.docx,*.pdf` (4) | iş kazası inceleme formu, geçici görevlendirme belgesi | yüksek | evet | docx: metin; pdf: doğrulanamadı | evet |
| `/tabelalar/*.jpg` (3) | tabela/pano görselleri | orta | evet | çapraz silik + alt yazı | evet (yüksek çözünürlük 230-280 KB) |
| `/haberler/*` | akşam bülten arşivi | düşük-orta | hayır | yok | evet |
| `/videolar`, `/tanitim.mp4`, `/hero-video.mp4` | tanıtım/hero | düşük | evet | yok (reklam amaçlı) | evet |
| `/oyun` (santiyede-tehlikeyi-bul) | oyun | düşük | evet (HTML) | — | evet |
| `/istatistik`, `/api/istatistik` | kaza kayıtları (kamu verisi derlemesi) | düşük-orta | JSON | yok | evet |
| `/api/ilanlar`, `/is-ilanlari` | iş ilanları | düşük | JSON | — | evet |
| `/forum`, `/forum/k/:id` | forum konuları (okuma anonim) | düşük | hayır | — | evet |
| `/api/mbc/katalog` | MBC ürün/fiyat | düşük | JSON | — | evet |
| `/api/site-ayar`, `/api/sozlesmeler` | iletişim, fiyat, firma künyesi | düşük | JSON | — | evet |
| **`/app.html`** (562 KB) | tüm uygulama kodu + belge üreticileri + sunucusuz **yerel demo modu** | orta (kod) | evet | belge çıktısı: yalnız yazdırmada isg-pro.com filigranı | evet |
| `/sitemap.xml`, `/robots.txt`, `sw.js`, `manifest` | altyapı | — | — | — | — |

Anonim ve KORUMALI görünenler: `/api/riskler|saglik|calisanlar|ekipmanlar|santiyeler|asistan|katalog|odeme|admin|platform|osgb|me` → `kimlik` (JWT) gerekir; `/api/platform/*` platform anahtarı ister. `src/soru_bankasi.json` (520 ÖSYM sorusu) hiçbir rotadan ve public/ içinden SERVİS EDİLMİYOR — güvende (zaten telif notu var). `bilgi.js` asistan bilgi tabanı yalnız girişli `/api/asistan/sor` üzerinden cevap olarak sızar (tek tek sorgu; toplu çekme mümkün ama yavaş).

## 2) Ücretsiz kayıt/deneme (086 sonrası)
- Bant (ÖRNEKTİR) yalnız belge çıktısı: önizleme, yazdır, HTML, Word/Excel. Atlama yolları: (a) konsolda `denemeMi` ezmek, (b) **yerel demo modu**: `/app` girişinde `Sifre123!` parolası sayfanın kendisinde yazılı; sunucusuz giriş yapılır, `lisans` yok → "deneme sayılmaz, bant eklenmez" (086-sonuc). Katalog stub olduğu için içerik sınırlı, ama belge üretici motoru ve form düzeni tam; premium modüller (`ent` paketi) açık. (c) JSON "kaydet" yedeği bantsız (belge değil).
- Hakkı sınırsız: deneme firması 14 gün boyunca sınırsız belge/modül; tekrar kayıt (başka e-posta) ile yeni 14 gün; e-posta doğrulaması yok → sınırsız deneme zinciri. Aynı e-postayla ikinci firma ancak parola ile (v80) — başka e-postayla serbest.
- Lisans kapısı: login'de var, `kimlik()`'te yok (bkz. 5).
- Sunucuda PAKET/mod kontrolü: YOK (bkz. 2). `ROLYETKI` istemcide görünürlük için; asıl yetki sunucuda `izinGerek` ile uygulanıyor (iyi).
- Premium veri sunucudan kimliksiz veriliyor mu? `katalog_data.js` → hayır (JWT şart) ama JWT = ücretsiz kayıt. `soru_bankasi.json` → hayır. Risk/faaliyet şablonları → app.html içinde yalnız stub (🔒 işaretli) kalmış; tam hali katalog uç noktasında. Mevzuat tabloları (kaynaklar/) public değil.

## 3) Tüm bulgular, risk ve iş yükü
| # | Bulgu | Risk | Çözüm | İş yükü |
|---|---|---|---|---|
| 1 | Ücretsiz kayıt → /api/katalog tam katalog | Yüksek | deneme için kısaltılmış katalog + e-posta doğrulama | 0,5–1 g |
| 2 | Paket sunucuda zorlanmıyor | Yüksek | paketGerek + paket bazlı katalog | 1–2 g |
| 3 | 5 docx + 2 pdf ücretsiz indirme (kural ihlali) | Yüksek | Word'ü giriş arkasına al/kaldır | 0,5 g |
| 4 | docx/pdf filigranı zayıf, pdf doğrulanamadı (kural ihlali) | Orta-yüksek | koyu çapraz filigran | 0,5 g |
| 5 | Lisans yalnız girişte kontrol; JWT 8 sa | Orta | kimlik()'te lisansDurum | 2–3 sa |
| 6 | Talimat/rehber sayfalarında tam metin HTML (kopyala-yapıştır) | Orta | sayfada özet + aciklayici gorsel, tam metin/Word abonelere | 1 g |
| 7 | E-posta doğrulamasız sınırsız 14 günlük deneme zinciri | Orta | doğrulama, tek-kullanımlık domain engeli, cihaz/IP+telefon izi | 0,5 g |
| 8 | Yerel demo modu: parola sayfada, bantsız, ent paketi | Orta | demo çıktısına da bant+filigran; demo parolasını ekrandan kaldır | 2–3 sa |
| 9 | Tabela JPG filigranı silik, tek renk | Düşük-orta | daha koyu/çift konumlu | 1 sa |
| 10 | `req.oturum.paket` hiç set edilmiyor (asistan lisans özeti paketsiz) | Düşük | kimlik()'te firmadan paket oku | 15 dk |
| 11 | /api/istatistik, /api/ilanlar, /api/mbc/katalog anonim JSON | Düşük | bilinçli açık; kamu verisi | — |
| 12 | /app.html kodu (562 KB) anonim; kodun kendisi değer değil (içerik ayrı tutulmuş) | Düşük | yok; yalnız küçültme/ayrıştırma | — |

## Kural uyumu — "satılan içerik ücretsiz indirilebilir OLMAYACAK + açıklayıcı görsel + her indirilebilir belgeye isg-pro.com filigranı"
KURALA UYMAYANLAR (ayrı işaret): `/ornekler/gecici-gorevlendirme-belgesi.{docx,pdf}`, `/ornekler/is-kazasi-inceleme-raporu-formu.{docx,pdf}`, `/talimatlar/{mutfak-ve-yemekhane-talimati,santiye-giris-ziyaretci-kurallari,yatakhane-kurallari-talimati}.docx` — ücretsiz indirilebilir; filigran yalnız üst/alt bilgi metni. Uyan: `/tabelalar/*.jpg` (çapraz filigran var). Acil durum planı sablonu yayında anonim indirilebilir DEĞİL (yalnız /rehber açıklama sayfası var; indirme linki yok) — kural bu açıdan uygun.

## Doğrulanamayanlar (dürüstlük notu)
- PDF'lerde filigranın görsel varlığı (araç yok).
- Canlıda /api/katalog'un deneme firmasına gerçekten tam döndüğü: kod okumasıyla kesin, canlıda test edilmedi (kayıt açmak üretim verisi yaratırdı).
- Üretim veritabanı içeriği okunmadı.
