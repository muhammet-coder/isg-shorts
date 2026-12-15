# Görev 152: 15 Aralık bülteni (sesler + istatistik + site)

## Sesler (Görev 132 yöntemi: edge-tts tr-TR-AhmetNeural, rate +0%, ElevenLabs/Gemini yok)
- `bulten/2026-12-15/mark.mp3`: 76,3 sn (pitch +0Hz, 146 kelime sınırı mark.vtt)
- `bulten/2026-12-15/muhammet.mp3`: 85,9 sn (pitch -15Hz, 154 kelime sınırı muhammet.vtt)
- 1,5 sn'den uzun sessizlik çıkmadı (kesilen yok).
- Seslendirilen metinler aynı klasörde: mark.txt, muhammet.txt (düzeltilmiş hâl).

## Metinde yapılan değişiklikler (kaynak kontrolü sonucu; ref dosyalarına dokunulmadı)
Mardin, İnegöl, Fethiye ve Eskişehir olayları sondakika.com kaynaklarıyla örtüştü (yaş, ad, yer, tarih, olay). Değişenler:
1. Eskişehir: "Bu sabah ... fabrikadan çıkmaya çalışan kamyonun damperi, haberlere göre beton bloğa çarptı" -> "Bugün ... fabrikada, kamyonun açık damperi beton bloğa çarptı". Kaynak (DHA, 15.12 15:01) olay saatini ve kamyonun fabrikadan çıkmaya çalıştığını yazmıyor; doğrulanamadığı için çıkarıldı.
2. "Dört olayda da inceleme sürüyor" -> "Ölümle sonuçlanan üç olayda da inceleme sürüyor". Mardin, Fethiye soruşturması ve Eskişehir savcılık/polis incelemesi kaynakta var; İnegöl haberinde inceleme/soruşturma geçmiyor.
3. Ankara: "davasında karar yarın açıklanacak" -> "davasının duruşması yarın görülecek". Evrensel (02.11.2026) duruşmanın 16 Aralık'a ertelendiğini yazıyor (Merkez Ankara inşaatı, 15 Ağustos 2022, iki stajyer öğrenci). Kararın o gün açıklanacağını doğrulayan kaynak bulunamadı; cümle çıkarılmadı, duruşma olarak düzeltildi.
4. Muhammet: "yeni başlayan on dokuz yaşındaki çırağa" -> "yeni başlayan her çalışana". Kaynak işçinin çırak ya da yeni başlayan olduğunu söylemiyor.
5. Mevzuat cümlesi (6331 m.17): "işe başlamadan önce, iş değiştiğinde ve düzenli aralıklarla eğitmek" -> "işe başlamadan önce, çalışma yeri veya iş değişikliğinde, iş ekipmanı değiştiğinde ya da yeni teknoloji uygulandığında eğitmek ve bu eğitimi düzenli aralıklarla tekrarlamak". Yalnız o cümle.
6. 25 m cümlesi: ref dosyadaki eski biçim ("yaklaşılmaz, gerekirse") ~/isgpro/CLAUDE.md § 9'daki geçerli biçimle değiştirildi: "İş makinesinin yirmi beş metre yakınına girilmez. Gerekirse ..." (anlam aynı; site betiği zaten bunu uyguluyor, ses ile sayfa aynı kalsın diye sese de uygulandı).
Taziye (Muhammet metninin başı) aynen duruyor. 18 yaş altı, ISIG Meclisi rakamı, HABAS/Amasra, Bursa servis haberi eklenmedi. İnegöl işçisi kaynakta adıyla geçiyor, metinde ve sayfada ad YOK.

## Doğrulanamayan / dikkat
- Ankara davasında kararın 16 Aralık'ta açıklanacağı doğrulanamadı (yalnız duruşma günü doğrulandı; savcı mütalaasını Temmuz 2026'da vermiş).
- Mardin haberinde olay saati "akşam saatleri", İnegöl 21.00, Fethiye 16.00 civarı (kaynaklarda); "Aynı akşam" ifadesi Fethiye (16.00) için kullanılmadı, Mardin ve İnegöl için geçerli.

## İstatistik
4 yeni kayıt eklendi (hepsi yeni; tür: mevcut "Yüksekten düşme" x3, "Düşen cisim"). Toplam kayıt 92 -> 96. Eklenenler: Mardin Artuklu (1 ölü), Bursa İnegöl (1 yaralı), Muğla Fethiye (1 ölü), Eskişehir (1 ölü).

## Site
Yayında ve canlı doğrulandı: https://isg-pro.com/haberler/2026-12-15-mardin-asansor-boslugu-inegol-fethiye-eskisehir-damper
5 kaynak bağlantısı (4 haber + Ankara dava haberi Evrensel), mevzuat 6331 m.17, YouTube videosu yok (cron sonradan eşler). Veri: ~/isgpro/haber-arsivi/veri/2026-12-15.json. Yayın cron'una (144) dokunulmadı. Cron `mark_aralik15.txt` adını görmediği için sayfa elle hazırlandı.
