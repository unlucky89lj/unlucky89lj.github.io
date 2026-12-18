// Verhoog CACHE bij elke wijziging, anders houden telefoons de oude versie.
const CACHE='loopanalyse-v30';
const SHELL=['./','./index.html','./herstel.html','./route3d.html','./three-0.147.0.min.js','./three-orbitcontrols-0.147.0.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  // Alleen de eigen paginabestanden; Garmin, kaarttegels en wind altijd vers van internet.
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;
  // pagina's: vers ophalen; alleen goede antwoorden bewaren, onder het adres zonder ?-achtervoegsel (anders een kopie per link)
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(u.origin+u.pathname,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||caches.match('./index.html'))));return}
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request)));
});
