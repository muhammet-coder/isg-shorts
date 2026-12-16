# Gorev 157 - HASAT videosu Drive'dan indirilemedi (dosya herkese acik degil)

Tarih: 16.12.2026. 156 (YouTube'dan indirme) "157 ile degistirildi"; calisan bir islem yoktu (gorev-yapildi'da). YouTube'daki liste disi videoya dokunulmadi. Hicbir dosya silinmedi/tasinmadi.

## Bulgu
Dosya id: 1_-Jq6-X0_8sJdjkZS_sub3tUGV8F2rV7

| Deneme | Sonuc |
|---|---|
| 1) drive.usercontent.google.com/download?...&confirm=t | ~0,97 MB HTML: Google OTURUM ACMA sayfasi (accounts.google.com) |
| 2) drive.google.com/uc?export=download&id=... | ~0,92 MB ayni oturum acma HTML'i |
| 3) drive.google.com/file/d/<ID>/view | HTTP 401 (yetkisiz) |

ffprobe: "Invalid data found" (video degil, HTML). Onay sayfasi (confirm/uuid) DEGIL, dogrudan giris istiyor; yani paylasim "Baglantiya sahip olan herkes" degil, kisitli (veya baglanti hatali). gdown ayni anonim erisimi kullanir, sonuc degismez; Drive girisi/hesap denenmedi.

## Yapilmayanlar
- Kucultme, `hasat-video` dali, hasat-01.mp4 ve manifest.json: kaynak dosya alinamadigi icin yapilmadi (dal olusturulmadi).
- ~/isgpro/videolar/hasat/ icinde yalniz inen HTML artiklari (indirilen-1.bin, -2.bin, -3.html) duruyor; silinmedi.

## Muhammet'ten gereken
Drive'da dosya > Paylas > Genel erisim > "Baglantiya sahip olan herkes" (Goruntuleyen) yapip "Gorev 157'yi tekrar calistir" demesi yeterli; komutlar hazir (indir > ffprobe > 854p crf28 > hasat-video dali).
