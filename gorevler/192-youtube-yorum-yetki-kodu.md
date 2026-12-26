# Gorev 192: YouTube yorum yetkisi icin cihaz kodu (Gorev 191 devami)

Muhammet sunucuda komut calistirmaz. Gorev 191 sonucundaki A secenegini SEN calistir:
1) `python3 -I ~/yorum191/yetki.py --kapsam=youtube` komutunu arka planda baslat (onay gelene kadar beklesin, 30 dk sinir).
2) Ekrana cikan dogrulama adresini ve kullanici kodunu HEMEN `ciktilar` dalinda `kontrol/192-kod.md` dosyasina yaz ve PUSH et; ayni bilgiyi Telegram'a da gonder. Yalniz adres ve kodu yaz; client secret, token veya .env icerigi YAZMA.
3) Onay gelince token ~/yorum191/token.env (0600) dosyasina yazilsin; mevcut token ve ~/isgpro/.env DEGISMESIN.
4) Onaydan hemen sonra `cd ~/yorum191 && python3 -I yorum_oku.py` calistir (yayin YOK, yalniz taslak).
5) Sonucu `kontrol/192-sonuc.md` dosyasina yaz ve PUSH et: onay alindi mi, okunan yorum sayisi, taslak sayisi. Kod suresi dolarsa yeni kod uretme, raporla.
Diger cron'lara dokunma. Silme yok. ONCELIKLI.
