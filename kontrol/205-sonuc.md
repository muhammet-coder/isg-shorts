# Gorev 205 sonuc: 31 Aralik bulteni

## 1) Ses (metin gorevler/ref/mark_aralik31.txt + muhammet_aralik31.txt'den AYNEN kopyalandi; edge-tts, rate +0%, atempo yok, WordBoundary vtt)
- Mark tr-TR-AhmetNeural +0Hz: **169,9 sn**, 310 kelime. Muhammet tr-TR-AhmetNeural -15Hz: **169,5 sn**, 309 kelime. 1,5 sn ustu sessizlik yok (kesilen 0).
- `ciktilar` dali `bulten/2026-12-31/` (mark/muhammet .mp3 .vtt .txt), commit fd9d031.

## 2) Site
- https://isg-pro.com/haberler/2026-12-31-erzurum-tortum-tur-otobusu-kazasi-zonguldak-kilimli-gocuk-kahramanmaras-asansor-yangin (yayinda, dogrulandi). `veri/2026-12-31.json` elle yazildi (dosya adi `aralik31`), `haber.py yayinla`. Video yok -> VideoObject yok. 12 kaynak linki.

## 3) Istatistik
- Once **136**, sonra **141** (5 satir, hepsi eklendi; mevcut kayit yoktu, Vural Ulker kaydi sitede YOKTU).
- Tur eslemesi: Kahramanmaras -> "Patlama / yangin" (sitede mevcut), Kocaeli -> "Elektrik carpmasi" (mevcut). Erzurum ve Ankara "Trafik / servis", Mardin "Yuksekten dusme".
- Erzurum satiri gorevdeki gibi olu=1, yarali=1 (metinde toplam 23 olu/26 yarali yaziyor; sayim kasitli dusuk). Zonguldak 30 Aralik satirina dokunulmadi.
- Kocaeli tarihi: gorev satirindaki 2026-05-13 kullanildi. Kaynaklar FARKLI: cited IHA sayfasi (sondakika 20579568) "14 Mayis" diyor; sondakika 20564414 ve tgrthaber "13 Mayis" diyor. Karar Muhammet'te; gerekirse satir 05-14'e cevrilmeli.

## K.P. (Kerim Pehlivanoglu, 47) son durumu
- En guncel bulunan (sondakika Zonguldak sayfasi 17:47, 17:26): kurtarma **34. saatte suruyor**, kurtarildi/oldu haberi yok. Metin uyumlu, dokunulmadi. Y.A. (50) tutuklandi, Selcuk Gunay (43) Caycuma Esentepe koyunde defnedildi: uyumlu.

## Bilirkisi / Basavcilik kontrolu (metne dokunulmadi)
- "Bilirkisi heyetinde is guvenligi uzmani": **DOGRULANDI**. Erzurum Cumhuriyet Basavciligi yazili aciklamasi (DHA, Hurriyet, Milliyet, Haber Gazetesi): trafik bilirkisisi + makine muhendisi + is guvenligi uzmani, 3 kisilik heyet.
- "Sorusturmayi Tortum Cumhuriyet Basavciligi yurutuyor": **KISMEN**. Aciklamada sorusturmaya "Tortum Cumhuriyet Basavciligi tarafindan ivedilikle baslanmis, ilcedeki tum savcilar gorevlendirilmis"; ayrica **Erzurum Cumhuriyet Basavciligi** 2 basavci vekili + 5 savci gorevlendirmis ve aciklamayi o yapmis. Metin Tortum'u tek yurutucu gibi soyluyor; Muhammet karari: "Erzurum ve Tortum Cumhuriyet Basavciliklari" demek daha kesin olur. Metin degistirilmedi.
- Diger olgular: saat 02.25 (Basavcilik; Vali 02.20 dedi), Tasbasi mevkii, Diyarbakir-Tiflis, 23 olu (20 yerinde 3 hastanede), 26 yarali, Vali Baruş 45 yolcu + 3 personel (Bakan Ciftci 47+2 dedi), takograf/PTS (Hurriyet/Milliyet/AA), Vali "yol ve hava sartlarina uygun surus yapilmamasi": hepsi UYUMLU. Surucuye kusur atfeden cumle, 31 ceza, isimler metinde yok.
- Not: Mark metni "Basavciligin aciklamasina gore ... gece" ve ilk cumlede "Erzurumdan" - sorun yok. Mark "Valinin verdigi bilgi" cumlesi Vali ile uyumlu.

## 6331 m.12 kontrolu
- mevzuat.gov.tr/mevzuatmetin/1.5.6331.htm, m.12(1): a) calisanlarin isi birakip derhal guvenli yere gidebilmesi icin onceden duzenleme + talimat; b) durum devam ederse zorunluluk olmadikca gerekli donanima sahip ve ozel gorevlendirilenler disindaki calisanlardan ise devam istenemez. Muhammet metni **UYUMLU**, fark yok. (m.12(2) metinde yok.)

## Diger kaynak kontrolleri
- Kahramanmaras (IHA): kaynak, 1 isci 2. derece yanik, 4 isci dumandan etkilendi, durumlari iyi, inceleme baslatildi: uyumlu. Mardin (IHA): 2. kattan dusme, uyumlu. Golbasi (DHA): G.K., minibus-kamyon kazasi, yolcu otobusu carpmasi, hastanede olum, uyumlu (kaza saati kaynakta 07.15; metinde saat yok). Kocaeli: demir ustasi, mayis, 7 ayi asan tedavi, beyin olumu, uyumlu ("mayis ayinda" metinde).
- Muhammet bolumunde ISG-PRO tanitimi yok; taziye var; ISIG rakami yok.

## Bulunan kaynak linkleri
- https://www.dha.com.tr/gundem/erzurumda-tur-otobusu-ucuruma-devrildi-23-olu-26-yarali-3009921
- https://www.hurriyet.com.tr/gundem/live-erzurumda-katliam-gibi-kaza-23-kisi-hayatini-kaybetti-43432615
- https://www.milliyet.com.tr/gundem/live-son-dakika-yolcu-otobusu-sarampole-devrildi-olu-ve-yaralilar-var-7835223
- https://www.habergazetesi.com.tr/erzurum-otobus-kazasi-son-durum-kac-kisi-oldu-kac-yarali-var
- https://www.sondakika.com/3-sayfa/haber-zonguldak-kilimli-de-madende-gocukte-kalan-isci-20580121/
- https://www.sondakika.com/guncel/haber-kilimli-de-gocuk-sorusturmasinda-ocak-sahibi-20580186/
- https://www.nethaber.com.tr/haber/zonguldaktaki-maden-ocagi-gocugunde-hayatini-kaybeden-selcuk-gunay-1082056 (403 verdi, sayfa okunamadi; basliga dayanir)
- https://www.sondakika.com/3-sayfa/haber-kahramanmaras-ta-asansor-kaynagi-yangina-yol-acti-20579905/
- https://www.sondakika.com/3-sayfa/haber-mardin-kiziltepe-de-bir-isci-calistigi-insaatin-2-20578858/
- https://www.sondakika.com/guncel/haber-ankara-golbasi-da-kazaya-onlem-almaya-giden-20579079/
- https://www.sondakika.com/3-sayfa/haber-demir-ustasi-vural-ulker-in-beyin-olumu-7-ayi-20579568/
- https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6331.htm
