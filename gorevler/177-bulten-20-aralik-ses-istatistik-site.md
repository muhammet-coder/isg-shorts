# Gorev 177: 20 Aralik bulteni: sesler + istatistik + site sayfasi

Muhammet onayladi ("Gonder", 18:14 TR). KISALTMADAN AYNEN: `gorevler/ref/mark_aralik20.txt` ve `gorevler/ref/muhammet_aralik20.txt`. Yeniden yazma. Yalniz olgusal ayrintiyi kaynaktan kontrol et; celisen/dogrulanamayan ayrintiyi cikar ve raporla.
DOGRULANACAK: Sanliurfa Karakopru, TAG Otoyolu Sanliurfa-Gaziantep kesimi, Buyukalanli Mah. yakini, tarim iscilerini tasiyan minibus devrildi, 19 Aralik gecesi; A.C. olay yerinde oldu; 7 yarali, 2'si agir; Karaman'dan Akcakale'ye gidiyordu (AA: sondakika.com/guncel/haber-sanliurfa-karakopru-de-devrilen-isci-minibusu-20542765/ ; IHA: Haber7).
MEVZUAT: 5510 sayili Kanun m.13 (e) bendi (isverence saglanan tasitla gidis-gelis kazasi is kazasidir). Ifade farki gorursen SADECE o cumleyi duzelt ve yaz.
KURALLAR: Taziye VAR. ISIG rakami yok. Olenin yasi bilinmiyor, yalniz bas harf A.C.
YONTEM: Gorev 175 ile birebir ayni (edge-tts ~/mp2/venv, rate +0%, atempo YOK): Mark tr-TR-AhmetNeural +0Hz; Muhammet tr-TR-AhmetNeural -15Hz; mp3+vtt+txt -> `ciktilar` `bulten/2026-12-20/`.
EK ISLER:
A) Istatistik (sitede varsa TEKRAR EKLEME):
[
{"tarih":"2026-12-19","il":"Şanlıurfa","ilce":"Karaköprü","olay":"Tarım işçilerini taşıyan minibüs TAG Otoyolunda devrildi; 1 kişi öldü, 2'si ağır 7 kişi yaralandı.","tur":"Trafik / servis","olu":1,"yarali":7,"kaynak":"Son Dakika (AA)","kaynak_url":"https://www.sondakika.com/guncel/haber-sanliurfa-karakopru-de-devrilen-isci-minibusu-20542765/"}
]
B) Site: 20 Aralik bulten sayfasi (haber odakli slug, ornek 2026-12-20-sanliurfa-karakopru-tarim-iscisi-minibus), kaynak linkleri. Gorev 176 kurali: video yokken VideoObject yazma.
C) Sonuc: ciktilar `kontrol/177-sonuc.md` (PUSH; ses sureleri) + Telegram kisa (force yok). Yayin cron'una ve tg-okuyucuya dokunma. Silme yok.
