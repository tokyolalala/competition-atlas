const CACHE='atlas-v0.5.0';const ASSETS=['./','./index.html','./style.css','./data.js','./catalog.js','./coverage.js','./coverage.html','./coverage.csv','./logic.js','./app.js','./findings.js','./candidates.js','./review-coverage.js','./advanced.js','./advanced-ui.js','./dossiers.js','./dossier-ui.js','./research.js','./research-ui.js','./phase4-field-audit.csv','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(path => new Request(new URL(path, self.registration.scope), {cache:'reload'})))).then(()=>self.skipWaiting())));self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('atlas-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));self.addEventListener('message', event => {
  if (event.data === 'atlas-cache-version') event.ports[0]?.postMessage(CACHE);
});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE).then(async cache => {
  const saved = await cache.match(e.request);
  if (saved) return saved;
  if (e.request.mode === 'navigate') {
    const home = await cache.match(new URL('./index.html', self.registration.scope));
    if (home) return home;
  }
  return Response.error();
})))});
