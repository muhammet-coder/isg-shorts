# Gorev 175: 19 Aralik bulteni: sesler + istatistik + site sayfasi

Muhammet onayladi ("Gonder", 19:38 TR). KISALTMADAN AYNEN: `gorevler/ref/mark_aralik19.txt` ve `gorevler/ref/muhammet_aralik19.txt`. Yeniden yazma. Yalniz olgusal ayrintiyi kaynaktan kontrol et; celisen/dogrulanamayan ayrintiyi cikar ve raporla.
DOGRULANACAK: Usak Karahalli OSB, betonarme kolon firmasi, Yasar Berkay Mert Akman (22), uzerine 3 kolon devrildi, 19 Aralik (AA: karar.com/sehir-haberleri/usakta-kolonlarin-altinda-kalan-isci-oldu-2091333 ; ensondakika.com.tr/usak-ta-beton-kolonlarin-altinda-kalan-isci-oldu/765785/); Eskisehir Odunpazari, K.K. (43), insaatin 2. katindan dustu, 18 Aralik, durumu iyi (IHA: sondakika.com/3-sayfa/haber-eskisehir-de-bir-isci-calistigi-insaatin-ikinci-20539982/).
MEVZUAT: 6331 sayili Kanun m.14 (kayit, inceleme, ramak kala olaylarin incelenmesi, SGK'ya 3 is gunu icinde bildirim). Ifade farki gorursen SADECE o cumleyi duzelt ve yaz.
KURALLAR: Taziye VAR. ISIG rakami yok. 18 yas alti yok (Eskisehir iscisi yalniz bas harf K.K.).
YONTEM: Gorev 171 ile birebir ayni (edge-tts ~/mp2/venv, rate +0%, atempo YOK): Mark tr-TR-AhmetNeural +0Hz; Muhammet tr-TR-AhmetNeural -15Hz; mp3+vtt+txt -> `ciktilar` `bulten/2026-12-19/`.
EK ISLER:
A) Istatistik (sitede varsa TEKRAR EKLEME; tur icin mevcut kategori):
[
{"tarih":"2026-12-19","il":"Uşak","ilce":"Karahallı","olay":"Organize sanayi bölgesinde betonarme kolon üreten firmada çalışan 22 yaşındaki işçinin üzerine 3 kolon devrildi; olay yerinde hayatını kaybetti.","tur":"Düşen cisim","olu":1,"yarali":0,"kaynak":"Karar (AA)","kaynak_url":"https://www.karar.com/sehir-haberleri/usakta-kolonlarin-altinda-kalan-isci-oldu-2091333"},
{"tarih":"2026-12-18","il":"Eskişehir","ilce":"Odunpazarı","olay":"İnşaatta çalışan 43 yaşındaki işçi dengesini kaybedip ikinci kattan zemine düşerek yaralandı; durumunun iyi olduğu bildirildi.","tur":"Yüksekten düşme","olu":0,"yarali":1,"kaynak":"Son Dakika (İHA)","kaynak_url":"https://www.sondakika.com/3-sayfa/haber-eskisehir-de-bir-isci-calistigi-insaatin-ikinci-20539982/"}
]
("Düşen cisim" kategorisi yoksa en yakin mevcut kategoriyi kullan ve raporla.)
B) Site: 19 Aralik bulten sayfasi (haber odakli slug, ornek 2026-12-19-usak-karahalli-kolon-eskisehir-dusme), kaynak linkleri.
C) Sonuc: ciktilar `kontrol/175-sonuc.md` (PUSH; ses sureleri) + Telegram kisa (git -c user.name=isgpro-ajan; force yok). Yayin cron'una ve tg-okuyucuya dokunma. Silme yok. ONCELIKLI (174'ten once).
