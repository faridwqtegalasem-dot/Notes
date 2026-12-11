const V='faarid-v25',FONT='https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Pacifico&family=Unbounded:wght@800&family=Poppins:wght@400&display=swap',CORE=['./','index.html','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png','logo-struk.webp','cover-art.webp','splash.webp','mi1.webp','mi2.webp','mi3.webp','mi4.webp','mi5.webp'];
const M=(r)=>caches.match(r,{ignoreVary:true,ignoreSearch:true});
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(async c=>{
  await c.addAll(CORE);
  try{const r=await fetch(FONT,{mode:'cors'});if(r.ok){await c.put(FONT,r.clone());const css=await r.text();
    const us=[...new Set([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]))];
    await Promise.all(us.map(u=>fetch(u,{mode:'cors'}).then(x=>x.ok&&c.put(u,x)).catch(()=>{})))}}catch(_){}
}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.protocol!=='http:'&&u.protocol!=='https:')return;if(u.hostname==='nominatim.openstreetmap.org')return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(h=>h.put('index.html',c));return x}).catch(()=>M('index.html').then(m=>m||M('./'))));
    return}
  e.respondWith(M(r).then(m=>{
    const n=fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque')){const c=x.clone();caches.open(V).then(h=>h.put(r,c))}return x}).catch(()=>m);
    return m||n}))});
