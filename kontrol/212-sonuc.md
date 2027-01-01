# Gorev 212 sonuc: 1 Ocak 2027 bulteni

## 1) Ses (metinler gorevler/ref/mark_ocak01.txt + muhammet_ocak01.txt'den AYNEN; edge-tts ~/mp2/venv, rate +0%, atempo yok, WordBoundary vtt; betik edge_gen_212.py, edge_gen_205 ile ayni)
- Mark tr-TR-AhmetNeural +0Hz: **124,5 sn**, 240 kelime. Muhammet tr-TR-AhmetNeural -15Hz: **166,8 sn**, 309 kelime.
- 1,5 sn ustu sessizlik kalmadi (Mark'ta 1,1 sn'lik bir bosluk [110,6-111,7 sn] kesildi, Muhammet'te 1,1 sn [102,9-104,0 sn] kesildi; kalan_uzun bos). mp3/vtt/txt `ciktilar` dali `bulten/2027-01-01/`.

## 2) Site
- https://isg-pro.com/haberler/2027-01-01-tekirdag-suleymanpasa-cati-dusme-zonguldak-kilimli-gocuk-acil-durum-yonetmeligi (yayinda, haber.py dogrulamasi gecti). `veri/2027-01-01.json` elle yazildi (dosya adi `ocak01` oldugu icin cron gormez), `haber.py yayinla`. Video yok -> VideoObject yok (canli sayfada 0). 6 kaynak linki (2 Tekirdag, 3 Zonguldak, Resmi Gazete). Ilk denemede title 60 karakter sinirina takildi, kisaltilip yayinlandi.

## 3) Istatistik
- a) Tekirdag Suleymanpasa satiri EKLENDI. Once **141**, sonra **142** satir. Toplam sayac: olu 133, yarali 232 (ekleme sonrasi). `tur` = "Yuksekten dusme" (sitede mevcut tur).
- b) Erzurum Tortum 2026-12-31 satiri **DEGISTIRILMEDI**. Mevcut: olu=1, yarali=1. Istenen: olu=23, yarali=26. Fark: olu +22, yarali +25; sitenin toplam sayaclari olu 133->155, yarali 232->257 olurdu (Tekirdag dahil). Nedeni: bu bir tur otobusu kazasi, 23 olenin cogu is kazasi degil yolcu; Gorev 205 sonucunda da "sayim kasitli dusuk" diye not dusulmus. Sayaci sisirir, karar Claude/Muhammet'te. Ayrica sitede satir guncelleme uc noktasi gormedim (yalniz istatistik-ekle).
- c) Zonguldak 30 Aralik satirina dokunulmadi. K.P. sonucu degismedi (asagida).
- d) Kandira (Kocaeli) Beyhan Derman: istatistige EKLENMEDI. Aramada haber bulunamadi (kaynak dogrulanamadi); yalniz raporlandi.

## Yonetmelik kontrolu (resmi metin: https://www.resmigazete.gov.tr/eskiler/2026/12/20261231-16.htm, 31 Aralik 2026 PERSEMBE, Sayi 33477, CSGB)
- Degisiklik yonetmeliginin **m.2**'si ana yonetmelik **m.5/1'e (h), (ı), (i) bentlerini** ekliyor. OED bendi **(ı)**: "100 ve uzeri calisani bulunan isyerlerinde ... tasinabilir otomatik sok cihazi (OED) bulundurur ve acil durum planlarina ekler. Ancak ... patlayici ortam olusabilecek yerleri ile yer alti maden isyerlerinin yer alti calisma alanlarinda OED bulundurulmaz ve kullanilmaz." Metinle UYUMLU. (i) bendi OED cihazlari icin 9/12/2025 tarih 33102 sayili Tasinabilir Otomatik Sok Cihazi Yonetmeligi'ne atif yapiyor.
- **Gecici madde 4**: (ı) bendi "a) 500 ve uzeri ... 1/1/2027 tarihine, b) 200 ile 499 (dahil) ... 1/1/2028 tarihine, c) 100 ile 199 (dahil) ... 1/1/2029 tarihine, **kadar uygulanmaz**." Tarihler metinle UYUMLU (yukumluluk bu tarihlerde baslar).
- **m.7** ana yonetmelik **m.13**'u degistiriyor: yeni (2) Maden Isyerlerinde ISG Yonetmeligi (19/9/2013, 28770) kapsamindakiler o yonetmelige gore; yeni (3): a) yangin tatbikati **her yil zorunlu**, b) diger her acil durum icin cok tehlikeli/tehlikeli/az tehlikeli isyerlerinde sirasiyla **en gec iki, dort, alti yil icinde en az bir kez** ilave tatbikat, c) birlesik tatbikat serbest. UYUMLU. Ince fark: Muhammet "iki, dort, alti yilda bir" diyor, metin "en gec ... yil icinde en az bir kez"; anlam yakin, dokunulmadi.
- **Gecici madde 5**: (1) yayim oncesi hazirlanmis acil durum planlari **bir yil icerisinde** bu yonetmeliege gore gozden gecirilerek revize edilir; (2) yayim oncesi tatbikatlarin gecerlilik suresi **mevcut periyotlari tamamlanincaya kadar devam eder**. UYUMLU.
- Metinde celisen/dogrulanamayan yonetmelik cumlesi yok. Muhammet'in "maden disinda yangin tatbikati yilda bir ... zorunlu oluyor" cumlesinde "oluyor" (yeni hukum gibi) yonetmelik metniyle yeni (3)(a) olarak uyumlu; eski m.13'te yillik yangin tatbikati olup olmadigi bakilmadi.

## Haber olgulari (metne dokunulmadi)
- **Tekirdag**: Tekirdag Bakis (1 Ocak 15.17): Suleymanpasa, Buyuksehir Belediyesi binasi yani insaat, kalip ustasi (adi acik yazilmis, metinde yalniz H.Y.), nedeni belirlenemeyen sekilde catidan dustu, ekipler sevk edildi, kontrollerde oldugu belirlendi; Tokat Erbaa nufusuna kayitli; polis sorusturma. Yas YOK. Devrim Gazetesi: agir yaralandi, ambulansla hastaneye, kurtarilamadi (olum yeri farki: Bakis "olay yerinde" benzeri, Devrim "hastanede"). Mark metni "olay yerine saglik ve polis sevk edildi, hayatini kaybetti" iki kaynakla celismiyor. **Ajans (IHA/DHA/AA) haberi BULUNAMADI**: aramada yalniz bu iki yerel site cikti; 59haber sayfasi acilmadi (odeme hatasi). Ikinci kaynak olarak Devrim Gazetesi (ajans kredisi yok) tutuldu.
- **Zonguldak Kilimli** (haberler.com 15.15 IHA, sondakika 15.18 IHA, Milli Nizam): 30 Aralik 06.37 ihbar, Bolum Mah., 56. saat, 14 arac 41 personel, Selcuk Gunay (43) olay gunu 08.45 cikarildi, Kerim Pehlivanoglu (47) icin arama suruyor, AFAD/emniyet/TTK/Orman/Saglik; ocak 12 Kasim'da TTK ekiplerince imha, sonra yeniden acilmis; ocak sahibi oldugu one surulen kisi tutuklandi. UYUMLU. Iki nokta dogrulanamadi: (1) Mark metni "**Valiligin** ve haber ajanslarinin aktardigina gore" der; kullanilan IHA haberlerinde Valilik atfi yok; (2) "Y.A." bas harfleri bu uc kaynakta yok (Gorev 205'te sondakika 20580186'dan; Milli Nizam yalniz "one surulen kisi tutuklandi" diyor). Metne dokunulmadi.
- **K.P. en guncel durum**: aramalarda 1 Ocak 15.18'den sonrasi bulunamadi; kurtarildi/oldu haberi YOK, 56. saatte suruyor. Metin uyumlu.

## Kaynak linkleri
- https://tekirdagbakis.com/tekirdag-da-insaatta-is-kazasi-kalip-ustasi-hayatini-kaybetti
- https://www.devrimgazetesi.com.tr/insaatta-feci-olay-catidan-dusen-isci-kurtarilamadi-1
- https://www.haberler.com/3-sayfa/zonguldak-kilimli-de-mahsur-isci-icin-41-20582886-haberi/
- https://www.sondakika.com/3-sayfa/haber-zonguldak-kilimli-de-mahsur-isciye-41-personelle-20582887/
- https://www.millinizam.com/asayis/zonguldak-kilimli-ruhsatsiz-maden-gocuk-kurtarma-suruyor/54286/
- https://www.resmigazete.gov.tr/eskiler/2026/12/20261231-16.htm
