# Gorev 131: 11 Aralik bulteni: sesler + istatistik + site sayfasi

Muhammet 11 Aralik Mark ve Muhammet metinlerini ONAYLADI ve KISALTMADAN AYNEN yayinlanmasini istedi: `gorevler/ref/mark_aralik11.txt` ve `gorevler/ref/muhammet_aralik11.txt`. Metni kisaltma, yeniden yazma. Yalniz olgusal ayrintiyi kaynaktan kontrol et; celisen veya dogrulayamadigin ayrintiyi metinden cikar ve sonuc raporuna yaz. Cron `mark_aralik11.txt` adini gormez, site sayfasini elle hazirla (127'deki gibi).
ONCELIK: 127 hala calisiyorsa bitmesini bekle, sonra bu gorevi yap.

DOGRULANAN KAYNAKLAR (ben okudum, sen yine kontrol et):
- Amasra 3. olum, Muhittin Ergin (41, madenci, Istanbul'da tedavi), haber 11 Aralik: bianet.org/haber/bartin-daki-maden-patlamasinda-can-kaybi-3-e-yukseldi-326271 ve iscihaber.net/bartin/amasradaki-maden-faciasinda-aci-haber-can-kaybi-3e-yukseldi/289698 (olum tarihi haberde yok; metinde tarih yok).
- Amasra 4 TUTUKLAMA (O.G. isletme genel muduru, O.C. isletme muduru, N.K. daimi nezaretci, T.T. is guvenligi uzmani) tutuklama 10 Aralik; ayrica is guvenligi uzmani S.Y. gozaltina alindi (tarih/sonuc belirsiz): politikam.com/amasrada-2-iscinin-hayatini-kaybettigi-maden-kazasi-sorusturmasinda-isletme-genel-muduru-dahil-4-kisi-tutuklandi . S.Y. tutuklanmissa veya serbest birakilmissa metni DEGISTIRME, sonuc raporuna yaz.
- HABAS: Basaran'in ev hapsi KALDIRILDI, haftada bir gun en yakin kolluk birimine imza sarti, Aliaga 3. Asliye Ceza Mahkemesi, avukat talebi uzerine; haber 11 Aralik 18.44: iscihaber.net/gundem/son-dakika-19-isciye-mezar-olmustu-izmirdeki-faciada-habas-patronu-hakkindaki-ev-hapsi-kaldirildi/289917 . Yurt disi cikis yasagi haberlerde YOK (metinde de yok). Karar tarihi 11 Aralik'tan once cikarsa 'Bugun aciklanan karara gore' ifadesini duzelt ve yaz.
- Bursa Yildirim mobilya imalathanesi, 11 Aralik ~13.00, 5 katli binanin zemin kati, sobaya tiner dokulmesi sonucu patlama, 2 yarali (biri hayati tehlike): ensonhaber.com/bursada-mobilya-imalathanesinde-patlama-1i-agir-2-yarali-h1590280 . Yarali adlarini YAZMA.
- Turkish Safety Council KURULDU: kurulus toplantisi 10 Aralik Ankara, 9 sivil toplum kurulusu kurucu; haber 11 Aralik: bha.net.tr/ankara/turkish-safety-council-kuruldu-is-sagligi-ve-guvenliginde-sivil-toplum-kuruluslari-tek-cati-altinda-bulustu/471466 (egitim, akreditasyon, standardizasyon, denetim, yayin, arastirma, odul; sivil katilimi artirma).
- Is guvenligi uzmanligi/isyeri hekimligi/diger saglik personeli sinavi (2026 ISG-2): 13 Aralik 2026 Pazar saat 14.15: isghaber.com.tr/egitim/2026-isg-2-sinav-giris-belgeleri-erisime-acildi/758115092049 ; csgb.gov.tr/isggm/duyurular/23062026/ (saat yazmiyor, tarih 13 Aralik).

MEVZUAT (Muhammet metni): Calisanlarin Patlayici Ortamlarin Tehlikelerinden Korunmasi Hakkinda Yonetmelik MADDE 5 'Patlamalarin onlenmesi ve patlamadan korunma': siralama (a) patlayici ortam olusmasini onlemek, (b) onlenemiyorsa ortamin tutusmasini onlemek, (c) calisanlarin saglik ve guvenliklerini saglayacak sekilde patlamanin zararli etkilerini azaltacak onlemleri almak. alomaliye.com/2013/04/30/... kopyasindan okudum, Resmi Gazete 30.04.2013 (28633) ve rayp.adalet.gov.tr kopyasiyla teyit et; mevzuat.gov.tr acilmadi. Ifade farki gorursen SADECE o cumleyi duzelt ve yaz.

KURALLAR: 18 yas alti yok. TAZIYE VAR (Muhammet metninde, onayli; degistirme). Surucullu is makinesi 25 m cumlesi EKLEME (surucullu is makinesi kazasi yok). Is Meclisi (ISIG) rakami YOK. Isim: yalniz metindekiler (Muhittin Ergin, Mehmet Rustu Basaran).

YONTEM: Gorev 118/126/127 ile birebir ayni (edge-tts, ~/mp2/venv, HIZ/ATEMPO UYGULAMA, rate +0%, ElevenLabs YOK, Gemini YOK): Mark tr-TR-AhmetNeural pitch +0Hz -> mark.mp3; Muhammet tr-TR-AhmetNeural pitch -15Hz -> muhammet.mp3; kelime sinirlari mark.vtt, muhammet.vtt (1.5 sn'den uzun sessizligi 0.4 sn'ye indir). `ciktilar` dalina `bulten/2026-12-11/` push et (force yok; -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com), mark.txt ve muhammet.txt ayni klasore. Push dogrulandiktan SONRA Telegram'a "bulten sesleri hazir (11 Aralik)" yaz (&& ile bagla, anahtar yazdirma).

EK ISLER:
A) Istatistik: Amasra 2026-12-07 kaydini olu 3, yarali 13 yap (sitede 127'de olu 2, yarali 14 yapilmis olmali; yeni kayit ACMA). Yeni kayit (sitede varsa TEKRAR EKLEME; 'tur' icin sitedeki mevcut kategoriyi kullan):
[
{"tarih":"2026-12-11","il":"Bursa","ilce":"Yıldırım","olay":"Mobilya imalathanesinde sobaya tiner dökülmesi sonucu patlama; biri ağır iki kişi yaralandı.","tur":"Patlama / yangın","olu":0,"yarali":2,"kaynak":"Ensonhaber","kaynak_url":"https://www.ensonhaber.com/bursada-mobilya-imalathanesinde-patlama-1i-agir-2-yarali-h1590280"}
]
B) Site: 11 Aralik bulten sayfasi (slug 2026-12-11-...) yayinla, kaynak linkleri ile (Amasra can kaybi + tutuklamalar, HABAS karari, Bursa Yildirim, Turkish Safety Council, ISG-2 sinavi; mevzuat: Patlayici Ortamlar Yonetmeligi m.5). YouTube videosu henuz yok. Istatistik sayisini sonuca yaz.
C) Sonucu ciktilar `kontrol/131-sonuc.md`'ye yaz, Telegram'a kisa yaz (&& ile bagla). Dogrulayamadigin veya metinden cikardigin ayrintilari acikca yaz.
