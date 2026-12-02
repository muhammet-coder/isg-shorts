# 072: Apify anahtarini Telegram'dan alma ("APIFY:" deseni) — degersiz sonuc

## Durum
- Kalici duzen kuruldu: ilan besleme betigi (`~/ilan-besleme/besle.py`, cron `*/5`) genisletildi. Ayni getUpdates + `offset.txt` duzeni paylasiliyor; baska tuketici offset gondermedigi icin cakisma yok, ayni update iki kez islenmiyor (offset, islemeden once yazilir).
- Yeni anahtar henuz gelmedi; bu gorevde gercek anahtarla test YAPILMADI. Sahte anahtarla Apify 401 verdi (dogrulama yolu calisiyor), `.env` kopyasinda yalniz APIFY_TOKEN satiri degisti, gercek `.env` degismedi.
- `durdur` bayragi `apify_otomasyon.json` icinde zaten yoktu (070 yalniz 401 bildirimini tutuyor; `hata_bildirim` alani anahtar gecerli olunca temizleniyor).

## Akis
1. Yalniz `from.id == 821197798` ve `chat.type == private`, son 24 saat. Metin `APIFY:` ile basliyorsa (buyuk/kucuk fark etmez) gerisi anahtar sayilir (bosluk/satir sonu/tirnak kirpilir; yalniz harf, rakam, `_ . -`, 10-200 karakter).
2. **APIFY: mesaji ilan akisina (isg-pro.com) GITMEZ**; digerleri oldugu gibi eski akisa gider.
3. Mesaj Bot API `deleteMessage` ile silinir (silinemezse Telegram yanitina uyari eklenir). Silme, dogrulamadan once yapilir, boylece anahtar sohbette en kisa sure kalir.
4. Apify `GET /v2/users/me` (+ `/users/me/limits`, Authorization basligiyla) -> 200 ise kalan kredi ve kota yenilenme tarihi okunur.
5. 200 ise: `~/isg-mail-ajan/.env` yedegi (`.env.yedek-apify-<tarih>`, 600) alinir, yalniz `APIFY_TOKEN=` satiri degistirilir (gecici dosya + atomik degistirme, izin 600), varsa anahtarla ilgili `durdur` bayragi kaldirilir. Telegram: "Apify anahtari guncellendi, gecerli, kalan kredi X $, ... cekim yarin 04:30'da (sunucu saati) baslar".
6. 401 ise `.env` DEGISMEZ, Telegram: "Apify anahtar gecersiz, yenisini yaz". Ag hatasi ise "dogrulanamadi, yeniden yaz".
7. Anahtar hicbir log'a, Telegram yanitina veya dosyaya yazilmaz (hata mesajlarinda yalniz istisna tur adi).

## Sapma
- Gorev ".env guncelle, sonra test et" diyordu; ben **once dogrula, gecerliyse yaz** yaptim. Yanlis/yazim hatali anahtar calisan anahtarin ustune yazilmasin diye.
- "04:30" crontab saatidir (sunucu UTC = 07:30 TR); mesajda "sunucu saati" diye belirtildi.

## Muhammet icin
Tabletten bota (ozel sohbet): `APIFY: <anahtar>` yaz. En gec 5 dk icinde mesaj silinir ve sonuc Telegram'a gelir.
Yedek: `~/ilan-besleme/besle.py.072-oncesi`.
