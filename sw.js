// Service worker for beredskapslageret.
// Nett først, cache som reserve: en ny index.html vises med en gang den er lastet opp,
// og appen virker fortsatt uten nett med sist kjente versjon.
const CACHE_NAME = 'beredskapslager-v6';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './handbok/00-les-forst.md',
  './handbok/01-forste-uka.md',
  './handbok/02-vann.md',
  './handbok/03-lagring-av-mat.md',
  './handbok/04-konservering.md',
  './handbok/05-mat-uten-strom.md',
  './handbok/06-dyrking.md',
  './handbok/07-spiselig-i-naturen.md',
  './handbok/08-fisk-og-jakt.md',
  './handbok/09-varme-lys-helse.md',
  './handbok/10-sjekklister.md',
  './handbok/11-oppskrifter.md',
  './handbok/12-knep-og-triks.md',
  './handbok/index.json',
  './handbok/bilder/hoykasse.svg',
  './handbok/bilder/lagerhylle.svg',
  './handbok/bilder/surkaal.svg',
  './handbok/bilder/vannrensing.svg',
  './handbok/bilder/varmt-rom.svg'
];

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
  if (url.pathname.includes('/api/webhook/') || url.pathname.includes('/beredskap-data/')) return; // synk går alltid på nett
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
