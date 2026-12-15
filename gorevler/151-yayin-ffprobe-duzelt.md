# Gorev 151: 144 yayin betigi ffprobe'u bulamiyor (FileNotFoundError) — duzelt ve bugunku videoyu yukle

Muhammet onayladi (15 Aralik 17:46 TR).

Durum: 15 Aralik 12:30 TR zamanlanmis yuklemede 144 betigi her video icin "kural disi (FileNotFoundError: 'ffprobe')" verdi, havuzu bos sandi, hicbir video yuklenmedi. Gorev 129'da ffmpeg calisiyordu; muhtemel neden cron ortaminin PATH'inde ffprobe olmamasi (dogrula, tahmin etme).

1) ffmpeg ve ffprobe sunucuda var mi, tam yollari ne (which, ls), cron PATH'i ne, bak. Yoksa yalniz ffmpeg paketini kur (apt install ffmpeg); baska paket/ayara dokunma.
2) Yayin betigi ffprobe/ffmpeg'i tam yoluyla cagirsin ya da ilgili cron satirina PATH eklensin. Degisiklikten once betigin ve crontab'in yedegini al (.yedek-151).
3) Dogrulama ZAMANLANMIS ISIN CALISTIGI AYNI ORTAMDA yapilir (ornegin env -i ile cron PATH'i taklit ederek): yukleme yapmadan kuru deneme, 6 videonun (01-isgpro-hero, 001/002/003/005/012_isgpro) kontrolden gectigini goster.
4) Bugunku Isg-PRO hero (01-isgpro-hero) bugun hemen yuklensin (manifest/yan json'daki baslik, aciklama, etiketlerle). Sira kaymasin: 16 Aralik 12:30'da MBC hero aynen ciksin, sonra A, B, A, B... Ayni video iki kez yuklenmesin (yuklenen listesine isle).
5) Hicbir dosya silinmez. Sinav sorusu, LinkedIn, Kissa duraklatilmis kalir. videolar/DUR varsa yukleme yapma, raporla.
6) Sonuc: ciktilar dalina kontrol/151-sonuc.md (neden, yapilan degisiklik, kuru deneme ciktisi, yuklenen videonun YouTube linki, sonraki 6 gunun plani). git -c user.name=isgpro-ajan; force yok. Telegram'a kisa ozet (&& ile bagla).
