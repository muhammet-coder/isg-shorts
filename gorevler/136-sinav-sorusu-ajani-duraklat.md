# Gorev 136: Sinav Sorusu Ajanini DURAKLAT (silme yok)

Muhammet (13 Aralik 14:35 TR): "sinav bitti, ajana artik sinav sorusu urettirmeyelim, diger sinav yaklasinca yaptirmaya baslariz"; "ikisi de dursun (LinkedIn ve Shorts), ben yeniden baslasin dedigimde baslar tekrar". Metin ona gosterildi. Yani bugunden sonra gunluk soru uretimi, LinkedIn 14:30 sorusu ve bunlara bagli Shorts kaynagi uretimi DURUR; yeniden baslatma kolay olmali.

1) Once crontab -l (root ve ajan kullanicisi) ciktisini yedekle (crontab.yedek-136).
2) Yalniz sinav sorusu uretimiyle ilgili cron satirlarini (gunluk 5 soru seti, LinkedIn 14:30 sorusu ve bunlara bagli Shorts kaynagi uretimi) satir basina "#DURAKLATILDI-136 " koyarak devre disi birak. SILME. Bulten, haber arsivi, mail ajani, Apify, site nobetcisi, yedek ve diger cron islerine DOKUNMA.
3) Soru deposuna (sorular/depo.jsonl), konu-dengesi.md'ye, kaynaklar/ klasorune, betiklere ve CLAUDE.md'deki soru kurallarina dokunma; hicbir veri silinmez.
4) Zaten uretilmis ve sirada bekleyen LinkedIn/Shorts kaydi varsa listele, YAYINDAN CIKARMA, sadece raporla.
5) Dogrulama: crontab -l ile yalniz soru satirlarinin kapandigini goster; kalan isler aynen duruyor mu kontrol et.
6) Geri alma: tek komut yaz ("#DURAKLATILDI-136 " onekini kaldir) ve rapora koy; ayrica /home/ajan/isgpro/ICINDE-SORU-AJANI-DURDU.txt gibi kucuk bir not dosyasina neden/ne zaman/nasil acilir yaz.
7) Sonuc: ciktilar dalina kontrol/136-sonuc.md (git -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com; force yok); Telegram'a kisa ozet (&& ile bagla, anahtar yazdirma).
