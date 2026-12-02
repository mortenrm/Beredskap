// Service worker for beredskapslageret.
// Nett først, cache som reserve: en ny index.html vises med en gang den er lastet opp,
// og appen virker fortsatt uten nett med sist kjente versjon.
const CACHE_NAME = 'beredskapslager-v2';
const ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // Gemini-kall o.l. går rett på nett
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const kopi = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(e.request, kopi));
        return res;
      })
      .catch(() => caches.match(e.request).then((cached) => cached || caches.match('./index.html')))
  );
});
