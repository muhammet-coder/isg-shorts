# Gorev 059: "Kova Dengesiz Kalkarsa" hikaye videosu anlatim sesi (7 ayri mp3)

Metin: `gorevler/ref/hikaye_kova.txt` (her satir "no|metin"). Metni DEGISTIRME.
Gorev 045/058 yontemi (edge-tts, ~/mp2/venv, HIZ/ATEMPO UYGULAMA, rate +0%, ElevenLabs YOK, Gemini YOK):
1. Her satiri AYRI ses dosyasi yap: tr-TR-AhmetNeural, pitch -5Hz -> `h1.mp3` ... `h7.mp3` (satir numarasi = dosya adi). Sakin, belgesel anlatici tonu; satir ici 1.0 sn'den uzun sessizligi 0.3 sn'ye indir; basta/sonda sessizligi kirp.
2. Her dosyanin suresini (saniye) `sureler.txt` olarak yaz ("1|4.82" gibi).
3. h1..h7.mp3 ve sureler.txt dosyalarini `ciktilar` dalina `hikaye/kova/` altina push et (force yok; -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com). Push dogrulandiktan SONRA Telegram'a "hikaye kova sesleri hazir" yaz (&& ile bagla, anahtar yazdirma, hata olursa exit 1).
