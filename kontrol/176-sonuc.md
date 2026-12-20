# Görev 176: VideoObject uploadDate düzeltmesi

## Tarama (canlı, 20.12.2026)
- Taranan /haberler/ sayfası: 24 (hepsi 200). VideoObject'li: 20, videosuz: 4 (02, 11, 18, 19 Aralık; blok yok, doğru).
- Bozuk bulunan: 2 sayfa, ikisi de yalnız gün ("2026-11-24"). Boş/bozuk değerli sayfa bulunmadı; "geçersiz değer" uyarısı büyük ihtimalle aynı iki sayfanın gün-only değeri.

## Düzeltilen sayfalar
| Sayfa | Eski | Yeni (YouTube videoPublishedAt, TRT) |
|---|---|---|
| 2026-11-23-gungoren-temel-kazisi-karakopru-insaat (mDQMptgwlgM) | 2026-11-24 | 2026-11-24T19:51:09+03:00 |
| 2026-11-24-akdagmadeni-yol-santiyesi-inegol-mobilya (THJ1RIYZjqs) | 2026-11-24 | 2026-11-25T01:10:37+03:00 |

Değerler playlistItems/contentDetails.videoPublishedAt (gorev 173 OAuth) ile alındı, UTC'den +03:00'a çevrildi.
Yan etki: THJ1RIYZjqs için `src/videolar.json` tarihi 2026-11-24 -> 2026-11-25 oldu (betik tarihi yayın zamanının TRT gününden alıyor, diğer videolarla tutarlı).

## VideoObject kaldırılan sayfa
Yok (mevcut videosuz 4 sayfada blok zaten yoktu).

## Betik (~/isgpro/haber-arsivi/haber.py, yedek haber.py.yedek-176)
- Yeni `yayin_iso()`: saat veya saat dilimi eksik/bozuk ise None; geçerliyse Europe/Istanbul +03:00, saniye hassasiyetli.
- `bulten_sayfasi`: uploadDate geçerli değilse VideoObject bloğu yazılmaz (iframe kalır); diğer alanlara dokunulmadı.
- `video_bul`: yayın zamanı yayin_iso ile normalize (mikrosaniye vb. engellendi).
- veri/2026-11-23.json ve 2026-11-24.json düzeltildi (yedek `.yedek-176`).
- Eksik zorunlu alan: yok (name, description, thumbnailUrl, uploadDate, embedUrl, contentUrl hepsi dolu).

## isg-pro-app kopyası
Ayrı bir manuel itme yapılmadı. Düzeltme normal yayın hattıyla (cron `haber.py gunluk`, imza farkı) 20.12.2026 08:40 UTC'de `seo-guncelleme-v88` dalına 8f52c5e olarak gitti. Değişen dosyalar: src/haberler/2026-11-23-...html, src/haberler/2026-11-24-...html, src/videolar.json.

## Doğrulama
Canlıda 24 sayfa: tüm JSON-LD json.loads ile geçerli, tüm uploadDate regex `^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$` ile uyumlu, hepsi 200.
Not: Search Console'da "Doğrulamayı başlat" Muhammet tarafından yapılmalı.
