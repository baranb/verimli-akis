// v3: önce ağ (en fazla 2.5 sn), yetişmezse son kayıtlı sürüm — hem güncel hem hızlı açılış
const C='oz-v3';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  const key=u.pathname.endsWith('/')?u.pathname+'index.html':u.pathname;
  e.respondWith((async()=>{const c=await caches.open(C);
    const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok)c.put(key,res.clone());return res});
    const old=await c.match(key);
    if(!old)return net;
    return Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old),2500))]);
  })())});
