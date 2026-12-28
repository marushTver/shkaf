const V='pulka-851a6be57772',F=['./','data.bin','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pulka-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const q=e.request.mode==='navigate'?'./':e.request;e.respondWith(caches.open(V).then(c=>c.match(q,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
