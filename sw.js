'use strict';
const V = 'ilh-v6';
const ASSETS = [
  '/', '/index.html', '/supabase.js',
  '/leaflet.js', '/leaflet.css',
  '/ilh-logo.png', '/icon-180.png', '/icon-512.png', '/icon-1024.png',
  '/manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(V)
      .then(c => c.addAll(ASSETS.map(a => new Request(a, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(async keys => {
      const gamle = keys.filter(k => k !== V);
      const erOppdatering = gamle.length > 0;
      await Promise.all(gamle.map(k => caches.delete(k)));
      await self.clients.claim();
      // Send reload-melding til alle åpne faner, men KUN ved oppdatering (ikke første gang)
      if (erOppdatering) {
        const clients = await self.clients.matchAll({ type: 'window' });
        clients.forEach(c => c.postMessage({ type: 'SW_OPPDATERT' }));
      }
    })
  );
});

self.addEventListener('fetch', e => {
  const url = e.request.url;
  // Nettverks-first for Supabase, OSM, Nominatim og ekstern API
  if (!url.startsWith(self.location.origin) ||
      url.includes('supabase.co') ||
      url.includes('openstreetmap.org') ||
      url.includes('nominatim') ||
      url.includes('qrserver.com')) {
    e.respondWith(
      fetch(e.request).catch(() => new Response('', { status: 503 }))
    );
    return;
  }
  // Cache-first for samme-origin (app-filer)
  e.respondWith(
    caches.match(e.request).then(hit => {
      if (hit) return hit;
      return fetch(e.request).then(res => {
        if (res.ok) {
          const clone = res.clone();
          caches.open(V).then(c => c.put(e.request, clone));
        }
        return res;
      }).catch(() =>
        e.request.destination === 'document'
          ? caches.match('/index.html')
          : new Response('Offline', { status: 503 })
      );
    })
  );
});
