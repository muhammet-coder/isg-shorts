# Gorev 076: MBC World 03.12'de neden 0 mail gitti

## Sebep
Yapay bitis tarihi. `~/mbc-mail-ajan/mbc_mail.py` icinde `BITIS = 2026-11-30` vardi ve `tik` bu tarihten sonra hic gondermiyordu (Muhammet'in "ay sonuna kadar" istegi koda sabit tarih olarak girmisti). Gmail girisi, kota, sablon, kilit/DUR bayragi sorunsuz; SMTP girisi bugun test edildi: TAMAM.

## Gunluk gonderim (son gunler)
16.11: 3 | 17.11: 40 | 18.11: 40 | 19.11: 39 | 20.11: 39 | 23.11: 40 | 24.11: 40 | 25.11: 20 | 26-30.11: 0 (liste o an tukenmisti, 25.11'de "liste bitti" bildirimi gitmisti) | 01-03.12: 0 (bitis tarihi gecti).
25.11'den sonraki +20 gonderim yok; 241 -> 261 farki 24.11 ve 25.11 gonderimleridir. 26-30.11 arasi bitis tarihi degil, listede yeni firma kalmamasi sebebiydi. Liste 03.12 04:43'te Apify ile yeniden dolunca 34 yeni firma sirada kaldi, ama bitis tarihi gectigi icin gonderilemedi.

## Sirada kalan 34 firma
Hepsi gecerli: firma adi dolu, daha once gonderilmemis, yasak listesinde yok, Isg-PRO'da "gecersiz adres/cikarildi" degil, tekrar eden adres yok. Elenen yok. (Adsiz firma: 0.)

## Yapilan
- Yedek: `~/mbc-mail-ajan/mbc_mail.py.076-oncesi`
- `BITIS` sabiti ve kontrolu kaldirildi; baska sinir eklenmedi. Gunluk hedef 40, pencere, firma adi zorunlulugu, teslim edilemeyene tekrar yok, sablon, hatirlatma mantigi aynen duruyor.
- Isg-PRO akisina, Apify cekimine, limitlere dokunulmadi.
- Cron zaten hafta ici 06-14 UTC (09-17 TRT) her 6 dk calisiyor; devam ettirildi. Yarin (04.12, Cuma) 34 mail gidecek (hedef 40, kalan 34). Yeni firma eklenirse mevcut mantikla (kaynak `isg-mail-ajan/firmalar.csv`) MBC icin de sirada bekler.

## Not
`~/mbc-mail-ajan/.liste-bitti-bildirildi` dosyasi duruyor (silme yasagi); bu yuzden 34 firma bitince tekrar "liste bitti" Telegram bildirimi gelmez, gunluk rapor yine kalan sayisini gosterir.
