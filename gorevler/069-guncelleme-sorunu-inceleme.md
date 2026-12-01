# 069: "Güncelleme sorunu" uyarısı (02.12.2026 01:41 TR / 22:41 UTC)

Sitekontrol botu 02.12.2026 01:41'de (TR) "Güncelleme sorunu" uyarısı verdi. Önceki satır: 01.12 20:03 "Site güncellendi 9e47c4f -> c618854". Durum kaydında 22:40 UTC'ye kadar site=200, github=OK, çalışan sürüm c618854 görünüyor; yani site ayakta, sorun güncelleme betiğinde.

Yapılacaklar (salt okuma, önce teşhis):
1. Güncelleme betiğinin / zamanlayıcısının 22:30–22:50 UTC günlüğünü oku (hata satırı, çıkış kodu, hangi adımda düştü).
2. Sebebi bul: GitHub'dan çekme hatası mı, geçici ağ/DNS mi, Cloudflare mı, yer/disk mi, çakışan iki güncelleme mi, yoksa yeni bir commit mi bozuk?
3. Siteyi doğrula: ana sayfa, /istatistik, 3 rehber sayfası 200 dönüyor mu, çalışan sürüm ile dal ucu aynı mı.
4. Geçici ise bir şey değiştirme, yalnız yaz. Kalıcı bir hata varsa küçük ve geri alınabilir düzeltmeyi yap, sitenin geçmiş verilerine dokunma.
5. Sonucu ciktilar dalına `kontrol/069-sonuc.md` olarak yaz (sebep, kanıt satırı, ne yapıldı), push doğrulanınca Telegram'dan tek cümle özet gönder.
