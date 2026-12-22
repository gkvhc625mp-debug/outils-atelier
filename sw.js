// Outil mégalithe : fonctionnement hors ligne.
// Avec du réseau, la page est demandée au site (dernière version, sans attendre) ;
// sans réseau, ou si le site ne répond pas en 4 s, la copie gardée sur l'iPad est utilisée.
const C='megalithe-v17b',F=['./','./index.html','./manifest2.webmanifest','./icone2-192.png','./icone2-512.png','./apple-touch-icon2.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;if(/^\/(dessin|totem)\//.test(u.pathname))return;
 e.respondWith(caches.open(C).then(async c=>{
  const bon=n=>n&&n.ok&&!n.redirected&&n.type==='basic';
  const net=fetch(e.request,{cache:'no-store'}).then(n=>{if(bon(n)){c.put(e.request,n.clone());return n}return null}).catch(()=>null);
  const delai=new Promise(r=>setTimeout(()=>r(null),4000));
  try{const n=await Promise.race([net,delai]);if(n)return n}catch(x){}
  const r=await c.match(e.request,{ignoreSearch:true})||await c.match('./index.html');if(r)return r;return (await net)||fetch(e.request)}))});
