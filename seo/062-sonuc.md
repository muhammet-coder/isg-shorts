# Görev 062: sayaçtan bot ayıklama + deneme müşterisi etkinlik bildirimi (30.11.2026)

Site Radore'de. Yayın: `isg-pro-app` / `seo-guncelleme-v88` push → n8n (3 dk) → `deploy/guncelle.sh` → Docker.
Canlı sürüm `13e1de5`. Geri alma: `git revert 13e1de5` ve push.

## Kök neden
n8n "Site Yoklama" akışı (20.11.2026'da kuruldu) ana sayfayı 5 dakikada bir ister: günde 288 istek.
Sayacın bot süzgecinde `n8n`, `olcum`, `dogrulama` yoktu. 20 Kasım'daki 107 → 422 sıçraması bununla uyumlu.

## A. Sayaç
- Liste tek yerde: `src/bot-imzalari.js` (yeni imza = bir satır).
- Yeni bot istekleri ziyaret sayılmaz; yalnız gün başına adet tutulur (`trafik_bot`).
- Eski kayıt silinmedi. İmzası kayıtlı günlerdeki bot adedi etiketlenip toplamdan düşülür.
- Panel: bugün / 7 / 30 gün ve günlük liste gerçek ziyaret; altında "Bot/otomasyon (sayılmadı)".

### Önce / sonra
**Canlı rakamları ajan okuyamıyor** (panel anahtarı ajanda yok). Site açılışta eski → yeni karşılaştırmasını
(bugün / 7 / 30 gün, aynı tarihler) e-postayla bir kez gönderecek şekilde kuruldu:
konu "ISGPRO: Site sayacı: bot ayıklama sonrası rakamlar". Teslim edildiği ajan tarafından doğrulanamadı.

Görevdeki panel verisinden bilinen: son 3 günde en az 918 istek bizim (n8n 842 + olcum 40 + dogrulama 36).
Tahmin (ölçüm değil): 20.11'den beri yoklama yaklaşık 3000 istek üretmiş olmalı; 30 günlük toplam yaklaşık 4678.

Yerel deneme (örnek veri): ham 500 → gerçek 124, bot 376.

### Sınırlar
- Tarayıcı imzası yalnız birkaç gün tutulduğu için daha eski günlerdeki n8n istekleri ayıklanamadı; 7 ve 30 günlük sayı bir süre şişik kalır.
- Eski bot adedi kaynak kırılımında "doğrudan"dan düşülür (varsayım: yönlendiren göndermezler). "En çok görüntülenen sayfalar" düzeltilemedi.
- Gerçek tarayıcıyla yapılan kendi ziyaretlerimiz sayılmaya devam eder.
- Panel notu "tarayıcı bilgisi saklanmaz" diyor, oysa önceden var olan tanı listesi imzaları (IP'siz, toplu) 3 gün tutuyor. Bu kurala dokunulmadı; karar Muhammet'in.

## B. Bildirimler (e-posta, "yeni kayıt" ile aynı alıcı)
| Olay | Ne zaman |
|---|---|
| İlk giriş, ilk belge / çalışan / termin / dosya | her biri bir kez |
| Gün özeti | saat 20:00 (TR), firma başına günde en fazla 1 |
| Bitime 3 ve 1 gün | bitiş tarihi, yapılan işlem adetleri |
| 2 gün hiçbir işlem yok | tek hatırlatma |

Örnek (yerel deneme):
- `ISGPRO: DENEME MUHENDISLIK ilk belgesini istedi`
- `ISGPRO: DENEME MUHENDISLIK bugün 3 belge istedi, 1 çalışan ekledi, 2 termin ekledi, 1 dosya yükledi`
- `ISGPRO: DENEME MUHENDISLIK denemesi 3 gün sonra bitiyor`

Gövdede yalnız firma unvanı, tarih, adet ve parametresiz `/panel` bağlantısı var. Olay kaydı: `musteri_bildirim`.
Gönderim hatası siteyi etkilemez (denetim izine yazılır). Panele "Deneme müşterileri" tablosu eklendi.

Tanımlar ve sınırlar:
- belge = uygulamada "Dokümanı Oluştur" ile belge oluşması; dosya = uygulamada dosya seçilmesi. Bunlar tarayıcıda olduğu için uygulama sunucuya yalnız olay türünü bildirir (`/api/olay`). IP/çerez eklenmedi.
- termin = çalışan evrakı bitiş tarihi + ekipman kontrolünün sonraki tarihi. DÖF terminleri sunucuya kaydedilmediği için sayılmaz.
- Belge ve dosya sayımı bugünden başlar. Eski bir deneme önceden yalnız belge oluşturduysa "henüz bir şey yapmadı" hatırlatması yanlış çıkabilir.
- Saat 20:00'den sonraki işlemler o günün özetine girmez.
- Süresiz (2099) hesaplar izlenmez. Müşteriye giden mevcut deneme e-postaları değişmedi.

## Doğrulama
- `npm test`: 471 geçti, 8 kaldı (değişiklikten önceki aynı 8 hata).
- Yerel uçtan uca deneme (geçici veritabanı, gönderici taklit): 21 kontrol, hata yok. Tarayıcıda belge ve dosya olayı ile panel denendi, JS hatası yok.
- Canlı: `/`, `/rehber`, `/haberler`, `/videolar`, `/oyun`, `/forum`, `/app`, `/panel`, `sitemap.xml`, `robots.txt` → 200; `/api/olay` kimliksiz 401, `/api/platform/deneme` anahtarsız 403; kapsayıcı yeniden başlamıyor.
- Canlıda gerçek bildirim gönderimi ve panel içeriği ajan tarafından görülemedi.

## Not
ONATIR hesabının e-postasında adres yazım hatası olabilir ("onatr" / "onatir"). Hesap değiştirilmedi.
