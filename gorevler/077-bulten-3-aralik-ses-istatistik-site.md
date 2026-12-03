# Gorev 077: 3 Aralik bulten sesleri (edge-tts) + istatistik + site bulten sayfasi

Metinler: `gorevler/ref/mark_aralik03.txt` (Mark) ve `gorevler/ref/muhammet_aralik03.txt` (Muhammet). Metni DEGISTIRME, Muhammet onayladi.
Gorev 075'in yontemiyle birebir ayni (edge-tts, ~/mp2/venv, HIZ/ATEMPO UYGULAMA, rate +0%, ElevenLabs YOK, Gemini YOK):
1. Mark: tr-TR-AhmetNeural, pitch +0Hz -> mark.mp3. Muhammet: tr-TR-AhmetNeural, pitch -15Hz -> muhammet.mp3.
2. Kelime sinirlari: mark.vtt, muhammet.vtt (uzun sessizlik 1.5 sn'den buyukse 0.4 sn'ye indir).
3. mark.mp3, muhammet.mp3, mark.vtt, muhammet.vtt dosyalarini `ciktilar` dalina `bulten/2026-12-03/` altina push et (force yok; -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com). Push dogrulandiktan SONRA Telegram'a "bulten sesleri hazir (3 Aralik)" yaz (&& ile bagla, anahtar yazdirma).
EK ISLER (sormadan; once ses ve push, sonra bunlar):
A) Istatistik (075'teki yontem; ayni kayit varsa ekleme; 18 yas alti isim yok):
 - {"tarih":"2026-12-02","il":"İzmir","ilce":"Bornova","olay":"Yol çalışması yapan belediyeye ait asfalt serim aracı geri manevra yaparken yoldan geçen 68 yaşındaki kadın aracın altında kalarak hayatını kaybetti.","tur":"İş makinesi / geri manevra","olu":1,"yarali":0,"kaynak":"Habertürk","kaynak_url":"https://www.haberturk.com/gundem/son-dakika-haber-asfalt-aracinin-altinda-feci-olum-izmir-haberleri-3932045"}
 - {"tarih":"2026-12-02","il":"Sakarya","ilce":"Hendek, Akyazı, Arifiye","olay":"30 Kasım - 2 Aralık arasında fabrika ve iş yerlerindeki iş kazalarında 22 işçi yaralandı (Hendek 18, Akyazı 2, Arifiye 2); hayati tehlike yok.","tur":"Diğer","olu":0,"yarali":22,"kaynak":"Halk54","kaynak_url":"https://www.halk54.com/sakaryada-is-kazalarinda-yine-cok-kan-akti-22-isci-hastanelik-oldu"}
 - {"tarih":"2026-12-03","il":"İstanbul","ilce":"Çatalca","olay":"Konut sitesinde yer altı borusu değişimi sırasında toprak kayması; göçük altında kalan kişi yaralı kurtarıldı (kaynaklar işçi olup olmadığında çelişiyor).","tur":"Göçük / toprak kayması","olu":0,"yarali":1,"kaynak":"Son Dakika (AA)","kaynak_url":"https://www.sondakika.com/guncel/haber-catalca-da-toprak-kaymasi-sonucu-gocuk-altinda-kal-20488541/"}
 HABAS (9 Kasim, 19 olu) onceden sayildi, tekrar ekleme. Ayrica 075'te eksik kalanlar: Hakkari maden gocugu (Rufet Bektas) satirini tarih/kaynak dogrulayarak ekle (dogrulayamazsan Telegram'a yaz, uydurma satir ekleme).
B) Site: 075/B akisiyla 3 Aralik bulten sayfasini yayinla. Haber basliklari: Bornova asfalt serim araci kazasi, Sakarya'da uc gunde 22 yarali, HABAS celikhanesi ruhsatsiz, Catalca toprak kaymasi, Antalya fiber calismasi davasi; mevzuat: 6331 md. 10, Yapi Islerinde ISG Yonetmeligi Ek-4 md. 64 ve 67; is makinesi kazasi var, 25 m cumlesi metinde var. YouTube videosu henuz yok, sonra eklenecek.
C) Ek: Catalca haberinde AA (sondakika.com) "calisan isci" diyor, Yeni Safak "kisi kendi evinin altinda kanal kaziyordu" diyor; iki kaynagi oku, hangisi dogru ise Telegram'a bir cumle yaz (istatistik satirini degistirme).
D) Sonucu ciktilar kontrol/077-sonuc.md'ye yaz ve Telegram'a kisa yaz (&& ile bagla).
