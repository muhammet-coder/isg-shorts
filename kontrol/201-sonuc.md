# Görev 201 – İşyerlerinde Acil Durumlar Yönetmeliği değişikliği (RG 31.12.2026/33477)

## DURUM: KISMEN TAMAM — tam metin ve Ek-1 alınamadı
- Bu makineden resmigazete.gov.tr'ye doğrudan erişim yok (curl bağlanamadı); sayfa web-fetch aracıyla okundu (`.../20261231-16.htm`, HTTP 200). Araç **birebir tam metin vermedi** (kısa alıntı + özet; Türkçe karakterler bozuk, bazı bent harfleri okunamadı). mevzuat.gov.tr denenmedi (araç resmî sayfayı okuduğu için).
- **Ek-1 okunamadı** (`.../20261231-16-1.pdf` taranmış; makinede pdftoppm/OCR yok). Ek-1'in içeriği hiçbir yere yazılmadı, uydurulmadı.
- İkincil site özetine dayanılmadı. Birebir metin + Ek-1 için: erişimi/OCR'ı olan bir oturumda sayfa kaydedilip dosya tamamlanmalı (açık iş).

## Kaydedilen dosya
`~/isgpro/mevzuat/acil_durumlar_yonetmeligi_2026-12-31.md` (yeni klasör; madde madde özet, kısa resmî alıntılar, doğrulama durumu). Tam metin bölümü YOK, çünkü alınamadı; dosyada açıkça yazıyor.

## Özet (resmî sayfadan okunan)
- Tanımlar: toplanma yeri (uzak, güvenli, kapasiteye uygun, görünür işaretli); acil durum ekipmanı; OED.
- Md. 2: ekipman hazır/bakımlı, görünür-ulaşılır; 100+ çalışanda OED (patlayıcı ortam ve yer altı maden çalışma alanlarında bulundurulmaz/kullanılmaz); OED için RG 9.12.2025/33102 yönetmeliği.
- Md. 3: öngörülebilir acil durumların önceliklendirilmesi. Md. 5: uyarı işaretleri Sağlık ve Güvenlik İşaretleri Yönetmeliğine uygun. Md. 6: tahliye planında OED yeri. Md. 8: yakındaki işyerlerini etkileme ihtimali, koordinasyon.
- Md. 7 tatbikat: maden → Maden İSG Yönetmeliği; diğerlerinde **yangın tatbikatı her yıl zorunlu**; diğer acil durumlar için **çok tehlikeli 2 / tehlikeli 4 / az tehlikeli 6 yıl** (en geç); ayrı veya birleşik yapılabilir.
- Geçici Md. 4 OED: 500+ → 1.1.2027; 200–499 → 1.1.2028; 100–199 → 1.1.2029.
- Geçici Md. 5: mevcut planlar yürürlükten 1 yıl içinde revize; önceki tatbikatlar mevcut periyot sonuna kadar geçerli. Yürürlük: yayım tarihi (31.12.2026).
- Acil durum ekipleri: değişiklik içeren madde görülmedi; ama Ek-1 okunamadığı için "değişmedi" denmedi.

## Görevdeki bilgilerle uyuşmazlık / fark
- Tatbikat 2/4/6 yıl, OED kademeleri, 1 yıl revizyon, geçerlilik: **görevdekiyle uyuştu**.
- Fark: 2/4/6 yıl yangın için DEĞİL, yangın dışı acil durumlar içindir; yangın her yıl. OED'nin patlayıcı ortam/yer altı maden istisnası Geçici Md. 4'te değil Md. 2'dedir.
- Eksik: görevde istenen "ekipler ve görevleri" için resmî metinde yeni hüküm bulunamadı/Ek-1 okunamadı.

## Eklenen talimat satırları (yalnız ekleme; yedekler `.yedek-201`)
- `~/isgpro/CLAUDE.md` → yeni "## 11. İşyerlerinde Acil Durumlar Yönetmeliği değişikliği" bölümü (sonda; öncekilere dokunulmadı). Yedek: `CLAUDE.md.yedek-201`.
- `~/yorum191/taslak_yonerge.txt` → sonuna 1 satır (ACIL DURUM/TATBIKAT/OED). Yedek: `taslak_yonerge.txt.yedek-201`.
- Bülten/acil durum planı için ayrı yönerge dosyası aranmadı; § 11 CLAUDE.md'de bunları kapsıyor.

## Etkilenen şablonlar (DEĞİŞTİRİLMEDİ; yol: `~/isgpro/haber-arsivi/site/`)
| Dosya | Eski ifade | Olması gereken |
|---|---|---|
| `src/rehber/acil-durum-plani-nasil-hazirlanir.html` satır 7,14,20 (meta), 25 (Article JSON-LD), 27 (FAQ JSON-LD), 70, 98–99, 116 | "yılda bir tatbikat", "madenler dışındaki işyerlerinde en geç yılda bir" | Yangın tatbikatı yıllık; diğer acil durumlar çok tehlikeli 2/tehlikeli 4/az tehlikeli 6 yıl; OED (100+, kademeli) ve ekipman hazır bulundurma bölümü eklenmeli. Plan yenileme "2/4/6 yıl" ifadesi bu değişiklikten etkilenmiyor (resmî metinde plan yenileme maddesi değişmedi), ama tatbikat 2/4/6 ile karışmaması için ayrıştırılmalı. |
| `src/bilgi.js` 101 (adp-tatbikat), 485 (r-acil), 860 (SSS başlığı) | "Tatbikat yılda en az bir kez", "Yılda en az bir tatbikat zorunludur" | Yangın: yılda bir; diğer acil durumlar 2/4/6 yıl; maden hariç. |
| `public/app.html` 97–99 (not), 1759 (uyarı "en geç yılda bir tatbikat zorunlu"), 1834 ("Yılda en az bir kez ... senaryolu tatbikat"), 3099–3100 (hesaplayıcı: "ADP Yön. m.13 — yılda en az 1"), 3838/3850 (yıllık eğitim/tatbikat satırları) | Tek tatbikat, yıllık | Acil durum eylem planı üreticisinde yangın yıllık + diğer acil durum türleri için tehlike sınıfına göre 2/4/6 yıl alanı; OED (yer, 100+ işyeri) alanı; ekipman bakım/kontrol listesi; toplanma yeri tanımı; "plan 31.12.2027'ye kadar revize" uyarısı. |
| `src/haberler/*.html` | Yalnız rehber bağlantısı (ör. 2026-11-27, 11-29, 12-01, 12-02) | Metinsel değişiklik gerekmez; rehber güncellenince bağlantı doğru kalır. Ayrı bir acil durum haber sayfası bulunamadı. |
| `src/soru_bankasi.json` | Tatbikat süresini soran soru YOK (520 soruda yalnız "acil durum planı ana aşamaları" ve plan yenileme soruları; 32 acil durum konulu soru) | Değişiklik gerekmez; "plan kaç yılda yenilenir" sorusu (Md. 11 değişmedi) gözden geçirilmeli, tatbikat/OED yeni soru eklenebilir. |
| `~/isgpro/sorular/depo.jsonl` (2026-10-13-2 "Maden · tatbikat") | Maden tatbikatı | Maden Md. 13/2 hükmü değişmedi; etkilenmez. 2026-10-05-5 acil durum hazırlığı sorusu gözden geçirilmeli (tatbikat sıklığı içeriyorsa). |
| `~/isgpro/kaynaklar/acil-durumlar-yonetmelik.txt`, `isyerlerinde-acil-durumlar-yonetmelik.md` | 2021 konsolide metin (md. 13/2 "yılda bir") | Güncel değil; soru üretiminde mevzuat/ dosyasındaki yeni hükümler esas alınmalı. Üzerine yazılmadı. |
- isg-pro-app (mbc-muhasebe-repo vb.) taraması yapılamadı: arama komutu hook tarafından reddedildi. Sitedeki `public/app.html` uygulama üreticisi olarak tarandı; ayrı bir isg-pro-app deposu araştırılmadı → açık iş.
- Talimatlar klasöründeki `src/talimatlar/*.html` içinde "tatbikat" geçen satır bulunmadı (yalnız acil durum sözcüğü).

## Sır/gizlilik
API anahtarı yazılmadı. Telegram'a yalnız kısa mesaj gidecek.
