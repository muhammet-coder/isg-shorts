# Görev 144: Hazır videoları yayın sırasına al

Muhammet onayladı. Kamyon dahil 6 video hazır; ajan bunları gün atlamalı yayın düzenine alacak.

1) Kaynak: origin/hazir-videolar dalı, videolar/ klasörü ve videolar/manifest.json
   (dosya, marka, sıra, başlık, açıklama, etiketler). Dalı çek, dosyaları sunucuya kopyala.
2) İSG-PRO (A) videoları: 001_isgpro, 002_isgpro, 003_isgpro, 005_isgpro, 012_isgpro
   videolar/kuyruk-isgpro/ klasörüne gir. Her biri için manifest'teki başlık, açıklama ve
   etiketlerle yan .json dosyası yaz. Sıra: manifest "sira" alanı.
3) MBC (B) videosu: 001_mbc, MBC havuzuna girer; MBC hero ve kart kliplerinden SONRA çıkar.
   Başlık/açıklama/etiket manifest'ten.
4) Sıra değişmez: 15 Aralık A = İSG-PRO hero, 16 Aralık B = MBC hero, sonra kalanlar gün
   atlamalı A, B, A, B... 12:30 TRT, günde bir video. A videoları hero'dan sonra 17 Aralık'ta
   başlar. Aynı video iki kez yüklenmez.
5) Bir havuz boşsa o gün yükleme yok, Telegram'a kısa not. videolar/DUR varsa hiçbir şey
   yükleme. Sınav sorusu, LinkedIn, Kıssa duraklatılmış kalır. Hiçbir dosya silinmez.
6) Doğrulama: yükleme yapmadan kuru deneme, ilk 10 günlük planı (tarih, havuz, video, başlık)
   kontrol/144-sonuc.md'ye yaz, Telegram'a kısa özet gönder (&& ile bağla).
