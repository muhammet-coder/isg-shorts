# Görev 088 — 086'nın eksikleri: tekrar deneme engeli, ekran kopyalama, satın alma, örnek görüntüler

Durum: TAMAM, canlı dala alındı (`seo-guncelleme-v88`, birleştirme commit'i d63f107; öncesi 3649cf6). Dal: `deneme-engel`.

## Değişen dosyalar (repo: muhammet-coder/isg-pro-app)
- `src/deneme-engel.js` (YENİ) — normalizasyon + `deneme_izleri` tablosu (değerler SHA-256 özeti, düz metin tutulmaz), engel kaydı, Telegram bildirimi.
- `src/server.js` — `POST /api/kayit`: engel denetimi (mevcut parolayla ikinci firma yolundan ÖNCE) + başarılı kayıtta iz yazma.
- `public/app.html` — denemede `copy/cut` olayı, `lisansTazele()`, Paketim açılınca lisans tazeleme.
- `test/security.test.js` (11 yeni kontrol, 1 güncellendi), `test/deneme-kopya.e2e.js` (YENİ).

## 1) Tekrar deneme engeli
- E-posta (Gmail: nokta ve +etiket yok sayılır; googlemail=gmail), telefon (son 10 hane), firma unvanı (Türkçe karakter/ltd/şti/a.ş. farkı yok sayılır), vergi no (API `vergi_no` alanı gelirse; kayıt formunda alan yok, arayüze dokunulmadı) ve ~50 tek kullanımlık e-posta alan adı.
- Engellenene HTTP 403: "Bu bilgilerle daha önce deneme kullanıldı. Lütfen bizimle iletişime geçin: <site-ayar tel> · <site-ayar e-posta>".
- Her engel denetim izine (zaman, maskeli e-posta a***@gmail.com, telefon, firma, ip) yazılır ve Telegram'a kısa bildirim gider (anahtar yazdırılmaz).
- Mevcut firmalar etkilenmez (girişleri aynen çalışır). Açılışta mevcut YÖNETİCİ e-postaları ve firma unvanları iz tablosuna geri doldurulur; yani onların bilgileriyle yeni deneme açılamaz. Davetli personel e-postaları geri doldurulmaz. Telefon ve vergi no eski kayıtlarda tutulmadığından yalnız bundan sonraki kayıtlardan izlenir.
- "Aynı e-postayla mevcut parola ile ikinci firma" yolu da artık yeni deneme AÇMAZ (403). Eski v80 testi 400 bekliyordu, 403'e güncellendi.
- Platform panelinden elle deneme/lisans verme (`lisansGuncelle`, `firmaEkle`) denetlenmez, çalışır (testli).
- DİKKAT (sınırlama): Aynı kişi gerçekten ikinci firma (ör. hem işveren hem OSGB) açmak isterse artık engellenir; çözüm Patron Paneli'nden elle firma açmaktır.

## 2) Ekran kopyalama
Denemede belge önizlemesinde seçilen metin kopyalanınca (veya kesilince) panoya sonuna "ÖRNEKTİR - DENEME SÜRÜMÜ" satırı eklenir (düz metin + html). Görünüm değişmez. Aktif lisansta olay hiç işlenmez (pano aynen).

## 3) Satın alma sonrası belgeler
- Kayıtlı belgeler zaten HTML olarak değil, form verisi (JSON snapshot) olarak saklanıyor; bant yalnız çıktı anında ekleniyor. Yani lisans aktif olunca eski kayıtlardan üretilen çıktılar bantsız çıkıyor (testle doğrulandı: aktifte PDF'te bant yok).
- Bulunan sorun: lisans durumu yalnız sayfa açılışında okunuyordu; panelden aktifleştirme veya ödeme başka sekmede olursa eski durum kalıyordu. Düzeltme: `lisansTazele()` — sekme odağa gelince, 2 dakikada bir (yalnız denemedeyken) ve Paketim açılınca `/api/me` okunur; deneme→aktif geçişinde önizlemedeki bant/filigran kalkar, "örnek" kutusu serbest kalır. Ödeme dönüşü (`?odeme=basarili`) zaten sayfayı yeniliyordu.

## 4) Örnek çıktı görüntüleri (deneme hesabı, bant + çapraz filigran görünür, üstte turuncu İSG-PRO.COM şeridi)
`kontrol/086-ornek-risk-degerlendirmesi.png`, `086-ornek-acil-durum-plani.png`, `086-ornek-pkd.png`, `086-ornek-saha-denetimi.png` (ciktilar dalı + Telegram). Not: tarayıcıda emoji yazı tipi olmadığından düğmelerdeki emojiler kutu görünür (site hatası değil).

## Testler
- `npm test`: ÖNCE 478 geçti / 8 kaldı → SONRA 489 geçti / 8 kaldı (aynı 8 eski hata, yeni hata yok).
- `test/deneme-ornek.e2e.js` (086): deneme ve aktif, 31 çıktı yolu — hâlâ geçiyor.
- `test/deneme-kopya.e2e.js` (yeni): kopyalama satırı (deneme), aktifte pano değişmez, lisans tazeleme, bantın kalkması — TAMAM.

## Geri alma
Yedek: `/home/ajan/isg-site/088/yedek/` (server.js.oncesi, app.html.oncesi). Git:
`git revert -m 1 d63f107 && git push origin seo-guncelleme-v88` (yaklaşık 3 dakikada yayına girer). `deneme_izleri` tablosu zararsız kalır (geri almada kullanılmaz).
