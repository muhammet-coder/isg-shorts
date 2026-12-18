# Gorev 171: 18 Aralik bulteni: sesler + istatistik + site sayfasi

Muhammet onayladi ("gonder", 19:40 TR). KISALTMADAN AYNEN: `gorevler/ref/mark_aralik18.txt` ve `gorevler/ref/muhammet_aralik18.txt`. Yeniden yazma. Yalniz olgusal ayrintiyi kaynaktan kontrol et; celisen/dogrulanamayan ayrintiyi cikar ve raporla.
DOGRULANACAK: Sanliurfa Viransehir OSB, Aynur Didin (47), pamuk helezonu, 18 Aralik (AA: haberler.com/guncel/sanliurfa-viransehir-de-tekstil-fabrikasinda-pamuk-20539865-haberi/); Zeytinburnu Nuri Pasa Mah., 18 Aralik ~15.30, bina kepcenin uzerine coktu, operator ayagindan yarali (IHA: iscihaber.net/gundem/zeytinburnunda-yikimi-yapilan-bina-kepcenin-uzerine-coktu-operator-yaralandi/291810); Hatay Belen forklift (AA); Igdir ve Atasehir konteyner yanginlari (IHA); ISG yol haritasi aralik sonu (Turkiye Gazetesi); Yuksekte Guvenli Calisma Farkindalik Bulusmasi 2. ISO, 18 Aralik (ISG Haber).
MEVZUAT: Is Ekipmanlarinin Kullaniminda SGS Yonetmeligi (hareketli parcalar / koruyucu). Ifade farki gorursen SADECE o cumleyi duzelt ve yaz.
KURALLAR: Taziye VAR. 25 m cumlesi VAR. ISIG rakami yok. 18 yas alti yok.
YONTEM: Gorev 169 ile birebir ayni (edge-tts ~/mp2/venv, rate +0%, atempo YOK): Mark tr-TR-AhmetNeural +0Hz; Muhammet tr-TR-AhmetNeural -15Hz; mp3+vtt+txt -> `ciktilar` `bulten/2026-12-18/`.
EK ISLER:
A) Istatistik (sitede varsa TEKRAR EKLEME; tur icin mevcut kategori):
[
{"tarih":"2026-12-18","il":"Şanlıurfa","ilce":"Viranşehir","olay":"OSB'deki tekstil fabrikasında 47 yaşındaki kadın işçi pamuk helezonuna kapılarak hayatını kaybetti.","tur":"Makineye kapılma / sıkışma","olu":1,"yarali":0,"kaynak":"Haberler.com (AA)","kaynak_url":"https://www.haberler.com/guncel/sanliurfa-viransehir-de-tekstil-fabrikasinda-pamuk-20539865-haberi/"},
{"tarih":"2026-12-18","il":"İstanbul","ilce":"Zeytinburnu","olay":"Kentsel dönüşüm yıkımı sırasında bina kepçenin üzerine çöktü; operatör cam kırıklarıyla ayağından yaralandı.","tur":"Çökme","olu":0,"yarali":1,"kaynak":"İşçi Haber (İHA)","kaynak_url":"https://www.iscihaber.net/gundem/zeytinburnunda-yikimi-yapilan-bina-kepcenin-uzerine-coktu-operator-yaralandi/291810"},
{"tarih":"2026-12-17","il":"Hatay","ilce":"Belen","olay":"İnşaat sahasında geri manevra yapan forklift kamyonun arkasındaki işçiye çarptı; işçi forklift ile kamyon arasında sıkışıp yaralandı.","tur":"Araç çarpması","olu":0,"yarali":1,"kaynak":"Son Dakika (AA)","kaynak_url":"https://www.sondakika.com/guncel/haber-hatay-da-manevra-yapan-forklift-kamyonun-20534919/"}
]
("Makineye kapilma / sikisma" kategorisi yoksa en yakin mevcut kategoriyi kullan ve raporla.)
B) Site: 18 Aralik bulten sayfasi (haber odakli slug, ornek 2026-12-18-viransehir-helezon-zeytinburnu-yikim-hatay-forklift), kaynak linkleri.
C) Sonuc: ciktilar `kontrol/171-sonuc.md` (PUSH; ses sureleri) + Telegram kisa (git -c user.name=isgpro-ajan; force yok). Yayin cron'una ve tg-okuyucuya dokunma. Silme yok. ONCELIKLI (170'ten once).
