# Gorev 194: Yorum OKUMA icin OAuth yerine API anahtari

192 sonucu: cihaz akisi token'i (youtube kapsami) commentThreads.list'te 403 verdi. Herkese acik yorumlari okumak icin OAuth gerekmez; YouTube Data API v3 API ANAHTARI yeterlidir.
1) Sunucuda YouTube Data API v3 acik bir Google Cloud API anahtari var mi bak (~/isgpro/.env, ~/yorum191, diger .env dosyalari; degeri YAZMA, yalniz var/yok ve hangi degisken adi). Anahtarin projesinde YouTube Data API v3 etkin mi test et (commentThreads.list?part=snippet&allThreadsRelatedToChannelId=<kanal>&key=...).
2) Calisiyorsa yorum_oku.py okuma adimini API anahtarina gecir (OAuth token'i okuma icin kullanma), sonra `cd ~/yorum191 && python3 -I yorum_oku.py` calistir (YAYIN YOK) ve `yorumlar/2026-12-26.md` guncelle.
3) Anahtar yoksa ya da API kapaliysa: Muhammet'in tabletten yapacagi EN KISA adimi yaz (Cloud Console'da hangi sayfa, hangi dugme), baska bir sey yapma.
4) Cevap YAYINLAMA (comments.insert) icin force-ssl gerekiyor; bunun icin gereken en kisa yolu (masaustu/web OAuth istemcisi + tek seferlik tarayici onayi) yalniz RAPORLA, simdi kurma.
SONUC: `kontrol/194-sonuc.md` (PUSH): anahtar durumu, okunan yorum, taslak sayisi, yayin icin gereken adim. Anahtar/token/secret degerlerini hicbir yere yazma. Diger cron'lara dokunma. Silme yok.
