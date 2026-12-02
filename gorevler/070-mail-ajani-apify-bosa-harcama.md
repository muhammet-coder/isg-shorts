# Gorev 070: Mail ajani bugun 0 mail gonderdi, Apify'dan veri cekip bosa dolar harcamasin

DURUM (02.12.2026 09:45 uyarisi): "bugun hic yeni mail gonderilmedi. Sebep: kosu tamamlandi ama gonderilecek firma yok ya da hepsi atlandi." Muhammet'in sikayeti: ajan Apify'dan veri cekiyor ama mail atmiyor, cekilen veri bosa gidiyor, dolar harcaniyor.

KURALLAR (Muhammet'in daha once verdigi, hepsi gecerli): sadece mail adresi olan ve dogrulanmis firmalar; web adresi olan; firma adi MUTLAKA var (yoksa mail gitmesin); ayni alan adi/firma tekrar yok; gecersiz/teslim edilemeyen adrese tekrar yok; gunluk yeni mail 15, hatirlatmalar bunun ustune; butce asma, ek odeme baslatma; gereksiz sonuc icin odeme yapilmasin.

YAP (sadece ~/isg-mail-ajan; baska akislara dokunma, calisan dosyalarin yedegini al, silme yok):
1) TESHIS: log.txt ve Apify calisma gecmisinde son 7 gunun her kosusunu cikar: kac sonuc cekildi, maliyeti, filtrelerde kac firma elendi (mail yok / firma adi yok / alan adi zaten gonderilmis / gecersiz / MX), kac tanesi gonderim kuyruguna girdi. Bos harcamanin tam sebebini bul (ornegin cekilen firmalarin cogu daha once gonderilmis oldugu icin ayni listeyi tekrar cekmek, firma adi/mail filtresinin cekimden SONRA uygulanmasi, her gun yeniden cekim).
2) DUZELT (mevcut kurallari degistirmeden, sadece cekim mantigi):
   a) Cekmeden ONCE kuyruga bak: bekleyen gonderilebilir firma sayisi yeterliyse (en az 3 gunluk, yani 45) Apify'i HIC calistirma.
   b) Cekerken Apify aktorunun kendi girdi filtrelerini kullan (sadece web sitesi olan, mumkunse sadece mail olan, hedef sektor/il) ve onceden gonderilmis/gecersiz alan adlarini haric tutma listesi ver; aktor desteklemiyorsa cekimi KUCUK partiyle yap.
   c) Once kucuk deneme partisi (en fazla 30 sonuc) cek, kurallardan gecen orani olc. Gecen oran %30'un altindaysa buyuk parti CEKME, cekimi durdur ve nedenini Telegram'a yaz (sabah bos yere tekrar denemesin, ayni gun ikinci cekim yok).
   d) Gunluk cekim ust siniri ve toplam butce ust siniri koy (kalan Apify bakiyesini her cekimden once oku, yetmiyorsa DUR). Odeme/yukseltme baslatma.
   e) Cekilen her sonucu elemeden once DEGIL, ayiklayip kaydet: kurallardan gecenler firmalar.csv'ye, elenenler sebebiyle birlikte elenenler.csv'ye (ayni firma bir daha cekilince tekrar ucret ve is olmasin).
3) Bugun (02.12) icin elde kullanilabilir firma varsa 15 yeni maili normal akisla gonder (kurallar ayni); yoksa gonderme, nedenini yaz.
4) Telegram'a sade Turkce tek mesaj: bos harcamanin sebebi, son 7 gunde yaklasik kac dolar bosa gitmis, bugun kac mail gitti/gidecek, kuyrukta kac firma var, bir sonraki cekim ne zaman olacak.
5) Sonucu ciktilar dalina kontrol/070-sonuc.md olarak yaz; push dogrulaninca Telegram'a bildir.
