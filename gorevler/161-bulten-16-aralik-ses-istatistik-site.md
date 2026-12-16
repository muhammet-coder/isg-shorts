# Gorev 161: 16 Aralik bulteni: sesler + istatistik + site sayfasi

Muhammet 16 Aralik metinlerini ONAYLADI (18:24 TR, "gonder bu sekilde"). KISALTMADAN AYNEN: `gorevler/ref/mark_aralik16.txt` ve `gorevler/ref/muhammet_aralik16.txt`. Yeniden yazma. Yalniz olgusal ayrintiyi kaynaktan kontrol et; celisen/dogrulanamayan ayrintiyi cikar ve raporla. Cron `mark_aralik16.txt` adini gormez, site sayfasini elle hazirla. Bu gorev 160'tan (HASAT videosu) BAGIMSIZ; 160 bitmediyse ondan once/ayri yapilabilir, 160'a dokunma.

DOGRULANACAK (bulten ajani okudu, sen yine kontrol et):
- Ankara stajyer davasi karari 16 Aralik: 4 saniga 5 yil 10 ay - 8 yil 4 ay hapis, 1 beraat, aile avukati istinaf (Cumhuriyet).
- Samsun Carsamba servis (8 Aralik) yaralilarindan Derya Odaci (22) 16 Aralik'ta oldu (AA; yas Son Dakika).
- Eskisehir OSB surucu Ismail Kilinc 16 Aralik'ta topraga verildi (IHA).
- Denizli Pamukkale, 14 Aralik, insaatin 5. katindan dusen Ummet Memis (48) oldu: cnnturk.com/yerel-haberler/denizli/denizlide-insaattan-dusen-isci-hastanede-hayatini-kaybetti-3508045
- Bursa Inegol, mobilya fabrikasi insaatinda dis cephe iskelesi coktu, ~4 m dusen isci yarali (IHA): sondakika.com/3-sayfa/haber-inegol-de-mobilya-fabrikasi-insaatinda-iskele-20532036/
- Mersin Tarsus, insaatin 5. katinda malzeme tasinirken vinc yan yatti, Ramazan Turan (23) agir yarali (IHA): sondakika.com/3-sayfa/haber-tarsus-ta-5-kattaki-insaatta-vincin-yan-yatmasi-20530927/

MEVZUAT: 6331 m.5 (toplu korunma tedbirlerine kisisel korunma tedbirlerine gore oncelik). Ifade farki gorursen SADECE o cumleyi duzelt ve yaz.
KURALLAR: Taziye bu bultende YOK (Muhammet "bu sekilde" dedi; ekleme). 25 m cumlesi yok (Tarsus vinci kat ustu vinc). ISIG rakami yok. 18 yas alti yok.
YONTEM: Gorev 152 ile birebir ayni (edge-tts ~/mp2/venv, rate +0%, hiz/atempo YOK): Mark tr-TR-AhmetNeural +0Hz -> mark.mp3; Muhammet tr-TR-AhmetNeural -15Hz -> muhammet.mp3; mark.vtt, muhammet.vtt; mark.txt, muhammet.txt (son metin). `ciktilar` dalina `bulten/2026-12-16/` push et.
EK ISLER:
A) Istatistik (sitede varsa TEKRAR EKLEME; tur icin mevcut kategori):
[
{"tarih":"2026-12-14","il":"Denizli","ilce":"Pamukkale","olay":"İnşaatta çalışan 48 yaşındaki işçi dengesini kaybedip 5. kattan beton zemine düştü; hastanede öldü.","tur":"Yüksekten düşme","olu":1,"yarali":0,"kaynak":"CNN Türk (AA)","kaynak_url":"https://www.cnnturk.com/yerel-haberler/denizli/denizlide-insaattan-dusen-isci-hastanede-hayatini-kaybetti-3508045"},
{"tarih":"2026-12-16","il":"Bursa","ilce":"İnegöl","olay":"Yapımı süren mobilya fabrikasında dış cephe iskelesi çöktü; yaklaşık 4 metreden düşen işçi yaralandı.","tur":"Çökme","olu":0,"yarali":1,"kaynak":"Son Dakika (İHA)","kaynak_url":"https://www.sondakika.com/3-sayfa/haber-inegol-de-mobilya-fabrikasi-insaatinda-iskele-20532036/"},
{"tarih":"2026-12-16","il":"Mersin","ilce":"Tarsus","olay":"İnşaatın 5. katında malzeme taşınırken vinç yan yattı; yere düşen 23 yaşındaki işçi ağır yaralandı.","tur":"Vinç / ekipman devrilmesi","olu":0,"yarali":1,"kaynak":"Son Dakika (İHA)","kaynak_url":"https://www.sondakika.com/3-sayfa/haber-tarsus-ta-5-kattaki-insaatta-vincin-yan-yatmasi-20530927/"}
]
Ayrica: Samsun Carsamba 8 Aralik servis kaydi sitede varsa YENI SATIR ACMA, mevcut kaydi "guncelle" ile ölü 1, yaralı 22 yap (olay metnine "yaralılardan Derya Odacı 16 Aralık'ta hayatını kaybetti" ekle).
B) Site: 16 Aralik bulten sayfasi (haber odakli slug, ornek 2026-12-16-ankara-stajyer-davasi-karar-denizli-inegol-iskele-tarsus-vinc), kaynak linkleri; mevzuat 6331 m.5.
C) Sonuc: ciktilar `kontrol/161-sonuc.md` (GitHub'a PUSH; ses sureleri dahil) + Telegram kisa (&& ile bagla; git -c user.name=isgpro-ajan; force yok). Yayin cron'una (144/151) ve tg-okuyucuya dokunma. Hicbir dosya silinmez.
