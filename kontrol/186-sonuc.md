# 186 sonuc: 23-24 Aralik istatistik

- Once 115 -> sonra 122 (canlida GET /api/istatistik ile dogrulandi).
- 7 satirin 7'si de sitede yoktu; hepsi POST /api/istatistik-ekle ile eklendi (7x 200, UA "isgpro-ajan dogrulama"). Mevcut kayda dokunulmadi, kopya yok.
  - Istanbul / Beyoglu, 23 Aralik: 4. kattan dusme, 1 olu - Yuksekten dusme
  - Artvin / Hopa, 24 Aralik: mobil iskele coktu, 2 olu - Yuksekten dusme
  - Istanbul / Uskudar, 24 Aralik: somine iscilerin ustune dustu, 1 olu 1 yarali - Dusen cisim
  - Samsun / Tekkekoy, 23 Aralik: arac altinda takoz kaydi, 1 olu - Diger
  - Hatay / Iskenderun, 24 Aralik: altyapi calismasinda toprak kaymasi, 2 yarali - Gocuk / toprak kaymasi
  - Kahramanmaras / Onikisubat, 24 Aralik: kazida toprak altinda kalan isci kurtarildi, 1 yarali - Gocuk / toprak kaymasi
  - Edirne, 23 Aralik: tarim iscisi minibusu takla, 14 yarali - Trafik / servis
- "Dusen cisim" kategorisi sitede mevcut (9 kayit); en yakin kategoriye gerek kalmadi, oldugu gibi kullanildi.
- API anahtari yazdirilmadi. Silinen/ezilen dosya yok. Yayin cron'una ve tg-okuyucuya dokunulmadi.
- Betik: betik186/yaz.py (yalniz /home/ajan altinda).
