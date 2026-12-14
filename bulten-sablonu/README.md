# İSG-PRO akşam bülteni şablonu (v5, 14 Aralık 2026'da onaylandı)

Muhammet'in onayladığı bülten biçimi. Haberler bundan sonra bu biçimle yapılır.

## Biçim
- 1920x1080, 24 fps, ~3,5 dk. Giriş şablonunun ilk 16 saniyesi (müzikli), BREAKING NEWS yerine **MBC WORLD TV** (assets/I2.mp4).
- Masa sahnesi: şablon stüdyosunun sabit karesi (assets/pl_001.png). Ekranlarda İSG-PRO ve MBC WORLD TV. Üç avatar masada TEK KARE, tek tek yakın çekim YOK. Konuşan değişince kamera yavaşça yaklaşır.
- Avatar setleri (kesilmiş, yavaş çekim): B4 = kadın sunucu, B3 = Mark (haber), F1 = Muhammet.
- Alt bant: haber başlığı + en fazla 3 madde. Altyazı bandın üstünde. Üstte İSG-PRO.COM bandı, sonda ABONE OL kartı.
- Son dakika havası yok; marka tanıtımı (İSG-PRO / MBC WORLD TV).

## Yeni gün bülteni için
1. Sesleri üret: kadın açılış (j), Mark (m), Muhammet (u), kadın kapanış (k). Her biri için süre: t.json (dj, dm, du, dk, saniye).
2. assets/mark.vtt ve assets/muhammet.vtt'yi yeni sözcük zamanlı vtt ile değiştir.
3. audio.wav: assets/i.wav (16 sn giriş sesi) + j + 1 sn sessiz + m + 1 sn + u + 1 sn + k + 6 sn sessiz (44100 Hz mono) -> bu klasöre `audio.wav`.
4. build29.py içinde `S.append(L(...))` satırlarındaki haber başlıklarını/maddeleri ve zamanları (m0, u0 sonrası bölüm uzunlukları) yeni metne göre güncelle. Gün adı/tarihi için `AKŞAM BÜLTENİ · 14 ARALIK 2026` yazısını değiştir.
5. `bash run.sh` -> son video. Çıktı adını fin29.py içinde değiştir.
6. Başlık, açıklama, etiket üç ayrı kod kutusunda verilir; açıklamada zaman damgaları (0:00 Açılış, 0:30 Günün haberleri, uzman görüşü, kapanış) yeni sürelere göre.

## Notlar
- Avatar setlerini yeniden üretmek gerekirse: prep28.py (B3), prep28b.py (B4), prepF.py (F1); Veo klipleri ve seg.py için `u2net_human_seg.onnx` (https://github.com/danielgatis/rembg/releases/download/v0.0.0/u2net_human_seg.onnx) gerekir. Dosya büyük olduğu için repoda yok.
- Şablon stüdyo videosunun (haber.mp4, 107 MB) giriş kısmı I2.mp4'e işlenmiş, masa karesi pl_001.png; ikisi de burada.
- Taziye cümlesi yalnızca ölümlü haberde, Muhammet'in başında olur.
