# Gorev 132: 12 Aralik bulteni: sesler + istatistik + site sayfasi

Muhammet 12 Aralik Mark ve Muhammet metinlerini ONAYLADI ve KISALTMADAN AYNEN yayinlanmasini istedi: `gorevler/ref/mark_aralik12.txt` ve `gorevler/ref/muhammet_aralik12.txt`. Metni kisaltma, yeniden yazma. Yalniz olgusal ayrintiyi kaynaktan kontrol et; celisen veya dogrulayamadigin ayrintiyi metinden cikar ve sonuc raporuna yaz. Cron `mark_aralik12.txt` adini gormez, site sayfasini elle hazirla (131'deki gibi).
ONCELIK: 131 hala calisiyorsa bitmesini bekle, sonra bu gorevi yap.

DOGRULANAN KAYNAKLAR (ben okudum, sen yine kontrol et):
- Amasra tutuklu sayisi 5: Is guvenligi muduru (S.Y.) gozaltindan tutuklandi, haber 12 Aralik: ensonhaber.com/amasradaki-maden-faciasi-tutuklu-sayisi-5e-yukseldi-h1590453 . Onceki 4 tutuklu: isletme genel muduru, isletme muduru, daimi nezaretci, is guvenligi uzmani.
- Amasra teknik inceleme (AA, 11 Aralik 18.54): bir maden muhendisi, bir is guvenligi uzmani ve bir denetim basmuhendisinden olusan heyet eksi 440 kotunda; MAPEG ve TTK bilirkisi ekipleri bolgede: haberler.com/guncel/bartin-amasra-da-3-kisinin-oldugu-maden-ocaginda-20516905-haberi/ . Metinde "Enerji Bakanligi Maden ve Petrol Isleri Genel Mudurlugu" yaziyor; AA'da "MAPEG" geciyorsa buna uy, farkli ifade gorursen SADECE o cumleyi duzelt ve yaz.
- Muhittin Ergin (41) cenaze: Amasra Cumayani koyu, 12 Aralik (DHA): haberler.com/guncel/amasra-da-madende-yaralanip-hayatini-kaybeden-20518912-haberi/ .
- Sakarya Adapazari, Keresteciler Sanayi Sitesi, cati bakim onarim, iki isci elektrik akimina kapildi, olay 11 Aralik aksam, yuksek gerilim hatti ihtimali, polis inceleme: bizimsakarya.com.tr/keresteciler-sanayi-sitesinde-korku-dolu-anlar-catidaki-iki-isci
- Corum Alaca, 63 yasindaki isci (M.A., metinde isim yok), ikinci kata kapi tasirken merdiven bosluguna dustu, Hitit Universitesi Erol Olcok EAH: saraymedya.com/haber/63-yasindaki-isci-merdiven-bosluguna-dustu_333551/ ; sondakika.com/3-sayfa/haber-corum-un-alaca-ilcesinde-tadilat-yapan-isci-20516883/ (olay tarihi 11 Aralik).
- ISG-2 sinavi: 13 Aralik 2026 Pazar 14.15-15.30, 75 dakika, 50 soru, saat 14.00'ten sonra aday alinmaz: milligazete.com.tr/gazi-universitesi-isg2-sinav-takvimi-2026-sinav-tarihi-giris-belgesi-sinav-merkezleri-ve-sonuc-sorgulama-ekrani ; csgb.gov.tr/isggm/duyurular/23062026/ . Kimlik ve giris belgesi zorunlu, Muhammet bunu KURAL olarak onayladi (metinde oyle).

MEVZUAT (Muhammet metni): 6331 sayili Kanun m.10 (1) risk degerlendirmesi: a) calisanlarin durumu, c) isyerinin tertip ve duzeni, c) "Genc, yasli, engelli, gebe veya emziren calisanlar gibi ozel politika gerektiren gruplar" (csgb.gov.tr/Media/fldk2co0/6331_isgkanunu_tr.pdf; PDF acilmazsa mevzuat.gov.tr/WebFetch). Ifade farki gorursen SADECE o cumleyi duzelt ve yaz.

KURALLAR: 18 yas alti yok. Taziye bu bultende YOK (metinde yok, ekleme). Surucullu is makinesi 25 m cumlesi EKLEME. ISIG Meclisi rakami YOK. Isim: yalniz metindekiler (Muhittin Ergin). Okul guvenligi genelgesi bultene ALINMADI, ekleme.

YONTEM: Gorev 131 ile birebir ayni (edge-tts, ~/mp2/venv, HIZ/ATEMPO UYGULAMA, rate +0%, ElevenLabs YOK, Gemini YOK): Mark tr-TR-AhmetNeural pitch +0Hz -> mark.mp3; Muhammet tr-TR-AhmetNeural pitch -15Hz -> muhammet.mp3; kelime sinirlari mark.vtt, muhammet.vtt (1.5 sn'den uzun sessizligi 0.4 sn'ye indir). `ciktilar` dalina `bulten/2026-12-12/` push et (force yok; -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com), mark.txt ve muhammet.txt ayni klasore. Push dogrulandiktan SONRA Telegram'a "bulten sesleri hazir (12 Aralik)" yaz (&& ile bagla, anahtar yazdirma).

EK ISLER:
A) Istatistik: Amasra kaydi (2026-12-07) sitede 131'de olu 3, yarali 13 yapilmis olmali; degilse yap, yeni kayit ACMA. Yeni kayitlar (sitede varsa TEKRAR EKLEME; 'tur' icin sitedeki mevcut kategoriyi kullan):
[
{"tarih":"2026-12-11","il":"Çorum","ilce":"Alaca","olay":"Müstakil evde tadilat yapan 63 yaşındaki işçi, ikinci kata kapı taşırken merdiven boşluğuna düştü; ağır yaralandı.","tur":"Yüksekten düşme","olu":0,"yarali":1,"kaynak":"Son Dakika (İHA)","kaynak_url":"https://www.sondakika.com/3-sayfa/haber-corum-un-alaca-ilcesinde-tadilat-yapan-isci-20516883/"},
{"tarih":"2026-12-11","il":"Sakarya","ilce":"Adapazarı","olay":"Keresteciler Sanayi Sitesi'nde bir iş yerinin çatısında bakım onarım yapan iki işçi elektrik akımına kapıldı; yaralandılar.","tur":"Elektrik çarpması","olu":0,"yarali":2,"kaynak":"Bizim Sakarya","kaynak_url":"https://www.bizimsakarya.com.tr/keresteciler-sanayi-sitesinde-korku-dolu-anlar-catidaki-iki-isci"}
]
B) Site: 12 Aralik bulten sayfasi (slug 2026-12-12-...) yayinla, kaynak linkleri ile (Amasra tutuklu sayisi 5 + teknik inceleme + cenaze, Sakarya Adapazari elektrik, Corum Alaca dusme, ISG-2 sinavi; mevzuat: 6331 m.10). YouTube videosu henuz yok. Istatistik sayisini sonuca yaz.
C) Sonucu ciktilar `kontrol/132-sonuc.md`'ye yaz, Telegram'a kisa yaz (&& ile bagla). Dogrulayamadigin veya metinden cikardigin ayrintilari acikca yaz.
