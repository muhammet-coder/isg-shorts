# Gorev 197: Otomatik Shorts yayinini durdur + sabah raporunu "tepki raporu" yap

Muhammet istedi (28 Aralik 08:36 TR): "Shortslari durduralim, ayni seyleri tekrar etmesin. Sadece videolarimiza gelen tepkileri olcsun ve bildirsin."

1) SHORTS YAYINI: Her gun 12:30 TR'de kuyruktan Shorts (ISG-PRO tanitim, MBC World Dijital) yukleyen otomatik yayin cron satir(lar)ini bul. Silme; satirin basina `# KAPATILDI 28.12.2026 (Muhammet: Shorts yayini durduruldu)` ekle. Kuyruk dosyalarina dokunma. Aksam bulteni yuklemesi ayni betigi kullaniyorsa onu BOZMA: yalniz Shorts slotunu kapat. crontab yedegi: ~/crontab.yedek-197. Hangi satir(lar)in kapandigini raporla.

2) SABAH RAPORU (~/gorunurluk/youtube_tara.py, yedek youtube_tara.py.yedek-197), her gun 08:00 TR Telegram, KISA bicim:
- Kanalin son 30 gundeki videolarinin izlenme/begeni/yorum sayilarini bir durum dosyasinda sakla (~/gorunurluk/durum_tepki.json) ve her sabah bir onceki gunle KARSILASTIR.
- Mesaja yalniz son 24 saatte TEPKI ALAN videolar girsin (izlenme, begeni veya yorum artmis olanlar), en cok artan ustte: kisa baslik (en fazla 60 karakter) + "+X izlenme, +Y begeni, +Z yorum". Link yok, kanal adi tekrari yok.
- Ust satirlar: "Dun toplam: +X izlenme, +Y begeni, +Z yorum" ve "Abone: N (dunden +/-K)" (channels.list subscriberCount; gizliyse yazma).
- Hic tepki yoksa tek satir: "Son 24 saatte yeni tepki yok."
- Isim/marka aramasi (Muhammet Celikel, ISG-PRO, MBC World Dijital) devam etsin ama mesaja YALNIZ baska bir kanalda sonuc bulunursa tek satirla girsin; sonuc yoksa hic yazma. Arama hata verirse tek satir "arama calismadi (kod)".
- Ilk calismada onceki veri olmadigi icin bugun bir kez baz kaydi al ve kisa ozet gonder ("Baz kaydi alindi: N video, toplam X izlenme, abone N").
3) Cron saatine, tg-okuyucuya, diger betiklere dokunma. Silme yok.
SONUC: ciktilar `kontrol/197-sonuc.md` (PUSH): kapatilan cron satir(lar)i, rapor ornegi, ilk calisma. git -c user.name=isgpro-ajan; force yok.
