# Gorev 058: 29 Kasim bulten sesleri (edge-tts) + istatistik (2 satir) + site bulten sayfasi

Metinler: `gorevler/ref/mark_29.txt` (Mark) ve `gorevler/ref/muhammet_29.txt` (Muhammet). Metni DEGISTIRME.
Gorev 045'in yontemiyle birebir ayni (edge-tts, ~/mp2/venv, HIZ/ATEMPO UYGULAMA, rate +0%, ElevenLabs YOK, Gemini YOK):
1. Mark: tr-TR-AhmetNeural, pitch +0Hz -> mark.mp3. Muhammet: tr-TR-AhmetNeural, pitch -15Hz -> muhammet.mp3.
2. Kelime sinirlari: mark.vtt, muhammet.vtt. Uzun metinde cumle sinirindan bol, tek mp3; 1.5 sn'den uzun sessizligi 0.4 sn'ye indir.
3. mark.mp3, muhammet.mp3, mark.vtt, muhammet.vtt dosyalarini `ciktilar` dalina `bulten/2026-11-29/` altina push et (force yok; -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com). Push dogrulandiktan SONRA Telegram'a "bulten sesleri hazir (29 Kasim)" yaz (&& ile bagla, anahtar yazdirma, hata olursa exit 1).
EK ISLER (ayni gorevde, sormadan):
A) Istatistik (POST https://isg-pro.com/istatistik-ekle ... gorev 040'taki yontem, x-ilan-anahtari ajanin ~/.env'inden; anahtari yazdirma): 
 - {"tarih":"2026-11-28","il":"Ankara","ilce":"Çankaya","olay":"Çalışma sırasında devrilen çelik boruların altında kalan işçi hayatını kaybetti.","tur":"Düşen cisim","olu":1,"yarali":0,"kaynak":"Urfa Değişim","kaynak_url":"https://www.urfadegisim.com.tr/ankaradaki-is-kazasinda-sanliurfali-genc-hayatini-kaybetti/170844"}  (olay gunu kaynaklarda yok, 28 Kasim tahmini; bunu notlara yaz)
 - {"tarih":"2026-11-27","il":"Kocaeli","ilce":"İzmit","olay":"Malzeme aktarımı sırasında freni boşalan kamyon hareket etti; iki kamyon arasında sıkışan şoför hastanede öldü.","tur":"Araç çarpması","olu":1,"yarali":0,"kaynak":"GZT","kaynak_url":"https://www.gzt.com/gundem/kocaelide-kamyon-kazasi-yuksel-solmaz-hayatini-kaybetti-4283900"}
 Istatistikte 18 yas alti ismi yok; bu iki kisi yetiskin kabul edildi. Ayni kayit zaten varsa tekrar ekleme.
 Ayrica 28 Kasim bulteninin istatistik satirlari (Besni, 10 yas, ismi YOK; Germencik, Manisa) sitede listede gorunmuyormus: kontrol et, eksikse 040'taki bilgilerle ekle (Besni'de isim yazma).
B) Site: gorev 044'teki gunluk bulten sayfasi akisiyla 29 Kasim bulteninin sayfasini yayinla (metinler, haber basliklari: Ankara Çankaya, Kocaeli İzmit, İbiza tankeri, Kartal mitingi; mevzuat: Is Ekipmanlari Yonetmeligi Ek-1 madde 3.1.6). 25 m cumlesi yeni kalip. YouTube videosu henuz yok, sonra eklenecek.
C) Sonucu Telegram'a kisa yaz (&& ile bagla).
