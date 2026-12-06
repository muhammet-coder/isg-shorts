# Görev 104 — Kayıt formunda Turnstile kutusu görünmüyordu

**Kök neden:** "Ücretsiz Deneyin (14 gün)" sekmesi `girisSekme(true)` ile açılıyor; bu işlev `kForm`'u gösteriyordu ama `tsCiz('tsKayit')` çağırmıyordu. `tsCiz` yalnız `girisPaneliGoster()` (şifre unuttum/yeni parola akışı) ve api.js `onload` anında (kForm o an açıksa) çağrılıyordu. Normal ziyaretçi sekmeye api.js yüklendikten sonra tıkladığı için kutu hiç çizilmiyordu. CSP (yalnız report-only, challenges.cloudflare.com izinli), önbellek (`/app` → `no-store`, `cf-cache-status: DYNAMIC`), sunucu anahtarı ve `hide` sınıfı sorun değildi.

**Değişiklik:** `public/app.html` `girisSekme()` içine `if(kayit)tsCiz('tsKayit')`; ayrıca api.js yüklenemezse (engelleyici/ağ) `#tsKayit` içinde açıklayıcı mesaj. Commit `55f4576` (seo-guncelleme-v88, canlıda).

**Doğrulama:**
- Yerel (Cloudflare test anahtarı): kutu çizildi, token alındı (`kanit/sonra.png`).
- Canlı (gerçek Chromium, hesap/form gönderimi YOK): `TS.site=0x4AAAAAAGi3gsaoX67DZ-OB`, api.js 200, widget çizildi, "Verify you are human" kutusu kayıt düğmesinin üstünde görünüyor (`canli.png`). Headless Chromium otomasyon olarak algılandığı için tıklamada token alınamadı (`canli-tik.png`); gerçek tarayıcıda Muhammet'in bir kez denemesi gerekir.
- `npm test`: 523 geçti, 8 eski hata (değişmedi).

**Not (kilitlenme):** Cloudflare sunucudan erişilemezse sunucu zaten açık hata (fail-open) veriyor. İstemci tarafında api.js hiç yüklenemezse (engelleyici) sunucu boş jetonu reddeder; kullanıcı mesajı görür. Bunu gevşetmek botlara kapı açar, bu yüzden bilerek gevşetilmedi.

**Yedek / geri alma:** `~/isg-site/086/104-yedek/app.html.orig`. Geri alma: `cd ~/isg-site/086/app && git revert 55f4576 && git push origin seo-guncelleme-v88`
