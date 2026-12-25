# 188 sonuc: 25 Aralik bulteni (ses + site + istatistik)

- PUSH: ciktilar dali bulten/2026-12-25/ mark.{mp3,vtt,txt}, muhammet.{mp3,vtt,txt}.
- Ses (edge-tts ~/mp2/venv, tr-TR-AhmetNeural, rate +0%, atempo yok, WordBoundary vtt; Gorev 187 betigi birebir): mark.mp3 108.528 sn (+0Hz, 207 kelime); muhammet.mp3 97.704 sn (-15Hz, 172 kelime). 1.5 sn ustu sessizlik yok (kesilen: yok).
- Metinler ref/mark_aralik25.txt ve ref/muhammet_aralik25.txt'ten AYNEN; cumle cikarilmadi/eklenmedi (ref ezilmedi). Sitedeki metin de birebir ayni (dogrulandi).
- Site: https://isg-pro.com/haberler/2026-12-25-antalya-asansor-manavgat-pompa-kamyonu-zonguldak-maden-davasi (haber.py yayinla; veri/2026-12-25.json; 5 kaynak; canli 200; VideoObject YOK, video henuz yok -> cron sonradan esler). Kaynak basliklarinda yas/ad yok.
- Istatistik: once 122 -> sonra 123. Antalya/Muratpasa 22.12 kaydi sitede yoktu, POST /api/istatistik-ekle 200. Manavgat ve Zonguldak eklenmedi.
- Kaynaktan kontrol (metne DOKUNULMADI), dikkat edilecekler:
  1. "Bugun resmi tatil nedeniyle" cumlesi: 25 Aralik 2026 Turkiye'de resmi tatil degil (Cuma). Dogrulanamadi/celisiyor olabilir.
  2. "Agir yaralanan cocuk, yaklasik iki gun suren tedavinin ardindan": kaynaklarda "agir yarali" ifadesi ve iki gunluk sure yok. Kaza 22.12 ~16.00 (Cumhuriyet 23.12 10:18); olum haberi Son Dakika 25.12 14:19 (cenaze "bugun" teslim). Sure ~2-3 gun, kesin olum tarihi yazilmamis. Cocugun yasi 14 (Son Dakika) / 15 (Cumhuriyet) celiskili; metinde yok.
  3. "Bir isciin yaralanmasi" (Zonguldak): Haberler.com sayfasinda yalniz 2 olu geciyor, suclama "olume ve yaralanmaya neden olma"; yarali sayisi o sayfada yok (Sozcu/Evrensel'e dayaniyor).
  4. Tutarli: Manavgat 24.12 (Son Dakika 18:20; yarali bilgisi yok); Zonguldak duruşma 24.12, ODTU bilirkisi, 3 tutuksuz sanik adli kontrol, 1 Nisan 2027, ahsap/celik tahkimat.
  5. 4857 m.71: csgb "30 soruda" PDF'i indirildi (200) ve sitede kaynak olarak verildi; PDF metnini bu ortamda (pdf araci yok) satir satir yeniden okuyamadim, madde dogrulamasi gorev metnindeki onayiniza dayaniyor.
- Kurallar: taziye yok, ISIG rakami yok, 18 yas alti ad/yas yok (sitede ve istatistikte), Muhammet bolumunde tanitim yok.
- Silinen/ezilen dosya yok. API anahtari yazdirilmadi. Yayin cron'una ve tg-okuyucuya dokunulmadi.
- Betikler: edge_gen_188.py, betik188/yaz.py (yalniz /home/ajan altinda).
