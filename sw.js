const V = 'mapetito-v65';
const TILES = 'mapetito-tiles';
const SHELL = ['./', 'index.html', 'config.js', 'madrid.js', 'app.js', 'styles.css', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css', 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet.markercluster/1.5.3/MarkerCluster.min.css', 'https://cdnjs.cloudflare.com/ajax/libs/leaflet.markercluster/1.5.3/leaflet.markercluster.min.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== TILES).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // propios archivos: red primero, caché si no hay conexión
  if (u.origin === location.origin) { e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))); return; }
  // librerías y fuentes: caché primero
  if (/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host)) { e.respondWith(caches.match(e.request).then(m => m || fetch(e.request).then(r => { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); return r; }))); return; }
  // teselas del mapa: guarda las que ves para usarlas sin conexión (máx. ~1500)
  if (/server\.arcgisonline\.com/.test(u.host)) { e.respondWith(caches.open(TILES).then(async c => { const m = await c.match(e.request); if (m) return m;
    const r = await fetch(e.request); if (r.ok || r.type === 'opaque') { c.put(e.request, r.clone()); c.keys().then(ks => { if (ks.length > 1500) ks.slice(0, 300).forEach(k => c.delete(k)); }); } return r; })); }
});
