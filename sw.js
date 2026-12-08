/* Store Manager — service worker v1.1.0
   Caches the app shell only. NEVER caches Apps Script data.
   Bump VERSION on every deploy so phones pick up the new build. */

const VERSION = 'sm-shell-v1.1.0';

const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png'
];

/* Apps Script POSTs redirect to googleusercontent — both must stay untouched. */
const API_HOSTS = ['script.google.com', 'script.googleusercontent.com'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await Promise.allSettled(SHELL.map(u => cache.add(new Request(u, { cache: 'reload' }))));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;

  // Every POST (all API calls) goes straight to the network. Do not intercept.
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (API_HOSTS.indexOf(url.hostname) >= 0) return;
  if (url.origin !== self.location.origin) return;
  if (req.headers.has('range')) return;

  // Page loads: network first so updates land, shell fallback when offline.
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(VERSION);
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) cache.put(new Request('./index.html'), fresh.clone());
        return fresh;
      } catch (err) {
        return (await cache.match(req, { ignoreSearch: true }))
            || (await cache.match('./index.html'))
            || (await cache.match('./'))
            || new Response('Offline. Open the app once while online.', {
                 status: 503, headers: { 'Content-Type': 'text/plain' }
               });
      }
    })());
    return;
  }

  // Icons / manifest / static files: serve instantly, refresh in background.
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(req);
    const network = fetch(req).then(res => {
      if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
      return res;
    }).catch(() => null);
    return hit || (await network) || Response.error();
  })());
});

self.addEventListener('message', e => {
  if (e.data === 'skipWaiting') self.skipWaiting();
});
