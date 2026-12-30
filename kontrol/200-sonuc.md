# Gorev 200 sonuc (30.12.2026)

## 1) Ses (edge-tts, tr-TR-AhmetNeural, rate +0%, atempo yok, WordBoundary vtt; Gorev 199 betiginin aynisi)
- `bulten/2026-12-30/`: mark.mp3/.vtt/.txt (+0Hz) sure **92,69 sn**, 173 kelime; muhammet.mp3/.vtt/.txt (-15Hz) sure **120,05 sn**, 230 kelime.
- 1,5 sn ustu sessizlik: kesilen yok, kalan yok. Metinler `ref/mark_aralik30.txt` ve `muhammet_aralik30.txt` ile cmp ayni, degistirilmedi.

## 2) Site
- https://isg-pro.com/haberler/2026-12-30-zonguldak-kilimli-kacak-maden-gocuk-sinop-cam-balkon-dusme-aydin-hastane-temizlik-personeli (200, canli). `veri/2026-12-30.json` elle yazildi (dosya adi `_aralik30` oldugu icin), `haber.py yayinla`. VideoObject 0 adet (video yok).
- Kaynaklar (8): CNN Turk, sondakika (Kilimli), Haberturk, BirGun, Haberler.com/IHA (Sinop), sondakika/IHA Aydin (2 haber), 6331 mevzuat.gov.tr.

## 3) Istatistik
- Once **133**, sonra **136** (3 satir, hepsi eklendi). Zonguldak/Kilimli (olu 1, yarali 0), Sinop (yarali 1), Aydin 29.12 (olu 1).
- Aydin `tur`: sitede kalp krizi/ani rahatsizlik turu yok -> **"Diger"**. Zonguldak "Maden / taş ocağı" ve Sinop "Yüksekten düşme" sitede mevcut turlerle birebir.

## K.P. son durumu
- Bulabildigim en guncel kaynaklar (CNN Turk 11:29, Haberturk 11:35, sondakika 11:25; hepsi ayni Valilik aciklamasi): kurtarma suruyor, ses aliniyor. Kurtarildi/oldu haberi **bulunamadi** (arama sonuclari baska/eski olaylari karistirdi). Bu yuzden Zonguldak satiri olu=1 ile eklendi. K.P. sonucu degisirse olu 2 olarak guncellenmeli (Muhammet karari).

## 6331 m.25(1) kontrolu
- mevzuat.gov.tr/MevzuatMetin/1.5.6331.htm: "Isyerindeki bina ve eklentilerde, calisma yontem ve sekillerinde veya is ekipmanlarinda calisanlar icin hayati tehlike olusturan..." -> bu tehlike giderilene kadar is durdurulur; cok tehlikeli sinifta maden/metal/yapi vb. isler ile tehlikeli kimyasal/buyuk endustriyel kaza riskli isyerlerinde risk degerlendirmesi yapilmamissa is durdurulur: Muhammet metni ile **UYUMLU**. (Okuyucu 125 karakterden uzun tam alinti vermedi; ozet duzeyinde dogrulandi.)
- Isyerlerinde Isin Durdurulmasina Dair Yonetmelik m.7(2): resmi metne **ulasilamadi** (mevzuat sayfasi 404 verdi, PDF okuyucu yok); yalniz m.7(1) arama ozetinde goruldu. m.7(2) **dogrulanamadi**; metinde yonetmelik madde numarasi gecmiyor, metne dokunulmadi.

## Olgusal kontrol (metne dokunulmadi)
- Zonguldak: CNN Turk, Haberturk, sondakika sayfalarinda 06.37, 07.00, 08.45, 14 arac 41 personel, "kacak" (Valilik) UYUMLU. Selcuk Gunay (43) CNN Turk + Haberturk'te adiyla; sondakika'da "S.G.". "Ruhsatsiz" ifadesi uc sayfada yok (AA ifadesi gorevde belirtilmisti); metin "kacak" diyor, uyumlu. Kaynakta 47 yas/K.P. ve "ses aliniyor" Valilik aciklamasi olarak mevcut.
- Sinop (Haberler.com, IHA, 14:56): 13.45 siralari, Gelincik Mah., Ü.Y., cam balkon montaji, ucuncu kat, dengesini kaybetme, agir yarali, olay yerinde ilk mudahale, Sinop Ataturk Devlet Hastanesi UYUMLU. Olay gunu kaynakta ayrica yazmiyor (yayin 30.12) -> "bugun" yayin gunune dayaniyor.
- Aydin (sondakika/IHA): Fatih Atmaca, Aydin Sehir Hastanesi, temizlik personeli, kalp krizi, kurtarilamadi UYUMLU. **Dikkat:** olay gunu ve toren gunu kaynakta YAZMIYOR (ilk haber yayin 29.12 11:13, toren haberi 30.12 10:57); Mark metnindeki "dun" (29 Aralik) ve istatistik tarihi 29.12 yayin tarihinden cikarim. "Mesai" (1. haber) / "nobet" (toren haberi) kaynaklarda ikisi de geciyor. Toren: il saglik muduru ve hastane yoneticileri katildi.
- Mark metni "Kirk bir personel ve on dort arac" ve Muhammet "yonetmelik hukmu degil saha uygulamasi" cumleleri (maden kayit/kontrol, ilk yardimci, acil numaralar) aynen birakildi.

## Bulunan kaynak linkleri
- https://www.cnnturk.com/turkiye/zonguldakta-maden-ocaginda-gocuk-1-isci-hayatini-kaybetti-3517310
- https://sondakika.com/guncel/haber-zonguldak-kilimli-de-kacak-maden-ocaginda-gocuk-1-20574850
- https://www.haberturk.com/gundem/son-dakika-haberi-zonguldak-ta-kacak-maden-ocaginda-gocuk-1-isci-hayatini-kaybetti-3938903
- https://www.birgun.net/haber/zonguldak-ta-kacak-maden-ocaginda-gocuk-1-isci-hayatini-kaybetti-754832
- https://www.haberler.com/3-sayfa/sinop-ta-cam-balkon-montaji-yapan-isci-ucuncu-20575867-haberi/
- https://www.sondakika.com/yerel/haber-aydin-da-hastane-temizlik-gorevlisi-mesai-20571385/
- https://www.sondakika.com/yerel/haber-nobette-kalp-krizi-geciren-temizlik-personeli-20574610/
- https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6331.htm
