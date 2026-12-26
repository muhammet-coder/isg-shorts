# Gorev 194 sonucu: yorum okuma icin API anahtari (2026-12-26)

## Anahtar durumu: YOK (YouTube Data API icin kullanilabilir anahtar bulunamadi)
- Taranan: ~/isgpro/.env, ~/yorum191/token.env, ~ altindaki tum .env dosyalari (derinlik 3) ve ~/isgpro, ~/yorum191 icinde "AIza" desenli anahtar.
- Google anahtari olabilecek tek degisken: `GEMINI_API_KEY` (~/mp2/.env). Test: commentThreads.list (herkese acik bir video) -> HTTP 401 UNAUTHENTICATED, "API keys are not supported by this API". Yani bu anahtar YouTube icin kullanilamiyor (Gemini'ye ozel).
- Diger degiskenler (YT_CLIENT_ID/SECRET/REFRESH_TOKEN, ELEVENLABS, ETSY, APIFY, IYZICO vb.) YouTube API anahtari degil.
- Degerler hicbir yere yazilmadi.

## Okunan yorum / taslak: 0 / 0
Okuma adimi degistirilmedi, yorum_oku.py calistirilmadi, yorumlar/2026-12-26.md guncellenmedi (anahtar yok).

## Muhammet'in tabletten yapacagi EN KISA adim (okuma icin)
1. console.cloud.google.com -> ust cubuktan YouTube OAuth istemcisinin PROJESINI sec.
2. "APIs & Services" -> "Library" -> "YouTube Data API v3" -> **Enable** (zaten aciksa gecilir).
3. "APIs & Services" -> "Credentials" -> **+ Create credentials** -> **API key** -> olusan anahtari kopyala (kisitlama: "API restrictions" -> YouTube Data API v3 secmek iyi olur).
4. Anahtari Telegram'a/sohbete YAZMADAN, sunucuda `~/yorum191/anahtar.env` dosyasina `YT_API_KEY=...` olarak kaydettir (gorev olarak "anahtar su dosyaya, deger bende" demek yeterli; ajan degeri okuyup yazdirmaz).
Sonra ajan yorum_oku.py okuma adimini anahtara gecirir (commentThreads sadece key ile, kanal id channels?forUsername/handle ile bulunur; OAuth okuma icin kullanilmaz).

## Cevap YAYINLAMA icin gereken yol (yalniz rapor, kurulmadi)
comments.insert `youtube.force-ssl` kapsami ister; mevcut cihaz akisi token'i bu kapsami almiyor/403 veriyor.
1. Ayni Cloud projesinde "OAuth consent screen": Test modunda ise kendi hesabin "Test users" listesinde olsun (ya da Publish).
2. "Credentials" -> Create credentials -> OAuth client ID -> tur: **Web application** (redirect URI: `http://localhost:8080/`) ya da **Desktop app**.
3. Tek seferlik tarayici onayi: yetki URL'si `scope=https://www.googleapis.com/auth/youtube.force-ssl`, `access_type=offline`, `prompt=consent`; onay sonrasi gelen kod sunucuda refresh token'a cevrilir (token.env'e, yazdirmadan).
4. Sonra yayin icin ayri bir gorev + Muhammet onayi (taslaklar otomatik yayinlanmaz).
