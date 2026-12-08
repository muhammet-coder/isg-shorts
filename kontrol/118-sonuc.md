# Gorev 118 sonuc

Sesler: bulten/2026-12-08/ (mark.mp3 116,6 sn, 213 kelime; muhammet.mp3 78,3 sn, 146 kelime; .vtt, mark.txt, muhammet.txt) ciktilar dalina push edildi. edge-tts AhmetNeural (+0Hz / -15Hz), rate +0%. Mark'ta 3 uzun sessizlik kisaltildi. Push dogrulandi, sonra Telegram "bulten sesleri hazir (8 Aralik)" gitti.

## Dogrulama ve DUZELTMELER (yalniz Mark metni; Muhammet metni degismedi)
1. Amasra: "Ocakta uretim durduruldu, inceleme baslatildi" cumlesi CIKARILDI. Okudugum iki Son Dakika yazisi ve Cumhuriyet yazisinda uretimin durdugu ya da inceleme basladigi yazmiyor (task'taki "uretim durdu" haberini bulamadim).
2. Amasra: "gecen ay odenmeyen maas ve ikramiyeler" -> "iscilerin ucretlerini alamadiklari icin daha once yer altinda eylem yaptigi". Cumhuriyet'te CHP'li vekilin sozu var (ucret alamama, yer alti); "gecen ay", "ikramiye", 65 isci ve 13 Kasim tarihini okudugum sayfada gormedim.
3. Samsun: "buzda kayarak" CIKARILDI. AA kopyasi (Haberler.com, CNN Turk) neden yazmiyor; baska siteler buzlanma da, kontrolu kaybetme de diyor (celiski).
4. Turkish Safety Council: "kuruldugu" -> "kurulacagi". Antalya Guncel (8.12): kurulus toplantisi 10 Aralik 2026'da Ankara'da (Golbasi) yapilacak; henuz kurulmadi. bha.net.tr 403 verdi, okunamadi.
Dogru cikanlar: Adana (Gurselpasa, AA/Haberler.com: hastanede oldu, Adli Tip'e otopsi, polis sorusturma; isim kaynaklarda Tevfik/Tefik diye ayrisiyor, gorevdeki yazim "Tevfik Tan" korundu); Amasra (HEMA, dun aksam, 16 yarali Bartin Devlet Hastanesi, ocaktan 45-46 kisi tahliye, 27 yasindaki isci Ankara'da hastanede oldu; Olenin adi metinde, istatistikte ve sayfada YOK); Samsun (Carsamba, tekstil iscileri, 23 yarali 2'si agir, 08.12); Luleburgaz (Son Dakika, kaynak AA, 07.12 17:31; surucu ve 2 isci Luleburgaz Devlet Hastanesi'ne; ikinci kaynak bulunamadi, ayni haber AA'dan; metinde kaldi); HABAS (Evrensel 04.12, ~30 yetkiliden savunma, 9 Kasim, 19 olu).
Mevzuat (Maden Isyerlerinde ISG Yonetmeligi Ek-3): 10.14 (%2 metan), 10.15 (%1,5 gerilim kesme), 10.3 (her vardiya olcum, donus havasi izleme) birlestirilmis Ek-3 Word metninden okundu: metinle uyumlu. 8.8, 10.7.2, 10.13 (yedek guc, tali fan tahliye, yedek fan, ayda bir test) Resmi Gazete 21.07.2026 / 33316 metniyle uyumlu; 10.3/10.14/10.15 bu degisiklikle degismiyor. mevzuat.gov.tr sayfasi acilmadi (404), duzeltme gerekmedi. Madde numarasi metinde yok, 25 m cumlesi yok, taziye yok.
Gemini ayrintilari (46 tahliye, 6 agir yanik Ankara/Kocaeli, MAPEG heyeti, 19.30): metne EKLENMEDI. "46 tahliye" bir Son Dakika yazisinda var (digerinde 45), digerleri hicbir okudugum kaynakta yok.
Not: Lüleburgaz olayi 7 Aralik, Mark metninde tarih yok.

## Istatistik (72 -> 79 degil: 76 -> 79)
- Eklendi (POST): Bartin/Amasra 07.12 (olu 1, yarali 15), Samsun/Carsamba 08.12 (yarali 23), Kirklareli/Luleburgaz 07.12 (yarali 3); hepsinde kaynak_url var.
- Adana/Seyhan 07.12 mevcut kayit: cift kayit acilmadi; src/istatistik_data.json "guncelle" ile olu 1, olay "...Tevfik Tan hastanede hayatini kaybetti" yapildi (isg-pro-app seo-guncelleme-v88, commit "118: Adana Seyhan kaydi guncellendi"); canlida dogrulandi (tek kayit, olu 1).
- Tekirdag, Corum, Edirne (07.12 bulteni) sitede zaten vardi; tekrar eklenmedi.

## Site
- https://isg-pro.com/haberler/2026-12-08-adana-seyhan-tavan-amasra-maden-metan-samsun-carsamba-servis (canlida dogrulandi; video henuz yok, sonra eklenecek; haber.py "gunluk" video eslemesini RSS'ten yapar). 8 kaynak baglantisi (mevzuat icin Resmi Gazete 21.07.2026). veri/2026-12-08.json ~/isgpro/haber-arsivi'nde elle yazildi (cron mark_aralik08.txt adini gormez ve ham metni alirdi; duzeltilmis metin kullanildi).
