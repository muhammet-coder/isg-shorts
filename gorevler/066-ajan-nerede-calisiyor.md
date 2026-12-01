# Gorev 066: Ajan ve n8n hangi sunucuda/saglayicida calisiyor? (salt okuma)

Muhammet Hetzner faturasi ve bakiyesiyle ilgili kafasi karisik: Hetzner'de Kasim'da fatura dusmemis, bakiye 12 Kasim'dan beri ayni. Ajanin (bu gorevi calistiran surec), n8n'in ve varsa Telegram botunun GERCEKTEN hangi sunucuda calistigini ogren. Hicbir seye dokunma, kimseyi yeniden baslatma, soru sorma.

Topla:
1. Calisan makinenin saglayicisi: hostname, genel IPv4 (curl -s https://ifconfig.me veya benzeri), ASN/organizasyon (curl -s https://ipinfo.io/<ip>/org), bulut metadata varsa (Hetzner: 169.254.169.254/hetzner/v1/metadata) sunucu adi ve tipi. Bulunamazsa nedenini yaz.
2. Bu makinede calisan bizim surecler: ajan, n8n, Telegram bot, Docker konteynerleri (docker ps adlari), systemd servisleri. Hangileri ayni makinede?
3. isg-pro.com sitesi (Radore, 185.184.208.245) ile bu makine AYNI mi, FARKLI mi.
4. Calisma suresi (uptime) ve makine ne zaman kuruldu (ilk boot / disk olusturma tarihi).
5. Hetzner Cloud'da bizim projeden bu makineye ait bir sunucu var mi (API anahtari bu makinede tanimliysa SADECE listele, anahtari yazdirma, hicbir sey degistirme).

Sonuc: ciktilar dali cloudflare/066-sonuc.md (kisa tablo). Git icin -c user.name=isgpro-ajan -c user.email=ajan@isg-pro.com. IP'leri raporda son oktetini maskeleyerek yaz.
Bitince Telegram'a TEK CUMLEYLE: "Ajan su saglayicida calisiyor: X; Hetzner'de sunucu var/yok." Mesaji SADECE dosyalar push edilip dogrulandiktan sonra gonder (&& ile bagla), hata olursa exit 1.
