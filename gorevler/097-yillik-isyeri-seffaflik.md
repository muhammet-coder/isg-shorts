# Gorev 097: Yillik isyeri tavani seffafligi (096'DAN ONCE yapilacak)

Karar (Muhammet): yillik farkli isyeri tavani DEGISMEZ: Starter 3, Professional 9, Enterprise/OSGB sinirsiz. Aylik 1/3/sinirsiz aynen kalir. Pro'da 10. isyerinde kullaniciya Enterprise'a gecmesi soylenir. Yedek al, ayri dal, testler gecmeden canliya alma, geri alma komutu. 090/094/095 testleri bozulmasin.
YAP:
1) Paket metni (fiyat/paket sayfasi, app icindeki Paketim, sozlesme/SSS varsa): "Starter yilda 3, Professional yilda 9 farkli isyeri; daha fazlasi icin Enterprise" acikca yazilsin. Eski ifadelerle celismesin.
2) Kullaniciya gorunen sayac: Paketim/ana ekranda "Bu yil kullanilan isyeri: X / 3 (veya 9)" ve kullanilan isyerlerinin listesi (unvan). Enterprise'ta sayac "sinirsiz".
3) Sinira gelince acik mesaj: "Yillik isyeri hakkiniz doldu. 10 ve uzeri firmaya hizmet icin Enterprise paketine gecin, iletisime gecin" (Pro icin; Starter icin Professional/Enterprise yonlendirmesi). Sunucu tarafi zorlama aynen kalsin; istemci mesaji sunucu kodlariyla uyumlu olsun.
4) Unvan normalizasyonu: buyuk/kucuk harf, Turkce karakter (I/i, ı/İ), bosluk, noktalama, A.S./AS/Anonim Sirketi, LTD/Ltd. Sti./Limited Sirketi gibi sirket turu ekleri farki yeni isyeri SAYILMASIN. Mevcut kayitlari geriye donuk birlestirerek sayma (veriyi silme, yalniz sayimda normalize et); sayilan isyeri sayisi duserse sorun degil.
5) Panelden (089) hesap bazinda istisna: "+N yillik isyeri hakki" gerekceli, loglu, silinemez kayit; mevcut +1 hak mekanizmasiyla tutarli.
6) Test + kontrol/097-sonuc.md + Telegram 5 satir ozet (&& ile bagla). Bitince gorev 096'ya gec (096 dosyasi hazir).
