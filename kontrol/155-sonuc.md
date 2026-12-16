# Gorev 155 - Muhammet'in HASAT 2026 videosu: GitHub'a konulamadi (dosya cok buyuk)

Tarih: 16.12.2026. Yontem: yalniz okuma (indeks.json). Hicbir dosya silinmedi/tasinmadi; indirme zorlanmadi; `hasat-video` dali OLUSTURULMADI (koyulacak dosya yok).

## Bulgu
tg-okuyucu indeks.json (isgpro/videolar/gelen-capcut/) icinde 16 Aralik'ta 12:40 UTC sonrasi tek kayit var (oku.log: 12:56 TR-saatli log satirinda yeni=1, video=1):

| Alan | Deger |
|---|---|
| Kayit adi | video-2248 |
| Durum | cok-buyuk-kaydedilmedi |
| Boyut | 116.915.037 bayt (~111,5 MiB / 116,9 MB) |
| Sure | 323 sn (~5 dk 23 sn) |
| Cozunurluk | 720x1280 (dikey) |
| Ses | bilinmiyor (indirilmedigi icin ffprobe yapilamadi) |

Dosya diske indirilmedi (Telegram bot API 20 MB ustunu indirtmiyor), bu yuzden ffprobe ve manifest yapilamadi.

## Neden GitHub'a konamaz
Zaten indirilemiyor; indirilse de 100 MB ustu tek dosya GitHub'a sigmaz. Yeniden kodlama yapilmadi (gorev kurali).

## Secenekler (Muhammet karar versin)
1. Videoyu ~20 MB altina sikistirip (CapCut'ta 720p/dusuk bit hizi ya da 2-3 parcaya bolerek) yeniden gondermek -> otomatik kaydedilir, sonra hasat-video dalina konur.
2. Dosyayi Google Drive/WeTransfer baglantisi olarak gondermek.
3. Yeniden kodlamaya izin verilirse ajan 100 MB alti bir kopya uretir (once indirme yolu gerekir; bot ile mumkun degil).
