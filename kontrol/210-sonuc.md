# Görev 210 sonuç — Google API anahtarı

- **Anahtar kaydedildi mi:** Evet. `~/.config/isgpro/google_api.env` (`GOOGLE_API_KEY=AIza...`, izin 600, klasör 700). Git deposu dışında; başka hiçbir dosyaya/log'a/commit'e yazılmadı. Bota gelen iki mesajdan aynı tek anahtar okundu.
- **Mesajlar silindi mi:** Evet, Bot API deleteMessage ile iki mesaj da silindi (ok=true, ok=true).
- **PageSpeed (görev 082):** `~/pagespeed/pagespeed.py` artık `key=` parametresini bu dosyadan okuyarak ekliyor (dosya yoksa eski anahtarsız davranış; yedek: pagespeed.py.yedek-210). Deneme ölçümü (performans/erişilebilirlik/en iyi uygulamalar/SEO):
  - isg-pro.com ana sayfa mobil: 100/95/100/100
  - isg-pro.com ana sayfa masaüstü: 100/92/100/100
  - isg-pro.com/haberler mobil: 100/94/100/100
  - isg-pro.com/haberler masaüstü: 100/91/100/100
  - (Betik iki URL'yi ölçüyor; istenen isg-pro.com mobil+masaüstü bunlara dahil.) Aylık cron (her ayın 1'i 07:00) değişmedi.
- **YouTube yorum okuma (191/192):** `~/yorum191/yorum_oku.py` okumayı OAuth yerine API anahtarıyla yapıyor (commentThreads.list, allThreadsRelatedToChannelId, herkese açık). Kanal: İSG-PRO (`UCDJ3Xk2eDFht1gG0SoyOQ8w`, kimlik önceden mevcut OAuth ile bir kez alındı ve betiğe sabitlendi). Yeni `--test` kipi yalnız okur/sayar. Test sonucu: **7 videodan 8 yorum okundu**. Taslak üretimi, push ve durum dosyası değişmedi; yorum YAYINLAMA yok, yalnız taslak (yedek: yorum_oku.py.yedek-210).
  - Not: eski OAuth yolu dün geceye dek "insufficient authentication scopes" 403'ü veriyordu; API anahtarı yolu bunu aşıyor. Günlük cron (16:00 UTC) bir sonraki çalışmada anahtarla çalışacak.
- **Hatalar:** Yok. API'ler anahtarla etkin görünüyor (PageSpeed Insights API ve YouTube Data API v3 yanıt verdi).
- Öneri: anahtarı Google Cloud'da yalnız bu iki API ile ve gerekirse sunucu IP'siyle kısıtlayın.
