const CACHE_NAME = 'tank-x10-blast-v1.0.14';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './version.json',
  './assets/tank_x10_blast_logo.png',
  './assets/loading_bg.jpg',
  './assets/home_bg.jpg',
  './assets/app_icon_192.png',
  './assets/app_icon_512.png',
  './assets/bg/bg_01_desert.jpg'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
  );
});
