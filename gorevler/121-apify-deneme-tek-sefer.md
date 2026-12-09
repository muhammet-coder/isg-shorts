# Gorev 121: Istanbul oto_servis denemesini TEK SEFER calistir (koruma gecici 0.40)

Muhammet (09.12 07:45) acikca onayladi: 119'da yapilan %25 esikle denemeyi bugun calistir.
1. Apify aylik bakiye korumasi (KOSU_BUTCE) bu TEK kosu icin 0.40 dolar kabul edilsin. Kalici degisiklik YAPMA: degeri yalniz bu calistirmaya parametre/ortam degiskeni ile ver, dosyadaki 1.00 DEGERINI DEGISTIRME (zaten kod bunu destekliyorsa onu kullan; desteklemiyorsa yedek al, gecici degistir ve kosu bitince eski degere GERI AL, geri aldigini sonuca yaz).
2. Yalniz DENEME partisini calistir (en cok 30 yer, Istanbul/oto_servis, esik %25). Oran %25 veya ustu olsa bile BUYUK PARTI CEKME (bakiye yetmez); bakiye 1.00 dolari gecince 04:30 cron'u devam edecek.
3. Limitler aynen: gunluk $1, toplam $5 (toplam harcama sinirini ASLA asma; deneme bu siniri asacaksa calistirma ve bildir), web+mail filtresi, sablon B, mail gunluk limitleri. Eski 8 firmaya tekrar mail/ucret yok. Mail kayitlarini silme.
4. Sonucu kontrol/121-sonuc.md'ye yaz (oran, maliyet, eklenen firma, kalan bakiye, KOSU_BUTCE geri alindi mi) ve Telegram'a kisa yaz (&& ile bagla).
