# Görev 083 — İSG-PRO PWA ("ana ekrana ekle")

Durum: **canlıda** (isg-pro-app, `seo-guncelleme-v88`, commit b7625fe; ayrıca `pwa-deneme` dalı). Görünüm değişmedi.
Geri alma: `git revert b7625fe` veya dalı `818545e`'e döndür. Yedek: git bundle + public kopyası (083/yedek).

## Zaten vardı
manifest, sw.js (hiçbir şeyi önbelleğe almıyordu), 192/512 ikon, apple-touch-icon; 26 sayfada manifest bağlantısı.

## Değişen dosyalar
- `public/manifest.webmanifest`: start_url /app, id /app, standalone, bg #0D1B2A, theme #FF8C00, lang tr, 192 + 512 + maskable
- `public/icon-maskable-512.png` (yeni; mevcut logodan güvenli alanlı)
- `public/sw.js`: yalnız css/js/font/ikon önbelleği (css/js ağ-öncelikli, ikon/font önbellek-öncelikli); HTML, /app, /panel, /api, POST asla; çevrimdışı sade sayfa
- `public/pwa.js` (yeni): SW'yi yalnız production'da (https, localhost/127.0.0.1/.local değil) kaydeder
- 51 dosya head'i: manifest, theme-color (yoksa #16324f), apple-touch-icon, apple-mobile-web-app-capable, /pwa.js — statik sayfalar, haberler, forum.js, ilanlar.js, istatistik.js, videolar.js; `~/isgpro/haber-arsivi/haber.py` şablonu (yedek haber.py.yedek-083)

## Sapmalar
- name/short_name "İSG-PRO" (Türkçe İ); görevde ASCII, mevcut test ve marka İ'li.
- Sayfalardaki mevcut meta theme-color #16324f korundu (görünüm değişmesin); manifest #FF8C00 yalnız etiketsiz sayfalarda/açılış ekranında geçerli.

## Testler
- Chrome installability: hata yok (yerel ve canlı); manifest hatası yok.
- Önbellekte yalnız mobil.css, pwa.js; HTML/app/api yok. Çevrimdışı: "İnternet bağlantısı yok" sayfası. Çevrimiçine dönünce /app canlı, no-store.
- SW açıkken: kayıt 201, yanlış giriş 401, yetkisiz ödeme 401; /app, sözleşmeler, osgb, mbc, panel, rehber, haberler 200.
- npm test: 470 geçti, 9 kaldı → manifest adı düzeltilince 8 (değişiklikten önce de 8).
- Canlı başlıklar: sw.js application/javascript no-cache; manifest application/manifest+json no-cache; /app no-store; pwa.js max-age 86400.

## Lighthouse (yerel Lighthouse, PSI API kotası doldu; perf/erişilebilirlik/en iyi uygulama/SEO)
| | önce | sonra |
|---|---|---|
| Mobil | 90/95/100/100 | 87, 90, 93, 95 / 95/100/100 |
| Masaüstü | 100/92/100/100 | 100/92/100/100 |
Mobil performans iki yönde 87–95 oynuyor (gürültü); yerel A/B: taban 93–95, pwa 88–98. PSI'daki 98/95/100/100 referansı bu yöntemle yeniden üretilemedi. Not: Lighthouse 12'de PWA kategorisi yok; kurulabilirlik Chrome CDP ile denetlendi.

## Ana ekrana ekle
- Android/Chrome: isg-pro.com aç → ⋮ → "Uygulamayı yükle" / "Ana ekrana ekle".
- iPhone/Safari: Paylaş → "Ana Ekrana Ekle".
- Açılışta /app gelir (tam ekran).
