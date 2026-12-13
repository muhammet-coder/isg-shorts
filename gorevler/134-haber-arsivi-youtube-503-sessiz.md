# Gorev 134: haber-arsivi YouTube RSS 503 uyarisini sessize al

AMAC: /home/ajan/isgpro/haber-arsivi/haber.py icinde YouTube RSS (video_bul / getir) 503 hatasi gecici oldugunda Telegram'a "Haberler arsivi HATA" uyarisi gitmesin. Yalniz bu davranis degisecek.
MUHAMMET ONAYI: "Gonder" (metin ona gosterildi, 13 Aralik 09:36 TR).

DEGISIKLIK:
1. Once haber.py'nin yedegini al (haber.py.yedek-134).
2. YouTube RSS istegi 503 verirse (3 deneme sonunda bile) bunu sessizce log'a yaz ("YouTube RSS 503, sonraki kosuda tekrar denenecek"), cikis kodu 0 ile bitir, Telegram'a gonderme.
3. Telegram uyarisi yalniz su durumda gitsin: YouTube RSS hatasi ust uste 6 kosuda (yaklasik 2 saat) surerse, ya da isg-pro.com'un kendisi (dogrula veya /videolar) hata veriyorsa. Ardisik hata sayisini durum/ klasorunde kucuk bir sayac dosyasinda tut; basarili bir kosuda sifirla.
4. isg-pro.com hatalari, bulten sayfasi yayinlama ve video eslestirme davranisi ayni kalsin.
5. Cron saatlerini, deneme sayisini ve zaman asimini DEGISTIRME.

DOGRULAMA: python3 -m py_compile haber.py; sonra bir kez `haber.py gunluk` calistir ve log'a bak. Sahte bir 503 ile sessiz gecisi ve 6. ardisik hatada uyariyi bir test betigiyle dene (gercek Telegram'a test mesaji GONDERME, uyari fonksiyonunu gecici olarak yazdirmaya cevirerek dene, sonra geri al).

SINIRLAR: Site, mail ajani, Apify, diger cron isleri ve veriler degismez; hicbir sey silinmez. git push yalniz ciktilar dalina kontrol/134-sonuc.md icin (git -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com; force yok).
SONUC: ciktilar dalina kontrol/134-sonuc.md (degisikligin once/sonra farki ile) ve Telegram'a kisa ozet (&& ile bagla, anahtar yazdirma).
