/* Opens the app from its saved copy at once, then checks for a newer one in the background. Only this app's own files: the forecast always comes fresh. */
const C = 'home-weather-v28';
const SHELL = ['./', 'app-world.js?v=28', 'world.js?v=28', 'extras.js?v=28', 'plus.js?v=28', 'home.js?v=28', 'sky.js?v=28', 'sky.json?v=28', 'icon-180.png', 'vendor/three.module.min.js', 'vendor/leaflet.js', 'vendor/leaflet.css'];
const D = 'home-weather-pieces', DATA = ['athens_f.bin.json?v=7d3d9181', 'athens_i.bin.json?v=758d18a3', 'benz_f.bin.json?v=8031be63', 'benz_i.bin.json?v=709f88f1', 'campus_f.bin.json?v=3246fb50', 'campus_i.bin.json?v=4d1945ef', 'club2.bin.json?v=e2b08693', 'club_f.bin.json?v=6bdb3606', 'club_i.bin.json?v=aedd1525', 'film.bin.json?v=f7d35f1b', 'home_i.bin.json?v=94485b6c', 'isle4_i.bin.json?v=b369813b', 'jos_f.bin.json?v=222a1c1a', 'jos_i.bin.json?v=17d09a5c', 'life.bin.json?v=0190a542', 'school_f.bin.json?v=30fbce86', 'school_i.bin.json?v=454cc976', 'square_f.bin.json?v=4f7ec8d8', 'square_i.bin.json?v=450dcbeb', 'town.bin.json?v=e5cbc2a5', 'truist_f.bin.json?v=335f6ded', 'truist_i.bin.json?v=68e37446'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then(async (c) => { for (const u of SHELL) { const r = await fetch(new Request(u, { cache: 'no-cache' })); if (!r.ok) throw Error(u); await c.put(u, r); } }).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('home-weather-v') && k !== C).map((k) => caches.delete(k)))).then(() => caches.open(D)).then(async (d) => { const keep = new Set(DATA.map((u) => new URL(u, self.location).href)); for (const q of await d.keys()) if (!keep.has(q.url)) await d.delete(q); }).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url), home = new URL('./', self.location).pathname; if (e.request.method !== 'GET' || u.pathname.endsWith('/sw.js')) return;
  if (u.origin === location.origin) {
    if (!u.pathname.startsWith(home)) return; const page = e.request.mode === 'navigate'; if (page && ![home, home + 'index.html'].includes(u.pathname)) return; const key = page ? './' : e.request;
    e.respondWith(caches.open(u.pathname.endsWith('.bin.json') && u.search ? D : C).then(async (c) => { const old = await c.match(key, { ignoreSearch: page }); if (old) return old; const r = await fetch(e.request); if (r.ok) c.put(key, r.clone()); return r; }));
  } else if (u.host === 'fonts.googleapis.com' || u.host === 'fonts.gstatic.com') {
    e.respondWith(caches.open(C).then(async (c) => { const old = await c.match(e.request); if (old) return old; const r = await fetch(e.request); if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; }));
  }
});
