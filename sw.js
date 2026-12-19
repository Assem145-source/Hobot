const V='hobout-v3',CORE=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const CDN=['https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js'],FONT='https://fonts.googleapis.com/css2?family=Tajawal:wght@500;800&display=swap';
async function pre(){const c=await caches.open(V);await c.addAll(CORE);
 for(const u of CDN){try{await c.put(u,await fetch(u,{mode:'no-cors'}))}catch(e){}}
 try{const r=await fetch(FONT),t=await r.clone().text();await c.put(FONT,r);for(const m of t.matchAll(/url\((https:[^)]+)\)/g)){try{await c.add(m[1])}catch(e){}}}catch(e){}}
self.addEventListener('install',e=>{e.waitUntil(pre().then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
  const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>hit||(r.mode==='navigate'?caches.match('index.html'):Response.error()));
  return hit||net}))});
