# Gorev 056: Sadece bilgi/rapor: isg-pro.com PWA (uygulamayi yukle) ne zaman ve kim tarafindan eklendi?

HICBIR SEY DEGISTIRME; sadece oku ve raporla.
Muhammet siteye girince "uygulamayi yukle" onerisi cikti, tablete yukledi ve calisiyor. Bunu ne zaman ve hangi isle eklediniz?
1) isg-pro.com kaynagindaki (isgpro dizini, git log/--follow) manifest.webmanifest/manifest.json, service worker (sw.js/service-worker), PWA simge dosyalari ve <link rel="manifest"> satirini bul. Bu dosyalari ilk ekleyen commit(ler)in tarihini, yazarini ve mesajini yaz (git log --diff-filter=A --format='%h %ci %an %s' -- <dosya>).
2) Manifestin icerigini kisa ozetle (ad, baslangic URL'i, simgeler, display modu) ve service worker'in ne yaptigini (onbellek/offline var mi) tek-iki cumleyle yaz.
3) Telegram'a kisa rapor gonder (&& ile bagla, anahtar yazdirma; hata olursa exit 1): "PWA ilk eklenen tarih/commit/aciklama + ne ozellikleri var".
