/* Legt das Spiel auf dem Gerät ab, damit es ohne Internet startet. Eine neue Fassung gilt ab dem nächsten Öffnen. */
const LAGER='autowerkstatt-840ca90fb75c',DATEIEN=['./','manifest.webmanifest','symbol-180.png','symbol-192.png','symbol-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(LAGER).then(c=>c.addAll(DATEIEN.map(d=>new Request(d,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('autowerkstatt-')&&n!==LAGER).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;if(new URL(e.request.url).pathname.startsWith(new URL('flitzer/',self.registration.scope).pathname))return;e.respondWith(caches.open(LAGER).then(async c=>(e.request.mode==='navigate'?await c.match('./'):await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)));});
