# Gorev 133: isg-pro.com 503 (haberler arsivi) teshisi, SADECE OKU + RAPOR

DURUM: 13 Aralik 2026 ~09:20 TR'de "Haberler arsivi HATA: HTTP Error 503: Service Unavailable" uyarisi geldi (bulten ajani/arsiv okuma adimi isg-pro.com/haberler sayfasini okuyamadi). 11 Aralik 14:35-15:25 TR arasi ECONNABORTED kesintisi yasanmisti (gorev 128: site Radore'de, Hetzner makinesi yalniz ajanin yeri; Radore'ye erisim yok). 503 = sunucu o an cevap veremiyor/asiri yuklu/yeniden basliyor olabilir.

MUHAMMET ONAYI: "Onay" (teshis gorevi). Yalniz olcum ve rapor; hicbir duzeltme, yeniden baslatma, silme, push (kontrol/133-sonuc.md haric) YOK.

ADIM 1 - DISARIDAN OLCUM (Hetzner makinesinden):
- `curl -s -o /dev/null -w "%{http_code} %{time_total}s\n" https://isg-pro.com/haberler`, `https://isg-pro.com/`, `https://isg-pro.com/haberler/2026-12-12-amasra-tutuklu-sayisi-bes-sakarya-elektrik-corum-alaca-dusme-isg2-sinavi` ve `/istatistik` benzeri bir sayfa: 5'er kez, 30 sn arayla. Hangi sayfa 503 veriyor, hangisi 200? Yanit basliklari (`curl -sI`): server, cf-ray, retry-after, cache durumu.
- Yanit govdesi 503 ise ilk 300 karakteri yaz (Cloudflare mi, nginx mi, uygulama mi?). Anahtar/token varsa YAZDIRMA.
- Eski kontrol botu veya arsiv okuma betigi hangi URL'yi hangi zaman asimiyla cagiriyor? Betigi bul, HTTP 503'u nerede yakaladigini, kac kez denedigini ve hata sonrasi ne yaptigini yaz (kod DEGISTIRME).
- Arsiv okumasi tekrar denendiginde calisiyor mu? Salt-okunur sekilde ayni istegi bir kez at.

ADIM 2 - ZAMAN CIZGISI:
- Ajan makinesindeki bulten/arsiv/kontrol betiklerinin loglarinda isg-pro.com'a 11-13 Aralik arasinda 5xx/zaman asimi alan tum kayitlari (saat, URL, kod) listele. Kesinti 11 Aralik'taki ile ayni mi, yeni mi? Gecici mi, suruyor mu?
- Ayni saatlerde ajan makinesinde ve ag tarafinda sorun var mi (disk %, bellek, DNS cozumleme suresi: `dig isg-pro.com`, `traceroute`/`mtr` ozeti)? Hetzner tarafi sorunsuzsa "sorun site sunucusunda (Radore) veya Cloudflare'da" diye yaz.

SINIRLAR: Site kodunu, Radore sunucusunu, DNS/SSL/Cloudflare ayarlarini, cron saatlerini, kontrol botunun ayarini DEGISTIRME. Siteyi yeniden baslatmaya calisma (erisimin yok). Hicbir dosya silinmez.

SONUC: `ciktilar` dalina `kontrol/133-sonuc.md` (git -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com; force yok). Icerik: olcum tablosu (sayfa, kod, sure), 503 govdesi, zaman cizgisi, sebep (kesin/muhtemel; tahmini kesin gibi yazma), Muhammet icin onerilen sonraki adim (Radore'de ne yapmasi gerekir; telefondan dokunarak yapilabilecek sekilde, kod yazdirmadan). Telegram'a kisa ozet gonder (&& ile bagla, anahtar yazdirma).
