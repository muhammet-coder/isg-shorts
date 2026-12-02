# Gorev 073: Apify cekimi sadece web adresi olan ve mail alinabilecek firmalar (070/072'nin devami)

Muhammet (02.12): "Web adresi olan, mail alabilecegi adresleri cekesin." Kurallar 070'teki gibi; bu gorev yalniz cekimde BOSA giden parayi azaltir. Mail kurallarina, limitlere, gonderim mantigina dokunma. Calisan dosyanin yedegini al.

YAP (~/isg-mail-ajan/apify_otomasyon.py):
1) Maps aktorunden gelen sonuclarda ONCE ucretsiz eleme (Contact Details Scraper'a, yani ucretli adima gondermeden): web sitesi alani bos olanlar; sitesi sosyal medya/rehber/pazaryeri adresi olanlar (facebook, instagram, linkedin, youtube, sahibinden, google, rehber/dizin siteleri vb.); alan adi firmalar.csv, durum.csv veya elenenler.csv'de zaten olanlar; kapali isletmeler; firma adi bos olanlar. Elenenleri sebebiyle elenenler.csv'ye yaz.
2) Sadece geriye kalan sitelerde Contact Details Scraper'i calistir (ayni sitede tekrar calistirma, alan adi basina bir kez). Sonuctan mail alinabilenleri (format + MX gecerli, genel info@/iletisim@ tercih) firmalar.csv'ye ekle; mail cikmayanlari elenenler.csv'ye "mail bulunamadi" diye yaz ki bir daha ucret odenmesin.
3) Maps aktorunde mevcut filtre (withWebsite) acik kalsin; aktor mail zenginlestirme/yalniz mail olanlari getirme secenegi sunuyorsa (ucretini fiyat sayfasindan kontrol et, bugunku maliyetten pahaliysa KULLANMA) en ucuz dogru secenegi sec.
4) 070'teki 30'luk deneme partisi, %30 esigi, gunluk 1 $ / toplam 5 $ siniri aynen kalsin. Denemede "mail cikan oran" ile "Maps maliyeti + Contact maliyeti / eklenen firma" ayrica olculsun.
5) Telegram'a tek mesaj: ne degisti, beklenen verim (firma basina maliyet). Sonucu ciktilar dalina kontrol/073-sonuc.md yaz (anahtar/deger yazma).
