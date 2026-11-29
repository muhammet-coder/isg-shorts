# Gorev 048: Mobil menu ve ana sayfa yatay tasma duzeltmesi

Gorev 046 raporu: ana sayfa 360 px genislikte 13 px yana kayiyor (046'dan once de vardi); telefonda ust menu ekranin buyuk kismini kapliyor (Oyun baglantisiyla 312 -> 353 px).
1. Mobil (<=768 px) ust menuyu acilir menuye cevir: ustte sadece logo + hamburger dugmesi; dokununca tum baglantilar (Oyun dahil) alt alta acilsin, tekrar dokununca kapansin. Masaustu gorunumu DEGISMESIN. JS olmadan da calissin diye <details> veya CSS-only kullan; erisilebilir etiket ekle (aria-label="Menü").
2. Ana sayfada 360 px'te 13 px yatay tasmanin sebebini bul ve gider (tum sayfalarda document.scrollWidth <= innerWidth olmali).
3. 360, 414, 800, 1280 px'te headless tarayicida /, /oyun, /rehber, /haberler sayfalarini ac: yatay kaydirma yok, menu acilip kapaniyor, ana sayfa ilk ekrani menu yuzunden kaplanmiyor. Sonucu dogrula.
4. Yayinla, ilgili sayfalari curl ile 200 dogrula. Telegram'a kisa sonuc yaz (&& ile bagla, anahtar yazdirma; hata olursa exit 1).
