# Gorev 137: videolar/kuyruk/soru_115.mp4 yayinlanmasin (silme yok)

Muhammet (13 Aralik 15:11 TR): "Gerek yok yayinlanmasin." Gorev 136'da bekleyen kayit olarak bildirilen videolar/kuyruk/soru_115.mp4 + soru_115.json ("Isverenin yukumlulugu", Risk Degerlendirmesi Yonetmeligi md. 5/2) YouTube'a YUKLENMESIN.

1) Once kontrol et: youtube-yukle.py bu videoyu zaten yukledi mi (log, yuklenenler listesi, YouTube kanal RSS)? Yuklenmisse DOKUNMA, hemen raporla ve Telegram'a yaz (Muhammet karar verir; YouTube'dan silme yok).
2) Yuklenmediyse: soru_115.mp4 ve soru_115.json dosyalarini kuyruk klasorunden videolar/kuyruk-beklemede/ klasorune TASI (silme yok; klasor yoksa olustur). youtube-yukle.py'nin kuyruga baktigi yerde artik bu dosyalar olmasin.
3) Baska kuyruk kaydi varsa dokunma, listele.
4) youtube-yukle cron'una, betiklere, deposuna dokunma. Geri alma komutunu rapora yaz (dosyalari kuyruga geri tasima).
5) Sonuc: ciktilar dalina kontrol/137-sonuc.md (git -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com; force yok); Telegram'a kisa ozet (&& ile bagla, anahtar yazdirma).
