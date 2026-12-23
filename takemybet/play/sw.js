/* Take My Bet: keeps the app's own files for offline start; live bets always come from the network. */
const CACHE='takemybet-v7';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png','../../config.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('takemybet-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;
  /* pages always check for a newer version first */
  e.respondWith((e.request.mode==='navigate'?fetch(u.href,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(k=>k.put(e.request.mode==='navigate'?'./':e.request,c))}return r}).catch(()=>caches.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})))
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(cs=>{const c=cs.find(c=>c.url.includes('/takemybet/play/'));return c?c.focus():self.clients.openWindow('./')}))});
