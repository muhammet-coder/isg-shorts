# Gorev 184: istatistik (22-23 Aralik)

Muhammet onayladi ("Bütün görevleri gönder", 18:23 TR). Gorev 181/177 yontemiyle (GET /api/istatistik, tekrar kontrolu, POST /api/istatistik-ekle). Her satir icin once sitede ayni olay var mi bak: YOKSA ekle; VARSA ve degerler farkliysa guncelle (varsa kayit guncelleme yolunu kullan, yoksa kaydi duzelt ve raporla); AYNIYSA dokunma. Tur icin mevcut kategori (Patlama / yangin, Yuksekten dusme, Elektrik carpmasi).
1) GUNCELLE (yeni satir ekleme): Amasra (Bartin) maden parlamasi kaydi (2026-12-07): olu 3 -> 4, yarali 13 -> 12 (Riza Silahtar 21 Aralik gece oldu; yarali 12 tedavide). Kaynak: sondakika.com/guncel/haber-bartin-amasra-da-madende-yaralanan-isci-riza-20548622/
2) EKLE / GUNCELLE:
[
{"tarih":"2026-12-22","il":"Bolu","ilce":"","olay":"Üç katlı apartman inşaatında fenalaşarak iç merdivenden düşen 46 yaşındaki işçi, yoğun bakımda tedavi gördüğü hastanede öldü.","tur":"Yüksekten düşme","olu":1,"yarali":0,"kaynak":"Net Haber (İHA)","kaynak_url":"https://www.nethaber.com.tr/haber/boluda-insaat-merdiveninden-dusen-isci-hayatini-kaybetti-1075755"},
{"tarih":"2026-12-22","il":"Gaziantep","ilce":"Şehitkamil","olay":"İşyerinde çıkan yangında işyeri sahibi, 1 yaşındaki oğlu ve işyerinde bir hafta önce çalışmaya başlayan bir çalışan öldü; ilk değerlendirme klima tesisatında kısa devre.","tur":"Patlama / yangın","olu":3,"yarali":0,"kaynak":"Son Dakika (İHA)","kaynak_url":"https://www.sondakika.com/3-sayfa/haber-yanginda-hayatini-kaybedenler-defnedildi-faciadan-20553947/"},
{"tarih":"2026-12-23","il":"Sinop","ilce":"Dikmen","olay":"Ormanlık alanda ağaç keserken ağacın yüksek gerilim hattına devrilmesi sonucu baba ve oğul elektrik akımına kapılıp öldü. (Ağaç kesiminin iş amaçlı olup olmadığı kaynakta yok.)","tur":"Elektrik çarpması","olu":2,"yarali":0,"kaynak":"Cumhuriyet (AA)","kaynak_url":"https://www.cumhuriyet.com.tr/turkiye/agac-kestikleri-sirasinda-akima-kapildilar-baba-ve-oglu-hayatini-kaybetti-2567503"}
]
Gaziantep'te onceki 22 Aralik satiri (ilk surum: 3 olu) varsa onu bu satirla degistir, cogaltma.
SONUC: ciktilar `kontrol/184-sonuc.md` (PUSH; once/sonra sayilar, guncellenenler) + Telegram kisa (git -c user.name=isgpro-ajan; force yok). Yayin cron'una ve tg-okuyucuya dokunma. Silme yok (kopya olusursa raporla). ONCELIKLI.
