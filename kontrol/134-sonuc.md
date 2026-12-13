# Görev 134 sonuç: haber-arşivi YouTube RSS 503 uyarısı sessize alındı

Yedek: haber.py.yedek-134. Cron, deneme sayısı ve zaman aşımı değişmedi.

- YouTube RSS 503 (3 denemeden sonra): log satırı + çıkış kodu 0, Telegram yok; bülten yayını ve isg-pro.com doğrulaması aynen sürer.
- Ardışık sayaç: durum/youtube-rss-hata-sayac; 503 olmayan koşuda sıfırlanır; 6. ardışık koşuda mevcut günlük-bir-kez Telegram uyarısı gider.
- isg-pro.com (dogrula, /videolar) ve diğer hatalar eskisi gibi hemen uyarır.

## Doğrulama
- py_compile tamam. Gerçek `haber.py gunluk`: YouTube 503 verdi, log "YouTube RSS 503, sonraki koşuda tekrar denenecek (ardışık: 1)", çıkış 0.
- Sahte 503 testi (Telegram yerine yazdırma, geçici dizin): koşu 1-5 çıkış 0, 6. koşuda uyarı + çıkış 1, başarılı koşuda sayaç 0.

## Fark (önce → sonra)
```diff
@@ -168,10 +168,34 @@
         return False
 
 
+class YoutubeGecici(Exception):
+    """YouTube RSS 503 (3 denemeden sonra): geçici, hemen uyarı gerektirmez."""
+
+
+YT_SAYAC = DURUM / 'youtube-rss-hata-sayac'
+YT_ESIK = 6                                     # ~2 saat (20 dk'lık koşularla)
+
+
+def yt_sayac(artir):
+    try:
+        n = int(YT_SAYAC.read_text().strip() or 0)
+    except (OSError, ValueError):
+        n = 0
+    n = n + 1 if artir else 0
+    YT_SAYAC.write_text(str(n))
+    return n
+
+
 def video_bul(tarih, mark):
     """Kanal RSS'inde bülten günü/ertesi günü yayımlanan ve metinle en az 2 ortak özel adı, toplam 3 ortak sözcüğü olan video."""
     ns = {'a': 'http://www.w3.org/2005/Atom', 'y': 'http://www.youtube.com/xml/schemas/2015'}
-    kok = ET.fromstring(getir(f'https://www.youtube.com/feeds/videos.xml?channel_id={KANAL}', deneme=3))
+    try:
+        yanit = getir(f'https://www.youtube.com/feeds/videos.xml?channel_id={KANAL}', deneme=3)
+    except urllib.error.HTTPError as h:
+        if h.code == 503:
+            raise YoutubeGecici('YouTube RSS 503')
+        raise
+    kok = ET.fromstring(yanit)
     gun = dt.date.fromisoformat(tarih)
     ozel, tum, aday = kokler(mark), {duz(w)[:5] for w in re.findall(r'\w{4,}', mark)}, []
     for g in kok.findall('a:entry', ns):
@@ -516,16 +540,28 @@
             yeni |= {'slug': v['slug'], 'video': v.get('video'), 'guncelleme': dt.datetime.now(TRT).isoformat(timespec='seconds')}
         veri_yaz(yeni)
     sinir = (dt.datetime.now(TRT).date() - dt.timedelta(days=7)).isoformat()
+    yt_hata = False
     for v in veriler():
         if not v.get('video') and v['tarih'] >= sinir:
-            bulunan = video_bul(v['tarih'], v['mark'])
+            if yt_hata:                             # bu koşuda RSS zaten 503 verdi
+                continue
+            try:
+                bulunan = video_bul(v['tarih'], v['mark'])
+            except YoutubeGecici:
+                yt_hata = True
+                continue
             if bulunan:
                 v |= {'video': bulunan, 'guncelleme': dt.datetime.now(TRT).isoformat(timespec='seconds')}
                 veri_yaz(v)
     imza = {v['tarih']: hashlib.sha256(bulten_sayfasi(v).encode()).hexdigest() for v in veriler()}
     kayit = DURUM / 'yayinda.json'
+    sayi = yt_sayac(yt_hata)
+    if yt_hata:
+        print(f'{dt.datetime.now(TRT):%F %T} YouTube RSS 503, sonraki koşuda tekrar denenecek (ardışık: {sayi})')
     if not kayit.exists() or json.loads(kayit.read_text()) != imza:
         yayinla('Günlük bülten sayfası')
+    if yt_hata and sayi >= YT_ESIK:
+        raise RuntimeError(f'YouTube RSS {sayi} koşudur 503 veriyor')
 
 
 def main():
```
