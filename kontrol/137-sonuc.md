# Görev 137 sonuç

- Kontrol: soru_115 yüklenmemişti (yukleme-kayit.json, videolar/yayinlandi, yayinci.log'da kayıt yok; yükleyici çalışmıyordu).
- Yapılan: videolar/kuyruk/soru_115.mp4 + soru_115.json -> videolar/kuyruk-beklemede/ (taşıma; silme yok). Kuyruk artık boş, başka kayıt yok.
- Cron, betik ve depoya dokunulmadı.
- Geri alma:
  cd /home/ajan/isgpro/videolar && mv -n kuyruk-beklemede/soru_115.mp4 kuyruk-beklemede/soru_115.json kuyruk/
