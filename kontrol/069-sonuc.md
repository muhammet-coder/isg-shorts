# 069: "Güncelleme sorunu" uyarısı (02.12.2026 01:41 TR / 22:41 UTC)

## Sonuç
Site ayakta ve güncel. Kalıcı bir hata yok. Uyarının kesin sebebi kanıtlanamadı. Büyük olasılıkla tek seferlik geçici hata. Hiçbir şey değiştirilmedi.

## Kanıt
- Çalışan sürüm c618854, GitHub `seo-guncelleme-v88` ucu da c618854. Aynı sürüm, bekleyen yeni commit yok.
- Durum kaydı (`durum` dalı, `olaylar.log`), 21:40–23:00 UTC arası her 5 dk: site=200 github=OK dns=OK ping=OK. 22:40 ve 22:45 satırları da temiz. Yük 0.00–0.26, bellek ~920–950/1920 MB.
- Kayıtta güncel FAIL veya 000 satırı yok. Sunucu 1 hafta 5 gün açık, yeniden başlamadı.
- Canlı doğrulama (23:00 UTC): `/` 200, `/istatistik` 200, `/rehber` 200, `/rehber/cephe-iskelesi-guvenligi-kurulum-kontrol-listesi` 200, `/rehber/gecici-gorevlendirme-gecici-is-iliskisi-isg` 200.
- Son iki commit (9e47c4f, c618854) yalnız haber bülten sayfası. Bozuk commit belirtisi yok.

## Sınır
Güncelleme betiğinin kendi çıktısı (n8n çalıştırma geçmişi, `guncelle.sh` stdout) sunucuda ve n8n'de. Bu makineden SSH ile erişilemiyor, `docker` yok. Bu yüzden 22:30–22:50 UTC'nin hata satırını ve çıkış kodunu okuyamadım. Elemeyle ilerledim.

## Elenen sebepler
- GitHub/DNS/ağ kesintisi: 22:40 ve 22:45 kayıtları OK. Kesinti olduysa 5 dk'dan kısa sürmüş.
- Disk/bellek: bellek normal. Disk için otomatik temizlik eşiği (%70) 29.11'de çalışmıştı, 22:30–22:50'de temizlik satırı yok.
- Bozuk commit / geri alma: sürüm değişmedi, site hiç 200 dışına çıkmadı.

## Muhtemel sebep
`n8n` akışı (`github-guncelleme.json`) 3 dk'da bir çalışır. Çıktı "ZATEN GUNCEL" veya "MESGUL" değilse ya da SSH adımı hata verirse "Güncelleme sorunu" gönderir. Tek bir geçici SSH/git fetch hatası (`HATA: git`) veya n8n→sunucu SSH zaman aşımı tam bu uyarıyı üretir. Aynı hata tekrarlanmazsa akış ikinci uyarı göndermez, sonraki başarılı turda sessizdir. Önceki geçici örnek: 25.11 00:30–01:00 ve 30.11 00:50 (github/dns/ping FAIL).

## Ne yapıldı
Yalnız okuma. Kod, veri, betik, n8n akışı değişmedi.

## Öneri (yapılmadı)
Tekrarlarsa n8n'de "github-guncelleme" akışının 22:30–22:50 UTC çalıştırma kaydına bakılmalı. Uyarı metni zaten hata satırını taşır, Telegram'daki tam mesaj sebebi gösterir.
