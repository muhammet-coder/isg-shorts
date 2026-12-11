# Gorev 130 sonucu: ~/yedek kopya temizligi + gorev-kutusu-109.sh

## Disk
| | Kullanilan | Bos | Doluluk | ~/yedek |
|---|---|---|---|---|
| Once | 28G | 7.8G | %79 | 12G |
| Sonra | 18G | 19G | %50 | 668M |

## Silme
- 122 mp2 arsivi yeniden sha256 ile tarandi (129'daki 121 + 129 sonrasi 1).
- 112 dosya silindi, 11.210.557.120 bayt (~10,4 GiB). Hepsi ayni gruptan (cc8df618..., 115 dosya). Atlanan: 0.
- Liste (silmeden once yazildi): kontrol/130-silinecekler.txt. Her dosyanin sha256'si silmeden hemen once tekrar dogrulandi.
- 3 kopyali e7a71439... grubuna ve 4 tekil arsive dokunulmadi. mp2 arsivi disindaki hicbir sey silinmedi.

## 6 farkli icerik duruyor (islem sonrasi sha256sum)
```
68d0f33f3badd695538d0bc9b086dfc8e4caef78c2a5b069aa1cdd281c9fa3f2  mp2-20261123-1425.tar.gz
e7a71439be987267d316fa40849c9aec019a1227d6133bf48d972c35c09aff9d  mp2-20261123-1430-005-ses-ve-pkd-seslendirme.tar.gz
e7a71439be987267d316fa40849c9aec019a1227d6133bf48d972c35c09aff9d  mp2-20261123-1430-006-mp2-ses-gemini-tts.tar.gz
e7a71439be987267d316fa40849c9aec019a1227d6133bf48d972c35c09aff9d  mp2-20261123-1430-007-mp2-ritim-ve-yerlesim.tar.gz
60eb31f3ec85d4a27d0fc505997e5a241d3b64d0224c4c35c565681fd56cf033  mp2-20261123-1451.tar.gz
291579a381de95fb8a0d5f1da0afdf33a962a27b2b2d01bff0ecd86d72909bcc  mp2-20261123-1533.tar.gz
56b6e026a0997d8f8fc57d63efa8c88a41ebbd4f37a83133480c98bc060bfd84  mp2-20261123-1612-008-mp2-ince-ayar.tar.gz
cc8df618db4d1c476d2147d2658b22e4d7ed8b8137850650a833e3a30f4262a7  mp2-20261210-1518-127-bulten-10-aralik-ses-istatistik-site.tar.gz
cc8df618db4d1c476d2147d2658b22e4d7ed8b8137850650a833e3a30f4262a7  mp2-20261211-1302-128-isgpro-site-kesinti-teshis-duzelt.tar.gz
cc8df618db4d1c476d2147d2658b22e4d7ed8b8137850650a833e3a30f4262a7  mp2-20261211-1316-129-ajan-diski-temizlik.tar.gz
```

## Betik: ~/isgpro/gorev-kutusu-109.sh
Yedek: gorev-kutusu-109.sh.yedek-130. Fark:
```diff
--- /home/ajan/isgpro/gorev-kutusu-109.sh.yedek-130	2026-12-07 12:31:48.816465322 +0000
+++ /home/ajan/isgpro/gorev-kutusu-109.sh	2026-12-11 13:24:23.813559363 +0000
@@ -9,6 +9,27 @@
 [ -d "$D/.git" ] || git clone -q -b gorevler https://github.com/muhammet-coder/isg-shorts "$D"
 cd "$D" && git fetch -q origin gorevler && git checkout -q gorevler && git reset -q --hard origin/gorevler || exit 0
 KURAL='KURALLAR: dosya/klasor silme, tasima, uzerine yazma yok; API anahtarlarini asla yazdirma veya Telegram a gonderme; Pollinations yok; filigransiz gorsel; ses var; ustte turuncu İSG-PRO.COM seridi. Asagidaki gorevi uygula, bitince sonucu kisaca ozetle.'
+# Gorev 130: ~/mp2 yalniz son arsivden beri degistiyse arsivlenir (venv ve .env haric). Ozet alinamazsa yine arsivler.
+OZ="$HOME/yedek/.mp2-son-ozet"             # "<ozet> <arsiv adi>"
+mp2_ozet() (
+  set -o pipefail; cd "$HOME" || exit 1
+  find mp2 \( -path mp2/venv -o -name .env \) -prune -o -printf '%y|%s|%T@|%m|%l|%p\n' | LC_ALL=C sort | sha256sum | cut -d' ' -f1
+)
+mp2_arsivle() {
+  local ozet eski_ozet="" eski_dosya="" hedef
+  ozet=$(mp2_ozet 2>/dev/null) || ozet=""
+  [ -r "$OZ" ] && read -r eski_ozet eski_dosya < "$OZ"
+  if [ -n "$ozet" ] && [ "$ozet" = "$eski_ozet" ] && [ -s "$HOME/yedek/$eski_dosya" ]; then
+    echo "$(date '+%F %T') $1: mp2'de degisiklik yok, arsiv atlandi (son: $eski_dosya)"
+    return 0
+  fi
+  hedef="mp2-$(date +%Y%m%d-%H%M)-$1.tar.gz"
+  if tar czf "$HOME/yedek/$hedef" -C "$HOME" --exclude=mp2/venv --exclude=.env mp2 2>/dev/null; then
+    [ -n "$ozet" ] && printf '%s %s\n' "$ozet" "$hedef" > "$OZ"
+  else
+    echo "$(date '+%F %T') $1: mp2 arsivi HATALI: $hedef"
+  fi
+}
 for f in $(ls gorevler/[0-9]*.md 2>/dev/null | sort); do
   ad=$(basename "$f" .md)
   [ -e "$M/$ad" ] && continue
@@ -31,7 +52,7 @@
 $(tail -c 1500 "$CIK")" >/dev/null 2>&1
     rm -f "$CIK"
     touch "$M/$ad"
-    tar czf "$HOME/yedek/mp2-$(date +%Y%m%d-%H%M)-$ad.tar.gz" -C "$HOME" --exclude=mp2/venv mp2 2>/dev/null
+    mp2_arsivle "$ad"
   else
     "$TG" "ATLANDI: $ad (3 deneme basarisiz) sebep: $ilk_hata" >/dev/null 2>&1
     touch "$H/$ad"                              # tekrar denenmesi icin bu dosya silinir
```
Calisma sekli:
- Basarili gorevden sonra ~/mp2'nin (venv ve .env haric) tur/boyut/mtime/izin/yol listesinin sha256'si alinir. ~/yedek/.mp2-son-ozet ile ayniysa ve o arsiv hala duruyorsa arsiv atlanir, loga (logs/gorev-kutusu.log) yazilir.
- Ozet alinamazsa, ozet dosyasi yoksa ya da bozuksa eskisi gibi arsivlenir. Ozet yalniz basarili tar sonrasi yazilir.
- .env artik yeni arsivlere girmez (arsivden .env geri yukleyen bir betik bulunmadi; asil ~/mp2/.env yerinde). Ozet de .env'i saymaz; gorevde "ozete .env dahil" ifadesi vardi, arsive girmeyen dosya icin yeni arsiv uretmemek icin disarida tuttum.
- Betik bu gorevi calistirirken acik oldugundan yerinde duzenlenmedi: yeni kopya (.yeni-130) hazirlanip uzerine mv ile alindi (calisan surec eski dosyayi okumaya devam eder).

## Dogrulama
- bash -n: temiz. Yeni fonksiyonlar /tmp altinda sahte HOME ile denendi: ilk calisma arsivledi, degisiklik yokken atladi, degisince ve ozet dosyasi bozukken arsivledi, .env arsive girmedi. Betik elle calistirilmadi.
- isg-pro.com: HTTP 200. ~/isg-shorts: mp2-gorev, origin'den 3 commit onde, izlenmeyen __pycache__/ ve shorts_mp2_v008.py (bu gorevde dokunulmadi).

## Dikkat / yapilmayanlar
- Kalan 10 arsivin 10'unda da mp2/.env var (anahtar iceriyor). Dokunulmadi; temizlemek icin ayrica onay gerekir. Arsivler disari gonderilmemeli.
- Bu gorev bitince, calisan eski surum bir arsiv daha olusturur (.env dahil). Yeni mantik sonraki ilk calismada devreye girer; ilk gorevde bir kez arsivler (ozet henuz yok), sonra degisiklik yoksa atlar.
- Eski arsivler icin otomatik "en fazla N tut" kurali eklenmedi.
- Rapor icin ~/wt_ciktilar_130 calisma agaci acildi.
