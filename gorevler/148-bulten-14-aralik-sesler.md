# Gorev 148: 14 Aralik bulteni SESLERI (SADECE SES; istatistik ve site YOK)

Muhammet 14 Aralik Mark ve Muhammet metinlerini ONAYLADI ve KISALTMADAN AYNEN seslendirilmesini istedi: `gorevler/ref/mark_aralik14.txt` ve `gorevler/ref/muhammet_aralik14.txt`. Muhammet bolumunun basina TAZIYE cumlesi eklendi (Kemalpasa ve Akcaabat'ta olenler icin), metinde zaten var; baska bir sey ekleme, cikarma, yeniden yazma. Surucullu is makinesi 25 m cumlesi EKLEME. ISIG Meclisi rakami YOK.

YONTEM: Gorev 132 ile birebir ayni (edge-tts, ~/mp2/venv, HIZ/ATEMPO UYGULAMA, rate +0%, ElevenLabs YOK, Gemini YOK): Mark tr-TR-AhmetNeural pitch +0Hz -> mark.mp3; Muhammet tr-TR-AhmetNeural pitch -15Hz -> muhammet.mp3; kelime sinirlari mark.vtt, muhammet.vtt (1.5 sn'den uzun sessizligi 0.4 sn'ye indir); mark.txt ve muhammet.txt ayni klasore. `ciktilar` dalina `bulten/2026-12-14/` push et (force yok; -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com). Push dogrulandiktan SONRA Telegram'a "bulten sesleri hazir (14 Aralik)" yaz (&& ile bagla, anahtar yazdirma).

Sonuc: ciktilar `kontrol/148-sonuc.md` (dosya sureleri dahil), Telegram'a tek satir ozet. Istatistik ve site sayfasi bu gorevde YOK, Muhammet ayrica isteyecek. Yayin cron'una dokunma.
