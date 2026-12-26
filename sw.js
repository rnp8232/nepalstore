// Saves the app on the device so it opens without internet
const FILES = ['./', './index.html', './manifest.json'];
self.addEventListener('install', e => e.waitUntil(caches.open('shop-v2').then(c => c.addAll(FILES))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone();
    caches.open('shop-v2').then(c => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request)));
});
