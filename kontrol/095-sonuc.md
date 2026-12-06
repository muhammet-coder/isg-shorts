# Görev 095 — E-posta doğrulama kilitlenme riski + sistem durumu (094-EK maddeleri)

Durum: **CANLIDA** (`seo-guncelleme-v88`: `d55bcff` → `a62652e`; dal `sistem-095`, commit `c0d9e2b`). Depo `isg-pro-app`.
Kurallara uyuldu: hiçbir dosya silinmedi/taşınmadı/üzerine yazılmadı (yeni dosyalar eklendi, mevcutlara ekleme yapıldı); anahtar/parola yazdırılmadı; Pollinations yok; Brevo kullanılmadı.
Not: 094 raporunun eksik kalmasının nedeni, görev dosyasının "093 SONRASI KONTROLLER (a, b, c)" eklenmeden önce alınmış olması — bu rapor o boşluğu kapatır.

## a) Canlıda e-posta gönderimi var mı? — DOĞRULANAMADI (gerçek durum panel kartında)
Canlı `.env` Radore sunucusunda; bu makineden okunamıyor (durum.md yalnız site/yük bilgisi içeriyor, ortam değişkeni içermiyor). Uydurmuyorum: **SMTP = bilinmiyor.** Yayından sonra panelde **Sistem → Sistem Durumu** kartı bunu kesin gösterir (aşağıda b).

**Gerçek risk kodda şöyleydi:** SMTP *hiç yoksa* doğrulama zaten zorunlu değildi (kilitlenme yok). Tehlike, SMTP *tanımlı ama bozuk* (ör. Gmail uygulama şifresi iptal) olmasıydı: kayıt olan kişiye bağlantı hiç gitmez, çıktı izni 403, 24 saat sonra da **giriş kapanırdı**. Bu düzeltildi:

1. **Gönderim sağlığı izlenir:** her gönderimin sonucu kaydedilir; art arda 2 hata = "bozuk". Parola/anahtar hiçbir yere yazılmaz (yalnız hata özeti, 120 karakter).
2. **Bozukken kimse kilitlenmez:** 24 saat dolsa bile giriş açık kalır; doğrulama "beklemede" durur. Çıktı izni, doğrulanana dek kapalı kalır (güvenlik gereği) → Muhammet tek dokunuşla onaylar.
3. **Kullanıcı mesajı:** "Doğrulama e-postası gecikebilir, en kısa sürede onaylanacak." (kayıt ekranı, bağlantıyı yeniden gönder ve giriş ekranı).
4. **Telegram:** gönderim hatasında ve bozukken yeni kayıt geldiğinde "doğrulama bekleyen kayıt var: N" — **saatte en çok 1 özet** (veritabanında kalıcı sınır).
5. **Panelde "⏳ Bekleyen Doğrulamalar"** listesi + her satırda **✅ Onayla** düğmesi (mevcut loglu uç; denetim izine "platform: e-posta elle doğrulandı" yazılır).
6. Gönderim düzelince (bir başarılı posta) eski kural kendiliğinden geri gelir (24 saat sonra beklemede).

### Muhammet'in yapacağı adımlar (TABLET) — Gmail ile gönderimi açma
Değer sohbete yazılmaz; şifreyi doğrudan panelde girersin, sunucuda şifreli saklanır, bir daha gösterilmez.

**Önce Google'dan uygulama şifresi al (tabletin tarayıcısında):**
1. Chrome'u aç, adres çubuğuna `myaccount.google.com/security` yaz, gönderim için kullanacağın Gmail hesabıyla giriş yap.
2. "Google'da oturum açma" bölümünde **2 Adımlı Doğrulama**'ya dokun. Kapalıysa **Başlayın**'a dokun ve telefon numarasıyla aç (uygulama şifresi için şart).
3. Sayfanın üstündeki **arama kutusuna** dokun, `Uygulama şifreleri` yaz, çıkan sonuca dokun.
4. "Uygulama adı" kutusuna `ISG-PRO` yaz, **Oluştur**'a dokun.
5. Ekranda sarı kutuda **16 harfli şifre** çıkar. Bu şifreyi **uzun basıp kopyala**'ya dokun (boşlukları umursama). Pencereyi kapatmadan 6. adıma geç.

**Sonra panelde gir:**
6. Yeni sekmede `isg-pro.com/panel` aç, platform anahtarınla giriş yap.
7. Üstteki sekmelerden **Sistem**'e dokun (🔧 Sistem durumu sayfası).
8. Aşağı kaydır, **✉️ E-posta Ayarı (Gmail)** kartını bul.
9. **Gmail adresi** kutusuna dokun, gönderecek Gmail adresini yaz.
10. **Uygulama şifresi** kutusuna uzun bas → **Yapıştır**'a dokun.
11. **💾 Kaydet**'e dokun. Yeşil "✓ Kaydedildi" yazısını gör (şifre kutusu kendiliğinden boşalır).
12. Hemen altındaki **📧 E-posta Bildirimleri** kartında **📨 Test E-postası Gönder**'e dokun, gelen kutunu (ve spam'i) kontrol et.
13. En üstteki **🩺 Sistem Durumu** kartında "E-posta gönderimi" satırı **✅ Çalışıyor** olmalı.

Geri almak istersen: aynı kartta **↩ Panel ayarını sil** → sunucunun eski `.env` değerine döner.
Şifre iptal olursa/değişirse aynı kartta yeni şifreyi gir; başka işlem gerekmez.

## b) Platform paneli "Sistem durumu" kartı (salt okuma)
`GET /api/platform/sistem-durumu` + panelde **Sistem → 🩺 Sistem Durumu** kartı. Gösterilenler (anahtar/değer YOK):
- E-posta gönderimi: Çalışıyor / Bozuk / Kapalı, son başarılı ve son başarısız gönderim zamanı (+ kısa hata özeti), ayar kaynağı (panel/env)
- Ödeme modu: TEST / CANLI / ENGELLİ (+ engel nedeni)
- Telegram: tanımlı mı, son başarılı gönderim, çalışıyor mu (yalnız zaman tutulur; jeton/sohbet kimliği asla)
- E-posta doğrulama: açık/kapalı, zorunlu mu, bekleyen sayısı
- Son 24 saatte engellenen **kayıt** (hız sınırı, bot, tekrar deneme, inceleme) ve **giriş** (hatalı kimlik, doğrulama/lisans reddi) sayısı

## c) PAYTR_TEST ve SMTP durumu
| Ayar | Durum | Kanıt |
|---|---|---|
| SMTP (e-posta gönderimi) | **bilinmiyor** — canlı `.env` okunamadı | Panel kartı yayında; Muhammet açınca "Çalışıyor/Bozuk/Kapalı" görünür |
| PAYTR_TEST | **bilinmiyor** — aynı neden | Kart "Ödeme modu"nda TEST ya da CANLI yazar; üretimde test modundaysa ödeme zaten REDDEDİLİR ve Telegram'a uyarı gider (093) |
| E-posta doğrulama bayrağı | kodda **açık** (`EPOSTA_DOGRULAMA=0` yazılmadıkça) | `src/eposta-dogrulama.js` |
| Telegram (bu makine, görev özeti) | anahtarlar `isgpro/.env` içinde **var** | yalnız var/yok bakıldı |

## d) "Yıllık işyeri tavanı" (Starter 3 / Pro 9, kayan 365 gün) ↔ aylık sınır (1 / 3, kayan 30 gün)
**Mantıksal çelişki yok** — iki sınır birlikte (VE) uygulanıyor, kodda ikisi de ayrı ayrı çalışıyor (`cikti-izni.js` 325 ve 334). **Ama yıllık sınır asıl bağlayıcı olan**: aylık sınırla yılda en fazla 12 (Starter) / 36 (Pro) farklı işyeri mümkün olurdu; yıllık tavan bunu 3 / 9'a indiriyor.

Kullanıcı şikâyeti riskleri (değeri DEĞİŞTİRMEDİM, karar Muhammet'te):
1. **Görünürlük yok:** paket metinleri yalnız "1 şantiye / lokasyon", "3 şantiye / lokasyon" diyor (`app.html` 2171-2172); "yılda en fazla 3/9 farklı işyeri" **hiçbir yerde yazmıyor**. Kullanıcı ilk kez engele takılınca öğreniyor.
2. **Sayaç yok:** "Bu yıl 2/3 işyeri kullandın" gibi bir gösterge yok.
3. **Gerçekçi sürtünme:** Starter'da 1 işyeri eşzamanlı, işler 3-4 ay süren küçük şantiyelerse 4. ayda; Pro'da 3 eşzamanlı şantiye × 3 aylık projeler = yılda 12 > 9 → engel. Hizmet aldığı işyerini sık değiştiren (OSGB değil, "işveren" tipi) kullanıcılar etkilenir.
4. **Unvan yazımı:** Bulanık eşleme bilerek yok; "ABC İnşaat" / "ABC Insaat Ltd" ayrı işyeri sayılır → yazım farkı yıllık hakkı da tüketir (aylık sınırda da aynıydı, yıllıkta etkisi büyür).
5. **Destek aracı yok:** Belge hakları için "ek hak" verilebiliyor ama **yıllık işyeri tavanı için panelden istisna/ek hak yok**; şikâyette tek çözüm üst paket ya da kod/yapılandırma değişikliği.
6. Hata mesajı doğru ve yönlendirici (`isyeri-yillik`, paket yönlendirmesi) — ama OSGB ve Enterprise muaf olduğu için "OSGB'ye geç" önerisi bu mesajda yok (yalnız aylık mesajda var).

**Öneri (yapılmadı, onay bekliyor):** (i) paket metnine "yılda en fazla 3/9 farklı işyeri" cümlesi, (ii) Paketim ekranında "yıllık işyeri: 2/3" sayacı, (iii) platform panelinde firma başına "ek işyeri hakkı" (loglu), (iv) aylık sınırı aşmadan yıllığı 6/18 gibi gevşetme seçeneği — sayılar Muhammet'in ticari kararı.

## Dosyalar / test
Yeni: `src/sistem-durum.js`, `src/gizli-ayar.js` (AES-256-GCM; anahtar `AYAR_ANAHTARI` yoksa `JWT_SECRET` — `JWT_SECRET` değişirse panel ayarı çözülemez, yeniden girilir, sistem bozulmaz), `test/sistem-095.test.js`. Değişen: `eposta.js`, `eposta-dogrulama.js`, `bildirim.js`, `server.js` (kayıt mesajı + uç kaydı), `panel.html`, `package.json`.
**Testler:** yeni `test:sistem` **26/0** · `test:guvenlik` 176/0 · `test:cikti` 82/0 · `test:icerik` 54/0 · `npm test` 523 geçti / **8 eski hata aynı** (Excel BOM, tablo kipi — bu görevle ilgisiz).
**Canlı doğrulama:** panel sayfasında yeni kartlar yayında; `/api/platform/sistem-durumu` ve `/bekleyen-dogrulamalar` anahtarsız 403 veriyor (uçlar yerinde). Panel içi (anahtarla) görünüm Muhammet'in açmasıyla netleşir.
**Açık kalan:** Cloudflare önbelleği eski paneli gösterirse Purge Cache; gönderim bozukken çıktı izni onaya kadar kapalı (bilinçli).

## Telegram özeti
Aşağıdaki 5 satır gönderilecek (anahtar ortam değişkeninde yok; `isgpro/.env` dosyasından okunur, yazdırılmaz).
