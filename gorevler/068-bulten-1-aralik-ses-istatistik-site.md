# Gorev 068: 1 Aralik bulten sesleri (edge-tts) + istatistik + site bulten sayfasi

Metinler: `gorevler/ref/mark_aralik01.txt` (Mark) ve `gorevler/ref/muhammet_aralik01.txt` (Muhammet). Metni DEGISTIRME, Muhammet onayladi.
Gorev 058'in yontemiyle birebir ayni (edge-tts, ~/mp2/venv, HIZ/ATEMPO UYGULAMA, rate +0%, ElevenLabs YOK, Gemini YOK):
1. Mark: tr-TR-AhmetNeural, pitch +0Hz -> mark.mp3. Muhammet: tr-TR-AhmetNeural, pitch -15Hz -> muhammet.mp3.
2. Kelime sinirlari: mark.vtt, muhammet.vtt. Uzun metinde cumle sinirindan bol, tek mp3; 1.5 sn'den uzun sessizligi 0.4 sn'ye indir.
3. mark.mp3, muhammet.mp3, mark.vtt, muhammet.vtt dosyalarini `ciktilar` dalina `bulten/2026-12-01/` altina push et (force yok; -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com). Push dogrulandiktan SONRA Telegram'a "bulten sesleri hazir (1 Aralik)" yaz (&& ile bagla, anahtar yazdirma, hata olursa exit 1).
EK ISLER (ayni gorevde, sormadan):
A) Istatistik (POST https://isg-pro.com/istatistik-ekle, gorev 040/058'deki yontem, x-ilan-anahtari ajanin ~/.env'inden; anahtari yazdirma):
 - {"tarih":"2026-11-30","il":"Kırklareli","ilce":"","olay":"Organize sanayi bölgesindeki hayvan maması fabrikasında patlama ve yangın; 7 işçi yaralandı.","tur":"Patlama / yangın","olu":0,"yarali":7,"kaynak":"Yeni Şafak (AA)","kaynak_url":"https://www.yenisafak.com/gundem/kirklarelinde-hayvan-mamasi-fabrikasinda-patlama-kirklareli-haberleri-4877884"}
 - {"tarih":"2026-11-30","il":"Zonguldak","ilce":"Ereğli","olay":"Demir çelik tesisinde bakım çalışması sırasında makineye sıkışan taşeron işçisi hastanede hayatını kaybetti.","tur":"Makineye sıkışma","olu":1,"yarali":0,"kaynak":"Zonguldak Pusula","kaynak_url":"https://www.pusulagazetesi.com.tr/is-kazasi-gecirdi-adnan-aydin-hayatini-kaybetti"}
 (Erdemir'in olay gunu kaynaklarda yazmiyor, 30 Kasim tahmini; notlara yaz.) Ayni kayit zaten varsa tekrar ekleme. 18 yas alti isim yok.
 Ayrica 30 Kasim bulteninin (Claude Docs'ta "İSG Bülteni - 30.11.2026" ya da arsiv tablosu) istatistik satirlari sitede listede gorunmuyormus: kontrol et, eksikse dokumandaki satirlarla ekle (18 yas alti varsa ismi yazma). Bulamazsan hangi satirlarin eksik oldugunu Telegram'a yaz, uydurma satir ekleme.
B) Site: gorev 044/058'deki gunluk bulten sayfasi akisiyla 1 Aralik bulteninin sayfasini yayinla (metinler, haber basliklari: Hakkari cenaze takibi, Kırklareli patlama, Zonguldak Ereğli Erdemir, Türk-İş İSG Sempozyumu (2 Aralık, Ankara), yeni Bina Yangın Yönetmeliği; mevzuat: İş Ekipmanları Yönetmeliği Ek-I madde 2.13 ve 2.14). Bugun surucu iş makinesi kazasi yok, 25 m cumlesi eklenmez. YouTube videosu henuz yok, sonra eklenecek.
C) Sonucu Telegram'a kisa yaz (&& ile bagla).
