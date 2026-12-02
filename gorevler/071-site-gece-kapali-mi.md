# Gorev 071: isg-pro.com 02.12 gece gercekten kapali miydi? (069'u duzelt)

DURUM: Sitekontrol botu 02.12 01:41'de "Guncelleme sorunu", 09:44 (TR) "isg-pro.com tekrar acildi" mesajlarini gonderdi. Gorev 069'da "site hic kapanmadi" sonucuna vardik; bu yalniz Helsinki'deki durum kaydina (olaylar.log: site=200, 22:45-06:35 UTC hep OK, 06:35 ve 07:05'te ping=FAIL) dayaniyordu. "Tekrar acildi" mesaji kesinlikle bir kapaliligi gordugunu gosteriyor. Yani 069 sonucu yanlis olabilir.

YAP (salt okuma; kod/akis/veri degistirme):
1) "isg-pro.com tekrar acildi" ve "Guncelleme sorunu" mesajlarini hangi akis/betik gonderiyor? (n8n akis adi, kontrol mantigi, nereden/hangi adresten bakiyor, kac ardisik hatada "kapali" sayiyor.)
2) Zamanlari bul: kapali sayildigi an, geri acildigi an, sure. n8n calisma gecmisinde 02.12 22:30 UTC (01.12) ile 06:50 UTC arasi hatali calismalarin hata metni (zaman asimi, 5xx, DNS, SSL, Cloudflare hatasi, SSH?).
3) Ziyaretci acisindan gercekten kapali miydi? Cloudflare analitigi/olay gunlugu (kod: 52x/5xx orani), Caddy erisim/hata satirlari, Radore tarafinda kesinti/bakim kaydi, saat 06:35 ve 07:05 UTC'deki ping=FAIL ile iliski.
4) Kesin sebebi ve tekrar riskini yaz. Kalici ve guvenle geri alinabilir bir cozum varsa (ornek: bakilan adres/zaman asimi esigi, yanlis alarm) uygula, yoksa sadece raporla; siteye ve veriye dokunma.
5) Sonucu ciktilar dalina kontrol/071-sonuc.md yaz (069'un neden eksik kaldigini da belirt); push dogrulaninca Telegram'a sade Turkce tek mesaj gonder: kapali kaldi mi, ne kadar, sebebi, ne yapildi.

6) EK (02.12 11:30): Kontrol sistemi uyariyi verdi ama kimse mudahale etmedi; ajan uyariyi gormuyor, Muhammet'e kaliyor. Bunu kapat: Sitekontrol "Guncelleme sorunu" / "site kapali" durumunda KENDILIGINDEN calisan bir otomatik mudahale kur:
   a) Uyari tetiklenince ajan once teshis yapsin (site disaridan acik mi, sunucuda calisan surum, Caddy/servis durumu, son commit, Cloudflare durumu).
   b) Bilinen guvenli cozumleri kendisi uygulasin (servisi yeniden baslatma, takili guncellemeyi tekrar deneme, son calisan surume geri donme), her adimdan sonra siteyi tekrar dogrulasin.
   c) 3 denemede duzelmezse dursun ve Telegram'a "ne oldu, ne denedim, ne gerekli" tek mesaj yazsin. Gece de calissin. Veriyi silme, odeme/yukseltme yok.
   d) Sonuca "Otomatik mudahale kuruldu" olarak ekle, nasil calistigini 3 satirla yaz.
