# 129 — Ajan makinesi disk temizliği (11.12.2026, ubuntu-4gb-hel1-2)

## Sonuç

| | Dolu | Boş | Oran |
|---|---|---|---|
| Önce | 35 GB | 1,2 GB | %97 |
| Sonra | 28 GB | 8,0 GB | %78 |

Kazanılan alan yaklaşık 6,9 GB. isg-pro.com (Radore) üzerinde hiçbir işlem yapılmadı; site yanıtı 200.

Önceki en büyükler: /home 29 GB, /usr 2,6 GB, /var 2,5 GB, /opt 1 GB.

## Silinenler (geri alma yok)

| Kategori | Kazanç |
|---|---|
| HuggingFace hub: k2-fsa/OmniVoice, openai/whisper-small ve xet önbelleği | 4043 MB |
| journalctl --vacuum-size=200M | 1839 MB |
| pip önbelleği (~/.cache/pip/http-v2) | 537 MB |
| npm cache clean --force (~/.npm/_cacache) | 427 MB |
| apt-get clean | 108 MB |
| /var/log altında dönmüş loglar (*.gz, *.[0-9]: syslog, auth, ufw, kern, dmesg, nginx, postgresql, apt, dpkg, letsencrypt, unattended-upgrades, btmp, alternatives) | 93 MB |

Not: OmniVoice modeli yalnız `~/omni_work/gen.py` deneme betiğinde kullanılıyor görünüyor. Betik yeniden çalıştırılırsa model (~4 GB) tekrar iner. venv (`~/omni_work/v`, 1,9 GB) duruyor.

## Bilerek bırakılanlar

- `~/.cache/hyperframes` (268 MB, içinde render tarayıcısı), prisma (36 MB), claude-cli-nodejs, fontconfig, `~/.npm/_npx`.
- `/tmp` (260 MB): hiçbir şey silinmedi. /tmp RAM diskidir (tmpfs), `/` alanını etkilemez. 7 günden eski dosyaların çoğu `/tmp/wt_072` altındaki bülten ses/video dosyaları (korunan tür).
- `~/isg-site` (3,3 GB), git depoları, veri/CSV/JSON dosyaları, venv'ler, anahtarlar, crontab, systemd ayarları, `~/yedek`.

## Doğrulama

- nginx, postgresql, cron, ssh, journald: aktif; `nginx -t` başarılı.
- PM2 (mbc-muhasebe, mbc-asistan): online; localhost:3001 307 döndü.
- `import edge_tts`: mp2/venv ile başarılı (sistem python3'te denendi, orada başarı çıktısı yok). ffmpeg 7.0.2 çalışıyor.
- Mail ajanı, MBC mail ve youtube-yukle betikleri sözdizimi kontrolünden geçti; gönderim tetiklenmedi.
- git: isg-gorevler erişilebilir (temizlikten önce/sonra karşılaştırılmayan 5 değişik dosya var, dokunulmadı).
- Temizlikle ilgisiz not: `mbc-mail-ajan/log.txt` içinde 08.12 tarihli bir IMAP bağlantı kopması (socket EOF) hatası duruyor.

## ~/yedek raporu (12 GB; hiçbir şeye dokunulmadı)

### mp2 arşivleri: 121 dosya, 11 GB, yalnız 6 farklı içerik (sha256)

| Adet | Boyut (tanesi) | Tarih | Dosyalar |
|---|---|---|---|
| 114 (bire bir aynı) | 96 MB | 23.11 16:14 – 11.12 13:02 | 010 … 128 |
| 3 (bire bir aynı) | 35 MB | 23.11 14:30 | 005, 006, 007 |
| 1 | 96 MB | 23.11 16:12 | 008-mp2-ince-ayar |
| 1 | 80 MB | 23.11 15:33 | mp2-20261123-1533 |
| 1 | 64 MB | 23.11 14:51 | mp2-20261123-1451 |
| 1 | 27 MB | 23.11 14:25 | mp2-20261123-1425 |

Neyin yedeği: `~/mp2` klasörü (venv hariç; çalışma dosyaları ve `.env`). Her arşivde `.env` de olduğundan anahtarların çok sayıda kopyası duruyor.

### Diğerleri

| Ad | Boyut | Tarih | Ne |
|---|---|---|---|
| isg-app-097-oncesi-202612061000.tgz | 13 MB | 06.12 | 097 öncesi uygulama yedeği |
| 101-oncesi | 720 KB | 06.12 | cron, soru bankası, geri alma betiği |
| 045-once | 128 KB | 29.11 | CLAUDE.md, haber.py, veri |
| 105-oncesi | 92 KB | 06.12 | tekrar kontrol, geri alma betiği |
| 103-oncesi | 20 KB | 06.12 | cron-tam-kosu.sh |
| 097-oncesi-commit.txt | 4 KB | 06.12 | commit kaydı |

### Öneri (karar Muhammet'in)

1. 114 aynı arşivden en yeni 3'ü kalsın, 111'i silinsin: yaklaşık 10,4 GB açılır. 005–007 üçlüsünden biri yeter (+70 MB).
2. Diğer 4 farklı sürüm ve küçük `*-oncesi` klasörleri kalsın.
3. Kök neden: `~/isgpro/gorev-kutusu-109.sh` her biten görevden sonra `~/mp2`'yi değişmese de yeniden arşivliyor (görev başına 96 MB; 129 sonunda da bir tane oluşacak). Yalnız içerik değiştiyse arşivlemesi ayrı bir görevle düzeltilebilir.
