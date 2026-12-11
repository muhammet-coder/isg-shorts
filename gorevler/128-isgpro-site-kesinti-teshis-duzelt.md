# Gorev 128: isg-pro.com aralikli kesintisi: teshis + guvenli duzeltme

DURUM: Sitekontrol botu 11 Aralik 2026'da isg-pro.com icin "ACILMIYOR (hata kodu: ECONNABORTED)" uyarisi verdi: 14:39'da dustu, 15:24'te kendiliginden geri geldi (~45 dk). 15:50 civarinda ayni uyari TEKRAR geldi (Muhammet'e gore "birkac kez oldu"). ECONNABORTED = bot baglanirken zaman asimi: sunucu cok yavas/mesgul, web sunucusu takilmis ya da ag kopmasi olabilir. Bugun gorev/commit yok, son site guncellemesi 10 Aralik 19:21.

MUHAMMET ONAYI: "ajan sor ve ogren, ne yapilmasi gerekiyorsa yap." Yani teshis + GUVENLI duzeltme serbest. Sinirlar asagida.

ADIM 1 - TESHIS (sadece oku):
- uptime, load average, `free -m`, `df -h` (ozellikle / ve veri disklerini), `df -i`, `dmesg -T | tail -50` (OOM killer, disk hatasi), son yeniden baslatma zamani (`last reboot`, `uptime -s`).
- Web sunucusu (nginx/caddy/node/gunicorn neyse) durumu: `systemctl status`, son restart/crash, `journalctl -u <servis> --since "2026-12-11 13:30"`; erisim ve hata loglarinda 14:30-15:30 ve 15:40'tan sonrasi: 499/502/503/504, "upstream timed out", baglanti sayisi, tek IP'den asiri istek (bot/tarama), cok yavas istekler.
- O saatlerde calisan cron/systemd timer isleri: `crontab -l` (root ve kullanicilar), `systemctl list-timers`, mail ajani (isg-mail-ajan), Apify otomasyonu (04:30), site kontrol/yedek/derleme betikleri; loglarina bak, saat 14:30-15:30 ve 15:40-16:00'ta CPU/bellek yiyen bir sey var mi (`ps aux --sort=-%mem | head`, `ps aux --sort=-%cpu | head`; gecmis icin sar/atop kaydi varsa).
- Sitenin kendi icinden cevap suresi: `curl -o /dev/null -s -w "%{http_code} %{time_total}\n" http://localhost` ve https://isg-pro.com (3 kez).
- Hetzner: sunucu tipi/RAM/disk bilgisi (`/proc/meminfo`, `lscpu`). Hetzner panelinde olay/bakim bildirimi varsa (erisimin varsa) yaz.

ADIM 2 - GUVENLI DUZELTME (yalniz teshis bir sebep gosterirse):
Serbest:
- Takilmis/cok bellek yiyen SITE servisini yeniden baslat (`systemctl restart <servis>`); once `nginx -t` / yapilandirma testi.
- Log dosyalarini `logrotate` ile dondur veya 30 gunden eski buyuk loglari SIKISTIR (silme degil). Disk >%85 doluysa gecici/cache klasorlerini temizle (apt/pip/npm cache, /tmp'de 7 gunden eski dosya). KULLANICI VERISI, `firmalar.csv`, mail kayitlari, `ciktilar`/`gorevler` dalindaki hicbir sey, `isg-mail-ajan` verisi, yedekler SILINMEZ.
- Swap yoksa ve bellek dar ise 2 GB swap dosyasi ekleme (fstab'a yazmadan once yedek al).
- Sitenin cok yavas yanit veren bir sayfasi/veri dosyasi sebep ise sebebi bul, ayni sayfayi yedeklenmis haline donduremiyorsan SADECE rapor et.
- Kontrol botunun zaman asimi cok kisaysa (ornegin 10 sn) ve site normalse bunu rapor et; bot ayarini DEGISTIRME.
YASAK (yapma, sadece oner):
- Sunucu tipini buyutme/degistirme, yeni sunucu/ek servis/odemeli abonelik acma, Hetzner faturasi etkileyen bir sey.
- Alan adi, DNS, SSL sertifikasi, Cloudflare/Hetzner guvenlik duvari ayarlarini degistirme (sadece raporla).
- Mail ajaninin gunluk limitlerini, Apify butcesini, cron saatlerini degistirme. Bir zamanlanmis is sebep gorunuyorsa o isi DURDURMA; hangi isin, hangi saatte, ne kadar kaynak yedigini yaz ve onerini sun.
- Site kodunu/icerigini degistirme, yeni surum yayinlama, git push (ciktilar `kontrol/128-sonuc.md` disinda).

ADIM 3 - DOGRULA:
- Duzeltme yaptiysan 5 dk arayla 3 kez `curl` ile cevap suresi olc, ve Telegram'a "isg-pro.com kesinti: sebep + yapilan" yaz. Yapmadiysan neden yapmadigini yaz.
- Kesintinin sebebi KESIN degilse "muhtemel sebep" olarak yaz, tahmini kesin gibi sunma. Tekrar olursa ne bakilacagini oneri olarak yaz.

SONUC: `ciktilar` dalina `kontrol/128-sonuc.md` (git -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com; force yok). Icerik: bulgular (saat, log satiri, kaynak), sebep (kesin/muhtemel), YAPILAN her degisiklik (komut + once/sonra), yapilmayanlar, onerilen sonraki adim (varsa maliyetli olanlar dahil). Telegram'a kisa ozet gonder (&& ile bagla, anahtar yazdirma).
