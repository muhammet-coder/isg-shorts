# Gorev 169: 17 Aralik bulteni: sesler + istatistik + site sayfasi

Muhammet duzenlemeyi Claude'a birakti ve taziye istedi (18:31 TR). KISALTMADAN AYNEN: `gorevler/ref/mark_aralik17.txt` ve `gorevler/ref/muhammet_aralik17.txt`. Yeniden yazma. Yalniz olgusal ayrintiyi kaynaktan kontrol et (isimler: Arefe Demirez 27 Aksaray; Basri Seymen Iznik; Cizre 1 olu 9 yarali; Adana Yuregir 11 isci dumandan; Antalya Kepez 21 yas isci); celisen/dogrulanamayan ayrintiyi cikar ve raporla.
MEVZUAT: 6331 m.11 (acil durum planlari, gorevlendirme, tatbikat). Ifade farki gorursen SADECE o cumleyi duzelt ve yaz.
KURALLAR: Taziye VAR (Muhammet istedi). 25 m cumlesi yok (is makinesi kazasi yok). ISIG rakami yok. 18 yas alti yok. Duzce olayi ALINMADI.
YONTEM: Gorev 161 ile birebir ayni (edge-tts ~/mp2/venv, rate +0%, hiz/atempo YOK): Mark tr-TR-AhmetNeural +0Hz -> mark.mp3; Muhammet tr-TR-AhmetNeural -15Hz -> muhammet.mp3; mark.vtt, muhammet.vtt; mark.txt, muhammet.txt. `ciktilar` dalina `bulten/2026-12-17/` push et.
EK ISLER:
A) Istatistik (sitede varsa TEKRAR EKLEME):
[
{"tarih":"2026-12-16","il":"Aksaray","ilce":"Merkez","olay":"Arıza onarımı için elektrik direğine çıkan 27 yaşındaki dağıtım şirketi işçisi yaklaşık 7-8 metreden düştü; hastanede öldü.","tur":"Yüksekten düşme","olu":1,"yarali":0,"kaynak":"Son Dakika (İHA)","kaynak_url":"https://www.sondakika.com/3-sayfa/haber-medas-calisani-aksaray-da-ariza-icin-ciktigi-20535851/"},
{"tarih":"2026-12-17","il":"Bursa","ilce":"İznik","olay":"Zeytin toplamak için ağaca çıkan kişi dengesini kaybedip yaklaşık 4 metreden düştü; hastanede öldü.","tur":"Yüksekten düşme","olu":1,"yarali":0,"kaynak":"Son Dakika (DHA)","kaynak_url":"https://www.sondakika.com/guncel/haber-bursa-iznik-te-zeytin-toplarken-agactan-dusen-20535220/"},
{"tarih":"2026-12-16","il":"Şırnak","ilce":"Cizre","olay":"İşçileri taşıyan minibüs Katran köyü yakınında takla attı; 1 işçi öldü, 9 işçi yaralandı.","tur":"Trafik / servis","olu":1,"yarali":9,"kaynak":"Son Dakika (DHA)","kaynak_url":"https://www.sondakika.com/guncel/haber-sirnak-cizre-de-kontrolden-cikan-minibus-takla-20532692/"},
{"tarih":"2026-12-17","il":"Adana","ilce":"Yüreğir","olay":"Otomotiv firmasının yedek parça deposunda yangın çıktı; dumandan etkilenen 11 işçi hastaneye kaldırıldı.","tur":"Patlama / yangın","olu":0,"yarali":11,"kaynak":"Son Dakika (DHA)","kaynak_url":"https://www.sondakika.com/guncel/haber-yuregir-de-yedek-parca-deposunda-yangin-cikti-11-20535366/"},
{"tarih":"2026-12-17","il":"Antalya","ilce":"Kepez","olay":"İnşaatta harç dökülürken zemin çöktü; 21 yaşındaki işçi demirlerle birlikte temel çukuruna düşüp yaralandı.","tur":"Çökme","olu":0,"yarali":1,"kaynak":"Son Dakika (İHA)","kaynak_url":"https://www.sondakika.com/3-sayfa/haber-kepez-de-cimento-harci-dokulurken-zemin-coktu-20535456/"}
]
B) Site: 17 Aralik bulten sayfasi (haber odakli slug, ornek 2026-12-17-aksaray-direk-iznik-zeytin-cizre-servis-adana-depo-yangini), kaynak linkleri; mevzuat 6331 m.11.
C) Sonuc: ciktilar `kontrol/169-sonuc.md` (PUSH; ses sureleri dahil) + Telegram kisa (git -c user.name=isgpro-ajan; force yok). Yayin cron'una ve tg-okuyucuya dokunma. Hicbir dosya silinmez. ONCELIKLI.
