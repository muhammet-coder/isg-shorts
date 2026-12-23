# 184 sonuc: 22-23 Aralik istatistik

- Once 112 -> sonra 115 (canlida GET /api/istatistik ile dogrulandi).
- EKLENDI (POST /api/istatistik-ekle, UA "isgpro-ajan dogrulama", 3x 200; sitede ayni olay yoktu):
  - Bolu, 22 Aralik: insaat merdiveninden dusen isci, 1 olu - "Yuksekten dusme".
  - Gaziantep / Sehitkamil, 22 Aralik: isyeri yangini, 3 olu - "Patlama / yangin". Sitede onceki Gaziantep 22 Aralik satiri yoktu, degistirilecek/cogalacak kayit olmadi.
  - Sinop / Dikmen, 23 Aralik: agac yuksek gerilim hattina devrildi, baba-oglu 2 olu - "Elektrik carpmasi" (is amaci kaynakta belirtilmedi, olay metnine yazildi).
- GUNCELLENDI: Amasra (Bartin) maden parlamasi 2026-12-07: olu 3 -> 4, yarali 13 -> 12 (Riza Silahtar 21 Aralik gece oldu). API'de guncelleme ucu yok (yalniz INSERT OR IGNORE); bu yuzden site deposunda isg-pro-app seo-guncelleme-v88, src/istatistik_data.json "guncelle" listesine satir eklendi (commit 6b845cb, normal push, force yok). Canlida (4, 12) gorundu; yeni satir/kopya olusmadi.
- Kopya yok. Silinen/ezilen dosya yok. API anahtari yazdirilmadi. Yayin cron'una ve tg-okuyucuya dokunulmadi.
- Betik: betik184/yaz.py (yalniz /home/ajan altinda).
