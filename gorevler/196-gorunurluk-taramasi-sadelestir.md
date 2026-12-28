# Gorev 196: Gorunurluk taramasini sadelestir (Gorev 163 degisikligi)

Muhammet onayladi (28 Aralik 08:23 TR, "Gönder"). ~/gorunurluk/youtube_tara.py uzerinde:
1) Business Channel TV kanalinin (UCLPc5pYOl2clEkCA82Sfb0Q) uploads listesini tarama/listeleme bolumunu KALDIR. Kanalin tum konuklari artik gonderilmeyecek.
2) Arama terimleri yalniz: "Muhammet Celikel", "ISG-PRO" (ISG PRO / isg-pro.com varyantlari), "MBC World Dijital". Bu ifadelerin gectigi video hangi kanalda olursa olsun (Business Channel dahil) raporlansin; eleme kurallari (Muhammet Celik vb. ele) ayni kalsin.
3) KENDI KANALIMIZ bolumu: aramaya gore DEGIL, kanalin uploads listesinden (playlistItems.list) son 7 gunde yuklenen TUM videolar: baslik, tarih (TR), izlenme, begeni, yorum sayisi, link. En cok izlenen en ustte. En alta 7 gunluk toplam izlenme ve toplam video sayisi.
4) Yorum METNI okuma kapali kalsin (yorum izni gelene kadar); "yorumlar alinamadi 403" satirlari mesaja YAZILMASIN, yalniz yorum sayisi gosterilsin.
5) Saat ayni: her gun 05:00 UTC (08:00 TR), Telegram. Cron satirina, diger betiklere, tg-okuyucuya dokunma. Degistirmeden once betigin yedegini al (youtube_tara.py.yedek-196). Silme yok.
6) Bir kez calistir, Telegram ciktisini kontrol et (Business Channel listesi yok, kendi kanal bolumu dolu). Sonuc: ciktilar `kontrol/196-sonuc.md` (PUSH; yorum metni yok): ne degisti, ilk calismada kendi kanaldan kac video, toplam izlenme, isim/marka aramasinda kac sonuc. git -c user.name=isgpro-ajan; force yok.
