# Görev 079: isg-pro.com "dizine eklenmedi" denetimi (yalnız site tarafı)

Tarama: 03.12.2026, sitemap.xml + sitedeki iç bağlantılar (UA "isgpro-ajan dogrulama"). Hiçbir şey silinmedi; robots.txt/noindex'e dokunulmadı.

## 1) Sitemap taraması
- Sitemap'te **48 adres** (47 sabit + 1 dinamik forum konusu `/forum/k/1`). Tekrarsız **47 benzersiz** adres.
- Hepsi **HTTP 200**. **404: 0, yönlendirme: 0, noindex (meta veya başlık): 0**. Tüm canonical'lar kendine işaret ediyor (yalnız `/app`'te canonical ve robots meta yok).
- Sorun: `/rehber/kkd-kisisel-koruyucu-donanim-isveren-yukumlulukleri` sitemap'te **iki kez** (aynı başlık ve açıklama) → **düzeltildi** (eski lastmod'lu satır kaldırıldı, 47 sabit satır → 46).
- Başlık/açıklama tekrarı: yukarıdaki kopya dışında yok; her sayfanın başlığı ve açıklaması benzersiz.

## 2) robots.txt
`Disallow: /panel`, `Disallow: /api/`, `Allow: /api/istatistik$`, Sitemap satırı.
- Engellenenler bilerek (yönetim paneli ve API). **Sitemap'teki hiçbir adres robots tarafından engelli değil.**
- GSC'deki "robots engelledi 3": büyük olasılıkla `/panel`, `/api/...` yolları (sitede bağlantı yoktur; `/api/istatistik` sayfadan çağrıldığı için görülmüş olabilir). Engellenmemesi gereken içerik yok.
- GSC'deki "noindex 2": sitede bilerek noindex olanlar: `/api/istatistik` (X-Robots-Tag), `/app?kayit=` ve `/app?tip=` kopyaları, var olmayan `/forum/k/N` hata sayfası (404 + noindex). Sitemap'te noindex sayfa yok, yani bunlar beklenen davranış.
- GSC'deki "yönlendirmeli 1": `/basin` → `/basin/` (301), `http://` ve `www` → `https://isg-pro.com/` (301). Sitemap'te `/basin/` yazılı, sorun yok.
- GSC'deki "404 3": sitemap'te yok. Sitede iç bağlantı veren kırık adres **yok** (aşağıda). Muhtemelen eski/silinmiş adresler (ör. `/bulten`, `/rehber/kkd` gibi) veya dış kaynaklı bağlantılar; hangileri olduğunu yalnız GSC listesi gösterir.

## 3) İç bağlantılar
Sitemap'teki 48 sayfanın içindeki bağlantılar tarandı (49 benzersiz iç hedef). 404 veren tek hedef `/cdn-cgi/l/email-protection` (Cloudflare e-posta gizleme, gerçek sayfa değil, `/is-ilanlari` ve `/istatistik`'te). **Düzeltilecek kırık iç bağlantı yok.** `/haberler`, `/rehber`, `/istatistik`, bülten sayfaları temiz.

## 4) "Tarandı - dizine eklenmedi" adayları
Metni kısa olanlar (karakter): `/forum/k/1` 650, `/sozlesmeler` 483 (yasal sayfa, normal), `/is-ilanlari` 788, `/forum` 882, `/talimatlar-ve-tabelalar/yatakhane-kurallari-talimati` 1209, `/talimatlar-ve-tabelalar` 1345, `/basin/` 1971. Diğer sayfalar 3,4 bin karakter ve üstü.
Aynı şablon: 9 haber bülteni sayfası (3,4–5,7 bin karakter, aynı iskelet); 14 rehber sayfası (3,5–10 bin).
Az iç bağlantı alanlar (sitemap sayfalarından gelen bağlantı sayısı 1): ekranlı araçlar rehberi (yalnız /rehber), yatakhane talimatı (yalnız /talimatlar-ve-tabelalar), `/basin/`, `/en`, `/forum/k/1` (yalnız anasayfa/forum).

Öneriler (tek satır):
- yatakhane-kurallari-talimati: ince (1209 kr), iç bağlantı almıyordu → **bağlantı verildi** (mutfak/şantiye sayfalarından, kendine de "ilgili sayfalar" ve breadcrumb eklendi). Metin zenginleştirme Muhammet'in kararı.
- ekranli-araclarla-calisma-saglik-guvenlik: yalnız dizinden bağlıydı → **bağlantı verildi** (çalışan sağlık gözetimi ve iş ekipmanları rehberlerinden).
- /forum/k/1: tek ve kısa konu (650 kr); öneri: forumdaki konular çoğalana veya metin zenginleşene kadar sitemap'ten çıkarmak (Muhammet'in kararı).
- /is-ilanlari, /forum: liste sayfaları, içerik azken ince görünür; ilan/konu sayısı artınca düzelir. Birleştirme gerekmiyor.
- /sozlesmeler: kısa ama yasal sayfa; dizinde olması şart değil, birleştirme önerilmez.
- /basin/ ve /en: yalnız anasayfa alt bilgisinden bağlı; öneri: /osgb ve /rehber alt bilgisine eklemek (alt bilgi 20+ dosyada, toplu değişiklik olduğundan yapılmadı, Muhammet onayı).
- Haber bülteni sayfaları: aynı şablon, başlıkları benzersiz. Öneri: dizine alınanlar eskiye bağlanıyorsa yeni bültenlerden bir önceki/sonraki bülten bağlantısı eklenmesi (şablon değişikliği, Muhammet kararı).
- GSC'deki 11 "tarandı, dizine eklenmedi" sayfasının hangileri olduğunu bu tarama kesin söyleyemez (liste yok); Google bu durumda genellikle zayıf iç bağlantı ve benzer içerik nedeniyle bekletir. Yeni site/alan adı geçişi (Cloudflare 01.12) de taramayı etkilemiş olabilir; "Doğrulamayı başlat" tekrarı 1-2 hafta sonra anlamlı.

## Uygulanan düzeltmeler (commit a1947fe, `seo-guncelleme-v88`, yayında)
1. `public/sitemap.xml`: tekrarlı kkd satırı kaldırıldı.
2. `yatakhane-kurallari-talimati.html`: breadcrumb, "İlgili sayfalar" bloğu (5 bağlantı), alt bilgi.
3. `mutfak-...` ve `santiye-...` talimatları: yatakhane bağlantısı eklendi.
4. `calisan-saglik-gozetimi...` ve `is-ekipmanlari...` rehberleri: ekranlı araçlar rehberine bağlantı eklendi.
Yedekler: `/home/ajan/isg-site/079/yedek/`. Metin yazılmadı.

## Muhammet'in kararı
- GSC'den 11 "tarandı, dizine eklenmedi" ve 3 "404" adres listesi (hangileri olduğu için).
- /forum/k/1 sitemap'te kalsın mı; yatakhane metni zenginleştirilsin mi.
- /basin/, /en için toplu alt bilgi bağlantısı; bülten sayfalarına önceki/sonraki bağlantısı.
