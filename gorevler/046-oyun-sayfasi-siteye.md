# Gorev 046: "Santiyede Tehlikeyi Bul" oyununu isg-pro.com'a oynanabilir sayfa olarak koy

Oyun dosyasi hazir ve tek parca (HTML+JS+SVG, harici bagimlilik yok): `gorevler/ref/oyun/santiyede-tehlikeyi-bul.html`. Dosyanin icerigini DEGISTIRME (oyunu baska bir sohbette yapildi, kullanici onayladi). Sadece siteye yerlestir.

Yap (hepsini sen yap, bana sorma):
1. Oyun dosyasini sitede ayri bir statik dosya olarak yayinla: /oyun/santiyede-tehlikeyi-bul.html (iframe'in kaynagi).
2. Sitede /oyun sayfasi (sitenin mevcut sayfa sablonuyla): h1 "Şantiyede Tehlikeyi Bul - Ücretsiz İSG Oyunu", altinda oyun iframe'i (genislik %100, en fazla 520 px, yukseklik 760 px, telefonda ve tabletten rahat oynanir, `allow` ile sesi izin ver, loading=lazy degil), oyunun altinda tam ekran/yeni sekmede ac baglantisi.
3. Sayfa metni (oyunun altinda, ozgun, en az 500 kelime): oyunun ne oldugu; 4 bolum (Genel Şantiye, Yüksekte Çalışma, Kazı Çalışmaları, Elektrik) ve her bolumde hangi tehlikelerin arandigi (oyundaki hatalari ozetle); nasil oynanir (75 saniye, yanlis dokunus -5 sn, art arda dogru bonus, ipucu); 5-6 SSS ("Oyun ücretsiz mi?", "Telefondan oynanır mı?", "İSG eğitimi yerine geçer mi?" -> hayir, farkindalik icindir; mevzuat bilgisi icin isg-pro.com rehberleri; "Ne kadar sürer?"...). Sayfa sonunda isg-pro.com cozumu: belge isteme, termin takibi, kurulum onayi, ve ilgili rehber sayfalarina ic baglanti (iskele, risk degerlendirmesi, elektrik ile ilgili rehberler varsa).
4. Mevzuat cumleleri: oyunun kendi metinlerinde olan mevzuat bilgileri aynen kalir. Sayfa metnine ekleyeceğin her mevzuat atfini (Kanun/Yonetmelik maddesi) resmi metinden dogrula, dogrulayamadigini yazma. "Is makinesine 25 metre" kuralini yaziyorsan su bicimde yaz: "İş makinesinin yirmi beş metre yakınına girilmez."
5. SEO: benzersiz title (60 karakter alti, "Şantiyede Tehlikeyi Bul | İSG Oyunu - İSG-PRO"), meta description (155 alti), canonical https://isg-pro.com/oyun, VideoGame veya WebApplication JSON-LD (name, description, applicationCategory: Game/EducationalApplication, operatingSystem: Any, offers fiyat 0), Open Graph basligi/aciklamasi. Sitemap'e /oyun ekle, ana sayfadan ve ust menuden "Oyun" baglantisi koy, /rehber sayfasindan da bagla.
6. Oyunun icindeki "Deneme sürümü 4 · isg-pro.com" yazisina dokunma.
7. Yayinla; /oyun ve /oyun/santiyede-tehlikeyi-bul.html adreslerini curl ile ac, 200 ve icerigi dogrula. Mobil goruntu: sayfada yatay kaydirma olmadigini kontrol et (headless tarayici varsa ekran goruntusu al).
8. Git: -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com. Anahtarlari yazdirma/commit etme.
9. Telegram'a: /oyun adresi, kontrol sonuclari (200, iframe calisiyor mu, mobil). Mesaji SADECE yayin dogrulandiktan sonra gonder (&& ile bagla). Hata olursa exit 1.
