# Gorev 111 sonuc

Sesler: bulten/2026-12-07/ (mark.mp3 96,4 sn, muhammet.mp3 128,0 sn, mark.vtt 171 kelime, muhammet.vtt 233 kelime, mark.txt, muhammet.txt) ciktilar dalina push edildi; edge-tts AhmetNeural (+0Hz / -15Hz), rate +0%. Uzun sessizlik kesilmedi (yok). Push dogrulandi, sonra Telegram "bulten sesleri hazir (7 Aralik)" gitti.

## Dogrulama ve DUZELTMELER
1. Tekirdag (Isci Haber/IHA 7 Aralik 13:06): Mehmet Zivali 62, Muratli, Ballihoca Mah., Teknik Iplik, dun ~08.30, kazan/kuyu benzeri alana dustu, agir yanik, Muratli Devlet Hastanesi: DOGRU. Kaynak "Jandarma ve Cumhuriyet Savcisi incelemesi suruyor" diyor -> Mark'ta "Jandarma ve Cumhuriyet Basssavciligi sorusturma baslatti" DUZELTILDI: "Jandarma ve Cumhuriyet Savciligi tarafindan yurutulen inceleme suruyor."
2. Adana (Son Dakika/DHA): Seyhan, Gurselpasa Mah., 2 katli mustakil ev, tavan coktu, isci agir yarali, hayati tehlikeyi atlatamadi, inceleme: DOGRU, degismedi.
3. Corum (Son Dakika): Valilik ek hizmet binasi, 2 isci, sepetli vinc ile 10. kattan 4. kata (6 kat), itfaiye kurtardi, hastane; kaynak "Polis ekipleri inceleme baslatti" -> "Polis sorusturma baslatti" DUZELTILDI: "Polis inceleme baslatti."
4. Edirne (Isci Haber 7 Aralik 15:52): Sanayi Sitesi, 15 yas, sobaya benzin, saglik durumu iyi: DOGRU. Kaynakta esnaf "montlari ve yangin sondurme tupuyle" mudahale ediyor; "once... sonra" sirasi kaynakta yok -> "montlariyla ve yangin sondurme tupuyle" DUZELTILDI. Cocugun adi/bas harfi metinde, istatistikte ve sitede YOK.
5. Adiyaman kurye yasagi: DOGRULANAMADI. NTV sayfasi (Cloudflare) acilmadi; CNN Turk, Haberkenti, sondakika kar tatili listelerinde Adiyaman icin yalnizca Sincik/Celikhan egitime ara var, motokurye yasagi yok; bir tek kaynak (Ardahan Haber) iddia ediyor ve baska ile karismis gorunuyor. Mark metninden "Son olarak Adiyaman..." paragrafi CIKARILDI (istatistik ve sitede de yok).
6. Muhammet metni (mevzuat): Is Kanunu md 71 dogrulandi: 15 yasini doldurmamislarin calistirilmasi yasak; hafif isler yalniz 14 yasini doldurmus ve zorunlu ilkogrenimini bitirmis cocuklar icin. Metindeki "on bes yasini doldurmus olsa bile ... hafif islerde" yanlisti -> SADECE o cumle duzeltildi: "yalnizca on dort yasini doldurmus ve zorunlu ilkogrenimini tamamlamis cocuklar, gelisimlerine ve egitimlerine engel olmayacak hafif islerde calistirilabilir." Ek-1 md 2.13 (enerji baglantisi kesik, hareketleri durmus) metinle uyumlu. Ek-2 yalnizca "Ek-2" diye anilir (3.1.2 ailesi insan kaldirma maddeleri; madde no soylenmiyor). "25 metre" yok, taziye yok, baska madde no yok. Ek-2'nin kumanda gorevlisi/haberlesme/tahliye ayrintilarinin tam madde metni dogrulanamadi (PDF okunamadi), Muhammet tarafindan ayrica teyit edilmesi onerilir.
Not: Mark acilisi "bir olumlu, uc yaralanmali" (1 olum; 3 yaralanmali kaza: Adana 1, Corum 2, Edirne 1 yarali) degismedi.

## Istatistik (POST /api/istatistik-ekle; 72 -> 76)
- 2026-12-06 Tekirdag/Muratli (olu 1, Isci Haber); 2026-12-07 Adana/Seyhan (yarali 1, Son Dakika DHA); 2026-12-07 Corum/Merkez (yarali 2, Son Dakika); 2026-12-07 Edirne/Merkez (yarali 1, Isci Haber IHA). Hepsinin kaynak_url'si kayitta. Corum ve Edirne'de kaynaklar ilce adi yazmiyor, "Merkez" gorev metnine gore girildi.

## Site
- https://isg-pro.com/haberler/2026-12-07-tekirdag-muratli-tekstil-kazan-adana-seyhan-tavan-corum-vinc-sepeti-edirne-cocuk-isci (video henuz yok; sonra eklenecek). veri/2026-12-07.json ~/isgpro/haber-arsivi'nde. 5 kaynak+mevzuat baglantisi listelendi (Is Kanunu mevzuat.gov.tr 4857).
