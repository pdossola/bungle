/* Drankin’ Games: keeps the app's own files for offline start; live races always come from the network. */
const CACHE='drankin-v4';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png','./three.module.min.js','./home-wide.jpg','./home-tall.jpg','./g-horse.jpg','./g-quarters.jpg','./g-flip.jpg','../../config.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('drankin-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;
  /* pages always check for a newer version first */
  e.respondWith((e.request.mode==='navigate'?fetch(u.href,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(k=>k.put(e.request.mode==='navigate'?'./':e.request,c))}return r}).catch(()=>caches.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})))
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(cs=>{const c=cs.find(c=>c.url.includes('/drankin/play/'));return c?c.focus():self.clients.openWindow('./')}))});
