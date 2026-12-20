# Gorev 176: Haber sayfalarinda VideoObject "uploadDate" duzeltmesi (Search Console uyarisi)

Onay: Muhammet 20.12.2026 11:09 "Gonder".

## Sorun (Google Search Console, Videolar yapilandirilmis verisi, kritik degil)
- "uploadDate datetime ozelliginde zaman dilimi eksik"
- "uploadDate icin gecersiz datetime degeri"
Bilinen ornekler (repo kopyasinda): 2026-11-23-gungoren-temel-kazisi-karakopru-insaat ve 2026-11-24-akdagmadeni-yol-santiyesi-inegol-mobilya sayfalarinda "uploadDate": "2026-11-24" (yalniz gun). Ikinci sorun buyuk ihtimalle videosu henuz eslenmemis bir sayfada bos/bozuk uploadDate.

## Yapilacak
1. Canli sitedeki TUM /haberler/ sayfalarinin JSON-LD (VideoObject) blogunu tara; her sayfa icin uploadDate degerini listele.
2. Dogru bicim: ISO 8601 tam tarih-saat + saat dilimi, ornek `2026-12-19T19:50:00+03:00`. Deger, YouTube videosunun gercek yayin zamani (YouTube Data API, gorev 173'teki mevcut OAuth; videos.list yerine playlistItems/contentDetails.videoPublishedAt yeterli) Europe/Istanbul'a cevrilerek yazilsin.
3. Videosu henuz baglanmamis sayfada VideoObject blogu HIC OLMASIN (bos/varsayilan tarih yazma). Video eslenince blok eklensin.
4. Sayfalari ureten betigi (haber.py yayinla / video esleme) bu kurala gore duzelt ki yeni sayfalarda tekrar etmesin. Diger JSON-LD alanlarina (name, description, thumbnailUrl, embedUrl, contentUrl) dokunma; yalniz eksik zorunlu alan varsa raporla.
5. isg-pro-app reposundaki src/haberler kopyalari canli ile ayni yontemle guncelleniyorsa ayni duzeltmeyi oraya da yansit (canli yayin dali seo-guncelleme-v88'e ITME; yalnizca raporla hangi dosyalar degisti).
6. Dogrulama: her degisen sayfada JSON gecerli mi (python json.loads), uploadDate regex `^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$` tutuyor mu; sayfalar 200 donuyor mu.

## Kurallar
- Haber metinlerine dokunma. Degisen her dosyanin yedegini al (`.yedek-176`). Silme yok, force push yok.
- Yayin cron'una, tg-okuyucuya, diger islere dokunma.
- Rapor: `kontrol/176-sonuc.md` (ciktilar dali): taranan sayfa sayisi, duzeltilen sayfalar (eski -> yeni deger), VideoObject kaldirilan sayfalar, betik degisikligi. Telegram tek satir ozet.
