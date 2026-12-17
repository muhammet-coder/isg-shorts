# Gorev 170: Business Channel "Perspektif" programindan 3-4 Shorts TASLAGI (yayin YOK)

Muhammet istedi (17 Aralik 23:06 TR). Dosya Drive'a sigmiyor; kaynak YouTube.

1) INDIR (en fazla 15 dk dene, sonra birak ve raporla):
   - Video: Business Channel TV (UCLPc5pYOl2clEkCA82Sfb0Q) yuklemelerinde "Muhammet Celikel"/Perspektif programi (gorev 163 taramasinda bulunan; video id'yi API ile bul). Muhammet'in kendi kanalinda ayni program varsa (son yuklemeler) o da kaynak olabilir.
   - yt-dlp'yi guncelle (pip -U, venv icinde) ve sirayla dene: varsayilan; `--extractor-args "youtube:player_client=tv,web_safari"`; `player_client=android_vr`; `player_client=mweb`. 720p yeterli.
   - Muhammet'in tarayici cerezi / sifresi KULLANILMAZ, istenmez.
   - Hepsi basarisizsa: Telegram'a "YouTube indirmeye izin vermedi; videoyu WeTransfer linkiyle gonderin" yaz ve DUR (raporu yine yaz).
2) YAZIYA DOK: faster-whisper (small veya medium, tr). Model inmiyorsa raporla. Tam metni zaman damgali `perspektif/metin.srt` olarak kaydet.
3) SEC: Muhammet'in konustugu en guclu 3-4 bolum, her biri 30-59 sn, cumle basindan baslayip cumle sonunda biten (ornek konular: dijital donusum neden sart, evrak yukunden kurtulma, ISG-PRO fotograftan risk, yapay zeka). Sunucunun sorusu kisa ise basa alinabilir.
4) KES (her bolum): 1080x1920; kaynagi bulaniklastirilmis arka plan + ortada tam kare (yuz kesilmesin); USTTE turuncu bant "MBCWORLDDIJITAL.COM"; whisper metniyle GOMULU altyazi (Muhammet duzeltilmis metin; ozel isimler: MBC World Dijital, İSG-PRO, isg-pro.com); en altta kucuk "Kaynak: Business Channel Türk – Perspektif"; sonda 2 sn "Abone ol". Ses orijinal, hiz degistirme YOK.
5) TESLIM: `perspektif-shorts` dalina `shorts/p1.mp4..p4.mp4` + `shorts/secim.md` (her biri icin baslangic-bitis, konu, onerilen baslik <=100 karakter). Telegram'a kisa ozet. YouTube'a YUKLEME YOK, yayin kuyruguna EKLEME YOK.
6) Sonuc: ciktilar `kontrol/170-sonuc.md` (force yok). Hicbir dosya silinmez, baska ise dokunma.
