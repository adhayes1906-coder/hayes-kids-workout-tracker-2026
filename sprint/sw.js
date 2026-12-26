const CACHE = 'sprint-plan-v1';
const root = new URL('./', self.location.href);
const assets = [
  './',
  'index.html',
  'style.css',
  'sprint.js',
  'guide.js',
  'plan.js',
  'app.js',
  'emblem.svg',
  'track.svg',
  'icon-180.png',
  'icon-192.png',
  'icon-512.png',
  'app.webmanifest',
  'fonts/barlow.ttf',
  'fonts/inter.woff2',
].map((f) => new URL(f, root).href);
self.addEventListener('install', (e) =>
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(assets.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys())
        if (k.startsWith('sprint-plan-') && k !== CACHE) await caches.delete(k);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.href.startsWith(root.href)) return;
  url.search = '';
  if (!assets.includes(url.href)) return;
  e.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const hit = await cache.match(url.href);
      if (hit) return hit;
      return fetch(e.request);
    }),
  );
});
