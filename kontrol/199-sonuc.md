# Gorev 199 sonuc (29.12.2026)

## 1) Ses (edge-tts, tr-TR-AhmetNeural, rate +0%, atempo yok, WordBoundary vtt)
- `bulten/2026-12-29/`: mark.mp3/.vtt/.txt (+0Hz) sure **177,17 sn**, 317 kelime; muhammet.mp3/.vtt/.txt (-15Hz) sure **159,84 sn**, 282 kelime.
- 1,5 sn ustu sessizlik: kesilen yok, kalan yok (silencedetect -40 dB).
- Metinler `gorevler/ref/mark_aralik29.txt` ve `muhammet_aralik29.txt` aynen kullanildi (cmp ile ayni), degistirilmedi.

## 2) Site
- https://isg-pro.com/haberler/2026-12-29-konya-eregli-servis-kadikoy-agac-konteyner-basaksehir-mikser-korfez-fatih-kahve-makinesi-patlamasi (200, canli; `haber.py yayinla`, veri/2026-12-29.json elle yazildi, dosya adi `_aralik29` oldugu icin). Video yok -> VideoObject yok (0 adet); cron video yayinlaninca esler.
- Fatih haber olarak yer aliyor, istatistige eklenmedi. 18 yas alti isim yok (kucukler bos). Korfezde olum yontemi sitede/metinde yok.
- Kaynaklar (10): Konya (sondakika/IHA), Kadikoy (sondakika/DHA), Basaksehir (sondakika/DHA + Sozcu), Korfez (Cagdas Kocaeli), Fatih (CNN Turk/AA + sondakika), Resmi Gazete 28.12.2026 genelge PDF (resmigazete.gov.tr/eskiler/2026/12/20261228-6.pdf), 6331 (mevzuat.gov.tr), Is Ekipmanlari Yonetmeligi (RG 28628).

## 3) Istatistik
- Once 129, sonra **133** (4 satir eklendi, hepsi POST 200).
- Basaksehir `tur`: sitede "Vinc / ekipman devrilmesi" mevcut; en yakin tur olarak o kullanildi (gorevdeki "arac devrilmesi/is makinesi" ifadesi sitede yok).
- Konya `tur` "Trafik / servis", Kadikoy "Duşen cisim" (sitede "Düşen cisim"), Korfez "Diğer": mevcut turlerle ayni.
- Fatih icin satir eklenmedi.

## Bulunan kaynak linkleri
- Basaksehir (DHA, 29.12 10:29; olay 24 Aralik Persembe ~17:00, Sahintepe, hastanede ~20:15): https://www.sondakika.com/guncel/haber-basaksehir-de-insaatta-devrilen-beton-mikserinin-20571082/ ; https://www.sozcu.com.tr/basaksehir-de-beton-mikseri-devrildi-surucu-hayatini-kaybetti-p394561 (NTV, Takvim, Yeni Akit, Haberler.com de ayni haberi veriyor). Soyad kaynaklarda "Salvarci" degil **Şalvarcı**; metinde "Ahmet Ş." yazili.
- Korfez: https://www.cagdaskocaeli.com.tr/haber/29418275/korfez-mimas-fabrikasi-yasar-timur-olu-bulundu (ayni haber: kocaelikoz, bugunkocaeli, kocaelihalkgazetesi, iscihaber, aksiyon). **Sayfalar 403 verdi, acilamadi**; olgu (Mimas, cay servisi, 50 yas, Yasar Timur, 29 Aralik, polis inceleme, kesin neden aciklanmadi) arama sonucu ozetlerinde 8 ayri kaynakta tutarli. Haber Kocaeli Gazetesi muhabirine dayaniyor; ajans yok. Yontem anlatan kaynak basliklari kullanilmadi.

## Olgusal kontrol (metne dokunulmadi)
- Konya (IHA/sondakika): 21:00 sıralari, Hortu Mah. D-330, fabrikadan aldigi iscileri Eregli'ye goturen minibuse arkadan carpma, yol kenarina takla, Nazife Kansu (61) hastanede oldu, baslikta 10 / metinde 11 yarali, otomobil surucusu alkollu + gozaltinda: UYUMLU. Kaynakta gunun takvim tarihi yazmiyor (yayin 29.12 00:15), "dun aksam" 28 Aralik ile tutarli.
- Kadikoy (DHA): 12.30, Sahrayicedid, 1 isci yarali, neden "henuz bilinmeyen", itfaiye agaci keserek konteyner ve 2 aracin ustunden kaldirdi, ilk mudahale + hastane, polis inceleme: UYUMLU.
- Basaksehir: tarih, saat, mahalle, olum saati, "calistigi sirada devrildi", neden belirlenmedi: UYUMLU. "Polis sorusturma baslatti" cumlesi: sondakika/Sozcu (DHA) sayfa ozetinde acikca teyit edilmedi (neden belirlenmedi disinda bir ibare raporlanmadi); arama ozetinde "polis sorusturma acti" geciyor. Kesin teyit icin sayfa metni elle okunmali. Ayrica Mark "beton mikseri calisirken devrildi / ağır yaralanan surucu... aynı akşam" UYUMLU.
- Fatih: AA (CNN Turk, "İSTANBUL (AA)") + sondakika (IHA diye yazmis): Kaleboyu Cad., 09.30, musteri yok, olu/yarali yok, hasar, cam savrulmasi (NTV/Karar basliklari), dogal gaz kontrolunde sorun yok (komsu anlatimi + ekipler kontrol yapti), neden bilinmiyor: UYUMLU. "Yuksek basinc ilk degerlendirme" yalniz Karar ozetinde goruldu; CNN Turk/sondakika sayfalarinda yok -> tek kaynak. Mahalle kaynaklarda farkli (Karagumruk/Sulukule); metinde mahalle yok.
- Politika Belgesi: Resmi Gazete 28.12.2026 icinde "IV. Ulusal Is Sagligi ve Guvenligi Politika Belgesi (2027-2031) ile ilgili 2026/17 sayili Cumhurbaskanligi Genelgesi" (PDF) var: UYUMLU. Vizyon/koordinasyon/Konsey cumlelerini PDF metninden okuyamadim (PDF acilamadi), gorevdeki dogrulamaya dayaniyor.
- **6331 m.20 (mevzuat.gov.tr resmi .doc metni):** m.20(3) "Calisan temsilcileri, tehlike kaynaginin yok edilmesi veya tehlikeden kaynaklanan riskin azaltilmasi icin, isverene oneride bulunma ve isverenden gerekli tedbirlerin alinmasini isteme hakkina sahiptir." m.20(4) "Gorevlerini yurutmeleri nedeniyle, calisan temsilcileri ve destek elemanlarinin haklari kisitlanamaz..." -> Muhammet metni **DOGRU**.
- **Is Ekipmanlari Yonetmeligi (RG 25.04.2013, 28628):** "periyodik kontroller ongorulen araliklarda yetkili kisilerce yapilir": m.4(1)(g) (periyodik kontrol = yetkili kisilerce muayene/deney/test), m.7(1)(b)(1) (isveren periyodik kontrolleri yetkili kisilere yaptirir), m.7(3) ve EK-III (araliklar) ile **uyumlu**. "Emniyet valfi ve basinc gostergesi calisir durumda": okunan metinde (EK-III oncesi) emniyet supabi/manometre hukmu **bulunamadi**; en yakin genel hukumler m.6(1)(b) (uygun bakim) ve EK-I 2.18 (patlama riski). EK-III'un son kismi dogrudan okunamadi (ozetten; LPG tanki emniyet supabi 5 yil gibi bir tablo notu var, kesin degil). Sonuc: ikinci cumle yonetmelikte acik hukum olarak dogrulanamadi; saha uygulamasi olarak okunmali, metne dokunulmadi, karar Muhammet'te. Ayni paragrafta "Yonetmeligine gore" ifadesi ilk cumleyi kapsiyor; ikinci cumle ayri cumle.
- Konteyner/agac, mikser zemin kontrolu, servis, emniyet valfi cumleleri saha uygulamasi (yonetmelik hukmu degil) olarak birakildi.
- 25 m cumlesi: metinde "...girilmez, gerekirse makinenin calisma alani emniyet seridiyle kapatilir ve iscilerin girmesi yasaklanir" (virgullu tek cumle); CLAUDE.md § 9'daki iki cumleli bicimle anlam ayni, "yaklasilmaz" tersine okunma sorunu yok. Aynen birakildi.
