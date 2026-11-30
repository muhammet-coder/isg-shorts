# Gorev 063: Patron Paneli'nde abone/deneme musterisini pasife alma ve silme

Not: isg-pro.com Radore'da; yayin yolu icin 061/062 ciktilarina bak (ciktilar dali cloudflare/yayin-yolu.md). Siteyi bozma: once kopyada dene, sonra yayinla, ana sayfalarin 200 dondugunu dogrula. Soru sorma.

Sorun: Patron Paneli'nde abonelerin (deneme ve odemeli firmalar) listesinde silme butonu yok, liste kalabalik/karisik. Muhammet'in istegi: silinebilsin veya pasife alinip ekranda gosterilmesin.

Yapilacak:
1. Her abone satirina "Pasife al" butonu (tek dokunus, onay penceresiyle: "ONATIR MUHENDISLIK pasife alinsin mi?"). Pasif abone: varsayilan listede GORUNMEZ; verileri, belgeleri ve hesabi korunur (soft delete, geri alinabilir). Pasife alinan abone icin bildirimler (062'deki deneme hatirlatmalari dahil) durur. Pasife alma, musterinin giris yapmasini ENGELLEMESIN mi? Karar: engellemesin, sadece panelde gizlensin; ayri bir "Hesabi askiya al" secenegi ekleme.
2. Listenin ustunde filtre: Aktif (varsayilan) / Pasif / Tumu. Pasif listede her satirda "Geri al" (aktife donustur) butonu. Gizlenen sayisini kucuk yaz: "3 pasif abone gizli".
3. KALICI silme: sadece Pasif listede, "Kalici sil" butonu; iki adimli onay (firma adini yazdirarak onaylatma). Silmeden once o aboneye ait kayitlarin ozetini goster (belge/calisan/termin sayisi) ve "geri alinamaz" uyar. Kalici silme yalnizca Patron (platform sahibi) yapabilsin. Silinen abonenin kayitlari veritabanindan kaldirilir; yedekten onceki durum etkilenmez. Silme islemini kisa bir denetim kaydina yaz (kim, ne zaman, hangi firma kimligi; kisisel veri yazma).
4. Test: panelde bir TEST aboneyi (gercek musteri DEGIL; kendin olustur) pasife al, filtrede gor, geri al, kalici sil; gercek abonelere (ONATIR dahil) dokunma.
5. Sonuc ve once/sonra ekran gorunumunu ciktilar dali seo/063-sonuc.md dosyasina yaz. Git icin -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com. Anahtar yazdirma.
6. Bitince Telegram'a kisa ozet (butonlar acik, test sonucu). Mesaji SADECE dosyalar push edilip dogrulandiktan sonra gonder (&& ile bagla), hata olursa exit 1.
