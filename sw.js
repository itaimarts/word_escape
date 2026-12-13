const CACHE_NAME = 'word-escape-v1';

const APP_SHELL_ASSETS = [
  './',
  './index.html',
  './firebase-config.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

// Warm-cache key CDN assets best-effort so offline single-device mode retains full styling and fonts.
const CDN_WARM_URLS = [
  { url: 'https://cdn.tailwindcss.com', mode: 'no-cors' },
  { url: 'https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js', mode: 'no-cors' },
  { url: 'https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;700;800&family=Rubik:wght@500;700;800;900&display=swap', mode: 'cors' }
];

const CACHEABLE_CDN_HOSTS = new Set([
  'cdn.tailwindcss.com',
  'cdn.jsdelivr.net',
  'fonts.googleapis.com',
  'fonts.gstatic.com'
]);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(APP_SHELL_ASSETS);
      await Promise.allSettled(
        CDN_WARM_URLS.map(async ({ url, mode }) => {
          const req = new Request(url, { mode });
          const res = await fetch(req);
          if (res && (res.ok || res.type === 'opaque')) {
            await cache.put(req, res);
          }
        })
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('word-escape-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // 1. Page navigations: network-first so GitHub Pages updates arrive promptly, with offline fallback to cached app shell.
  if (request.mode === 'navigate' && url.origin === self.location.origin) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          }
          return response;
        })
        .catch(async () => {
          const cached =
            (await caches.match('./index.html')) ||
            (await caches.match('./')) ||
            (await caches.match(request, { ignoreSearch: true }));
          return cached || Response.error();
        })
    );
    return;
  }

  // 2. Same-origin static assets: stale-while-revalidate.
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request, { ignoreSearch: true });
        const networkPromise = fetch(request)
          .then((response) => {
            if (response && response.ok) {
              cache.put(request, response.clone());
            }
            return response;
          })
          .catch(() => null);

        return cached || (await networkPromise) || Response.error();
      })
    );
    return;
  }

  // 3. Static CDN dependencies (Tailwind, Google Fonts, PeerJS): cache for offline single-device play.
  //    Firebase Firestore / Auth / PeerJS signaling endpoints are intentionally NOT intercepted.
  if (CACHEABLE_CDN_HOSTS.has(url.hostname)) {
    const isImmutableFont = url.hostname === 'fonts.gstatic.com';
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached && isImmutableFont) {
          return cached;
        }
        const networkPromise = fetch(request)
          .then((response) => {
            if (response && (response.ok || response.type === 'opaque')) {
              cache.put(request, response.clone());
            }
            return response;
          })
          .catch(() => null);

        return cached || (await networkPromise) || Response.error();
      })
    );
  }
});
