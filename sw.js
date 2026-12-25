const CACHE='little-airport-v1';
const FILES=['./','index.html','icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// serve the saved copy first, then refresh it when there is internet
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const saved=await c.match(e.request,{ignoreSearch:true});
    const fresh=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r;});
    if(saved){e.waitUntil(fresh.catch(()=>{}));return saved;}
    return fresh;
  }));
});
