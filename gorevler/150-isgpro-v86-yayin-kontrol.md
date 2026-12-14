# Gorev 150: isg-pro.com v86 yayin kontrolu (SADECE OKUMA, hicbir degisiklik yok)

Muhammet (15 Aralik 00:37 TR) uyuyor; sabah gorecek. Bu gorevde hicbir dosya/ayar/servis degistirilmez, silme yok, siteye giris yapilmaz, hicbir sey yayinlanmaz.

Arka plan: Foto-Analiz "Yapay zeka oner" hata verdi. Claude duzeltmeyi (v86, commit fbe931b) isg-pro-app deposunda seo-guncelleme-v88 dalina itti (00:33 TR). Radore sunucusu bu dali 5 dakikada bir kendi cekiyor.

1) 00:45 TR (21:45 UTC) sonrasi baslat. Once https://isg-pro.com adresine 3 kez (30 sn arayla) GET at; her birinin HTTP kodunu ve suresini kaydet.
2) Erisim varsa github.com/muhammet-coder/isg-pro-app deposunda seo-guncelleme-v88 dalinin ucunu oku (git ls-remote); fbe931b ile basliyor mu? Erisim yoksa "okuyamadim" yaz, tahmin etme.
3) Siteden sunucunun yeni surumu calistirdigina dair acik bir isaret varsa (ornegin herkese acik bir surum/saglik adresi) onu da yaz; yoksa "dogrulayamadim" yaz. Giris gerektiren hicbir adresi deneme, anahtar/parola isteme.
4) Sonuc: ciktilar dalina kontrol/150-sonuc.md (git -c user.name=isgpro-ajan; force yok) icinde: site kodlari, dal ucu, dogrulanan / dogrulanamayan. Telegram'a 3 satirlik ozet (sade dil, sabah okunacak).
5) Sorun cikarsa (site 200 degil, dal ucu farkli) duzeltmeye CALISMA; sadece raporla.
