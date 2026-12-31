const V='pulka2-482fa1d5150c',F=['./','data.bin','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const k=await caches.keys(),старая=k.some(x=>x.startsWith('pulka-'));await Promise.all(k.filter(x=>/^pulka2?-/.test(x)&&x!==V).map(x=>caches.delete(x)));await self.clients.claim();/* версии до 1.01.2027 сами обновляться не умели */if(старая)for(const c of await self.clients.matchAll({type:'window'}))c.navigate('./?v='+V).catch(()=>{})})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const q=e.request.mode==='navigate'?'./':e.request;e.respondWith(caches.open(V).then(c=>c.match(q,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
