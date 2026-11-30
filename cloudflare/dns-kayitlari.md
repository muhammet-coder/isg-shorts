# isg-pro.com DNS kayıtları (30.11.2026, Cloudflare öncesi)

Kaynak: `dig` (yetkili sunucu ns45.domaincontrol.com) ve RDAP. `whois` ajan makinesinde kurulu olmadığı için RDAP kullanıldı.

## Alan adı

| Alan | Değer |
|---|---|
| Registrar (alan adının alındığı firma) | **GoDaddy.com, LLC** (IANA 146) |
| Nameserver'lar | `ns45.domaincontrol.com`, `ns46.domaincontrol.com` |
| Kayıt / bitiş | 15.08.2026 / **15.08.2027** |
| DNSSEC | Kapalı (DS kaydı yok), geçişte kapatılacak bir şey yok |
| Kilitler | delete / renew / transfer / update prohibited (olağan; kaldırmayın) |
| Web sunucusu IP | 185.184.208.245 (RIPE: Radore Veri Merkezi, `RADORE-CLOUD`) |

## Kayıtlar (13 adet + 2 NS)

| # | Tür | Ad | Değer | Cloudflare'de |
|---|---|---|---|---|
| 1 | A | `@` | `185.184.208.245` | Proxied (turuncu) |
| 2 | CNAME | `www` | `isg-pro.com` | Proxied (turuncu) |
| 3 | MX | `@` | `smtp.secureserver.net` (öncelik 0) | DNS only |
| 4 | MX | `@` | `mailstore1.secureserver.net` (öncelik 10) | DNS only |
| 5 | TXT | `@` | `google-site-verification=UvTHuKpu7ipLHUkxxZwnZIlwQCZJr9Z4X5g2es-o6zw` (**Search Console**) | DNS only |
| 6 | TXT | `@` | `v=spf1 include:secureserver.net -all` | DNS only |
| 7 | TXT | `@` | `brevo-code:fbec89fdb3a71703204ec4d95fad722c` | DNS only |
| 8 | TXT | `_dmarc` | `v=DMARC1; p=quarantine; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net;` | DNS only |
| 9 | CNAME | `brevo1._domainkey` | `b1.isg-pro-com.dkim.brevo.com` | **DNS only** |
| 10 | CNAME | `brevo2._domainkey` | `b2.isg-pro-com.dkim.brevo.com` | **DNS only** |
| 11 | CNAME | `email` | `email.secureserver.net` | **DNS only** |
| 12 | CNAME | `_domainconnect` | `_domainconnect.gd.domaincontrol.com` | DNS only (GoDaddy yardımcı kaydı) |
| 13 | SRV | `_autodiscover._tcp` | öncelik 0, ağırlık 0, port 443, `autodiscover.secureserver.net` | DNS only |
| - | NS | `@` | `ns45.domaincontrol.com`, `ns46.domaincontrol.com` | Cloudflare'inkilerle değişecek |

- AAAA ve CAA kaydı yok.
- `dig +short www.isg-pro.com <tür>` sorguları CNAME üzerinden apex değerlerini döndürür; www için ayrı A/MX/TXT kaydı yoktur.
- `dig` bir bölgenin tamamını listeleyemez; yalnız tahmin edilen adlar sorgulandı. **Geçişten önce GoDaddy DNS sayfasındaki listeyle de karşılaştırın**; orada fazladan kayıt varsa Cloudflare'e de ekleyin.
