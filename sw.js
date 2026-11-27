/* Baraka Noor service worker — offline shell for the app, live data stays live.
   Same-origin static files (pages, CSS, JS, fonts, icons) are cached so the app
   opens even with a weak connection. API calls (prayer times, Quran, Hadith,
   AI) always go to the network so times and content are never stale. */
const CACHE = 'baraka-noor-v1';
const SHELL = [
  '/', '/index.html', '/quran.html', '/hadith.html', '/namaz.html',
  '/surah.html', '/dua.html', '/bookmarks.html',
  '/styles.css', '/fonts.css', '/app.js', '/manifest.webmanifest',
  '/icons/icon-192.svg', '/icons/icon-512.svg', '/icons/icon-512-maskable.svg'
];
const STATIC_RE = /\.(?:css|js|svg|png|woff2?|webmanifest)$/i;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Live data: prayer times, Quran, Hadith, AI — always network, never cached.
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;
  if (req.mode === 'navigate') {
    // Pages: try network first so updates arrive, fall back to the cached shell.
    event.respondWith(fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req).then((r) => r || caches.match('/index.html'))));
    return;
  }
  if (STATIC_RE.test(url.pathname)) {
    // Static assets: serve from cache, refresh it quietly in the background.
    event.respondWith(caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => cached);
      return cached || network;
    }));
  }
});

/* Push groundwork: no push subscription exists yet (no server sends pushes),
   but the handler is ready so prayer-time notifications can be added later
   without changing the app. */
self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch { data = {}; }
  const title = data.title || 'নামাজের সময় হয়েছে';
  const body = data.body || 'আসুন, নামাজের সময় হয়েছে।';
  event.waitUntil(self.registration.showNotification(title, {
    body,
    icon: '/icons/icon-192.svg',
    badge: '/icons/icon-192.svg',
    tag: 'baraka-noor-prayer'
  }));
});
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow('/'));
});
