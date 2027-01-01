# Görev 210: Google API anahtarı — PageSpeed aylık ölçüm + YouTube yorum okuma

Muhammet, Isg Pro Asistan Telegram botuna Google API anahtarını gönderdi (iki mesaj: ilki yalnız anahtar, ikincisi "PageSpeed ve YouTube API anahtarı: ..." notuyla). İkisi aynı anahtar.

## Yapılacaklar
1. Bota gelen son mesajlardan anahtarı al. Anahtarı ASLA log'a, çıktı dosyasına, commit'e veya Telegram cevabına yazma (yalnızca ilk 4 karakter + "..." gösterilebilir).
2. Anahtarı sunucuda tek bir yere kaydet: `~/.config/isgpro/google_api.env` (`GOOGLE_API_KEY=...`, izin 600). Git'e girmeyen bir yer olduğundan emin ol.
3. Mümkünse bot sohbetindeki anahtar içeren iki mesajı sil (Bot API deleteMessage). Silinemezse Muhammet'e "anahtar mesajlarını sohbetten silebilirsin" diye kısa not düş.
4. **PageSpeed (görev 082):** aylık ölçüm betiği isteğe `key=` parametresini bu dosyadan okuyarak eklesin. Hemen bir deneme ölçümü çalıştır (isg-pro.com, mobil + masaüstü) ve puanları yaz.
5. **YouTube yorum okuma (görev 191/192):** ~/yorum191/yorum_oku.py okuma işini OAuth yerine bu API anahtarıyla yapsın (commentThreads.list, herkese açık videolar). Kanal videolarının yorumlarını bir kez okuyup test et. Yorum YAYINLAMA yok, yalnızca taslak (değişmedi).
6. Google Cloud'da anahtar için hata alırsan (API etkin değil vb.) hata metnini aynen yaz; hangi API'nin etkinleştirilmesi gerektiğini belirt.

## Çıktı
Sonucu `ciktilar` dalına `kontrol/210-sonuc.md` olarak PUSH et (yalnızca yerelde bırakma). İçerik: anahtar kaydedildi mi, mesajlar silindi mi, PageSpeed deneme puanları, kaç videodan kaç yorum okundu, hatalar.
