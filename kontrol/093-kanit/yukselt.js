/* 093: YÜKSELTME KANITI — ESKİ (canlı) kodla oluşturulmuş veritabanı YENİ kodla açılır; veri bozulmaz, açık oturumlar sürer.
 * Kullanım: node yukselt.js asama1 <db> <cikti.json>   (eski kod, /tmp/eski-app)
 *           node yukselt.js asama2 <db> <cikti.json>   (yeni kod, isg-site/086/app) */
const [, , asama, dbDosya, cikti] = process.argv;
process.env.DB_FILE = dbDosya; process.env.NODE_ENV = 'test'; process.env.PLATFORM_KEY = 'test-anahtar';
const kok = asama === 'asama1' ? '/tmp/eski-app' : '/home/ajan/isg-site/086/app';
const app = require(kok + '/src/server.js'); const http = require('http'); const fs = require('fs');
const srv = app.listen(0); const port = srv.address().port;
const istek = (yol, { metod = 'GET', token, govde } = {}) => new Promise(cz => { const v = govde ? JSON.stringify(govde) : null;
  const r = http.request({ host: '127.0.0.1', port, path: yol, method: metod, headers: Object.assign({ 'Content-Type': 'application/json' }, token ? { Authorization: 'Bearer ' + token } : {}, v ? { 'Content-Length': Buffer.byteLength(v) } : {}) },
    res => { let b = ''; res.on('data', d => b += d); res.on('end', () => { let g = null; try { g = JSON.parse(b); } catch (e) { g = b; } cz({ kod: res.statusCode, govde: g }); }); }); if (v) r.write(v); r.end(); });
(async () => {
  if (asama === 'asama1') {
    const k = await istek('/api/kayit', { metod: 'POST', govde: { firma: 'Yükselt Test Yapı', ad: 'Eski Kullanıcı', eposta: 'eski@yukselt.example', parola: 'EskiParola1', sozlesme: true, tip: 'isveren', telefon: '05321110000' } });
    const g = await istek('/api/auth/login', { metod: 'POST', govde: { eposta: 'eski@yukselt.example', parola: 'EskiParola1' } });
    const rk = await istek('/api/riskler', { metod: 'POST', token: g.govde.token, govde: { baslik: 'Eski sürümde yazılan risk', olasilik: 3, siddet: 3 } });
    fs.writeFileSync(cikti, JSON.stringify({ kayit: k.kod, token: g.govde.token, risk: rk.kod }));
    console.log('ESKİ KOD: kayıt', k.kod, 'giriş', g.kod, 'risk yazma', rk.kod);
  } else {
    const o = JSON.parse(fs.readFileSync(cikti, 'utf8'));
    const me = await istek('/api/me', { token: o.token });
    const rk = await istek('/api/riskler', { token: o.token });
    const g = await istek('/api/auth/login', { metod: 'POST', govde: { eposta: 'eski@yukselt.example', parola: 'EskiParola1' } });
    const ci = await istek('/api/cikti-izni', { metod: 'POST', token: g.govde.token, govde: { tur: 'DENETIM', bicim: 'yazdir', isyeri_unvani: 'X', dokno: '1', icerik_hash: 'a'.repeat(64) } });
    const { db } = require(kok + '/src/db');
    const sut = db.prepare("PRAGMA table_info(kullanicilar)").all().map(c => c.name);
    console.log('YENİ KOD: eski oturum jetonu → /api/me', me.kod, '· riskler', rk.kod, '(' + (Array.isArray(rk.govde) ? rk.govde.length : '?') + ' kayıt) · yeniden giriş', g.kod,
      '· çıktı izni', ci.kod, '· eposta_dogrulandi sütunu', sut.includes('eposta_dogrulandi'), '· oturum_surumu', sut.includes('oturum_surumu'),
      '· mevcut kullanıcı doğrulanmış sayıldı', db.prepare("SELECT eposta_dogrulandi d FROM kullanicilar WHERE eposta='eski@yukselt.example'").get().d === 1);
    const ok = me.kod === 200 && rk.kod === 200 && rk.govde.length === 1 && g.kod === 200 && ci.kod === 200;
    console.log(ok ? 'YÜKSELTME TAMAM' : 'YÜKSELTME BAŞARISIZ'); process.exit(ok ? 0 : 1);
  }
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
