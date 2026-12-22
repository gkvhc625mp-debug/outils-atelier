// Outil mégalithe : fonctionnement hors ligne. La page est servie depuis la réserve,
// puis la nouvelle version éventuelle est récupérée en arrière-plan pour l'ouverture suivante.
const C='megalithe-v15',F=['./','./index.html','./manifest.webmanifest','./icone-192.png','./icone-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{const r=await c.match(e.request,{ignoreSearch:true});const net=fetch(e.request,{cache:'no-store'}).then(n=>{if(n&&n.ok)c.put(e.request,n.clone());return n}).catch(()=>null);
  if(r){e.waitUntil(net);return r}const n=await net;return n||c.match('./index.html')}))});
