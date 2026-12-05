# Görev 089 — Platform panelinde "Kullanıcılar ve hareketler" raporu

Durum: TAMAM, canlı dala alındı (`seo-guncelleme-v88`, birleştirme `d57425f`, özellik dalı `platform-hareket` `e3694d6`). Yaklaşık 3 dakikada yayına girer.
Bu görevde üretim verisi OKUNMADI/YAZDIRILMADI; yalnız panel yapıldı. Rapor ekranı üretimde ilk açıldığında Muhammet'in kendi girişiyle dolacak.

## Panelde nereye dokunulacak (adım adım)
1. Tarayıcıda **isg-pro.com/panel** adresini aç.
2. "Platform Anahtarı" kutusuna `PLATFORM_KEY` değerini kendin yaz → **Paneli Aç**.
3. Üstteki sekmelerden **👥 Kullanıcılar & Hareketler**'e dokun.
4. Üstte özet kutuları: sayılan müşteri firma, son 24 saat aktif, sahip/test (sayı dışı), engellenen deneme, şüpheli.
5. **Arama kutusu**: `sonkara38@gmail.com` veya `e_onatr@yahoo.com` yaz → **Ara**. Hesap varsa hesap satırı + kronoloji gelir; yoksa "kayıt yok" + benzer yazımlar (nokta / büyük-küçük harf / +etiket / yazım benzerliği) gelir. Hesabı olmasa bile bu adresle yapılmış giriş/kayıt/sıfırlama denemeleri kronolojide görünür.
6. **Firmalar ve kullanıcılar** tablosunda bir satıra dokun → o firmanın sunucudaki TÜM verisi (salt okunur) açılır: firma, kullanıcılar, her tablo (açılır başlıklar), denetim izi kronolojisi.
7. Kronolojide bir satıra dokun → o işlemin tüm alanları (id, zaman, kullanıcı, rol, işlem, sonuç, ip, cihaz) altında açılır; tekrar dokununca kapanır.
8. Firma penceresinde **⚠ Şüpheli işaretle** (not kutusuyla), **Şüpheli işaretini kaldır**, **Test hesabı**, **Benim hesabım**. Şüpheli liste sayfanın altındaki "Şüpheli listesi"nde toplanır.
9. "sahip/test hesaplarını da listele" kutusu: işaretlenmezse sahip/test hesapları listeden de gizlenir.
10. Pencereyi kapatmak: sağ üst **✕ Kapat**.

## Ne eklendi
- `src/hareket.js` (yeni): `GET /api/platform/hareket/ozet | ara?q= | firma/:id | kayit/:id`, `POST /api/platform/hareket/isaret`. Hepsi `platformGerek` arkasında.
- Özet: firma listesi (id sırası, kayıt zamanı), lisans durum/bitiş/paket, kullanıcı e-postası (tam), telefon, son giriş, giriş sayısı, cihaz, denetim_izi işlem özeti, son 24 saat aktifler, aynı IP/e-posta/telefonla çok firma eşleşmesi, 088 engellenen denemeler.
- GEÇMİŞ: denetim_izi'nin tüm geçmişi firma/kullanıcı bazında görünür. Kayıt zamanı bilinmeyen eski firmalarda "ilk denetim kaydı" **tahmini** etiketiyle gösterilir. Sunucudaki veri sayıları (tablo bazında + şantiye anlık görüntüsündeki liste alanları) ve en son kayıt zamanı gösterilir. Eski kullanıcıların giriş sayısı/son giriş bilgisi, mevcut denetim_izi'nden bir kez doldurulur (`gocler` işareti `089-giris-sayac`).
- Sahip/test hesapları sayılardan hariç: elle işaret + otomatik (e-posta `test/demo/deneme/ornek` ya da `example.com`, unvanda test/demo/deneme, `HAREKET_SAHIP_EPOSTA` / `DESTEK_EPOSTA` ortam değişkeni ve site ayarlarındaki iletişim e-postası). Listede gri ve etiketli kalırlar. Otomatik tespit yanlışsa panelden "Benim hesabım"/"Test hesabı" ile elle işaretle.
- Yeni kayıt alanları (geriye dönük yok): `firmalar.kayit_zamani`, `firmalar.telefon` (self-kayıttan), `kullanicilar.son_giris / giris_sayisi / son_ua`, `denetim_izi.ua` (tarayıcı·işletim sistemi·cihaz sınıfı + ham UA ≤120 karakter; başarısız girişlere de IP+UA eklendi).
- Belge olayı: istemci mevcut `/api/olay` çağrısına yalnız `belge_turu` (ör. RISK) ekler; sunucu `^[A-Z0-9_]{2,20}$` dışını reddeder, **içerik hiçbir yerde alınmaz/kaydedilmez**. Kayıt: "belge üretildi: TÜR" + zaman + firma.
- Saklama: `DENETIM_SAKLAMA_AY = 12` (`src/db.js`, sabit). Silme işi YAPILMADI.
- KVKK: `src/sozlesmeler.js` gizlilik metnine iki cümle eklendi ("kullanım olayları (giriş, belge türü, zaman) kaydedilir; belge içeriği kaydedilmez" ve "yetkili platform yöneticisi hesap verilerini inceleyebilir"); sürüm `2026-08-21` → `2026-12-05`. Dikkat: sürüm değişince müşteriler mevcut sözleşme-yenileme akışıyla yeni sürümü onaylamaya yönlendirilir.

## Korumalar
- Sadece okuma; taklit giriş, parola gösterme, hesap adına işlem YOK. Parola özeti, jeton, lisans anahtarı ve benzeri alanlar çıktıdan ayıklanır (testle doğrulandı).
- Bir firmanın içeriği her açıldığında `denetim_izi`'ne "yönetici görüntüleme: firma #N …" kaydı düşer (rol=platform, zaman, ip). İşaretlemeler de "yönetici işaretleme" olarak kaydolur. Bu kayıtlar veritabanı tetikleyicisiyle **silinemez ve değiştirilemez** (kalıcı firma silmesi bozulmasın diye `firma_id` boş yazılır; firma kronolojisinde yine görünür).
- Müşteri jetonuyla bu uçlara erişim 403; anahtarsız da 403.

## Kişisel veri azaltma kararları (Muhammet onayı gerekir; değiştirmek kolay)
- T.C. kimlik no panelde maskeli (son 3 hane), sağlık kaydında **tanı alanı gösterilmiyor** (yalnız uygunluk/tarih/kayıt sayısı). Tam görünüm istenirse söyle.
- Görseller/dosyalar (data URI) panelde "≈ N KB özetlendi" olarak gelir (sayfa şişmesin).

## Önemli bulgu (neyi görebilirsin)
Sunucuya yalnız şantiye anlık görüntüsü kaydediliyor: risk, çalışan, taşeron, görevli, fotoğraf, KKD zimmet, ekipman sicili, ekip. **Kaza, DÖF, eğitim, acil durum vb. çıktı belgeleri sunucuda saklanmıyor** (tarayıcıda üretiliyor); bunlar için yalnız bundan sonra "belge türü + zaman" olayı görünür. Çalışan/ekipman/evrak/kontrol kayıtları ayrı tablolarda tam görünür. Deneme belgeleri sunucuya kopyalanmadı (Muhammet kararı bekleniyor).

## Testler
- `npm test`: ÖNCE 489 geçti / 8 kaldı → SONRA 523 geçti / 8 kaldı (aynı 8 eski hata, yeni hata yok). 34 yeni kontrol (§089): müşteri jetonu 403, sahip görür, giriş sayacı, UA özeti ve 120 sınırı, kayıt zamanı, tahmini etiket, belge olayında içerik yok, arama ("kayıt yok" + benzer), görüntüleme kaydı ve silinemezlik, şüpheli/test işareti, sır sızıntısı yok, KVKK cümleleri, sürüm.
- Panel ekran mantığı Node'da sahte DOM ile çalıştırıldı (özet, arama, detay çiziyor); gerçek tarayıcı denemesi yapılamadı (sunucuda Playwright tarayıcısı kurulu değil). Görünüm: yalnız panel.html'e yeni sekme eklendi; müşteri ekranları ve PageSpeed'e giren ana sayfa dosyaları değişmedi (app.html'de yalnız mevcut sayaç betiğine `belge_turu` alanı).

## Geri alma
Yedek: `/home/ajan/isg-site/089/yedek/` (src, public, test, package.json). Git:
`cd /home/ajan/isg-site/086/app && git revert -m 1 d57425f && git push origin seo-guncelleme-v88` (yaklaşık 3 dakikada yayına girer).
Eklenen kolonlar/tablolar (`hesap_isaret`, yeni sütunlar) zararsız kalır. Not: tetikleyiciler geri almada veritabanında kalır; yalnız "yönetici …" kayıtlarını korur.

## Açık kalanlar
- Üretimde ilk kez panelden bakıp otomatik sahip/test tespitini gözden geçir.
- 12 aylık saklama için otomatik silme yazılmadı (Muhammet kararı).
- Deneme belgelerini sunucuya kopyalama: karar bekliyor.
