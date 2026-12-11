# Gorev 129: Ajan makinesi (Hetzner ubuntu-4gb-hel1-2) disk temizligi - GUVENLI, geri indirilebilir seyler

DURUM: 128 raporu: ajan makinesinde `/` %97 dolu, 1.2 GB bos. Buyukler: ~/yedek 11 GB, ~/.cache 4.8 GB, ~/isg-site 3.3 GB, /var/log 2.2 GB. isg-pro.com Radore'de, bu makinede DEGIL; bu gorev siteyi ETKILEMEZ. Muhammet onayladi: "Onay. Siteye zarar verecek silme yapma."

ONCE: `df -h /` ve `du -xh --max-depth=1 / 2>/dev/null | sort -h | tail -15` ile onceki durumu kaydet.

SILEBILIRSIN (sadece bunlar):
1. ~/.cache altindaki indirme onbellekleri: pip (`pip cache purge` veya ~/.cache/pip), npm (`npm cache clean --force` / ~/.npm/_cacache), yarn, huggingface hub onbellegi ve benzeri YENIDEN INDIRILEBILIR cache'ler. ~/.cache/ms-playwright, puppeteer, chromium ve herhangi bir tarayici/render aracinin dosyalarina, venv klasorlerine, `edge-tts` ve `ffmpeg` kurulumuna DOKUNMA (silinirse video/ses/site kontrol bozulur). Emin olmadigin klasoru silme, listeye yaz.
2. /var/log: `journalctl --vacuum-size=200M`; `/var/log/*.gz`, `*.[0-9]` gibi ESKI donmus sikistirilmis loglari sil; CALISAN/guncel log dosyalarini silme, gerekirse `truncate` yok. `apt-get clean`.
3. /tmp altinda 7 gunden eski dosyalar (`find /tmp -xdev -type f -mtime +7`), ama calisan bir islem kullaniyorsa dokunma.

ASLA SILME / DOKUNMA:
- ~/isg-site (site kaynagi/kopyasi olabilir), git repolari (.git), `gorevler`/`ciktilar` dallari ve klasorleri.
- `firmalar.csv`, `gonderildi.json`, mail kayitlari/`isg-mail-ajan` verisi, Apify verisi/ayarlari, `apify_ayar.json` ve `.yedek-*` dosyalari, kontrol/sonuc dosyalari.
- ~/yedek: SILME, tasima, sikistirma YOK. Sadece `du -sh ~/yedek/* | sort -h` ile her alt klasorun boyutunu, son degisiklik tarihini ve neyin yedegi oldugunu raporla; hangi eski yedeklerin silinebilecegini ONER (en yeni 3 surum kalsin gibi), Muhammet karar verecek.
- Ses/video/bulten ciktilari (bulten/*, mp3/mp4/vtt), ~/mp2, venv klasorleri, ortam degiskenleri, anahtarlar, crontab, systemd ayarlari.
- Docker/konteyner veya baska bir sunucuya (Radore) erisim ya da degisiklik.

SONRA: `df -h /` ile sonucu kaydet; kazanilan alani yaz. Temizlikten sonra mail ajani, site kontrol ve git calisiyor mu hizli dogrula (`git -C <repo> status`, `python3 -c "import edge_tts"` benzeri basit kontrol; hata varsa NEDENINI yaz, geri alma yoktur diye ne sildigini kayda gec).

SONUC: `ciktilar` dalina `kontrol/129-sonuc.md` (git -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com; force yok): onceki/sonraki disk, silinen her kategori ve boyutu, silinmeyip birakilanlar, ~/yedek raporu (klasor, boyut, tarih, silme onerisi). Telegram'a kisa ozet gonder (&& ile bagla, anahtar yazdirma).
