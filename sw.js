/* EngForge service worker — offline-first */
const CACHE = 'engforge-v22';
const ASSETS = [
  './',
  './index.html',
  './about.html',
  './css/app.css',
  './js/app.js',
  './js/store.js',
  './js/tts.js',
  './js/listening.js',
  './content/accents.json',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable.svg',
  './fonts/cairo-arabic.woff2',
  './fonts/cairo-latin.woff2',
  './content/index.json',
  './content/placement.json',
  './content/starter.json',
  './content/a1.json',
  './content/a2.json',
  './content/b1.json',
  './content/b2.json',
  './content/c1.json',
  './content/c2.json',
  './audio/index.json',
  './content/audio-precache.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(ASSETS.map(async (u) => {
      try { await cache.add(new Request(u, { cache: 'reload' })); } catch (err) { /* keep going */ }
    }));
    /* warm the first unit of every level so offline still plays the recordings */
    try {
      const r = await fetch('./content/audio-precache.json', { cache: 'reload' });
      if (r.ok) {
        const list = ((await r.json()).paths) || [];
        await Promise.all(list.map(p => cache.add(new Request('./' + p, { cache: 'reload' })).catch(() => {})));
      }
    } catch (e) { /* keep going */ }
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        const cache = await caches.open(CACHE);
        cache.put('./index.html', fresh.clone());
        return fresh;
      } catch (err) {
        const cache = await caches.open(CACHE);
        return (await cache.match('./index.html')) || (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }

  // the audio index changes as recordings are added: network first, cache as fallback
  if (url.pathname.endsWith('/audio/index.json')) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) cache.put(req, fresh.clone());
        return fresh;
      } catch (err) {
        return (await cache.match(req, { ignoreSearch: true })) || new Response('', { status: 504 });
      }
    })());
    return;
  }

  // app shell (js, css, content json, manifest): network first, so a fresh page never mixes with stale code
  if (/\.(js|css|json|webmanifest)$/.test(url.pathname)) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) cache.put(req, fresh.clone());
        return fresh;
      } catch (err) {
        return (await cache.match(req, { ignoreSearch: true })) || new Response('', { status: 504, statusText: 'offline' });
      }
    })());
    return;
  }

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) {
      fetch(req).then(res => { if (res && res.ok) cache.put(req, res.clone()); }).catch(() => {});
      return hit;
    }
    try {
      const res = await fetch(req);
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      return new Response('', { status: 504, statusText: 'offline' });
    }
  })());
});
