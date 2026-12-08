# Gorev 112: Telegram bot (ilan beslemesi) "ilan hatasi (HTTP 403): error code: 1010" veriyor

Sorun: Muhammet @isgpro_asistan_bot'a her yazdiginda (ornek 8 Aralik 07:55 "Apify cekimi niye durduruldu") bot "ilan hatasi (HTTP 403): error code: 1010" yaniti veriyor. Sebep buyuk olasilikla ~/ilan-besleme/besle.py'nin isg-pro.com/api/ilan-telegram'a Cloudflare (1 Aralik'ta kuruldu) arkasindan, python varsayilan User-Agent ile istek atmasi: Cloudflare 1010 = tarayici imzasi engeli.
YAP:
1) besle.py'de istegin hangi User-Agent/basliklarla gittigini bul. 111'de POST /api/istatistik-ekle calisti: ayni yontemi (gercekci tarayici User-Agent, gerekli basliklar) besle.py'ye uygula. Yedek al (besle.py.112-oncesi). ILAN_ANAHTARI degerini ASLA yazdirma/loglama/Telegram'a yazma.
2) Muhammet'in sohbet mesajlari (ilan olmayan, serbest metin) bota yazildiginda ilan hatasi cikmasin: ilan degilse sessizce atla ya da tek satir "ilan degil, atlandi" de (mevcut mantigi bozma). Cevap vermeyen/hata basan bir bot Muhammet'i yaniltiyor.
3) Test: gercek ilan eklemeden, endpoint'e zararsiz bir istekle 1010'un gittigini dogrula (ornegin bos/gecersiz govdeyle gelen 400/401 gibi uygulama yaniti 1010'dan farklidir). Ayni 1010 baska sunucu betiklerinde (sunucudan isg-pro.com'a istek atan diger cron/betikler) de olabilir: grep ile isg-pro.com'a istek atanlari listele, ayni duzeltmeyi gerekiyorsa uygula, listeyi sonuca yaz.
4) Sonucu ciktilar kontrol/112-sonuc.md'ye yaz ve Telegram'a tek satir yaz (&& ile bagla).
KISITLAR: Cloudflare ayarlarina ve diger gorevlere dokunma; silme yasagina uy; exit 0.
