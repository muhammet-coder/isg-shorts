# Gorev 198 sonuc (28.12.2026)

## 1) Ses (edge-tts, tr-TR-AhmetNeural, rate +0%, atempo yok, WordBoundary vtt)
- `bulten/2026-12-28/` : mark.mp3/.vtt/.txt (+0Hz) sure **113,57 sn**, 203 kelime; muhammet.mp3/.vtt/.txt (-15Hz) sure **110,42 sn**, 190 kelime.
- 1,5 sn ustu sessizlik: kesilen yok, kalan yok (silencedetect -40 dB).
- Metinler `gorevler/ref/mark_aralik28.txt` ve `muhammet_aralik28.txt` aynen kullanildi, degistirilmedi.

## 2) Site
- https://isg-pro.com/haberler/2026-12-28-kutahya-tutuklama-konya-kumes-bant-zonguldak-bilirkisi-raporu (200, canli dogrulandi; `haber.py yayinla`, veri/2026-12-28.json elle yazildi cunku dosya adi `_aralik28` cron'un aradigi `_28` kalibina uymuyor).
- Kaynaklar gorevdeki linkler (9 haber + Resmi Gazete 28628). Beyoglu/Amasra yok. Video yok -> VideoObject yazilmadi (cron video yayinlaninca RSS'ten eslestirir).

## 3) Istatistik
- Once 128, sonra **129**. Eklenen: 2026-12-27 Konya/Karatay, 1 olu.
- `tur`: sitede "Makineye sikisma / kapilma" (bosluklu) yazimi mevcut (3 kayit); gorevdeki "Makineye sıkışma/kapılma" yerine bu kullanildi.
- Zonguldak icin satir eklenmedi; Kutahya (26 Aralik) kaydina dokunulmadi.

## Olgusal kontrol (metne dokunulmadi)
- Kutahya (DHA/CNN Turk): Mustafa Efe (51), 5. kat iskelesi, 2 insaat sahibi + santiye sefi + ustabasi, guvenlik tedbirleri gerekcesiyle ihmalden tutuklu: UYUMLU.
- Konya (Saray Medya): Ortakonak, Muradi (23, Afgan), bant yeniden calisinca, olay yerinde oldu: UYUMLU. Nethaber ve Malatya Son Soz sayfalari bot korumasi (403) nedeniyle acilamadi; "IHA" ibaresi Saray Medya metninde yok, gorevde verilen bilgiye dayaniyor.
- Zonguldak (Isci Haber, Son Dakika/DHA): 14 sayfa, 5 kisilik heyet, 17,45 m istinat duvari kazisi + ruhsatsiz yikim + 18 Ekim siddetli yagis, kusur orani belirlenmedi, "siddetli yagisa ragmen calismalarin surdurulmesi" ihmal olarak siralanmis: UYUMLU. Not: Mark metni "Meşrutiyet Mahallesi" diyor, Son Dakika ise Kadirga Caddesi veriyor; cakisma yok.

## Yonetmelik kontrolu (Resmi Gazete 25.04.2013, 28628, resmigazete.gov.tr/eskiler/2013/04/20130425-7.htm)
- Madde 4(1)(b) "Bakim: Is ekipmaninda yapilan her turlu temizlik, ayar, kalibrasyon gibi islemlerin tamamini": **dogru**.
- EK-I 2.13: "Is ekipmaninin bakim isleri, ancak is ekipmani kapali iken yapilabilir. **Bunun mumkun olmadigi hallerde, bakim isleri yurutulurken gerekli onlemler alinir veya bu islerin tehlike bolgesi disinda yapilmasi saglanir.**"
- **UYARI (metne dokunulmadi):** Muhammet metni "ancak ekipman kapali iken yapilabilir" diyor, yonetmeligin ikinci cumlesindeki istisnayi (kapatmanin mumkun olmadigi haller) soylemiyor. Celiski degil, sadelestirme; karar Muhammet'te.
- Guncel metin (mevzuat.gov.tr) sayfasi otomatik istemciye JS ile geldigi icin okunamadi; karsilastirma yalniz 2013 Resmi Gazete metniyle yapildi. Sonraki degisiklik varsa dogrulanamadi.
- "Enerji kesilir, salter kilitlenir, calistirmayin levhasi" saha uygulamasi olarak birakildi.
