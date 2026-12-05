# Gorev 084 (ACIL): isg-pro.com 5 Aralik 02:14 "ACILMIYOR" alarmi - durum, neden, duzeltme

Sitekontrol botu 5 Aralik 02:14'te "isg-pro.com ACILMIYOR" yazdi; ekran goruntusunde ondan sonra "tekrar acildi" mesaji YOK (saat 09:43'te hala yok). Son site guncellemesi 5 Aralik 00:09 (b7625fe, gorev 083 PWA).
YAP (once simdi durumu kontrol et):
1) Sunucudan ve disaridan isg-pro.com, /app, /haberler HTTP kodu ve sure. Acik mi? Cloudflare mi sunucu mu cevap vermiyor (origin dogrudan, docker ps, container loglari, disk/RAM, nginx/caddy)?
2) Kapaliysa HEMEN ayaga kaldir (container restart; gerekirse compose up). Sebep 083 ise (b7625fe) `git revert b7625fe` ile geri al ve deploy et; once yedek. 083 ile ilgisizse dokunma.
3) Kesinti zamanini bul: ne zaman basladi, ne zaman bitti (loglar, UptimeRobot geciktiyse sunucu loglari, Sitekontrol botunun kendi kaydi). Ayni alarm 2 Aralik 01:41 "Guncelleme sorunu" ve 09:44 "tekrar acildi" ile gecmiste de oldu: bu bir kalip mi (gece guncelleme/deploy sirasinda kapaniyor mu)? Cron/deploy saatleri, docker yeniden olusturma, bellek yetersizligi (OOM) kontrol et.
4) Sitekontrol botu kapanma bitince "tekrar acildi" yazmiyorsa nedenini bul ve duzelt (kapanis bildirimi eksik olabilir).
5) Sonucu ciktilar kontrol/084-sonuc.md'ye yaz (kesinti suresi, neden, yapilan duzeltme, tekrarini onlemek icin oneri) ve Telegram'a 3 satirdan uzun olmayan ozet yaz (&& ile bagla). Siteye gorunum degisikligi yapma.
