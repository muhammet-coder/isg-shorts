# Gorev 130: ~/yedek icindeki BIREBIR AYNI mp2 arsivlerinin kopyalarini sil + gorev-kutusu-109.sh'yi duzelt

Muhammet onayladi ("Onay"): 129 raporundaki oneri: ~/yedek icinde 121 mp2 arsivinden 114'u bire bir ayni; her ayni gruptan en yeni 3 kalsin, fazlasi silinsin (~10,4 GB). Ayrica gorev-kutusu-109.sh'nin degismeyen ~/mp2'yi her gorevden sonra arsivlemesi duzeltilsin.

ADIM A - KOPYA SILME (sadece bire bir ayni olanlar):
1. `df -h /` kaydet. ~/yedek icindeki tum mp2 arsivlerinin `sha256sum` degerini yeniden hesapla (129'daki sonuclara guvenme). Gruplari cikar.
2. Her sha256 grubunda, boyutu/icerigi AYNI olan dosyalardan en yeni 3 tanesini (degisim zamanina gore) BIRAK. Gerisini sil. Grupta 3 veya daha az dosya varsa dokunma. Farkli sha256'li hicbir arsive (grup tek dosya ise) DOKUNMA.
3. Silmeden ONCE tam silinecek listeyi (dosya adi, boyut, sha256, grup) `kontrol/130-silinecekler.txt` olarak yaz; silme sirasinda sha256'yi tekrar dogrula, uyusmayani silme. `rm -f` yalniz o listedeki dosyalar icin (joker karakter, `find -delete` toplu kalip KULLANMA).
4. ~/yedek disindaki hicbir yere (~/mp2, ~/isg-site, repolar, gorevler/ciktilar, mail/Apify verisi, venv, .env, crontab, systemd) dokunma. ~/yedek icinde `.yedek-*` dosyalari veya mp2 disindaki arsivler/yedekler varsa DOKUNMA.
5. En az 1 farkli icerigin EN YENI kopyasi kalmis olmali: islemden sonra her farkli sha256 icin en az bir dosya durdugunu dogrula (6 farkli icerik hala var mi).

ADIM B - BETIK DUZELTME (kucuk, geri alinabilir):
- `~/isgpro/gorev-kutusu-109.sh`: once yedegini al (`gorev-kutusu-109.sh.yedek-130`, ayni klasore). Her gorevden sonra ~/mp2 arsivlemesi (tar) SADECE ~/mp2 icerigi (venv haric) son arsivden beri DEGISTIYSE yapilsin. Yontem: arsivlemeden once ~/mp2'nin (venv ve .env DAHIL ama venv haric) icerik ozetini (ornegin dosya yollari+boyut+mtime listesinin sha256'si veya `tar --exclude=venv -c ~/mp2 | sha256sum`) hesapla; son basarili arsivin kaydedilmis ozetiyle ayniysa arsivleme, "degisiklik yok, arsiv atlandi" logla. Ozet dosyasini ~/yedek/.mp2-son-ozet gibi tek kucuk dosyada tut. Hata olursa eski davranisa dus (arsivle), betigi bozma.
- Duzeltmeden sonra betigin sozdizimini kontrol et (`bash -n`). Betigi ELLE calistirma/tetikleme (yeni gorev yok); bu gorev bittikten sonraki ilk gorevde devreye girecek. `.env` anahtarlarini loga, rapora, Telegram'a YAZMA.
- Arsivlere `.env` koymak sorun: arsivlerde `.env` dosyasini DAHIL TUTMA, cunku kopyalari anahtar sizdirir; ama bu davranisi degistirmek ek risk ise (geri yukleme `.env` ariyorsa) DEGISTIRME, sadece raporla. Karar verirsen yedegi (.yedek-130) var.

SONRA: `df -h /` kaydet, kazanimi yaz. isg-pro.com HTTP kodu, `bash -n gorev-kutusu-109.sh`, `git -C ~/isg-shorts status` ile hizli dogrulama yap.

SONUC: `ciktilar` dalina `kontrol/130-sonuc.md` (git -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com; force yok): onceki/sonraki disk, silinen dosya sayisi/boyut, 6 farkli icerigin hala duruyor oldugunun kaniti, betikte yapilan degisiklik (once/sonra fark) ve calisma sekli, atladigin/emin olmadigin seyler. Telegram'a kisa ozet (&& ile bagla, anahtar yazdirma).
