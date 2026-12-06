const { chromium } = require('/home/ajan/isg-site/046-rfa6vS/tarayici/node_modules/playwright');
(async()=>{
 const url=process.argv[2], out=process.argv[3];
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:420,height:900}});
 const log=[];
 p.on('console',m=>log.push('console.'+m.type()+': '+m.text().slice(0,200)));
 p.on('pageerror',e=>log.push('pageerror: '+e.message));
 p.on('requestfailed',r=>{if(/cloudflare/.test(r.url()))log.push('FAIL '+r.url().slice(0,100)+' '+r.failure().errorText)});
 p.on('response',r=>{if(/challenges\.cloudflare/.test(r.url())&&/api\.js/.test(r.url()))log.push('api.js '+r.status())});
 await p.goto(url,{waitUntil:'networkidle'});
 await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});
 await p.evaluate(()=>girisSekme(true));
 await p.waitForTimeout(6000);
 const r=await p.evaluate(()=>({site:TS.site,ids:TS.ids,tok:Object.keys(TS.tok).map(k=>!!TS.tok[k]),hide:document.getElementById('tsKayit').classList.contains('hide'),iframes:document.querySelectorAll('#tsKayit iframe').length,h:document.getElementById('tsKayit').getBoundingClientRect().height}));
 console.log(JSON.stringify(r),'\n'+log.join('\n'));
 await p.locator('#tsKayit').scrollIntoViewIfNeeded().catch(()=>{});
 await p.screenshot({path:out});
 await b.close();})();
