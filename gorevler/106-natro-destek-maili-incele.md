# Gorev 106: Titan'a "Iletiniz kabul edilmedi" (Natro destek) cevabi geldi -> mail ajani incele

Olay (7 Aralik ~11:58 TRT): Muhammet'in Titan kutusuna Destek Departmani'ndan (Natro / Cizgi Telekomunikasyon A.S.) otomatik cevap geldi: "Sistemimizde kayitli olmayan bir e-posta adresinden destek talebi olusturdugunuzu goruyoruz; natro.com eposta destek sistemi yalnizca kayitli musteri adreslerinden gelen iletileri kabul eder." Muhammet bu saatte Natro'ya mail ATMADI. Muhtemelen mail ajani (~/isg-mail-ajan) bir firmanin listedeki adresi olarak Natro destek adresine gonderdi.
YAP (mail ajaninin akisini bozmadan, gonderim cron'una dokunma; once yedek):
1) Gonderilen/gonderilecek kayitlarda (isg-mail-ajan gonderim defteri, Titan Sent kopyalari) 7 Aralik 11:30-12:10 arasi gonderimleri listele; Natro'ya (natro.com / destek@ / ticket) giden maili ve hangi firma kaydindan geldigini bul. Muhammet'in kendi hesabinin Titan bulundugunu dikkate al.
2) Firma listesinde ve bekleyen kuyrukta natro.com, hosting/alan adi saglayici destek adresleri (natro, godaddy destek, turhost, radore destek vb.) ve genel olarak destek@/ticket@/support@/abuse@/noreply@/no-reply@/postmaster@ turu adresleri varsa gonderim listesinden CIKAR (silme yok, "atla" isaretle). Gonderimden once bu desenleri otomatik eleyen bir filtre ekle; bu bir test ile dogrulansin.
3) Ayni firmaya ikinci kez giden (hatirlatma) var mi, bu adrese hatirlatma kuyruga girmis mi kontrol et ve iptal et.
4) Cevap botuna dair: ajan bu otomatik cevabi "gercek firma cevabi" sanip bir sey yapmasin (otomatik cevap/bounce deseni "kabul edilmedi", "kayitli olmayan", "destek talebi" -> ilgisiz say); gerekirse tarama koduna ekle.
5) Rapor kontrol/106-sonuc.md + Telegram 4 satir ozet (&& ile bagla): hangi adres, neden listedeydi, ne yapildi. Yedek + geri alma komutu.

EK (7 Aralik 12:12): Telegram'a "Mail yaniti geldi" ile dusen kayit: Firma = Egeilker Kumas, gonderen destek@natro.com. Yani firma kaydindaki e-posta adresi destek@natro.com. Bu firmayi listeden "atla" isaretle (baska adresi varsa ona bak), ayni sekilde adres alan adi saglayicisi (hosting) destek hatti olan diger firma kayitlarini tara.
