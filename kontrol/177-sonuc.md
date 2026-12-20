# 177 sonuc: 20 Aralik bulteni (ses + istatistik + site)

- Ses (edge-tts 7.3.1, tr-TR-AhmetNeural, rate +0%, atempo yok, WordBoundary vtt): mark.mp3 46.584 sn (+0Hz, 73 kelime), muhammet.mp3 67.272 sn (-15Hz, 117 kelime). ciktilar dali bulten/2026-12-20/ (mp3, vtt, txt).
- Metin: Muhammet metni ref/muhammet_aralik20.txt'ten AYNEN. Mark metninde kaynakla dogrulanamayan/celisen 2 ayrinti cikarildi (ref dosyasi ezilmedi; duzeltilmis metin bulten/2026-12-20/mark.txt):
  1) "Karamandan Akcakale ilcesine gittigi belirtilen" cikarildi: AA metni "Karaman'dan Akcakale ilcesine GELDIGI ogrenildi" diyor (gorevdeki "gidiyordu" ile celisiyor); yon belirsiz.
  2) "Bir haber ajansi surucunun aracin kontrolunu kaybettigini yazdi, ancak kazanin nedeni resmen aciklanmadi" -> "Kazanin nedeni henuz aciklanmadi." Kaynakta surucu/neden ifadesi yok.
  Ayrica cumle basi "Minibuste" buyuk harfle baslatildi.
- Dogrulanan (Son Dakika/AA, 19.12.2026 22:23): Karakopru, TAG Otoyolu Sanliurfa-Gaziantep kesimi, Buyukalanli Mah. yakini, tarim iscilerini tasiyan minibus (plaka 63 FK 033, yazilmadi), A.C. (kaynakta A.Ç.) olay yerinde oldu, yas yok, 7 yarali 2'si agir, hastanelere kaldirildi, itfaiye+saglik+jandarma gitti. Not: Haber7/IHA surumu bulunamadi (arama 404); yalniz AA dogrulandi. Kazanin saati kaynakta yok ("dun gece" yayin saatine gore).
- Mevzuat: 5510 m.13 (e) bendi (isverence saglanan tasitla isin yapildigi yere gidis gelis) Muhammet ifadesiyle uyumlu; degisiklik yok.
- Istatistik: POST /api/istatistik-ekle, eklendi 1 (109 -> 110); sitede yoktu, "Trafik / servis" mevcut kategori.
- Site: https://isg-pro.com/haberler/2026-12-20-sanliurfa-karakopru-tarim-iscisi-minibus (haber.py yayinla, 200, VideoObject YOK: video henuz eslenmedi, cron esler). 2 kaynak linki (Son Dakika/AA, 5510 m.13). veri/2026-12-20.json elle yazildi (dosya adi mark_aralik20.txt oldugu icin cron gormez).
- Taziye VAR. ISIG rakami yok. Olenin yasi yok, yalniz A.Ç. Silinen/ezilen dosya yok.
