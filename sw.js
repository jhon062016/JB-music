const C = 'jb-musica-v48';
const F = ['./', 'index.html', 'manifest.webmanifest', 'icon.png', 'catalog.json', 'listas.json'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(C)
      .then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== C).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Con internet: siempre la versión más nueva (actualización automática).
// Sin internet: la copia guardada. La música vive en IndexedDB del teléfono.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  // Los audios del catálogo se guardan en IndexedDB; no duplicarlos en caché.
  if (/\.(mp3|m4a|wav|flac|ogg)$/i.test(url.pathname)) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(r => {
        if (r.ok) {
          const copy = r.clone();
          e.waitUntil(caches.open(C).then(c => c.put(e.request, copy)));
        }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })
        .then(hit => hit || caches.match('index.html')))
  );
});
