# Görev 063: Patron Paneli'nde aboneyi pasife alma ve silme (30.11.2026)

Yayında: `isg-pro-app` / `seo-guncelleme-v88`, commit `d76c930`. Geri alma: `git revert d76c930` ve push
(veritabanına eklenen `pasif_ts` alanı ve `silinen_firmalar` tablosu zararsızca kalır).

## Panelde ne var (Firmalar & Lisanslar)
- Filtre: **Aktif** (varsayılan) / **Pasif** / **Tümü**; altında "N pasif abone gizli".
- İŞLEM sütununda mevcut butonların yanında: **Pasife al** (gri, göz kapalı) ya da pasif hesapta **Geri al**.
- **Kalıcı sil** (kırmızı) yalnız Pasif filtresinde.
- Hesap aç, +1 ay, +1 yıl, Süresiz, Askıya al / Aç aynen duruyor. Askıya alma ile pasiflik birbirinden bağımsız.
- Butonlar satır içinde alta sarar; dar ekranda tablo kendi içinde yana kayar.
- Üstteki özet kutuları (toplam / denemede / aktif lisans) artık pasifleri saymaz.

## Pasife alma
- Onay: "<FİRMA> pasife alınsın mı?"
- Giriş, veriler ve belgeler aynen kalır.
- Durur: patrona giden 062 bildirimleri (ilk işlem, gün özeti, bitiş, boş hesap), **müşteriye giden deneme
  hatırlatma e-postaları** (3 gün / son gün) ve "Deneme müşterileri" tablosundaki satır.
- Durmaz: ödeme alındı ve parola sıfırlama e-postaları.

## Kalıcı silme
- Yalnız platform anahtarıyla, yalnız pasif firmada.
- Önce özet (belge, işyeri verisi, çalışan, termin, kullanıcı, ödeme, sözleşme onayı), sonra firma adını yazma.
  Büyük/küçük harf farkı aranmaz.
- Firmanın bütün kayıtları silinir; buna **ödeme kayıtları, sözleşme onayları ve eski denetim izi** dahildir.
  Tamamlanmış ödeme varsa pencerede uyarı çıkar.
- Herkese açık forum yazıları silinmez; yazar "Silinen üye" olur ve hesapla bağı kesilir.
- Denetim kaydı: "platform sahibi: firma #N KALICI silindi (K kayıt)" + zaman. Unvan, ad, adres, IP yok.
- Silinen firma numarası yeniden verilmez; eski oturum jetonu reddedilir.
- Sunucudaki mevcut yedeklere dokunulmaz.

## Değişmeyenler
Talepler, Ödemeler, sözleşme onayları listeleri ve Sistem Durumu sayıları pasif firmaları göstermeye devam eder.

## Test
**Canlı panelde deneme yapılmadı:** platform anahtarı ajanda yok. Canlıda test firması da açılmadı (silinemezdi).
Gerçek abonelerin (ONATIR dahil) hiçbirine dokunulmadı.

Yerel kopyada, kendi oluşturduğum "TEST ABONE MÜHENDİSLİK" ile (geçici veritabanı): pasife al → filtrede gör →
geri al → askıya al / aç → pasife al → kalıcı sil. 39 kontrolün 39'u geçti
(1280 px, tablet 820 px, telefon 390 px; JavaScript hatası yok).

- `npm test`: önce ve sonra 471 geçti, 8 kaldı (aynı eski hatalar).
- Canlı: `/`, `/rehber`, `/haberler`, `/videolar`, `/oyun`, `/forum`, `/app`, `/panel`, `sitemap.xml`, `robots.txt`,
  `/api/saglik-durum` → 200. Pasife alma, silme özeti ve silme uçları anahtarsız → 403.
- Canlı `/panel` yeni kodu JavaScript hatası olmadan yüklüyor (anahtar girilmeden).

## Önce / sonra
Görüntüler yerel kopyadan, örnek verilerle. Kutu görünen simgeler test tarayıcısında emoji yazı tipi olmamasından.

Önce (tablet; sayfa 32 px yana taşıyordu):
![önce](063/once-tablet.png)

Sonra (tablet, Aktif):
![sonra aktif](063/sonra-tablet-aktif.png)

Pasif filtresi:
![pasif](063/sonra-pasif.png)

Kalıcı silme onayı:
![kalıcı sil](063/sonra-kalici-sil.png)

Telefon (tablo yana kaydırılmış):
![telefon](063/sonra-telefon-pasif.png)
