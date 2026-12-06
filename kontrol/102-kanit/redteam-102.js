// 102 (096) — 092 red-team'in giris/oturum/kaba-kuvvet/numaralandirma senaryolarinin YENIDEN KOSUSU
// YEREL, gecici veritabani, yalniz 127.0.0.1; birlestirilmis kod (seo-guncelleme-v88). Calistirma: node -I redteam-102.js
process.env.DB_FILE = require('os').tmpdir() + '/isg-102r-' + process.pid + '.db';
process.env.PLATFORM_KEY = 'yerel-test-platform-anahtari-102';
process.env.NODE_ENV = 'test';
process.env.PAROLA_POLITIKASI_TEST = '1';
const app = require('/home/ajan/isg-site/086/app/src/server.js');
const srv = app.listen(0);
const B = 'http://127.0.0.1:' + srv.address().port;
const PK = process.env.PLATFORM_KEY;
const log = (k, v) => console.log(k + ' :: ' + v);
async function call(m, p, o = {}) {
  const h = Object.assign({ 'content-type': 'application/json' }, o.h || {});
  if (o.t) h.authorization = 'Bearer ' + o.t;
  const r = await fetch(B + p, { method: m, headers: h, body: o.b === undefined ? undefined : JSON.stringify(o.b) });
  let j = null, tx = ''; try { tx = await r.text(); j = JSON.parse(tx); } catch (e) {}
  return { s: r.status, j, tx, h: r.headers };
}
const PW = 'Mavi Kedi Sabah Kahvesi 71', PW2 = 'Turuncu Bulut Gezgini 58';
const UA = { a: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0 Safari/537.36', b: 'Mozilla/5.0 (Linux; Android 13) Chrome/120.0 Mobile Safari/537.36', c: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Safari/604.1', d: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Version/17.0 Safari/605.1.15' };
const reg = (ep, firma, extra) => call('POST', '/api/kayit', { h: { 'x-forwarded-for': '10.' + Math.floor(Math.random() * 250) + '.' + Math.floor(Math.random() * 250) + '.1' }, b: Object.assign({ firma, eposta: ep, parola: PW, ad: 'Test Kisi', sozlesme: true, telefon: '05' + String(Math.floor(Math.random() * 1e9)).padStart(9, '3') }, extra || {}) });
(async () => {
  const A = await reg('a1@redteam102.example', 'Alfa Insaat ' + Date.now());
  const Bf = await reg('b1@redteam102.example', 'Beta Yapi ' + Date.now());
  log('kurulum', 'A=' + A.s + ' B=' + Bf.s);
  let tA = A.j.token;
  const lg = (ep, pw, ua, ip) => call('POST', '/api/auth/login', { h: Object.assign({ 'user-agent': ua || UA.a }, ip ? { 'x-forwarded-for': ip } : {}), b: { eposta: ep, parola: pw } });
  // S7 es zamanli oturum (092: 6 oturum 6x200, sinir YOK) — Pro: 3
  const ts = []; for (let i = 0; i < 6; i++) ts.push((await lg('a1@redteam102.example', PW, [UA.a, UA.b, UA.c, UA.d][i % 4])).j.token);
  const hepsi = []; for (const t of ts) hepsi.push((await call('GET', '/api/me', { t })).s);
  log('S7.es-zamanli-oturum', '6 giris (Pro firma) -> /api/me: ' + hepsi.join(',') + ' (beklenen: ilk 3 -> 401, son 3 -> 200)');
  const bk = await call('GET', '/api/me', { t: ts[0] });
  log('S7.baska-cihaz-bildirimi', bk.s + ' kod=' + (bk.j && bk.j.kod) + ' mesaj="' + (bk.j && bk.j.hata) + '"');
  // yeni cihaz
  const yc = await call('GET', '/api/platform/yeni-cihazlar?gun=1', { h: { 'x-platform-key': PK } });
  log('S7.yeni-cihaz-isareti', 'platform yeni-cihazlar kayit=' + (yc.j || []).length + ' | e-posta tetiklendi (smtp yok -> denetim izinde "atlandi")');
  const ol = await call('GET', '/api/platform/oturumlar', { h: { 'x-platform-key': PK } });
  log('S7.platform-oturum-listesi', ol.s + ' aktif=' + (ol.j && ol.j.sayim && ol.j.sayim.aktif) + ' alanlar=' + Object.keys((ol.j.oturumlar || [{}])[0]).join(','));
  // tum cihazlardan cikis
  const son = ts[5]; const cik = await call('POST', '/api/auth/cikis', { t: son, b: { hepsi: true } });
  log('S7.tum-cihazlardan-cikis', cik.s + ' sonra eski jetonlar: ' + [(await call('GET', '/api/me', { t: ts[4] })).s, (await call('GET', '/api/me', { t: son })).s].join(','));
  // parola degisince eski jeton (092 madde 2)
  const t1 = (await lg('a1@redteam102.example', PW)).j.token, t2 = (await lg('a1@redteam102.example', PW, UA.b)).j.token;
  const zay = await call('POST', '/api/parola', { t: t1, b: { eski: PW, yeni: 'Sifre123!' } });
  const pd = await call('POST', '/api/parola', { t: t1, b: { eski: PW, yeni: PW2 } });
  const eskiJ = await call('GET', '/api/katalog', { t: t2 });
  log('S7.parola-degisimi', 'zayif parola=' + zay.s + '(' + (zay.j && zay.j.neden) + ') ; guclu=' + pd.s + ' ; ESKI jeton /api/katalog -> ' + eskiJ.s + ' (beklenen 401)');
  tA = pd.j.token;
  // lisans askida / iptal (092 madde 2)
  const firmaIdA = JSON.parse(Buffer.from(tA.split('.')[1], 'base64').toString()).firma_id;
  for (const [ad, g] of [['askida', { durum: 'askida' }], ['iptal', { durum: 'iptal' }], ['suresi-doldu', { durum: 'aktif', bitis: '2020-01-01' }]]) {
    await call('PUT', '/api/platform/firmalar/' + firmaIdA + '/lisans', { h: { 'x-platform-key': PK }, b: g });
    const ka = await call('GET', '/api/katalog', { t: tA }), rs = await call('GET', '/api/riskler', { t: tA }), lo = await lg('a1@redteam102.example', PW2);
    log('S2.lisans-' + ad, 'ESKI jeton: katalog=' + ka.s + ' riskler=' + rs.s + ' | yeni login=' + lo.s);
  }
  await call('PUT', '/api/platform/firmalar/' + firmaIdA + '/lisans', { h: { 'x-platform-key': PK }, b: { durum: 'aktif', bitis: '2099-01-01' } });
  // S1 login kaba kuvvet (092: 40 yanlis parola, kilit YOK)
  const t0 = Date.now(); const kod = {};
  for (let i = 0; i < 40; i++) { const r = await lg('b1@redteam102.example', 'tahmin' + i, UA.a, '10.9.9.9'); kod[r.s] = (kod[r.s] || 0) + 1; }
  log('S1.login-kaba-kuvvet', '40 yanlis parola (tek IP+e-posta) -> ' + JSON.stringify(kod) + ' ' + (Date.now() - t0) + 'ms');
  const dg = await lg('b1@redteam102.example', PW, UA.a, '10.9.9.9');
  log('S1.kilitliyken-dogru-parola', dg.s + ' (kilitliyken dogru parola da reddedilir)');
  const dg2 = await lg('b1@redteam102.example', PW, UA.a, '10.9.9.10');
  log('S1.baska-ip-dogru-parola', dg2.s + ' (hesap sahibi baska IP den girebilir)');
  // S6 platform kaba kuvvet (092: 40 yanlis anahtar, hiz siniri YOK)
  const pst = []; for (let i = 0; i < 12; i++) pst.push((await call('GET', '/api/platform/firmalar', { h: { 'x-platform-key': 'deneme' + i, 'x-forwarded-for': '10.8.8.8' } })).s);
  log('S6.platform-kaba-kuvvet', '12 yanlis anahtar (ham baslik) -> ' + pst.join(',') + ' | kilitliyken DOGRU anahtar: ' + (await call('GET', '/api/platform/firmalar', { h: { 'x-platform-key': PK, 'x-forwarded-for': '10.8.8.8' } })).s);
  const pg = []; for (let i = 0; i < 7; i++) pg.push((await call('POST', '/api/platform/giris', { h: { 'x-forwarded-for': '10.7.7.7' }, b: { anahtar: 'yanlis' + i } })).s);
  log('S6.platform-giris-ucu-kaba-kuvvet', '7 yanlis anahtar -> ' + pg.join(','));
  const gs = await call('GET', '/api/platform/guvenlik', { h: { 'x-platform-key': PK } });
  log('S6.panel-giris-kayitlari', 'son girisler: ' + (gs.j.son_girisler || []).slice(0, 3).map(x => x.islem.replace('yönetici panel girişi: ', '')).join(' | '));
  // S9 numaralandirma + posta yagdirma
  const e1 = await reg('a1@redteam102.example', 'Tekrar ' + Date.now(), { parola: 'Yanlis Parola Cumlesi 11' });
  const e2 = await reg('hic-yok-9@redteam102.example', 'Yeni X ' + Date.now(), { parola: 'Zayif1!' });
  const e3 = await reg('a1@redteam102.example', 'Tekrar2 ' + Date.now(), { parola: 'Zayif1!' });
  log('S9.kayit-numaralandirma', 'kayitli+yanlis(guclu) parola -> ' + e1.s + ' "' + (e1.j && e1.j.hata || '').slice(0, 40) + '" ; kayitli+zayif -> ' + e3.s + ' ; kayitsiz+zayif -> ' + e2.s + ' (zayif parola yaniti hesap var/yok farkini ele vermez: ' + (e2.tx === e3.tx) + ')');
  const l1 = await lg('a1@redteam102.example', 'yanlis', UA.a, '10.6.6.1'), l2 = await lg('yok-yok@redteam102.example', 'yanlis', UA.a, '10.6.6.2');
  log('S9.login-numaralandirma', 'kayitli:' + l1.s + ' kayitsiz:' + l2.s + ' ayni=' + (l1.tx === l2.tx));
  const st = []; for (let i = 0; i < 4; i++) st.push((await call('POST', '/api/parola-sifirla-istek', { b: { eposta: 'a1@redteam102.example' } })).s);
  log('S9.sifirla', 'ayni e-posta 4 istek -> ' + st.join(','));
  console.log('BITTI'); srv.close(); process.exit(0);
})().catch(e => { console.error('HATA', e); process.exit(1); });
