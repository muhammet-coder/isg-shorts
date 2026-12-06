# Görev 099 — Professional: en fazla 9 kullanıcı + 150 çalışan

Canlı: `isg-pro-app` `seo-guncelleme-v88` → `4e0af49` (dal `pro-099`, birleştirildi). 098 (Starter 10) zaten yayındaydı; üstüne uygulandı.

## Yapılanlar
1. Pro çalışan sınırı 250 → 150: `src/calisan-siniri.js` (SINIR.pro), `app.html` PAKET.pro.personel + Paketim metni, fiyat sayfası (tr/en), asistan SSS (`bilgi.js`). Mevzuat metinleri dokunulmadı. Sözleşme metninde sayı yoktur (yalnız "kullanıcı sayısı sınırı"), değişmedi.
2. Kullanıcı (hesap) sınırı: önceden yalnız `firmalar.max_kullanici` (varsayılan 10, pakete bağlı değil) vardı. Şimdi sunucuda `kullaniciEkle` içinde: Starter 3, Pro 9, Enterprise/OSGB paket sınırı yok. Metinlerde "En fazla 9 kullanıcı". Yönetici `max_kullanici`'yı elle paket sınırından DÜŞÜK tutarsa o geçerli kalır. Platform tarafı (yönetici panelinden/kayıtta hesap açma) etkilenmez.
3. Mesajlar: Starter → "…Professional'a geçin"; Pro çalışan → "Professional en fazla 150 çalışana kadar. Bu sınırın üstü için iletişime geçin: /#iletisim"; Pro kullanıcı → "en fazla 9 kullanıcı… iletişime geçin: /#iletisim" (sitedeki İletişim bölümü). HTTP 403, kod `calisan-siniri` / `kullanici-siniri`. Enterprise etkilenmez.
4. Mevcut hesaplar: sınırı AŞMIŞ hesap bozulmaz (098 ile aynı kural): kayıtlar durur, listeleme/belge çalışır, yeni ekleme kilitlenmez; yalnız tam sınırdaki (=150 / =9) hesap engellenir. Paketim'de Pro için uyarı metni eklendi. Panel (089/hareket) yeni kart: "Sınır üstü Professional / kullanıcı" (Pro çalışan>150 veya aktif kullanıcı>9; Starter kullanıcı>3). Sahip/test hesapları (Muhammet'in hesabı, örnekler) listeden hariç (mevcut `haric` sınıfı).
   - Etkilenen hesap sayısı: canlı veritabanı bu makineden okunamadı (Radore). Sayı yayından sonra panel → Hareket → "Sınır üstü Professional / kullanıcı" kartında görünür; hiçbir hesap değiştirilmedi.

## Testler
- Yeni `npm run test:pro099`: 28/28 (tablo, metin, 150/151, 9/10 kullanıcı, Starter 3/4, Ent/OSGB, eski hesap korunur, panel listesi).
- 098 testi 150'ye güncellendi: 28/28. cikti 82/82, güvenlik 176/176, içerik 54/54, sistem 26/26, yıllık 39/39.
- `npm test`: 523 geçti, 8 kaldı (mobil/Office eski hatalar, değişmedi).

## Dikkat
- Aşmış hesap yeni ekleme yapabilir (talimat: kilit yerine uyarı); sınırsız büyümeyi istemiyorsan "aşmışta da engelle" tek satırlık değişiklik.
- Sözleşme SURUM artırılmadı (testler sabitliyor).

## Geri alma
`git revert -m 1 4e0af49` ve push (seo-guncelleme-v88). Yedek kopya: `~/isg-site/099/yedek/{src,public,test}`.
