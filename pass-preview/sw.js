const cachePrefix = 'pass-preview-';
const cacheName = `${cachePrefix}v2`;
const appFiles = [
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './assets/stadium.webp',
  './assets/icon-180.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
];

self.addEventListener('install', (event) => {
  const files = appFiles.map((path) => new Request(path, { cache: 'reload' }));
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(files)));
});

self.addEventListener('activate', (event) => {
  const removeOldCaches = async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name.startsWith(cachePrefix) && name !== cacheName)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  };
  event.waitUntil(removeOldCaches());
});

const indexUrl = new URL('./index.html', self.registration.scope);
const appUrls = new Set(appFiles.map((path) => new URL(path, self.registration.scope).href));

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isAppPage = url.origin === indexUrl.origin &&
    (url.pathname === indexUrl.pathname || url.pathname === new URL('./', indexUrl).pathname);

  if (request.mode === 'navigate' && isAppPage) {
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(cacheName);
      return cache.match(indexUrl);
    }));
    return;
  }

  if (appUrls.has(request.url)) {
    event.respondWith(caches.open(cacheName).then(async (cache) => {
      return await cache.match(request) || fetch(request);
    }));
  }
});
