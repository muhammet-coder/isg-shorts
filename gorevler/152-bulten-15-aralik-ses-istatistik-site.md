# Gorev 152: 15 Aralik bulteni: sesler + istatistik + site sayfasi

Muhammet 15 Aralik Mark ve Muhammet metinlerini ONAYLADI (17:56 TR) ve KISALTMADAN AYNEN yayinlanmasini istedi: `gorevler/ref/mark_aralik15.txt` ve `gorevler/ref/muhammet_aralik15.txt`. Metni kisaltma, yeniden yazma. Yalniz olgusal ayrintiyi kaynaktan kontrol et; celisen veya dogrulayamadigin ayrintiyi metinden cikar ve sonuc raporuna yaz. Cron `mark_aralik15.txt` adini gormez, site sayfasini elle hazirla.

DOGRULANACAK KAYNAKLAR (bulten ajani okudu, sen yine kontrol et):
- Mardin Artuklu, insaatta asansor boslugu, Mazlum Demir (35), 14 Aralik: sondakika.com/guncel/haber-mardin-artuklu-da-insaatta-asansor-bosluguna-dusen-20525753/
- Bursa Inegol, mobilya atolyesi, 19 yasindaki isci (isim YOK), yuk asansoru boslugu, ~6 m, kabin ile duvar arasinda sikisti, agir yarali, 14 Aralik: sondakika.com/3-sayfa/haber-bursa-inegol-de-mobilya-imalathanesinde-asansor-20525733/
- Mugla Fethiye, balkon demirine kaynak, Ozer Inan (50), merdivenden dustu, oldu, 14 Aralik: sondakika.com/guncel/haber-mugla-fethiye-de-balkon-demirine-kaynak-yapan-isci-20525358/
- Eskisehir OSB, yapim asamasindaki fabrika, damperi acik kamyon beton bloga carpti, blok kabine dustu, surucu Ismail Kilinc (54) oldu, 15 Aralik: sondakika.com/guncel/haber-eskisehir-de-fabrikada-dusen-beton-blok-kabine-20527922/
- Ankara: Agustos 2022'de iki stajyer muhendislik ogrencisinin oldugu santiye kazasi davasinda karar 16 Aralik'ta aciklanacak. Kaynak bul ve dogrula; dogrulayamazsan bu cumleyi metinden cikar ve raporla.

MEVZUAT (Muhammet metni): 6331 sayili Kanun m.17 "Calisanlarin egitimi": ise baslamadan once, calisma yeri veya is degisikliginde, is ekipmaninin degismesi veya yeni teknoloji uygulanmasinda verilir, duzenli araliklarla tekrarlanir. Ifade farki gorursen SADECE o cumleyi duzelt ve yaz.

KURALLAR: Taziye bu bultende VAR (Muhammet metninin basinda; aynen kalir). Is makinesi 25 m cumlesi VAR (aynen kalir). 18 yas alti yok (Inegol iscisi 19, isim yok, ekleme). ISIG Meclisi rakami YOK. HABAS ve Amasra haberi bu bultene ALINMADI, ekleme. Bursa iki isci servisi (55 yarali) 14 Aralik bulteninde verildi, ekleme.

YONTEM: Gorev 132 ile birebir ayni (edge-tts, ~/mp2/venv, HIZ/ATEMPO UYGULAMA, rate +0%, ElevenLabs YOK, Gemini YOK): Mark tr-TR-AhmetNeural pitch +0Hz -> mark.mp3; Muhammet tr-TR-AhmetNeural pitch -15Hz -> muhammet.mp3; kelime sinirlari mark.vtt, muhammet.vtt (1.5 sn'den uzun sessizligi 0.4 sn'ye indir). `ciktilar` dalina `bulten/2026-12-15/` push et (force yok; -c user.name=isgpro-ajan).

EK ISLER:
A) Istatistik: yeni kayitlar (sitede varsa TEKRAR EKLEME; 'tur' icin sitedeki mevcut kategoriyi kullan):
[
{"tarih":"2026-12-14","il":"Mardin","ilce":"Artuklu","olay":"İnşaatta çalışan 35 yaşındaki işçi dengesini kaybedip asansör boşluğuna düştü; olay yerinde hayatını kaybetti.","tur":"Yüksekten düşme","olu":1,"yarali":0,"kaynak":"Son Dakika (DHA)","kaynak_url":"https://www.sondakika.com/guncel/haber-mardin-artuklu-da-insaatta-asansor-bosluguna-dusen-20525753/"},
{"tarih":"2026-12-14","il":"Bursa","ilce":"İnegöl","olay":"Mobilya atölyesinde 19 yaşındaki işçi, yük asansörü geldi sanıp boşluğa adım attı; yaklaşık 6 metre düşüp ağır yaralandı.","tur":"Yüksekten düşme","olu":0,"yarali":1,"kaynak":"Son Dakika (İHA)","kaynak_url":"https://www.sondakika.com/3-sayfa/haber-bursa-inegol-de-mobilya-imalathanesinde-asansor-20525733/"},
{"tarih":"2026-12-14","il":"Muğla","ilce":"Fethiye","olay":"Yapım aşamasındaki evde balkon demirine kaynak yapan 50 yaşındaki işçi merdivenden düşüp başını çarptı; hastanede öldü.","tur":"Yüksekten düşme","olu":1,"yarali":0,"kaynak":"Son Dakika (DHA)","kaynak_url":"https://www.sondakika.com/guncel/haber-mugla-fethiye-de-balkon-demirine-kaynak-yapan-isci-20525358/"},
{"tarih":"2026-12-15","il":"Eskişehir","ilce":"","olay":"OSB'de yapım aşamasındaki fabrikada damperi açık kamyonun çarptığı beton blok kabine düştü; 54 yaşındaki sürücü öldü.","tur":"Düşen cisim","olu":1,"yarali":0,"kaynak":"Son Dakika (DHA)","kaynak_url":"https://www.sondakika.com/guncel/haber-eskisehir-de-fabrikada-dusen-beton-blok-kabine-20527922/"}
]
B) Site: 15 Aralik bulten sayfasi (slug 2026-12-15-mardin-asansor-boslugu-inegol-fethiye-eskisehir-damper gibi haber odakli) yayinla, kaynak linkleri ile; mevzuat: 6331 m.17. YouTube videosu henuz yok. Istatistik sayisini sonuca yaz.
C) Sonucu ciktilar `kontrol/152-sonuc.md`'ye yaz (ses sureleri dahil), Telegram'a kisa yaz (&& ile bagla). Dogrulayamadigin veya metinden cikardigin ayrintilari acikca yaz. Yayin cron'una (144) dokunma.
