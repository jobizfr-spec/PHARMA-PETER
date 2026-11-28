// Changez le numéro de version à chaque mise à jour de l'application
const C = 'peter-pharma-v1';
const A = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(C).then(c => c.addAll(A)).then(() => self.skipWaiting())
));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))
    .then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).then(n => {
      const copy = n.clone();
      caches.open(C).then(c => c.put(e.request, copy));
      return n;
    }).catch(() => caches.match('index.html')))
  );
});
