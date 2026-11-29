# Gorev 047: Oyun Shorts videolarina sesli anlatim ekle (edge-tts, ElevenLabs YOK, Gemini YOK)

Girdi: `gorevler/ref/oyun/shorts/v1.mp4 .. v4.mp4` (1080x1920, 25 fps, 86-93 sn, muzik+efekt sesli, ustte İSG-PRO.COM bandi ve gomulu altyazi ZATEN VAR; gorsele DOKUNMA).
Her videoda cevap bolumu: 10 sn sayac bittikten sonra her tehlike icin alt kartta "N/7 · Baslik + aciklama" yazisi cikar (yaklasik 6-10 sn), ortada bir "Cozum: İSG-PRO" karti ve "isg-pro.com Eksik belge..." karti, sonda "Sen kac tehlike buldun? Yorumlara yaz." karti.
AMAC: bu cevap bolumune erkek sesiyle anlatim ekle: her tehlikeyi soyle ve cozum yolunu anlat.

Adimlar (her video icin):
1. Kart degisim anlarini bul: karenin y=1300..1700 bolgesini 108x80'e kucultup ardisik kareler arasi ortalama mutlak fark > 6 olan anlar (0.6 sn'den yakin olanlari birlestir). Kabaca beklenen degisim saniyeleri: v1: 14.0,21.8,27.8,33.8,44.4,50.4,58.6,66.2,72.2,80.2 | v2: 14.0,21.9,26.2,31.4,39.8,45.8,51.8,59.6,67.4,74.5,82.5 | v3: 14.0,23.2,30.1,38.7,45.3,51.3,58.7,68.2,78.8,86.8 | v4: 14.0,24.1,31.7,40.1,48.5,54.5,60.9,67.3,75.9,83.9
2. Her kart icin her degisimden 1.5 sn sonraki kareyi alip kart bolgesini tesseract (-l tur --psm 6, 2x buyutme) ile oku. Okunan metni ELLE duzelt/temizle (OCR hatalarini, "N/7" gibi rakamlari ve ikon/semboller ile gurultuyu at). Metin kisa ve dogal Turkce konusma olsun: ornek "Birinci tehlike: korkuluk eksik. İskele platformunun bir bolumunde korkuluk yok; korkuluk tamamlanmadan platforma cikilmaz." Cozum karti: "Sahada belge isteme, termin takibi ve kurulum onayi tek yerde: i se ge pro nokta kom." Son kart: "Sen kac tehlike buldun? Yorumlara yaz."
   - "isg-pro.com" -> "i se ge pro nokta kom"; "İSG-PRO" -> "i se ge pro"; rakamlar yaziyla.
   - Is makinesi 25 m cumlesi DOGRU soyle: "İş makinesinin yirmi beş metre yakınına girilmez. Gerekirse makinenin çalışma alanı emniyet şeridiyle kapatılır ve işçilerin girmesi yasaklanır."
   - Sadece 1/7..7/7 tehlike kartlarini, cozum kartini ve son karti anlat. "Sira sende: tehlikeleri ara" ve sayac bolumunu anlatma.
3. Ses: edge-tts, ~/mp2/venv, tr-TR-AhmetNeural, pitch +0Hz, rate +0%, YAVASLATMA YOK. Her kart icin ayri mp3.
4. Zamanlama: her anlatim kartin goruntu degisim anindan 0.3 sn sonra baslasin. Anlatim kartin suresinden uzunsa, o kartin SON karesini gereken kadar dondur (tpad stop_mode=clone ve sesi ayni miktarda uzat/sessizlik doldur) ki anlatim kesilmesin; sonraki kartlar buna gore kayar. Videoyu kart sinirlarindan parcalara bol, gerekirse dondur, concat ile birlestir.
5. Orijinal muzik/efekt sesi: anlatim sirasinda -12 dB'ye indir (volume ducking, sidechaincompress veya anlatim araliklarinda volume enable), diger yerlerde aynen birak. Anlatim sesi net ve baskin olsun.
6. Cikti: 1080x1920, h264 yuv420p, aac, toplam sure 3 dakikadan KISA olmali (olursa dondurmeleri azalt). Dosya adlari: sh1.mp4 sh2.mp4 sh3.mp4 sh4.mp4.
7. Dort dosyayi `ciktilar` dalina `oyun-shorts/` altina push et (force yok; -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com). Push dogrulandiktan SONRA Telegram'a dort videoyu ve "oyun shorts sesli hazir" mesajini gonder (&& ile bagla; anahtar/token yazdirma). Hata olursa exit 1.
8. Kontrol: cikti videolarda ffprobe ile sure ve ses akisi var mi bak, bir video icin 3 kare cikarip kartlarin bozulmadigini dogrula.
