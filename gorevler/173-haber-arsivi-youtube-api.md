# Gorev 173: Haber arsivini YouTube RSS yerine YouTube Data API ile oku

Onay: Muhammet 19.12.2026 15:52 "Gonder".

## Sorun
Haber arsivi (haber.py) yeni videolari YouTube RSS'ten okuyor; RSS gunlerdir 503 veriyor (gorev 133/135/153).

## Yapilacak
1. `haber.py` yedegini al: `haber.py.yedek-173`.
2. Kanalin yeni videolarini YouTube Data API ile oku: yayin betiginin MEVCUT OAuth kimligi (`~/isgpro/.env`, youtube.readonly kapsami; gorev 163'te calistigi dogrulandi). `channels.list(mine=true)` -> uploads playlist -> `playlistItems.list` (son 50) -> gerekirse `videos.list`. search.list KULLANMA (pahali).
3. RSS'in dondurdugu alanlarin aynisini (video id, baslik, yayin tarihi, aciklama) ayni bicimde uret; video-sayfa eslestirme mantigina dokunma.
4. API hata verirse (ag, 5xx, kota) bir kez RSS'i yedek olarak dene; ikisi de basarisizsa mevcut hata sayaci/gunluk ozet davranisi aynen kalsin (gorev 135/153).
5. Token yenileme mevcut kimlikle yapilsin; degerler hicbir log/rapor/mesaja yazilmasin.
6. Bir kez calistir: video eslesmesi oncekiyle ayni ya da fazla olmali (eksik eslesme varsa yedege don ve raporla). Kota kullanimini yaz.

## Kurallar
- Diger islere, cron zamanlarina, yayin/yukleme betigine, site koduna dokunma. Hicbir dosya silme. Force push yok.
- Rapor: `kontrol/173-sonuc.md` (ciktilar dali). Telegram'a tek satir ozet.
