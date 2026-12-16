# Gorev 153: Ilan beslemesi tekrar tekrar "ilan beslemesi hata: HTTPError" veriyor

Muhammet onayladi (16 Aralik 12:28 TR). 16 Aralik sabahindan beri Telegram'a arka arkaya "ilan beslemesi hata: HTTPError" geliyor; ayrica "Haberler arsivi HATA: YouTube RSS 3 kosudur 503 veriyor" (gorev 135 uyarisi).

1) ~/ilan-besleme/besle.py ve log'undan hatanin HTTP kodunu, URL'sini (sadece yol) ve hangi update'lerde oldugunu bul. ILAN_ANAHTARI, bot token vb. degerleri ASLA yazdirma/loglama/commit etme.
2) Sebep Cloudflare engeli (403/1010 vb.) ise gorev 112'deki duzeltmenin (User-Agent/basliklar) bozulup bozulmadigina bak ve geri getir. Ilan olmayan (serbest metin, video, dosya, ajan ciktisi) mesajlar siteye gonderiliyorsa bunlari siteye gondermeden sessizce atla. Endpoint baska bir hata veriyorsa (4xx/5xx) kodu ve kisa nedeni rapora yaz; siteyi (isg-pro-app/Radore) degistirme.
3) Uyari gurultusu: ayni hata tekrar ederse Telegram'a her kosuda degil, ayni hata icin gunde en fazla 1 ozet mesaj gitsin (sayisi ile). Ayni kural haberler arsivi "YouTube RSS 503" uyarisi icin de uygulansin (kural 135'teki 3 kosu esigi korunur, sadece tekrar mesaji gunde 1'e iner).
4) Degisiklikten once yedek al (.yedek-153). Hicbir dosya silinmez. Diger gorevlere, yayin cron'una (144/151), bulten islerine dokunma.
5) Test: gercek ilan eklemeden, zararsiz bir istekle endpoint'in uygulama yaniti verdigini (Cloudflare engeli olmadigini) dogrula; bir sonraki cron kosusunda hata mesaji gelmedigini kontrol et.
6) Sonucu ciktilar dalina kontrol/153-sonuc.md olarak yaz (neden, kod, yapilan degisiklik, test) ve Telegram'a kisa ozet gonder (&& ile bagla; git -c user.name=isgpro-ajan; force yok).
