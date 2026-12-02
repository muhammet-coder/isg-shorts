# 071: isg-pro.com 02.12 gecesi gerçekten kapalı mıydı? (069'u düzeltme)

## Sonuç (kısa)
- **Uzun bir kapanma yok, kanıtla.** Sunucunun kendi 5 dk'lık yoklaması 01.12 22:00 → 02.12 08:25 UTC arası her seferinde `site=200` verdi; uygulama konteyneri 15 saattir, Caddy 13 gündür kesintisiz (yeniden başlama 0, OOM yok), Caddy günlüğünde bu aralıkta 5xx/`connection refused` yok (son hata 01.12 16:06 UTC = bilinen güncelleme anı).
- **Kısa kopma (en çok birkaç dakika) olmuş olabilir; kesin kanıtlanamadı.** "Tekrar açıldı" mesajı gerçek bir başarısız yoklamayı gösterir. Zamanı: 09:44 TR = 06:44 UTC. Durum kaydında 06:35 UTC'de `ping=FAIL` var (07:05'te de bir tane). Bu yüzden en olası senaryo: **06:35–06:40 UTC arası n8n'in ağı/DNS'i kısa süre koptu**; yoklama o an başarısız oldu, 06:40–06:44'te başarılı oldu.
- Kayıt dışı kalan açık: kopma 5 dk'lık örneklerin arasına sığacak kadar kısaysa kayıtta görünmez. Ziyaretçi sayısı veya Cloudflare 52x oranı bu makineden görülemedi (Cloudflare anahtarı/analitiği yok).

## 069 neden eksik kaldı
1. Yalnız `olaylar.log`'a baktı (5 dk'lık örnek; kısa kopmayı görmez) ve "site hiç kapanmadı" dedi. Oysa Telegram'daki "tekrar açıldı" ayrı bir akıştan geliyor ve başarısız yoklamayı gösterir. Bu çelişki 069'da sorgulanmadı.
2. Mesajların hangi akıştan geldiğini bulmadı (aşağıda). n8n'e ve Radore'ye erişim yoktu; bu yüzden 069 "elemeyle" ilerledi.
3. Not: "Helsinki'deki durum kaydı" ifadesi yanlış. `durum` dalı, **Radore'deki site sunucusunda** çalışan betikten (`durum-gonder.sh`) gelir (Docker: isg-platform + n8n orada). Helsinki (Hetzner) yalnız ajanın makinesi.

## 1) Mesajları kim gönderiyor?
Repoda `deploy/n8n/` altında iki ayrı n8n akışı, ikisi de Radore'deki n8n'de:
| Mesaj | Akış | Mantık |
|---|---|---|
| "🚨 Güncelleme sorunu" | `github-guncelleme` (3 dk'da bir) | SSH ile `guncelle` çalıştırır. Çıktıda "ZATEN GUNCEL/MESGUL" yoksa ve "TAMAM" yoksa, SSH hatası dahil, uyarı verir. Aynı hata metni tekrarlanırsa susar. **Siteyi yoklamaz**; ağ/SSH kopması da bu uyarıyı üretir. |
| "🚨 AÇILMIYOR" / "✅ tekrar açıldı" | `Site Yoklama (isg-pro.com)` (5 dk'da bir) | n8n'in kendisi `https://isg-pro.com/` adresine GET atar, zaman aşımı **15 sn**, yeniden deneme **yok**. **Tek** başarısız yoklama = "açılmıyor". Durum değişince bir mesaj atar. |
Önemli: yoklama siteyle **aynı makineden** ve Cloudflare üzerinden (kendi alan adı) yapılıyor. Makinenin/n8n'in kendi ağı kopunca site açık olsa da "kapalı" görünür. Telegram da aynı ağı kullandığı için "AÇILMIYOR" mesajı gitmemiş olabilir; yalnız toparlanma mesajı ("tekrar açıldı") ulaşmış olabilir. n8n günlüğünün son satırlarında `getaddrinfo EAI_AGAIN api.telegram.org` ve bir SSH hatası var, yani n8n'in DNS/ağı daha önce de kısa süreli koptu (zamanı günlükte yok).

## 2) Zamanlar (UTC; TR = +3)
| An | Zaman | Kaynak |
|---|---|---|
| "Güncelleme sorunu" | 01.12 22:41 | n8n güncelleme akışı (SSH/ağ hatası; sunucu 22:40 ve 22:45'te 200 verdi) |
| Başarısız yoklama (çıkarım) | ~06:35–06:40 | host `ping=FAIL` 06:35 |
| "Tekrar açıldı" | 02.12 06:44 | n8n yoklama akışı |
| Süre | **en çok ~9 dk** (en olası 5 dk civarı) | çıkarım |
n8n çalışma geçmişindeki hata metinleri (zaman aşımı/DNS/SSL) bu makineden okunamadı (n8n'e ve Radore'ye erişim yok). Kesin metin için n8n arayüzünde iki akışın 22:30–06:50 UTC çalışmalarına bakılmalı.

## 3) Ziyaretçi açısından
Doğrudan ölçüm yok (Cloudflare analitiği, erişim günlüğü Caddy'de kapalı). Dolaylı: sunucu içinden Cloudflare'e giden yoklamalar sürekli 200; sertifika 01.03.2027'ye kadar geçerli; Caddy ACME yenileme bilgisi 00:31 ve 07:31'de normal alındı (ağ çalışıyordu). Bir ziyaretçi 06:35 civarı birkaç dakika hata görmüş olabilir; uzun süre değil.

## 4) Sebep ve tekrar riski
**Sebep (en olası):** Radore tarafındaki n8n/sunucunun dışa giden ağı veya DNS'i kısa süre koptu; tek yoklamaya bakan akış bunu "kapalı" saydı. Önceki benzerler: 25.11 00:30–01:00 ve 30.11 00:50 (github/dns/ping FAIL), yani **tekrar eder**. Radore'de bakım/kesinti kaydını görmek için panel gerekir.
**Risk:** Yanlış alarm ve bu kısa kopmalar tekrar edecek. Düzeltme n8n'de: yoklamada 2 ardışık hata şartı + yeniden deneme + dış (Cloudflare dışı) bakış. Akış n8n'e elle aktarıldığı için ve sunucuya erişim olmadığı için **uygulanmadı**; siteye, veriye, akışlara dokunulmadı.

## Otomatik müdahale kuruldu (kısmen)
Ajan Radore'ye giremediği için müdahale iki parçaya bölündü:
1. **Dış nöbetçi (AKTİF):** Helsinki'de cron `*/5` (gece dahil) `isgpro/site-nobetci.sh` siteyi dışarıdan yoklar. 3 denemede (20 sn arayla) `/` ve `/rehber` 200 vermezse teşhis alır (kod, Cloudflare başlıkları, DNS, sertifika, `durum` dalı, çalışan sürüm ↔ GitHub) ve **tek** Telegram mesajı atar: ne oldu / ne denedim / ne gerekli. Aynı olay için tekrar yazmaz, düzelince "tekrar açık" der. Sahte adresle test edildi (mesaj üretildi, düzelme yolu çalıştı); gerçek arıza yaşanmadı.
2. **Sunucu müdahalesi (HAZIR, KURULMADI, TEST EDİLMEDİ):** `kontrol/071-mudahale/sunucu-mudahale.sh`. Sırayla `docker compose up -d` → uygulama+Caddy yeniden başlatma → `guncelle` tekrar → son yedeğe geri dönme dener; her adımdan sonra siteyi doğrular, 3 adım sonunda düzelmezse "DUZELMEDI" döner. Veri, `.env`, Caddyfile'a dokunmaz, silme yok, ödeme/yükseltme yok. Çalışması için Radore'deki n8n "Site Yoklama" akışında 2 ardışık hatada SSH ile bu betiği çağıran bir adım gerekir (Muhammet/n8n erişimi ile kurulmalı).
Dikkat: "geri alma" adımı `guncelle.sh`'taki yöntemin aynısı; yine de ilk kez bir arıza anında çalışacağı için önce elle `bash sunucu-mudahale.sh` ile (site açıkken "zaten açık" döner) denenmesi önerilir.
