# Gorev 087: Son kayit olan / son deneme kullanicilarinin site ve uygulamada ne yaptigini cikar (salt okuma)

Muhammet kendi urununun kullanicilarini inceliyor (ticari analiz). SADECE OKU; hicbir veriyi degistirme/silme, kullaniciya e-posta/mesaj gonderme, parola/token/anahtar yazdirma.
YAP:
1) Uretim veritabanindan (isg-pro-app, Radore VDS; db.js tablolari: firmalar, kullanicilar, log/iz kayitlari = logla/izKayitlari, lisans bilgisi) en son kayit olan 5 firmayi bul: kayit zamani, firma unvani, lisans_durum/bitis, paket, kullanici e-postasi (tam yazma: ilk 2 harf + alan adi, ornek mu***@gmail.com), telefon son 4 hane.
2) Her biri icin loglardan kronolojik ozet: giris sayisi ve son giris zamani, hangi modullere girdi (risk, acil durum, PKD, denetim, kaza, DOF vb.), kac belge/cikti uretti ve hangi turde, "Ornek Santiye Yukle" kullandi mi, kayitli belge/veri sayisi, hata/RET kayitlari, hesap acarken IP (ulke/sehir yaklasik) ve cihaz/tarayici (User-Agent), baska firmaya gecis/ikinci firma acma. Loglanmayan seyleri (ekranda gezdi mi gibi) "kayit yok" diye belirt, tahmin yazma.
3) Su an acik/son 24 saatte aktif olan oturum var mi, son 24 saat ve son 7 gundeki toplam yeni kayit ve belge ureten kullanici sayisi.
4) Uyari: ayni kisi/IP/e-posta ile birden cok deneme acilmis mi (esleme), bot/suistimal supheli kayit var mi.
5) Sonucu ciktilar dalina kontrol/087-sonuc.md olarak yaz (kisisel veri minimum: maskeli e-posta/telefon) ve Telegram'a 6-8 satirlik ozet gonder (&& ile bagla; anahtar yazdirma).

ONCELIK (23:20): Muhammet'in asil sorusu su an AKTIF olan TEK kullanici (son 24 saatte oturumu/hareketi olan hesap; birden cok varsa en son hareketi olan). Once ONU ayri baslikla, dakika dakika kronolojiyle ver: giris saati, girdigi sayfa/modul sirasi, urettigi her belge (tur, saat), kullandigi ozellikler, hatalar, son hareketi, hala cevrimici mi. Sonra 1-5 maddelerinin geri kalani (son 5 firma) kisaca. Kimlik maskeli kalsin (ayni kullaniciyi Muhammet tanir: firma unvani TAM, e-posta maskeli).

NOT (23:21): Muhammet'in kendi hesabi/test hesaplari (muhammetcelikel@gmail.com ve onun kullandigi firma/demo hesaplari, Sifre123! demo seed hesaplari) GERCEK KULLANICI DEGILDIR; "aktif kullanici" aramasinda ve sayilarda bunlari dislayip ayri satirda "Muhammet/test hesaplari" diye goster. Aktif gercek kullanici yoksa bunu acikca yaz.
