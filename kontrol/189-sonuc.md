# 189 sonuc: 25 Aralik Mark bolumu duzeltme (ses + site)

- PUSH: ciktilar dali bulten/2026-12-25/mark.{mp3,vtt,txt} yeni acilisla guncellendi (Muhammet dosyalarina dokunulmadi).
- Metin: ref/mark_aralik25.txt AYNEN ("Bugun uc onemli gelisme var." ile baslar); cumle eklenip cikarilmadi.
- Ses: edge-tts ~/mp2/venv, tr-TR-AhmetNeural +0Hz, rate +0%, atempo yok, WordBoundary vtt (Gorev 188 betigi birebir, edge_gen_189.py). Yeni mark.mp3 suresi: 105.696000 sn (eski 108.528 sn), 200 kelime. 1.5 sn ustu sessizlik yok (kesilen: yok).
- Site: GUNCELLENDI. veri/2026-12-25.json'da yalniz mark metninin ilk cumlesi degisti (yedek: veri/2026-12-25.json.yedek-189); haber.py yayinla ile yayinlandi, canli sayfada "resmi tatil" gecmiyor, "Bugun uc onemli gelisme var." var.
- Silinen/ezilen dosya yok (yalniz istenen mark.* uzerine yazildi). API anahtari yazdirilmadi. Yayin cron'una ve tg-okuyucuya dokunulmadi.
