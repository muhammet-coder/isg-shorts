# Gorev 125 sonuc

Sesler: bulten/2026-12-09/ (mark.mp3 75,9 sn, 142 kelime; muhammet.mp3 75,6 sn, 140 kelime; .vtt, mark.txt, muhammet.txt) ciktilar dalina push edildi (8bdbb26). edge-tts AhmetNeural (+0Hz / -15Hz), rate +0%. Mark'ta 1 uzun sessizlik kisaltildi. Push dogrulandi, sonra Telegram "bulten sesleri hazir (9 Aralik)" gitti.

## Dogrulama ve DUZELTMELER (yalniz Mark metni; Muhammet metni degismedi)
1. Kepsut: "bu sabah" CIKARILDI (okudugum Son Dakika/AA ve Evrensel yazilarinda olay saati yok).
2. Kepsut: "Kazanin nedeni arastiriliyor" CIKARILDI (iki kaynakta da yok; dogrulayamadim).
3. Basaksehir: "soruşturma baslatildi" -> "olayla ilgili inceleme baslatildi" (Son Dakika/IHA: "inceleme baslatildi, polis olay yerinde inceleme yapti"; sorusturma ifadesini okudugum kaynakta bulamadim; Sabah/Takvim/Linehaber kopyalarina erisilemedi).
Dogru cikanlar: Amasra (DHA/Son Dakika: 410 m, Kocaeli Sehir Hastanesi, evli 1 cocuk, cenaze yarin Kisla koyu, 14 yarali; adlar metinde yok); Kepsut (18 yarali kullanildi, 19 kisilik aracta 18 yarali + 1 olu); Basaksehir (Ikitelli Esenler Oto Sanayi, geri manevra, 55 yas, hastanede oldu). Not: "cenaze yarin" ibaresi kaynakta var, metinde "yarin ... bekleniyor".
Mevzuat: 6331 m.13 metni mevzuat.gov.tr (MevzuatFihristDetayIframe) uzerinden okundu; Muhammet metni 1-3. fikralarla uyumlu, degistirilmedi. Taziye, isim, 25 m cumlesi yok.

## Istatistik (79 -> 81)
- Amasra 07.12: cift kayit acilmadi; src/istatistik_data.json "guncelle" ile olu 2, yarali 14, "yaralilardan ikisi tedavi gordukleri hastanede hayatini kaybetti" (isg-pro-app seo-guncelleme-v88, a16858e); canlida dogrulandi (tek kayit).
- Eklendi (POST 200, kaynak_url'li): Balikesir/Kepsut 09.12 (olu 1, yarali 18), Istanbul/Basaksehir 09.12 (olu 1).

## Site
- https://isg-pro.com/haberler/2026-12-09-amasra-maden-parlamasi-ikinci-olum-kepsut-isci-servisi-basaksehir-demir-kapi (4391b5a, canlida 200; video henuz yok, haber.py gunluk eslemeyi sonra yapar). 5 kaynak (6331 icin Mevzuat Bilgi Sistemi). veri/2026-12-09.json ~/isgpro/haber-arsivi'nde elle yazildi (cron mark_aralik09.txt adini gormez).
