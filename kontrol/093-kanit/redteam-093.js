// 092 red-team (YEREL, gecici veritabani; canliya baglanmaz). Calistirma: node -I redteam.js
process.env.DB_FILE = require('os').tmpdir() + '/isg-093r-' + process.pid + '.db';
process.env.PLATFORM_KEY = 'yerel-test-platform-anahtari-092';
process.env.NODE_ENV = 'test';
const app = require('/home/ajan/isg-site/086/app/src/server.js');
const srv = app.listen(0);
const B = 'http://127.0.0.1:' + srv.address().port;
const PK = process.env.PLATFORM_KEY;
const out = [];
const log = (k, v) => { out.push(k + ' :: ' + v); console.log(k + ' :: ' + v); };
async function call(m, p, o = {}) {
  const h = Object.assign({ 'content-type': 'application/json' }, o.h || {});
  if (o.t) h.authorization = 'Bearer ' + o.t;
  const r = await fetch(B + p, { method: m, headers: h, body: o.b === undefined ? undefined : (typeof o.b === 'string' ? o.b : JSON.stringify(o.b)) });
  let j = null, tx = ''; try { tx = await r.text(); j = JSON.parse(tx); } catch (e) {}
  return { s: r.status, j, tx, h: r.headers };
}
const reg = (ep, firma, extra) => call('POST', '/api/kayit', { b: Object.assign({ firma, eposta: ep, parola: 'Parola12345', ad: 'Test Kisi', sozlesme: true, telefon: '05' + String(Math.floor(Math.random() * 9e8 + 1e8)) }, extra || {}) });
(async () => {
  // --- S13/S4 hesap kurulumu: A, B firmalari (catch-all alan adi ile)
  const A = await reg('a1@redteam-test.example', 'Alfa Insaat ' + Date.now());
  const Bf = await reg('b1@redteam-test.example', 'Beta Yapi ' + Date.now());
  log('S4.kayit', 'A=' + A.s + ' B=' + Bf.s + ' (example.com benzeri alan adi engeli: ' + (A.s === 201 ? 'YOK' : 'VAR') + ')');
  let tA = A.j.token, tB = Bf.j.token;
  // 088 atlama: ayni kisi, farkli e-posta alias + farkli unvan + farkli telefon
  const x = [];
  for (let i = 2; i <= 6; i++) { const r = await reg('a' + i + '@redteam-test.example', 'Gamma Muhendislik ' + i + ' ' + Date.now()); x.push(r.s); }
  log('S4.088-atlama', 'ayni alan adinda 5 yeni e-posta + farkli unvan/telefon -> HTTP ' + x.join(','));
  const gm = await reg('gm.ayni+tag@gmail.com', 'Delta A.S. ' + Date.now()); const gm2 = await reg('gmayni@gmail.com', 'Delta 2 ' + Date.now());
  log('S4.gmail-normalize', gm.s + ' sonra ' + gm2.s + ' (403 beklenir)');
  const uz = await reg('x1@mailinator.com', 'Uc Firma ' + Date.now()); log('S4.tek-kullanimlik', 'mailinator -> ' + uz.s);
  const uz2 = await reg('x1@guerrillamail.info', 'Dort Firma ' + Date.now()); log('S4.tek-kullanimlik2', 'guerrillamail.info -> ' + uz2.s);
  const uz3 = await reg('x1@yopmail.fr', 'Bes Firma ' + Date.now()); log('S4.tek-kullanimlik3', 'yopmail.fr -> ' + uz3.s);
  const gec = await reg('kotu-eposta', 'Alti Firma ' + Date.now()); log('S4.eposta-bicim', 'gecersiz bicim -> ' + gec.s + ' ' + JSON.stringify(gec.j).slice(0, 100));
  const xs = await reg('<img src=x onerror=alert(1)>@x.example', '<script>alert(1)</script> Firma ' + Date.now()); log('S8.xss-kayit', 'HTML iceren unvan/eposta -> ' + xs.s + ' ' + JSON.stringify(xs.j).slice(0, 120));
  // --- S9 numaralandirma
  const e1 = await reg('a1@redteam-test.example', 'Tekrar ' + Date.now(), { parola: 'YanlisParola1' });
  const e2 = await reg('hic-yok-9@redteam-test.example', 'Yeni X ' + Date.now());
  log('S9.kayit-numaralandirma', 'kayitli e-posta+yanlis parola -> ' + e1.s + ' "' + (e1.j && e1.j.hata || '').slice(0, 40) + '" ; yeni e-posta -> ' + e2.s);
  const l1 = await call('POST', '/api/auth/login', { b: { eposta: 'a1@redteam-test.example', parola: 'yanlis' } });
  const l2 = await call('POST', '/api/auth/login', { b: { eposta: 'yok-yok@redteam-test.example', parola: 'yanlis' } });
  log('S9.login-numaralandirma', 'kayitli:' + l1.s + ' ' + JSON.stringify(l1.j) + ' | kayitsiz:' + l2.s + ' ' + JSON.stringify(l2.j) + ' | ayni=' + (l1.tx === l2.tx));
  const s1 = await call('POST', '/api/parola-sifirla-istek', { b: { eposta: 'a1@redteam-test.example' } });
  const s2 = await call('POST', '/api/parola-sifirla-istek', { b: { eposta: 'yok-yok@redteam-test.example' } });
  log('S9.sifirla-numaralandirma', 'kayitli:' + s1.tx.slice(0, 60) + ' | kayitsiz:' + s2.tx.slice(0, 60) + ' | ayni=' + (s1.tx === s2.tx));
  // sifirla: ayni e-postaya kac kez? (IP basina 5; e-posta basina sinir var mi)
  let st = [];
  for (let i = 0; i < 7; i++) st.push((await call('POST', '/api/parola-sifirla-istek', { b: { eposta: 'a1@redteam-test.example' } })).s);
  log('S9.sifirla-hiz', 'ayni e-posta 7 istek (tek IP) -> ' + st.join(',') + ' (IP limiti 5/saat; e-posta basina limit kodda YOK)');
  // --- S2/S7 oturum kalicilik
  const lg = async (ep) => (await call('POST', '/api/auth/login', { b: { eposta: ep, parola: 'Parola12345' } })).j;
  const tAL = []; for (let i = 0; i < 6; i++) { const j = await lg('a1@redteam-test.example'); tAL.push(j.token); }
  const hepsi = await Promise.all(tAL.map(t => call('GET', '/api/me', { t })));
  log('S7.es-zamanli-oturum', '6 es zamanli oturum -> ' + hepsi.map(r => r.s).join(',') + ' (oturum siniri YOK)');
  const bas = tAL[0];
  const fid = A.j && (await call('GET', '/api/me', { t: tA })).j; 
  const firmaIdA = JSON.parse(Buffer.from(tA.split('.')[1], 'base64').toString()).firma_id;
  const firmaIdB = JSON.parse(Buffer.from(tB.split('.')[1], 'base64').toString()).firma_id;
  // parola degisince eski jeton
  const pd = await call('POST', '/api/parola', { t: bas, b: { eski: 'Parola12345', yeni: 'YeniParola999' } });
  const eskiJ = await call('GET', '/api/katalog', { t: tAL[1] });
  log('S7.parola-degisimi', 'parola degisti(' + pd.s + ') sonra ESKI jeton /api/katalog -> ' + eskiJ.s);
  { const nl = await call('POST', '/api/auth/login', { b: { eposta: 'a1@redteam-test.example', parola: 'YeniParola999' } }); tA = nl.j.token; log('S7.parola-degisimi-yeni-giris', 'yeni parolayla giris -> ' + nl.s + ' ; token yenilendi (093 tekrari: 092 betigi eski jetonla sürdürüyordu)'); }
  // lisans: askida / iptal / sure doldu
  for (const [ad, g] of [['askida', { durum: 'askida' }], ['iptal', { durum: 'iptal' }], ['suresi-doldu', { durum: 'aktif', bitis: '2020-01-01' }]]) {
    const pu = await call('PUT', '/api/platform/firmalar/' + firmaIdA + '/lisans', { h: { 'x-platform-key': PK }, b: Object.assign({ lisans_durum: g.durum, lisans_bitis: g.bitis, durum: g.durum, bitis: g.bitis }, {}) });
    const ka = await call('GET', '/api/katalog', { t: tA }); const me = await call('GET', '/api/me', { t: tA });
    const rs = await call('GET', '/api/riskler', { t: tA });
    const lo = await call('POST', '/api/auth/login', { b: { eposta: 'a1@redteam-test.example', parola: 'YeniParola999' } });
    const ci = await call('POST', '/api/cikti-izni', { t: tA, b: { tur: 'RISK', belge_adi: 'x', isyeri_unvani: 'T', icerik_hash: 'a'.repeat(64) } });
    log('S2.lisans-' + ad, 'platform-guncelle=' + pu.s + ' | ESKI jeton: katalog=' + ka.s + ' (' + ka.tx.length + 'B) riskler=' + rs.s + ' me=' + me.s + ' cikti-izni=' + ci.s + ' | yeni login=' + lo.s);
  }
  // aktif geri
  await call('PUT', '/api/platform/firmalar/' + firmaIdA + '/lisans', { h: { 'x-platform-key': PK }, b: { lisans_durum: 'aktif', durum: 'aktif', lisans_bitis: '2099-01-01', bitis: '2099-01-01' } });
  // kullanici pasif
  const ul = await call('GET', '/api/admin/kullanicilar', { t: tA });
  log('S2.kullanici-listesi', ul.s + ' ' + (Array.isArray(ul.j) ? ul.j.length + ' kullanici' : ''));
  // --- S2 IDOR: B, A'nin kaynaklarini
  const rA = await call('POST', '/api/riskler', { t: tA, b: { baslik: 'A-risk', tehlike: 'x', olasilik: 3, siddet: 3, risk: 9 } });
  const cA = await call('POST', '/api/calisanlar', { t: tA, b: { ad: 'A Calisan', santiye_id: 1 } });
  const eA = await call('POST', '/api/ekipmanlar', { t: tA, b: { ad: 'A Vinc', tur: 'vinc' } });
  log('S2.idor-kurulum', 'risk=' + rA.s + ' calisan=' + cA.s + ' ekipman=' + eA.s + ' ' + JSON.stringify(cA.j).slice(0, 80));
  const idr = rA.j && (rA.j.id || (rA.j.risk && rA.j.risk.id)), idc = cA.j && cA.j.id, ide = eA.j && eA.j.id;
  const tests = [['GET', '/api/riskler/' + idr], ['GET', '/api/riskler'], ['GET', '/api/calisanlar'], ['PUT', '/api/calisanlar/' + idc, { ad: 'HACK' }], ['DELETE', '/api/calisanlar/' + idc], ['PUT', '/api/ekipmanlar/' + ide, { ad: 'HACK' }], ['DELETE', '/api/ekipmanlar/' + ide], ['POST', '/api/ekipmanlar/' + ide + '/kontroller', { tarih: '2026-01-01', sonuc: 'uygun' }], ['DELETE', '/api/ekipmanlar/kontroller/1'], ['GET', '/api/santiyeler/1/snapshot'], ['PUT', '/api/santiyeler/1/snapshot', { risk: [] }], ['PUT', '/api/admin/kullanicilar/1/durum', { aktif: false }], ['PUT', '/api/admin/kullanicilar/1/parola', { parola: 'HackParola1' }], ['GET', '/api/admin/denetim-izi'], ['GET', '/api/osgb/portfoy']];
  for (const [m, p, b] of tests) {
    const r = await call(m, p, { t: tB, b });
    log('S2.idor ' + m + ' ' + p.replace(/\d+/g, 'N'), 'B jetonu -> ' + r.s + ' ' + r.tx.slice(0, 90).replace(/\s+/g, ' '));
  }
  // B'nin verisinin A'dan etkilenmedigi: A'nin verisi hala sağlam mı
  const chk = await call('GET', '/api/calisanlar', { t: tA }); log('S2.idor-sonrasi', 'A calisanlari ' + chk.s + ' ' + chk.tx.slice(0, 80));
  // platform uclari musteri jetonuyla / anahtarsiz
  for (const p of ['/api/platform/firmalar', '/api/platform/hareket/ozet', '/api/platform/odemeler', '/api/platform/sistem']) {
    const r1 = await call('GET', p, { t: tA }); const r2 = await call('GET', p, { h: { 'x-platform-key': 'yanlis' } });
    log('S6.platform ' + p, 'musteri jetonu=' + r1.s + ' yanlis anahtar=' + r2.s);
  }
  let pst = []; for (let i = 0; i < 40; i++) pst.push((await call('GET', '/api/platform/firmalar', { h: { 'x-platform-key': 'deneme' + i } })).s);
  log('S6.platform-kaba-kuvvet', '40 yanlis anahtar -> ' + [...new Set(pst)].join(',') + ' (429 yok = hiz siniri YOK)');
  // --- S1 login kaba kuvvet
  const t0 = Date.now(); let kod = {};
  for (let i = 0; i < 40; i++) { const r = await call('POST', '/api/auth/login', { b: { eposta: 'b1@redteam-test.example', parola: 'tahmin' + i } }); kod[r.s] = (kod[r.s] || 0) + 1; }
  log('S1.login-kaba-kuvvet', '40 yanlis parola -> ' + JSON.stringify(kod) + ' ' + (Date.now() - t0) + 'ms (kilit/429 yok)');
  const dogru = await call('POST', '/api/auth/login', { b: { eposta: 'b1@redteam-test.example', parola: 'Parola12345' } }); log('S1.sonra-dogru-parola', dogru.s + ' (hesap kilitlenmedi)');
  // --- JWT
  const parts = tB.split('.'); const none = Buffer.from('{"alg":"none","typ":"JWT"}').toString('base64url') + '.' + parts[1] + '.';
  const pl = JSON.parse(Buffer.from(parts[1], 'base64').toString()); pl.firma_id = firmaIdA; pl.rol = 'yonetici';
  const forged = parts[0] + '.' + Buffer.from(JSON.stringify(pl)).toString('base64url') + '.' + parts[2];
  log('S2.jwt', 'alg=none -> ' + (await call('GET', '/api/me', { t: none })).s + ' | imzasiz firma_id degisimi -> ' + (await call('GET', '/api/me', { t: forged })).s);
  // --- kuyruk sahtecilik + dogrula
  const kq = await call('POST', '/api/cikti-izni/kuyruk', { t: tB, b: { liste: [{ gecici_kod: 'ISG-C-ABCD2345', tur: 'RISK', isyeri_unvani: 'Buyuk Holding A.S.', belge_adi: 'Risk Degerlendirmesi', zaman: Date.now() }] } });
  const dv = await call('GET', '/api/dogrula/ISG-C-ABCD2345');
  log('S5.dogrula-sahte-kod', 'kuyruk=' + kq.s + ' -> /api/dogrula/ISG-C-ABCD2345 = ' + dv.s + ' ' + dv.tx.slice(0, 150));
  // --- baslik / CORS / hata
  const hd = await call('GET', '/app'); const keys = ['content-security-policy', 'x-frame-options', 'x-content-type-options', 'strict-transport-security', 'referrer-policy', 'permissions-policy', 'access-control-allow-origin', 'x-powered-by'];
  log('S8.basliklar(yerel)', keys.map(k => k + '=' + (hd.h.get(k) || '-')).join(' ; '));
  const co = await fetch(B + '/api/katalog', { method: 'OPTIONS', headers: { origin: 'https://evil.example', 'access-control-request-method': 'GET', 'access-control-request-headers': 'authorization' } });
  log('S8.cors-preflight', co.status + ' acao=' + (co.headers.get('access-control-allow-origin') || '-'));
  const bj = await call('POST', '/api/auth/login', { b: '{bozuk json' });
  log('S8.hata-govdesi(yerel NODE_ENV=test)', bj.s + ' ' + bj.tx.slice(0, 200).replace(/\s+/g, ' '));
  const trv = await call('GET', '/%2e%2e/%2e%2e/etc/passwd'); const trv2 = await call('GET', '/rehber/..%2f..%2fsrc%2fserver.js'); const trv3 = await call('GET', '/src/server.js'); const trv4 = await call('GET', '/.env');
  log('S8.yol-gecisi', 'dotdot=' + trv.s + ' rehber-slug=' + trv2.s + ' /src/server.js=' + trv3.s + ' /.env=' + trv4.s);
  // logo yukleme: svg / html / buyuk
  const lg1 = await call('PUT', '/api/logo', { t: tA, b: { veri: 'data:image/svg+xml;base64,' + Buffer.from('<svg onload=alert(1)>').toString('base64'), kucuk: 'a'.repeat(16) } });
  const lg2 = await call('PUT', '/api/logo', { t: tA, b: { veri: 'data:image/png;base64,' + Buffer.from('<html><script>alert(1)</script>' + 'x'.repeat(200)).toString('base64'), kucuk: 'a'.repeat(16) } });
  const png = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47]), Buffer.from('<script>alert(1)</script>' + 'x'.repeat(200))]);
  const lg3 = await call('PUT', '/api/logo', { t: tA, b: { veri: 'data:image/png;base64,' + png.toString('base64'), kucuk: 'a'.repeat(16) } });
  log('S8.logo', 'svg=' + lg1.s + ' html-png-uzantili=' + lg2.s + ' sihirli-bayt+script=' + lg3.s + ' (yalniz ilk 4 bayt kontrolu; cozumleme/yeniden kodlama yok)');
  // odeme
  const ot = await call('GET', '/api/odeme/testonay?token=odm_x'); log('S6.testonay(yerel mod=kapali)', ot.s);
  const ob = await call('POST', '/api/odeme/baslat', { t: tA, b: { paket: 'pro', donem: 'aylik', sozlesme: true, tutar: 1, brut: 1 } }); log('S6.odeme-baslat', ob.s + ' ' + ob.tx.slice(0, 100));
  const pb = await call('POST', '/api/odeme/paytr-bildirim', { b: { merchant_oid: 'x', status: 'success', total_amount: '100', hash: 'sahte' } }); log('S6.paytr-sahte-hash', pb.s + ' ' + pb.tx.slice(0, 30));
  // /api/platform kayitsiz acik uc envanteri (anonim)
  const an = []; for (const p of ['/api/me', '/api/katalog', '/api/riskler', '/api/admin/kullanicilar', '/api/osgb/portfoy', '/api/platform/firmalar', '/api/odeme/gecmis', '/api/logo', '/api/site-ayar', '/api/istatistik', '/api/ilanlar', '/api/mbc/katalog', '/api/sozlesmeler', '/api/saglik-durum', '/api/trafik', '/api/forum']) { const r = await call('GET', p); an.push(p + '=' + r.s); }
  log('S9.anonim-uclar', an.join(' '));
  const ss = await call('GET', '/api/site-ayar'); log('S9.site-ayar-alanlari', Object.keys(ss.j || {}).join(','));
  console.log('BITTI'); srv.close(); process.exit(0);
})().catch(e => { console.error('HATA', e); process.exit(1); });
