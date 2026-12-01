# 067: 1 Aralık ziyaret artışı (201) — kaynak ve bot filtresi (01.12.2026)

**Sonuç:** Üç imza büyük olasılıkla tarayıcı taklidi yapan bot. Filtreye eklendi ve yayında (`46273cb`). Geçmiş günlerin sayıları değişmedi, bugünün 201'i de olduğu gibi duruyor. **IP, ASN, ülke, saat dağılımı bulunamadı**; yani artışın kimden geldiği kanıtlanmış değil.

## Önemli: 197 sayısı yalnız bugüne ait değil
Paneldeki "Tarayıcı imzaları" listesi **son 3 günün** toplamıdır (29.11–01.12). 69 + 68 + 60 = 197'nin bugünkü 201'in ne kadarı olduğu bu listeden anlaşılmaz. Üç imzanın bugünkü artışı oluşturduğu güçlü bir tahmindir, ölçüm değildir.

## İstenen veriler
| İstenen | Durum |
|---|---|
| Gerçek IP (maskeli) | **Yok.** Sayaç IP saklamıyor (KVKK tasarımı), Caddy'de erişim günlüğü açık değil, sunucu durum raporu IP'leri siliyor |
| ASN / ülke | **Yok** (IP olmadığı için sorgu yapılamadı) |
| Girilen sayfalar | İmza bazında **yok** (`trafik` tablosunda imza bağı yok; ajanın panel/veritabanı erişimi de yok) |
| Saat dağılımı, istek aralığı | **Yok** |
| JS çalıştırdı mı | **Anlaşılamaz.** Sayaç sunucuda sayıyor, HTML isteyen her GET sayılıyor; JS gerekmiyor |
| Referrer | İmza bazında **yok**. Aşağıdaki tek günlük satırında referrer yok |

Sunucuya SSH ile girilmedi (bu makinedeki anahtar yedek kopyalama için).

## Kanıt
Kaynak: `isg-pro-app` `durum` dalındaki Caddy uyarı satırları (bugünkü ve ajan klasörlerinde kalmış eski kopyalar; yalnız hata/yarım kalan istekler, tam günlük değil).

1. **iPhone OS 13_2_3 imzası, 30.11 saat 20:07 (TR), `/tanitim.mp4`:**
   - HTTP/1.1 (aynı günlükteki diğer tarayıcılar HTTP/2)
   - `Accept-Language: zh-CN`
   - videoyu sayfa gibi istiyor (`Accept: text/html…`, `Upgrade-Insecure-Requests`), `no-cache`, referrer yok
   - Bu tek istek, bugünkü ziyaretlerden değil.
2. **Eski sürümler:** aynı günlüklerde sürümü okunabilen diğer Chromium tarayıcılar 156–159. Chrome 124 ve 130 yıllar öncesinden (2024).
3. **Neredeyse eşit adetler** (69 / 68 / 60): sırayla imza değiştiren tek bir araca benziyor.

| İmza | Güven |
|---|---|
| iPhone OS 13_2_3 | Yüksek (1 + 2 + 3) |
| Windows Chrome/124 | Orta (yalnız 2 + 3) |
| Mac Chrome/130 | Orta (yalnız 2 + 3) |

Chrome/124 ve 130 için günlükte doğrulayıcı istek bulunamadı (rapor sürüm numarasını IP sanıp maskeliyor).

**Olası tetikleyici (doğrulanmadı):** bugün Cloudflare'e geçişte yeni sertifika çıktı; yeni sertifikaları izleyen tarayıcı araçlar siteyi ziyaret etmiş olabilir.

## Cloudflare IP'si / 064
- Bu ziyaretlerde Cloudflare IP'si "kaydedilmiş" olamaz: sayaç hiç IP kaydetmiyor.
- 064, 065'te davranış testiyle geçmişti (hız limiti ziyaretçinin kendi IP'siyle sayıyor). Bugün yeniden test edilmedi. Denetim izindeki IP hâlâ panelden kontrol edilmedi.

## Gerçek insan ziyaretleri (Google, ana sayfa dışı)
**Ayrı sayılamadı:** gün + sayfa + kaynak verisi canlı veritabanında, ajanın erişimi yok. 201'den kaçının insan olduğu söylenemez.
- Panelde "Kaynaklar" ve "En çok görüntülenen sayfalar" 30 günlük toplamdır, bugünü ayırmaz.
- Günlük satırlarında 25–30.11 arasında Türkçe dil ayarlı, güncel Chrome/Edge ile videoyu oynatan ziyaretçiler görülüyor; bunlar filtreden etkilenmez.

## Yapılan değişiklik
- `src/bot-imzalari.js`: yeni `TAKLIT` listesi. İmzanın tamamı eşleşmeli:
  - iPhone OS 13_2_3 + Safari Version/13.0.3
  - Windows 10 + Chrome/124.x (Edge, Opera hariç)
  - Mac 10_15_7 + Chrome/130.x (Edge, Opera hariç)
- `test/bot-imzalari.test.js` (yeni): 15/15 geçti.
- Sayaç denemesi (geçici veritabanı): dünün sayısı 50 → 50; iPhone imzası bot sayıldı, güncel Firefox ziyaret sayıldı.
- `npm test`: önce ve sonra 471 geçti, 8 kaldı.
- Commit `46273cb`, `seo-guncelleme-v88`; sunucu durum dosyasında bu sürüm görüldü, `/`, `/rehber`, `/panel` 200.
- Canlıda bu imzalarla deneme isteği atılmadı (sayaç rakamı oynamasın diye).

## Bilinmesi gerekenler
- Bu Chrome sürümlerini hâlâ kullanan gerçek biri olursa artık sayılmaz (site ona normal açılır; yalnız sayaç etkilenir).
- Filtre yalnız yayından sonraki (01.12 ~15:35 TR) istekler için geçerli. Bot imza değiştirirse yakalanmaz.
- **Kontrol:** 02.12'de panelde günlük ziyaret 40–80'e döndü mü, "bot/otomasyon" arttı mı? Dönmediyse artış başka kaynaktan.
- Kesin kaynak (IP/ASN) isteniyorsa Caddy'de süreli, IP'si kısaltılmış erişim günlüğü açmak gerekir. `Caddyfile` elle güncellenir ve KVKK metni gözden geçirilmeli; yapılmadı.
