# Görev 070 sonucu (02.12.2026)

## Teşhis
- Muhammet'in şikâyetinin aksine son 7 günde Apify'dan **hiç çekim yapılmadı, hiç para harcanmadı**. Son çekim 10.11.2026 (sıra 9/54, Bursa triko).
- Sebep: 11.11'de bakiye 0,74 $ (< 1 $ koşu bütçesi) olunca çekim durdu; 12.11'den beri `.env` içindeki Apify anahtarı 401 ("user-or-token-not-found") veriyor. Cron her sabah 04:30'da deniyor, 21 kez 401 aldı, ücretsiz, ama kimseye haber verilmiyordu.
- Mail 0 çünkü kuyruk boş: firmalar.csv 303 satır, hepsi durum.csv'de (268 gönderildi, 34 geçersiz adres, 1 cevap geldi). Bekleyen: 0.
- Bu hesapta toplam çekim: yaklaşık 4,26 $ (5 $ aylık limitten), 1–10 Kasım arası 9 koşu (log'daki 9 koşunun toplamı ~4,08 $ + ilk koşu). Son 7 gün: 0 $.
- Gerçek israf (Kasım): çekilen ~371 yerin 143'ü (%39 civarı toplam, günlük %12–%56) kurallardan geçti; kalan ~228'i (çoğu "e-posta bulunamadı") elendi. Elenenler için ücret zaten ödenmişti, kaydı kalıcı değildi.
- Ayrıca: gönderim günlük sınırı log'da 50 (artış planı 8. hafta); Muhammet'in kuralı 15. Değiştirilmedi, ayrıca bakılmalı.

## Düzeltme (apify_otomasyon.py, yedek: apify_otomasyon.py.070-oncesi)
- Eşik 30 → 45: kuyrukta ≥45 bekleyen varsa Apify hiç çalışmaz.
- Önce 30 yerlik deneme partisi; kurallardan geçen oran %30 altındaysa büyük parti çekilmez, çekim `durdur` bayrağıyla durur, Telegram'a yazılır, ertesi gün otomatik denenmez. Aynı gün ikinci çekim yok.
- Günlük çekim sınırı 1 $, toplam sınırı 5 $; her büyük partiden önce güncel bakiye okunur, yetmezse durur. Ödeme/yükseltme yok.
- Anahtar hatası (401) artık günde bir kez Telegram'a bildirilir.
- Elenenler sebebiyle `elenenler.csv`'ye kümülatif eklenir; geçenler firmalar.csv'ye.
- Not: Google Maps aktörü alan adı hariç tutma desteklemiyor; zaten `website=withWebsite`, kategori ve kapalı-atla filtreleri kullanılıyor. Tekrar eden firmalar çekim sonrası ayıklanıyor, bu yüzden tekrarı azaltan asıl önlem küçük deneme + kuyruk eşiği.
- Canlı çekim test EDİLEMEDİ (anahtar geçersiz); yalnızca `--kuru` ve sözdizimi doğrulandı.

## Bugün
Kullanılabilir firma yok (kuyruk 0), mail gönderilmedi.

## Muhammet'ten gerekenler
Yeni Apify anahtarı (.env APIFY_TOKEN) ve bakiye. Aralık ayı limiti yenilenmiş olabilir; anahtar gelince çekim otomatik başlar.
