# Gorev 122: Apify OTEL deneme partisi (TEK SEFER, kalan butceyle)

Muhammet (09.12 08:28) oto servisten otele gecilmesini onayladi (oto_servis %11 ile kapandi, ona DOKUNMA).
1. Sektor: otel (Istanbul'da kucuk ve orta olcekli otel, butik otel, pansiyon; 113'te hazirlanan otel arama terimleri varsa onlari kullan). Yalniz DENEME partisi, en cok 20 yer (121'de 30 yer en kotu durum maliyeti butceyi asmisti).
2. Esik otel icin %30 (kucuk esnaf grubu degil). Gecerse BUYUK PARTI CEKME (bakiye yetmez, ~$0.65); bakiye 1.00 dolari gecince 04:30 cron'u devam eder.
3. Koruma (KOSU_BUTCE) bu tek kosu icin 0.40: 121'de kullandigin kontrol/121-calistir.py yontemiyle yalniz o surecte; dosyadaki 1.0'a DOKUNMA. En kotu durum maliyeti 0.40'i asarsa yer sayisini dusurerek (en az 15) calistir; yine asarsa calistirma ve bildir. Toplam $5 ve gunluk $1 limiti ASLA asilmayacak (su an toplam $4.09, bugun $0.55).
4. Web+mail filtresi, sablon B (sektore ozel sablon A kullanma, tutulan listeye al), mail gunluk limitleri ve kademeli artis aynen; zaten kayitli firmalara tekrar mail/ucret yok; mail kayitlarini silme.
5. Sonucu kontrol/122-sonuc.md'ye yaz (oran, maliyet, eklenen firma, kalan bakiye, toplam harcama) ve Telegram'a kisa yaz (&& ile bagla).
