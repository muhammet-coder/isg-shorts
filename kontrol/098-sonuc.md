# Görev 098 — Starter çalışan sınırı 50 → 10

Tarih: 06.12.2026 · Dal: `starter10-098` → `seo-guncelleme-v88` (`4d5d282`, birleştirme `e5ec622`) · Yedek: `/home/ajan/isg-site/098/yedek/`

## Yapılanlar
- **Uygulama (app.html):** `PAKET.starter.personel` 50 → 10; Paketim özellik listesi "10 çalışana kadar" + "En fazla 3 kullanıcı". Starter'da sınır aşılınca Paketim'de "Starter 10 çalışana kadar; daha fazlası için Professional. Mevcut kayıtlarınız korunur, yeni çalışan eklenemez." uyarısı. Professional 250, Enterprise sınırsız: değişmedi.
- **Sunucu (`src/calisan-siniri.js`, `db.js calisanEkle`, `server.js POST /api/calisanlar`):** Önceden sunucuda çalışan sınırı YOKTU (yalnız istemci rozeti). Şimdi starter 10 / pro 250 / ent sınırsız sunucuda zorlanıyor; aşımda 403 + `kod: calisan-siniri` + "Starter 10 çalışana kadar; daha fazlası için Professional." OSGB hesap tipi paket sınırından muaf (kendi müşteri/personel modeli).
- **Mevcut Starter aboneleri:** sınırı zaten aşmış hesaplar BOZULMAZ (kayıt, listeleme, güncelleme, belge üretimi, hatta yeni ekleme kilitlenmez). Yalnız sayısı tam 10 olan veya altındaki hesaplar 11'e çıkamaz.
- **Panel (089 Kullanıcılar & Hareketler):** "📏 Sınır üstü Starter hesaplar" kartı (`hareket/ozet → sinir_ustu_starter`); sahip/test hesapları (haric) listelenmez, yani Muhammet'in ve örnek hesaplar etkilenmez/listelenmez.
- **Fiyat sayfası (index.html, en.html):** Starter = "En fazla 3 kullanıcı" + "10 çalışana kadar" (eskiden "3 çalışana kadar"); Professional "50" → "250 çalışana kadar" (Paketim ile aynı); Enterprise "50'den fazla (Plus)" → "Sınırsız çalışan".
- **Asistan (bilgi.js):** yeni "Paketimde kaç çalışan kaydedebilirim?" rehberi.
- **Dokunulmayan mevzuat:** "her 50 çalışana 1 ekip" vb. (app.html acil durum / ilkyardım, rehber HTML, bilgi.js 2–50 çalışan temsilci).

## Test
- Yeni: `npm run test:calisan` → 28 geçti, 0 kaldı (sunucu 10 sınırı, 403 + mesaj, reddedilen kayıt yazılmaz, pro 250/251, ent/OSGB sınırsız, 14 çalışanlı eski hesap bozulmaz, panel listesi, istemci–sunucu eşitliği, fiyat sayfası metinleri, mevzuat metni dokunulmamış).
- Mevcut: cikti 82/0 · guvenlik 176/0 · icerik 54/0 · sistem 26/0 · yillik 39/0 · `npm test` 523 geçti / 8 kaldı (8'i önceden var olan UTF-8 BOM / yönetim kipi / PDF düğmesi hataları; yeni hata yok).

## Etkilenen hesap sayısı
Canlı veritabanına bu oturumdan erişilemedi; kesin sayı yayından sonra panelde **Kullanıcılar & Hareketler → "Sınır üstü Starter hesaplar"** kartında görünür (sahip/test hariç). Yerel testte yalnız test hesapları vardı.

## Açık / dikkat
- **"En fazla 3 kullanıcı" sunucuda zorlanmıyor:** kodda starter için kullanıcı sınırı 3 değil (`firmalar.max_kullanici` varsayılan 10, panelden ayarlanır). Metinlerde 3 olarak yazıldı (talimat gereği); gerçek zorlama istenirse ayrı görev.
- Sözleşme metni çalışan sayısı içermiyor; sürüm yükseltip yeniden onay istememek için değiştirilmedi.
- Sınırı zaten aşmış hesaplar yeni çalışan ekleyebilmeye devam eder (talimat gereği kilitlenmedi); büyümeyi kısıtlamak istenirse `calisan-siniri.js` `karar()` içinde `engel: sayi >= sinir` yapılır.
- Cloudflare önbelleği: fiyat sayfası için Purge Cache elle gerekebilir.

## Geri alma
`cd /home/ajan/isg-site/086/app && git checkout seo-guncelleme-v88 && git revert -m 1 e5ec622 && git push origin seo-guncelleme-v88` (yaklaşık 3 dakikada otomatik yayın). Dosya yedekleri: `/home/ajan/isg-site/098/yedek/`.
