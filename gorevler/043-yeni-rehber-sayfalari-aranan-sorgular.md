# Gorev 043: Google'da aranan sorgulara gore 2 yeni rehber sayfasi

Search Console (son 3 ay): 52 tiklama, yaklasik 1.010 gosterim, ort. konum 9,7. Aranan ama sitemizde karsiligi olmayan/zayif sorgular: "isg egitimi yenileme suresi" (8 gosterim), "isg korkuluk yuksekligi" (6 gosterim). Ayrica "isg forum", "forum isg" (toplam ~84 gosterim) aranmis; sitede forum/soru-cevap bolumu var mi kontrol et, yoksa Telegram'da yaz (yeni bolum acma, sadece bildir).

Yap (bana sormadan; mevzuati resmi metinden KENDIN dogrula, Kanun/Yonetmelik maddesini karistirma, dogrulayamadigini yazma):
1. /rehber altinda iki yeni sayfa: (a) "Is sagligi ve guvenligi egitimi yenileme suresi" (Calisanlarin Is Sagligi ve Guvenligi Egitimlerinin Usul ve Esaslari Hakkinda Yonetmelik: tehlike sinifina gore yenileme araligi, ilk egitim, isyeri degisikligi, is kazasi sonrasi durumlar); (b) "Korkuluk yuksekligi ve yuksekte calisma" (Yapi Islerinde Is Sagligi ve Guvenligi Yonetmeligi ve ilgili standartlar: guvenlik korkuluklari, yukseklik/ara korkuluk/topuk tahtasi olculeri; resmi metinden dogrula).
2. Her sayfa en az 800 kelime: kisa ozet, tablo veya madde madde kontrol listesi, dogrulanmis mevzuat atfi, 5-6 SSS, sayfa sonunda isg-pro.com cozumu (belge isteme, termin takibi, kurulum onayi). Benzersiz title (60 karakter alti), meta description (155 alti), tek h1, canonical https://isg-pro.com/... (www'suz). Aranan ifadeler ("egitim yenileme suresi", "korkuluk yuksekligi") baslikta ve ilk paragrafta gecsin.
3. Sitemap'e ekle, /rehber liste sayfasindan ve ana sayfadan ic baglanti ver, ilgili mevcut rehberlerden de baglan. Ucretsiz indirilebilir belge ekleme.
4. Yayinla, 2 adresi curl ile ac, 200 ve yeni icerigi dogrula.
5. Git: -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com. Anahtarlari yazdirma.
6. Bitince Telegram'a: iki sayfanin adresi, kelime sayisi, dogruladigin mevzuat maddeleri, dogrulayamadiklarin, forum durumu. Mesaji SADECE yayin dogrulandiktan sonra gonder (&& ile bagla). Hata olursa exit 1.
