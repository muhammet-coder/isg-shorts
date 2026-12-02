#!/bin/bash
# Gorev 071: Radore sunucusu icin otomatik mudahale (KURULMADI, TEST EDILMEDI; n8n/sunucu erisimi gerekir).
# Cagri: n8n "Site Yoklama" akisi siteyi 2 ardisik yoklamada acamazsa SSH ile `sunucu-mudahale` calistirir.
# Cikti SON satir: "SONUC: DUZELDI <adim>" veya "SONUC: DUZELMEDI <ne denendi>". Veri/.env/Caddyfile'a DOKUNMAZ, silme yok.
set -u
LIVE=/root/isg-platform; YEDEK=/root/yedekler; SITE="${SITE_URL:-https://isg-pro.com}"
COMPOSE="docker compose -f $LIVE/docker-compose.prod.yml"
ok(){ [ "$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "$SITE/")" = 200 ]; }
log=""
# 0) teshis
echo "surum=$(cat $LIVE/.surum 2>/dev/null) son-commit=$(git -C /root/isg-repo log -1 --format='%h %ci' 2>/dev/null)"
docker ps -a --format '{{.Names}} {{.Status}}'; docker logs --tail 5 isg-platform-caddy-1 2>&1 | cut -c1-200
ok && { echo "SONUC: DUZELDI (zaten aciktı, mudahale gerekmedi)"; exit 0; }
# 1) durmus/ayakta olmayan servisleri kaldir (build yok)
cd "$LIVE" && $COMPOSE up -d 2>&1 | tail -3; sleep 15; log="$log up-d"
ok && { echo "SONUC: DUZELDI up-d"; exit 0; }
# 2) uygulama ve Caddy'yi yeniden baslat
docker restart isg-platform-isg-1 >/dev/null 2>&1; sleep 10; docker restart isg-platform-caddy-1 >/dev/null 2>&1; sleep 15; log="$log restart"
ok && { echo "SONUC: DUZELDI restart"; exit 0; }
# 3) takili guncellemeyi tekrar dene
timeout 300 guncelle 2>&1 | tail -3; sleep 5; log="$log guncelle"
ok && { echo "SONUC: DUZELDI guncelle"; exit 0; }
# 4) son yedege geri don (guncelle.sh ile ayni yontem; data ve .env yedege/geri yuklemeye girmez)
SON=$(ls -1t "$YEDEK"/kod-*.tgz 2>/dev/null | head -1)
if [ -n "$SON" ]; then tar -xzf "$SON" -C "$LIVE" && $COMPOSE up -d --build 2>&1 | tail -3; sleep 20; log="$log geri-alma($(basename "$SON"))"; fi
ok && { echo "SONUC: DUZELDI geri-alma"; exit 0; }
echo "SONUC: DUZELMEDI denenen:$log"; exit 2
