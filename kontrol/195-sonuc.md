# 195 sonuc: 27 Aralik bulteni (ses + site + istatistik)

- PUSH: ciktilar bulten/2026-12-27/ mark.{mp3,vtt,txt}, muhammet.{mp3,vtt,txt} (205e989).
- Ses (edge-tts ~/mp2/venv, tr-TR-AhmetNeural, rate +0%, atempo yok, WordBoundary vtt; edge_gen_195.py): mark.mp3 98.232 sn (+0Hz, 180 kelime; 1 sessizlik kesildi 28.83-29.97 sn); muhammet.mp3 128.616 sn (-15Hz, 236 kelime; kesilen yok). Kalan 1.5 sn ustu sessizlik yok.
- Metinler ref/mark_aralik27.txt ve muhammet_aralik27.txt'ten AYNEN; eklenen/cikarilan cumle yok.
- Site: https://isg-pro.com/haberler/2026-12-27-beyoglu-tutuklama-amasra-5-olu-mugla-ula-eskisehir-sivrihisar (haber.py yayinla, veri/2026-12-27.json; canli 200; VideoObject YOK). Kaynaklar: Haberler.com (Amasra), Imza Gazetesi, Son Dakika Ula, Son Dakika Sivrihisar, 6331 mevzuat.gov.tr. Beyoglu icin gorevde link verilmedigi icin kaynak satiri eklenmedi.
- Istatistik: once 126 -> sonra 128 (POST /api/istatistik-ekle {"eklendi":2}): Mugla/Ula (27.12, olu 1, yarali 2), Eskisehir/Sivrihisar (27.12, olu 0, yarali 1); ikisi de sitede yoktu. Beyoglu (23.12) kaydi mevcut, dokunulmadi.
- AMASRA kaydi: zaten olu 5, yarali 12 (dokunulmadi).
- 6331 m.8: csgb/mevzuat.gov.tr PDF metni f.2 kontrol edildi: eksiklik isverene yazili bildirilir; acil/hayati tehlike, tedbir alinmazsa Bakanligin yetkili birimine, varsa yetkili sendika temsilcisine yoksa calisan temsilcisine bildirilir. Muhammet metniyle UYUMLU (not: kanun bildirimi isyeri hekimi/uzman/OSGB yonetimi yapar der; fikra 1'deki "mesleki bagimsizlik" ifadesi de dogru).
- Kaynaktan kontrol (metne DOKUNULMADI):
  1. Beyoglu: "muteahhit ve santiye sefi" (Gokberk S.), "insaat muhendisi" (Gokhan S.), "Dogan Haber Ajansi" ayrintilari bu ortamdan bulunamadi/dogrulanamadi (gorevde yalniz tutuklama/adli kontrol ve DHA, BirGun vb. yaziliydi).
  2. Amasra: "bu ayin yedisinde" (7 Aralik) sitedeki kayitla tutarli; olum gunu metinde yok. "Koyunde topraga verildi" kaynak (imzagazetesi/haberler.com) gorev notuna gore dogru; sayfalari ayrica acilmadi.
  3. Ula: Son Dakika (IHA 13:51) ile uyumlu: Citlik Mah., Karayollari yuklenici firmasi, Mehmet Sevinc olay yerinde oldu, S.E. + surucu agir yarali, "sorusturma suruyor" kaynakta VAR. Not: kaynak "2 kisi agir yarali" der; istatistikte yarali 2.
  4. Sivrihisar: kaynakta kepce operatoru bomu hareket ettirirken, 39 yas, bom ile toprak duvar arasi, Eskisehir Sehir Hastanesi, hayati tehlike, jandarma var; uyumlu.
  5. Mark metni "Soruşturma sürüyor" Beyoglu icin de yaziyor; kaynaktan ayrica dogrulanmadi.
- Kurallar: taziye yok, ISIG rakami yok, Muhammet bolumunde tanitim yok (not: Muhammet metni abone/begeni cagrisiyla basliyor, ISG-PRO tanitimi degil, metne dokunulmadi), haber disi tarih iddiasi yok. Silinen/ezilen dosya yok. API anahtari yazdirilmadi. Cron ve tg-okuyucuya dokunulmadi.
- Betikler: ~/edge_gen_195.py, ~/work195/ekle195.py. Not: cron mark_27.txt aradigi icin bu sayfayi yeniden uretmez; video eslemesi `video` bos kaldikca cron'da denenir.
