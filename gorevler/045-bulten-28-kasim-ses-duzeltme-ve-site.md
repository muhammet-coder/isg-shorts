# Gorev 045: 28 Kasim bulten sesleri 2. kez YENIDEN (reşit olmayan ismi ve 25 m cumlesi duzeltildi; eski dosyalarin uzerine yaz) (edge-tts, ElevenLabs YOK, Gemini YOK)

Metinler: `gorevler/ref/mark_28.txt` (Mark) ve `gorevler/ref/muhammet_28.txt` (Muhammet). Metni DEGISTIRME.
Gorev 032'nin yontemiyle birebir ayni (edge-tts, ~/mp2/venv, HIZ/ATEMPO UYGULAMA, rate +0%):
1. Mark: tr-TR-AhmetNeural, pitch +0Hz -> mark.mp3. Muhammet: tr-TR-AhmetNeural, pitch -15Hz -> muhammet.mp3.
2. Her ses icin kelime sinirlari: mark.vtt, muhammet.vtt.
3. Uzun metin gerekirse cumle sinirindan bolunur, sonuc tek mp3; 1.5 sn'den uzun sessizlik varsa 0.4 sn'ye indir.
4. mark.mp3, muhammet.mp3, mark.vtt, muhammet.vtt dosyalarini `ciktilar` dalina `bulten/2026-11-28/` altina push et (force yok; -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com). Push basarili olduktan SONRA Telegram'a "bulten sesleri hazir (28 Kasim)" yaz.
5. Telegram mesajini SADECE push dogrulandiktan sonra gonder (&& ile bagla). Hata olursa exit 1.

EK ISLER (sesler pushlandiktan sonra, ayni gorevde; HEPSINI bana sormadan yap):
A) 18 yas alti isimler: Siteye koydugun bulten sayfalarinda 18 yasindan kucuk kisilerin adi YOKTUR; sadece bas harfleri yazilir (ornek: 28 Kasim Besni, 10 yas: "G. İ."; 23 Kasim Karaköprü, 16 yas: bas harfler). Metinde, baslikta, ozetlerde, kaynak basliklarinda, adreslerde ve JSON-LD'de ara; isim kalmasin. Sesli bulten metinlerini degistirme (28 Kasim metni zaten ismi cikarilmis halde). Bundan sonra her bultende: kazazede 18 yas altindaysa isim yazma, bas harf kullan; bunu kalici kural olarak ~/isgpro/CLAUDE.md'ye ve gunluk site betigine ekle (yas belirsizse ve kucuk gorunuyorsa bas harf).
B) 25 metre cumlesi: 26, 27 ve 28 Kasim site sayfalarinda uzman metnindeki "İş makinesine yirmi beş metreden fazla yaklaşılmaz, gerekirse ..." cumlesi tersine okunuyor. Sitede su sekilde yaz: "İş makinesinin yirmi beş metre yakınına girilmez. Gerekirse makinenin çalışma alanı emniyet şeridiyle kapatılır ve işçilerin girmesi yasaklanır." Anlami: makineye 25 m'den yakin mesafede kimse bulunmaz. Bundan sonraki bulten metinlerinde ve site sayfalarinda yalniz bu yeni cumleyi kullan.
C) Duzeltmeleri yayinla, 3 sayfayi curl ile dogrula, Telegram'a kisa sonuc yaz (&& ile bagla, hata olursa exit 1).
