# Gorev 153 sonuc: "ilan beslemesi hata: HTTPError"

## Neden
- Hata siteden DEGIL, Telegram API'den geliyor: `besle.py` icindeki `getUpdates` cagrisi `HTTP 409 Conflict`
  veriyor (ayni bota ayni anda baska bir getUpdates tuketicisi/cakisma; gelen-capcut.log'da da 409 izleri var).
  `gonder()` site HTTPError'ini zaten yakaliyordu; yakalanmayan tek HTTPError Telegram cagrilariydi, genel `except`
  de sadece "HTTPError" yaziyordu (kod yoktu), besle.log da bos kaliyordu.
- Site endpoint'i (yalniz yol: /api/ilan-telegram): anahtarsiz bos istekle HTTP 401 {"hata":"yetkisiz"} -> uygulama yaniti,
  Cloudflare engeli YOK. Gorev 112 duzeltmesi (tarayici User-Agent/basliklari) yerinde, bozulmamis; degistirilmedi.
- Site (isg-pro-app/Radore) degistirilmedi. Gercek ilan eklenmedi.
- Haberler arsivi: "YouTube RSS 503" YouTube tarafi gecici hata (sayac 4 kosu); 135'teki 3 kosu esigi korundu.

## Degisiklik (yedekler: besle.py.yedek-153, haber.py.yedek-153; dosya silinmedi)
- besle.py: getUpdates 409/429/5xx icin 3 deneme (5-10 sn ara); hata mesajina HTTP kodu eklendi;
  ayni hata icin gunde en fazla 1 Telegram ozeti (ertesi gun "dun N kez" ile), sayac `besle-hata.json`, satir `besle.log`;
  "/" ile baslayan komutlar ve bot mesajlari siteye gonderilmeden sessizce atlanir (diger ilan-disi ayrimini site yapmaya devam eder).
- haber.py: hata isaret dosyasi (durum/hata-GUN) artik tekrar sayisini tutar; mesaj gunde 1, ertesi gun "dun N kez" eki.

## Test
- Derleme tamam. 3 ardisik sahte hata -> 1 mesaj, sayac 3 (Telegram'a gitmeden, mesaj stub'li test).
- Tum getUpdates/getMe/getWebhookInfo canli cagrilari 200; 3 ardisik getUpdates denemesi basarili (409 o an yok).
- 09:35 UTC cron kosusu: hata yok, besle.log bos, besle-hata.json olusmadi, Telegram'a hata mesaji gitmedi.
- Acik: 409 kaynagi (hangi surec cakisiyor) kesin bulunamadi; yeniden deneme + gunluk ozet ile gurultu kesildi.
