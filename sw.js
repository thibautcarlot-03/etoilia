/* Étoilia — mémoire hors connexion (service worker)
   - Pages et scripts : réseau d'abord (pour recevoir les mises à jour), sinon la copie gardée en mémoire.
   - Images : la copie en mémoire tout de suite, mise à jour en arrière-plan quand Internet est là.
   - Vidéos (trop lourdes) et vérification de mise à jour : jamais gardées, toujours par le réseau.
   Changer CACHE seulement pour tout vider (les mises à jour normales n'en ont pas besoin). */
const CACHE = 'etoilia-v1';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-512.png',
  'lecons/lecons.js', 'exercices.js', 'programme.js', 'cp.js', 'cp-francais.js', 'illus.js', 'histgeo.js', 'anglais.js'];
const HOME = new URL('index.html', self.registration.scope).href;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  if (/\.mp4$/i.test(u.pathname) || u.searchParams.has('nc') || r.headers.has('range')) return;

  if (/\.(png|jpe?g|webp|gif|svg)$/i.test(u.pathname)) {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(r, { ignoreSearch: true });
      const net = fetch(r).then(res => { if (res.ok) c.put(u.origin + u.pathname, res.clone()); return res; }).catch(() => null);
      if (hit) { e.waitUntil(net); return hit; }
      return (await net) || Response.error();
    }));
    return;
  }

  const nav = r.mode === 'navigate';
  const key = nav ? HOME : u.origin + u.pathname;
  e.respondWith(caches.open(CACHE).then(async c => {
    try {
      const res = await fetch(r);
      if (res.ok) c.put(key, res.clone());
      return res;
    } catch (err) {
      return (await c.match(key, { ignoreSearch: true })) || (nav && await c.match(new URL('./', self.registration.scope).href)) || Response.error();
    }
  }));
});
