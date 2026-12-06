# Görev 097 — Yıllık işyeri tavanı şeffaflığı (SONUÇ)

Canlı: `isg-pro-app` `seo-guncelleme-v88` → `b6cea00` (özellik commit'i `2291c8a`, dal `yillik-097`). Tavan DEĞİŞMEDİ: yıllık Starter 3 / Professional 9 / Enterprise-OSGB sınırsız; aylık 1 / 3 / sınırsız aynen. Sunucu zorlaması (`isyeri-yillik`) aynı kapıda.

## Yapılanlar
1. **Paket metinleri** — fiyat sayfası (`index.html`, `en.html`), uygulama içi Paketim özellik satırları ve sözleşme 7.4: "Starter yılda 3, Professional yılda 9 farklı işyeri; daha fazlası için Enterprise", Enterprise "sınırsız". Eski ifadelerle çelişki yok.
2. **Sayaç** — `GET /api/cikti-izni/isyeri-sayac`; Paketim'de kart ("Bu yıl kullanılan işyeri: X / 3|9|sınırsız" + kullanılan işyerleri listesi, unvan ve son çıktı tarihi), ana ekran rozetinde 🏢 X/N. Deneme: açıklama metni; Enterprise/OSGB: "sınırsız".
3. **Sınır mesajı** — Pro: "Yıllık işyeri hakkınız doldu (9/9). 10 ve üzeri firmaya hizmet için Enterprise paketine geçin, iletişime geçin: …". Starter: Professional (9) / Enterprise yönlendirmesi. Mesaj TEK kaynaktan (`yillikDoluMesaj`); 403 gövdesi ve sayaç `mesaj_dolu` aynı metni taşır; gövdede `sinir`, `kullanilan`, `onerilen` var; istemci engel kutusu sunucu mesajını gösterir + "Paketim" düğmesi.
4. **Unvan normalizasyonu** — büyük/küçük harf, I/ı/İ/i, boşluk, noktalama, A.Ş./AŞ/Anonim Şirketi, Ltd. Şti./Limited Şirketi/L.T.D., San./Tic. ekleri farklı işyeri sayılmaz. **Geriye dönük**: sayımda saklı `unvan_norm` + orijinal `unvan`'dan yeniden hesaplanan norm birlikte kümelenir (veri silinmedi/değişmedi; yalnız sayım). Eşleşme (hak devri) de aynı. Bulanık eşleme YOK ("A Şantiye" ≠ "B Şantiye"; "Ahmet A Yapı" ≠ "Ahmet S Yapı" — tek harf yalnız ardışık "A Ş" ise ek).
5. **Panel (089)** — "Hesap bazında yıllık işyeri istisnası": firma no + adet (1–20) + gerekçe (zorunlu, ≥3). Yeni `cikti_isyeri_ek` tablosu: silme/güncelleme SQLite tetikleyicisiyle kapalı, HTTP silme ucu yok, `denetim_izi`'ne yazılır. Tavan = paket tavanı + son 365 günde verilen ek haklar (mevcut +1 işyeri-hakkı mekanizmasındaki 365 gün mantığıyla aynı). Aylık 1/3 sınırı bu istisnadan etkilenmez.

## Testler
`npm run test:yillik` 39/39 (yeni) · `test:cikti` 82/82 · `test:guvenlik` 176/176 · `test:icerik` 54/54 · `test:sistem` 26/26 · `npm test` 523 geçti, 8 kaldı (başlangıçta da aynı 8 eski hata). e2e (tarayıcı): `yillik-097.e2e` 8/8, `cikti-izni.e2e` 15/15, `icerik-094.e2e` TAMAM, `deneme-ornek.e2e` eksik yok.
Gerçek tarayıcıda doğrulandı: rozet 🏢 9/9, Paketim kartı + 9 unvanlık liste, yeni işyerinde engel kutusu sunucu mesajıyla birebir.

## Dikkat / Muhammet'in kararı gereken
- **Sözleşme sürümü artırılmadı** (`SURUM = 2026-12-06`; iki eski test sürümü sabitliyor). 7.4 maddesine yalnız mevcut tavanların sayıları ve normalizasyon cümlesi eklendi. Hukuken yeni sürüm isteniyorsa SURUM artırılmalı ve o iki test güncellenmeli.
- `index.html` Starter kartında "3 çalışana kadar", Paketim'de "50 çalışana kadar" yazıyor (097 öncesi var olan tutarsızlık; dokunulmadı).
- Normalizasyon değişikliği nedeniyle bazı eski kayıtlar birleşir → sayılan işyeri sayısı düşebilir (istenen davranış). İşyeri tablosundaki (`cikti_isyerleri`) mevcut kayıtlar silinmez; yalnız yeni çıktıda aynı işyeri bulunursa birleştirme mevcut mantıkla yapılır.
- Cloudflare önbelleği: `index.html` değişikliğini görmek için Purge Cache gerekebilir.

## Yedek ve geri alma
Yedek: `/home/ajan/yedek/isg-app-097-oncesi-202612061000.tgz` (kod, node_modules hariç); önceki commit `a62652e` (`/home/ajan/yedek/097-oncesi-commit.txt`).
Geri alma (canlı dal, yeni commit olarak, geçmiş silinmez):
```
cd /home/ajan/isg-site/086/app && git checkout seo-guncelleme-v88 && git revert -m 1 b6cea00 && git push origin seo-guncelleme-v88
```
`cikti_isyeri_ek` tablosu geri almada veritabanında kalır (zararsız; kod onu okumaz).
