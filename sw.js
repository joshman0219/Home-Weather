/* Opens the app from its saved copy at once, then checks for a newer one in the background. Only this app's own files: the forecast always comes fresh. */
const C = 'home-weather-v1';
const SHELL = ['./', 'app-world.js', 'world.js', 'extras.js', 'plus.js', 'home.js', 'sky.js', 'sky.json', 'icon.png', 'icon-180.png', 'place-home.jpg', 'place-josh.jpg', 'place-sky.jpg', 'place-memphis.jpg', 'mo-ball.jpg', 'mo-coast.jpg', 'mo-dropoff.jpg', 'mo-ducks.jpg', 'mo-fal.jpg', 'mo-game.jpg', 'mo-hallo.jpg', 'mo-hanuk.jpg', 'mo-jos.jpg', 'mo-ny.jpg', 'mo-pool.jpg', 'mo-shab.jpg', 'mo-slides.jpg', 'mo-snow.jpg', 'mo-tail.jpg', 'mo-tennis.jpg', 'vendor/three.module.min.js', 'vendor/leaflet.js', 'vendor/leaflet.css', 'home_i.bin.json', 'isle4_i.bin.json', 'life.bin.json', 'club2.bin.json', 'town.bin.json', 'city.bin.json', 'club_i.bin.json', 'jos_i.bin.json', 'square_i.bin.json', 'school_i.bin.json', 'athens_i.bin.json', 'truist_i.bin.json', 'benz_i.bin.json', 'campus_i.bin.json', 'club_f.bin.json', 'jos_f.bin.json', 'square_f.bin.json', 'school_f.bin.json', 'athens_f.bin.json', 'truist_f.bin.json', 'benz_f.bin.json', 'campus_f.bin.json', 'edges.png', 'edges2.png', 'isle4.png', 'jos.png', 'square.png', 'school.png', 'athens.png', 'truist.png', 'benz.png', 'campus.png'];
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
