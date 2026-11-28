# Gorev 040: 28 Kasim bulteni kazalarini istatistige ekle

Anahtar ~/.env icindeki ILAN_ANAHTARI (ASLA yazdirma/commit/Telegram'a koyma). Asagidaki JSON'u BENZERSIZ ad (mktemp) gecici dosyaya yaz ve:
curl -s -X POST https://isg-pro.com/api/istatistik-ekle -H "content-type: application/json" -H "x-ilan-anahtari: $ILAN_ANAHTARI" --data @DOSYA
Sonra GET https://isg-pro.com/api/istatistik ile iki olayin listede oldugunu dogrula. Telegram'a 2 satirlik sonuc yaz (anahtari yazma). Exit 0.

[
{"tarih":"2026-11-04","il":"Aydın","ilce":"Germencik","olay":"Trafo bakımı sırasında elektrik akımına kapılan işçi, tedavi gördüğü hastanede 24 gün sonra hayatını kaybetti.","tur":"Elektrik çarpması","olu":1,"yarali":0,"kaynak":"Yeni Asır (AA)","kaynak_url":"https://yeniasir.com.tr/ege/aydin/2026/11/28/aydinda-elektrik-akimina-kapilan-isci-vefat-etti"},
{"tarih":"2026-11-14","il":"Manisa","ilce":"Yunusemre","olay":"Arızalı çöp kamyonu çekilirken başına çeki demiri çarpan işçi, tedavi gördüğü hastanede hayatını kaybetti.","tur":"Diğer","olu":1,"yarali":0,"kaynak":"Ankara Masası (AA)","kaynak_url":"https://www.ankaramasasi.com.tr/haber/2231746/feci-is-kazasi-basina-ceki-demiri-carpan-belediye-personeli-oldu"}
]
