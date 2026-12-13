# Gorev 135: Gorev 134 esik duzeltmesi (6 -> 3)

MUHAMMET ONAYI: "3" ve "Gonder" (metin ona gosterildi, 13 Aralik 09:40 TR). Gorev 134'te YouTube RSS hatasi icin Telegram uyari esigi "ust uste 6 kosu" idi; bunu "ust uste 3 kosu" (yaklasik 1 saat) yap. Baska hicbir sey degismesin.

1. 134 bitmediyse once onu bitir, sonra bunu yap. 134 bittiyse yalniz esik degerini 6'dan 3'e cevir (haber.py'de sayac esigi; yedek haber.py.yedek-135 al).
2. isg-pro.com'un kendisi hata verirse uyari eskisi gibi HEMEN gitsin (degismesin).
3. Dogrulama: py_compile; sahte sayacla 2. ardisik hatada uyari YOK, 3.'de VAR (gercek Telegram'a test mesaji gonderme, uyari fonksiyonunu gecici yazdirmaya cevir, sonra geri al).
4. Sonuc: ciktilar dalina kontrol/135-sonuc.md (once/sonra farki; git -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com; force yok) ve Telegram'a kisa ozet (&& ile bagla, anahtar yazdirma).
