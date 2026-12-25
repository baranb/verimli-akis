// v2: sayfa ve veri dosyaları her açılışta güncel alınır (eski sürüm takılı kalmasın)
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin&&(r.mode==='navigate'||/\.(html|json|js)$/.test(u.pathname)||u.pathname.endsWith('/')))e.respondWith(fetch(r,{cache:'no-cache'}).catch(()=>fetch(r)))});
