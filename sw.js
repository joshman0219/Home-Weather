/* Opens the app from its saved copy at once, then checks for a newer one in the background. Only this app's own files: the forecast always comes fresh. */
const C = 'home-weather-v19';
const SHELL = ['./', 'app-world.js?v=19', 'world.js?v=19', 'extras.js?v=19', 'plus.js?v=19', 'home.js?v=19', 'sky.js?v=19', 'sky.json?v=19', 'icon-180.png', 'vendor/three.module.min.js', 'vendor/leaflet.js', 'vendor/leaflet.css'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then(async (c) => { for (const u of SHELL) { const r = await fetch(new Request(u, { cache: 'no-cache' })); if (!r.ok) throw Error(u); await c.put(u, r); } }).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('home-weather-v') && k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url), home = new URL('./', self.location).pathname; if (e.request.method !== 'GET' || u.pathname.endsWith('/sw.js')) return;
  if (u.origin === location.origin) {
    if (!u.pathname.startsWith(home)) return; const page = e.request.mode === 'navigate'; if (page && ![home, home + 'index.html'].includes(u.pathname)) return; const key = page ? './' : e.request;
    e.respondWith(caches.open(C).then(async (c) => { const old = await c.match(key, { ignoreSearch: page }); if (old) return old; const r = await fetch(e.request); if (r.ok) c.put(key, r.clone()); return r; }));
  } else if (u.host === 'fonts.googleapis.com' || u.host === 'fonts.gstatic.com') {
    e.respondWith(caches.open(C).then(async (c) => { const old = await c.match(e.request); if (old) return old; const r = await fetch(e.request); if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; }));
  }
});
