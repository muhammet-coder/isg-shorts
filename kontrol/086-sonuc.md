# Görev 086 — Deneme kullanıcısının çıktıları zorunlu ÖRNEKTİR

Durum: TAMAM, canlıda (https://isg-pro.com/app.html içinde `ornekSarmal` doğrulandı).

## Değişen dosyalar (repo: muhammet-coder/isg-pro-app)
- `public/app.html` — ortak çekirdek (`denemeMi`, `ornekMi`, `ornekKilit`, `ornekSarmal`, `ornekOfis`, `ornekOnizle`); `yazdirBelge`, `downloadDoc`, `ofisIndir` ve belge önizlemesi bu çekirdekten geçer; bilgi notu (belge formunda `#denemeNot` + Paketim kartı).
- `test/security.test.js` — yeni bölüm 25b (7 kontrol).
- `test/deneme-ornek.e2e.js` — Playwright uçtan uca test (deneme ve aktif firma, tüm belge türleri).

## Davranış
- Lisans `deneme` iken: önizlemede, Yazdır/PDF'te, HTML indirmede, Word/Excel'de üstte kırmızı "ÖRNEKTİR / DENEME SÜRÜMÜ — geçerli belge değildir" bandı + alt satır + büyük silik çapraz "DENEME - ÖRNEKTİR" filigranı (isg-pro.com filigranı kalır). Word/Excel'de metin satırı olarak (filigran yerine üst+alt satır).
- `ornekChk` denemede işaretli + kilitli; belge başlığındaki "— ÖRNEKTİR / TASLAK —" satırı da denemede zorunlu. Kayıtlı JSON'a deneme zoruyla `ornek:true` yazılmaz.
- Aktif lisansta `ornekSarmal`/`ornekOfis` girdiyi AYNEN döndürür; stil/CSS değişmedi, bilgi notu yalnız denemede görünür.
- Çıktı anında bant yeniden eklenir: kullanıcı önizlemede DOM'dan silse bile yazdır/indirme çıktısında geri gelir.

## Sunucu tarafı (madde 2)
Sunucuda belge üreten/indiren uç YOK (belgeler tarayıcıda üretiliyor). Bu yüzden istemci tarafı uygulandı. KASITLI ZAYIFLIK: kullanıcı indirdiği HTML'i elle düzenleyebilir veya geliştirici araçlarıyla `denemeMi()`'yi değiştirebilir; Word/Excel çıktısı da açıldıktan sonra düzenlenebilir. Tam çözüm için belgeleri sunucuda üretmek gerekir.

## Testler
- `npm test`: ÖNCE 471 geçti / 8 kaldı; SONRA 478 geçti / 8 kaldı (aynı 8 eski hata, yeni hata yok).
- Playwright e2e (`test/deneme-ornek.e2e.js`): deneme firması → 31 çıktı yolunda (25 belge türü seçeneği + Örnek Şantiye + liste çıktıları) önizleme/PDF/HTML/Word bant+filigranlı, kutu kilitli; aktif firma → hiçbirinde yok, kutu serbest; sayfa hatası yok. Veri zorunlu 8 türde (DOF, EGITIM, EVRAK, EKIPMAN, TASERON, YDEGER, MSDS, HESAP) boş formla belge üretilmediği için ortak çıktı hunisi sentetik belgeyle sınandı (aynı fonksiyonlardan geçiyor).
- Görsel/PageSpeed: aktif lisansta çıktı HTML/CSS aynı; yalnız küçük gizli `#denemeNot` eklendi.

## Kapsam dışı / dikkat
- Yerel demo modu (sunucusuz, `lisans` yok): deneme sayılmaz, bant eklenmez.
- `/ornekler`, `/talimatlar`, `/tabelalar` gibi statik sayfalar uygulamanın çıktısı değil; dokunulmadı.
- Çalışma verisi yedeği (JSON "kaydet" dosyası) belge değil, bantsız.
- Kayıtlı oturum JWT'sinde `lisans.durum` `/api/me`'den gelir; lisans satın alınınca sayfa yenilenene kadar eski durum kalabilir (ödeme sonrası yönlendirme sayfayı yeniler).

## Geri alma
Yedek: `/home/ajan/isg-site/086/yedek/app.html.oncesi`. Git:
`git revert -m 1 3649cf6 && git push origin seo-guncelleme-v88` (birleştirme commit'i 3649cf6, öncesi 46c24df). Dal: `deneme-ornek`.
