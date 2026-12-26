# Gorev 191: YouTube yorum takibi ve cevap taslaklari (YAYIN YOK)

Muhammet onayladi (26 Aralik 22:30 TR, "Gönder").

1) YETKI KONTROLU: Mevcut YouTube OAuth izninin (Gorev 173'te haber arsivi icin kullanilan) kapsamlarini kontrol et. Yorum okuma ve yorum yazma icin `https://www.googleapis.com/auth/youtube.force-ssl` gerekir. Varsa raporla. Yoksa yeni izin baglantisini (gerekli kapsamlarla, mevcut kapsamlar da korunarak) hazirla ve rapora yaz; mevcut token'i bozma, haber arsivi calismaya devam etsin. Anahtar/token/secret icerigini rapora, loga, Telegram'a YAZMA.

2) GUNLUK OKUMA: Kanalin tum videolarindaki yeni yorumlari (commentThreads.list, allThreadsRelatedToChannelId) her gun 19:00 TR'de oku. Okunan yorum kimliklerini bir durum dosyasinda tut, ayni yorumu tekrar isleme. Kanalin kendi yorum/cevaplarini, spam, reklam ve link yorumlarini ayikla. Yalniz bu is icin YENI bir cron satiri ekle; yayin cron'una, tg-okuyucuya ve diger cron satirlarina dokunma. Ilk calistirmayi gorev bitince hemen yap.

3) TASLAK: Soru veya gorus iceren her yorum icin Muhammet Celikel agzindan cevap taslagi yaz:
- kisa, saygili, anlasilir Turkce
- mevzuata dayali; madde numaralarini mevzuat.gov.tr / csgb.gov.tr'den dogrula, Kanun ile Yonetmeligi karistirma; dogrulanamayan madde numarasi yazma
- "isci" de; "arkadasim" gibi samimi hitap kullanma
- "isin gereğine uygun standart malzeme ve makine" ilkesini esas al; yuksekte calismada emniyet kemeri zorunlu ve saglam bir ankraj noktasina baglanir; tek malzemeye indirgeyen amator oneri yok
- satis/tanitim cumlesi YOK (ISG-PRO reklami yapma)
- yorum yapanin kisisel bilgilerini tekrarlama; 18 yas alti oldugu anlasilan kisilerin adini yazma
- hukuki/tibbi kesin hukum verme; gerekirse "isyerinizin is guvenligi uzmanina ve isyeri hekimine danisin" de
- basit tesekkur/tebrik yorumlari icin tek cumlelik nazik tesekkur taslagi

4) CIKTI: `ciktilar` dalinda `yorumlar/YYYY-MM-DD.md` (her gun bir dosya; yeni yorum yoksa "yeni yorum yok" yaz). Her kayit: video basligi, video linki, yorum yapan (yalniz gorunen kanal adi), yorum metni, taslak cevap, yorum kimligi (commentId/threadId).

5) HICBIR CEVABI YAYINLAMA. Yayin, Muhammet'in onayindan sonra ayri bir gorevle yapilacak.

SONUC: `ciktilar` `kontrol/191-sonuc.md` (PUSH): yetki durumu, kurulan cron satiri, ilk calistirmada okunan yorum sayisi, olusan taslak sayisi. Telegram kisa (git -c user.name=isgpro-ajan; force yok). Silme yok.
