/* Darts Cricket app: keeps the app's own files for offline start; live game data always comes from the network. */
const CACHE='darts-play-v3';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png','../../config.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;
  e.respondWith((e.request.mode==='navigate'?fetch(u.pathname+'?fresh='+Date.now(),{cache:'no-store'}):fetch(e.request,{cache:'no-cache'})).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(k=>k.put(e.request.mode==='navigate'?'./':e.request,c))}return r}).catch(()=>caches.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})))
});
