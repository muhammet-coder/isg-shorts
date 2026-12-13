# Gorev 136 - Sinav sorusu ajani DURAKLATILDI

Kapatilan 3 cron satiri (basinda `#DURAKLATILDI-136 `, silme yok):
- `30 11 * * * cron-tam-kosu.sh sinav` (gunluk 5 soru + LinkedIn sorusu)
- `30 4 * * * shorts-kuyruk-doldur.sh` ve `0 14 * * * shorts-kuyruk-doldur.sh` (soru kaynakli Shorts uretimi; betik anlatim turunu de uretebildigi icin ikisi birlikte durdu)

Dogrulama: aktif cron satiri 23 -> 20; fark yalniz bu 3 satir. Bulten, haber arsivi, mail ajani, Apify, site nobetcisi, yedek, youtube-yukle, kissalar vb. aynen duruyor. Root'un crontab'i yok; ajan crontab'i tek.
Yedek: ~/isgpro/crontab.yedek-136. Not: ~/isgpro/ICINDE-SORU-AJANI-DURDU.txt

Bekleyen kayit (yayindan cikarilmadi): videolar/kuyruk/soru_115.mp4 + .json ("Isverenin yukumlulugu", Risk Degerlendirmesi Yonetmeligi md. 5/2). youtube-yukle.py cron'u acik, bu video siradaki yuklemede yayinlanir; durdurmak istenirse ayrica karar gerekir.
Depo, konu-dengesi.md, kaynaklar/, betikler, CLAUDE.md'ye dokunulmadi.

## Geri alma (tek komut)
    crontab -l | sed 's/^#DURAKLATILDI-136 //' | crontab -
