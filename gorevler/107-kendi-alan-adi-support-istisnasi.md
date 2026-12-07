# 107 — Mail filtresine istisna: firmanın KENDİ alan adındaki support@/destek@/info@ adresi

Bağlam: 106'da eklenen engel.py filtresi destek@/support@ adreslerini engelliyor. Ama firmanın kendi alan adındaki
support@ adresi (ör. support@narkonteks.com, support@clothingmanufacturerturkey.com) gerçek firma adresi olabilir.

Yapılacak:
1. Kural: adresin alan adı, firmanın kendi web sitesi alan adıyla aynıysa (firmalar.csv'deki web sitesi/alan adı) ve alan adı hosting/e-posta sağlayıcı listesinde (natro, godaddy, turhost, hostinger, google, microsoft vb.) DEĞİLSE, support@/destek@/info@ adresine izin ver; hatırlatma da gitsin.
2. Hosting sağlayıcı alanları ve noreply/postmaster/abuse/ticket her zaman engelli kalsın.
3. test_engel.py'a test ekle: support@narkonteks.com izinli, destek@natro.com engelli.
4. Konsey Textile ve Narkonteks'i varsa "atla" durumundan çıkar (silme yok), hatırlatma kuyruğunda görünsün.
5. Yedek al (*.107-oncesi), cron'a dokunma, gönderim koşusu sürüyorsa flock .kilit ile uygula.
6. kontrol/107-sonuc.md yaz; Telegram'a 4 satır özet.
