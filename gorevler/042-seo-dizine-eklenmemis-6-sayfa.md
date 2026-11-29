# Gorev 042: Google'in "taranmis ama dizine eklenmemis" dedigi 6 sayfayi guclendir

Search Console'a gore su 6 sayfa taranmis ama dizine eklenmemis (dogrulama 22.11.2026'da basladi):
1. /talimatlar-ve-tabelalar/santiye-giris-ve-ziyaretci-kurallari
2. /talimatlar-ve-tabelalar/mutfak-ve-yemekhane-is-guvenligi-talimati
3. /rehber/gecici-gorevlendirme-gecici-is-iliskisi-isg
4. /rehber/is-kazasi-bildirimi-sure-ve-sorumluluk
5. /rehber/cephe-iskelesi-guvenligi-kurulum-kontrol-listesi
6. /rehber/risk-degerlendirmesi-nasil-yapilir

Yap (hepsini sen yap, bana sorma; mevzuat bilgisini kendin dogrula, 6331 Kanun maddesi ile Yonetmelik maddesini karistirma):
1. Her sayfayi ac, mevcut icerigi oku. Sayfalarin ozgun, en az 700 kelimelik, faydali icerigi olsun: kisa ozet, madde madde kontrol listesi, ilgili mevzuat atifi (dogrulanmis), 5-6 soru-cevap (SSS) bolumu, sayfa sonunda isg-pro.com cozumu (belge isteme, termin takibi, kurulum onayi). Mevcut dogru icerigi silme, genislet. Indirilebilir belge varsa isg-pro.com filigranli kalsin, ucretsiz yeni belge ekleme.
2. Ic baglanti: ana sayfadan ve /rehber ile /talimatlar-ve-tabelalar liste sayfalarindan bu 6 sayfaya acik baglanti; her sayfadan en az 3 ilgili sayfaya ve ana sayfaya baglanti ver. Baglanti metni aciklayici olsun ("buraya tikla" yok).
3. Her sayfada benzersiz title (60 karakter alti), meta description (155 alti), tek h1, canonical (https://isg-pro.com/... , www'suz) kontrol et.
4. sitemap.xml bu 6 sayfayi iceriyor mu, lastmod bugunun tarihi mi kontrol et; yoksa ekle. robots.txt bu sayfalari engelliyor mu kontrol et.
5. www.isg-pro.com (http ve https) adreslerinin 301 ile https://isg-pro.com'a yonlendigini kontrol et (curl -sI). Yonlendirme yoksa mumkunse ekle, yapilamiyorsa Telegram'da belirt.
6. Degisiklikleri yayinla (mevcut site dagitim yontemin neyse), sonra 6 adresi curl ile ac, 200 dondugunu ve yeni iceriklerin geldigini dogrula.
7. Git islemlerinde -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com kullan. ILAN_ANAHTARI veya baska anahtari yazdirma/commit etme.
8. Bitince Telegram'a 6 satir (sayfa basina: yeni kelime sayisi, eklenen ic baglanti sayisi, durum) ve www yonlendirme sonucunu yaz. Bu mesaji SADECE yayin dogrulandiktan sonra gonder (&& ile bagla). Hata olursa exit 1.
