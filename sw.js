const key = 'extay-chungmuro-v34';
const shell = [
  '/', '/assets/styles.css', '/assets/app.js', '/assets/local-events.js', '/assets/manual-graphics.js', '/assets/guest-answers.js', '/assets/guest-topics.js', '/assets/guide-data.js', '/assets/tour-app.js',
  '/assets/images/facility-drawings.svg?v=3',
  '/assets/images/extay-logo.svg', '/assets/images/extay-logo-white.svg',
  '/assets/images/platforms/airbnb-official.svg', '/assets/images/platforms/booking-com.svg',
  '/assets/images/platforms/agoda-official.png', '/assets/images/platforms/trip-com.svg',
  '/assets/images/menu-heroes/transportation-hero.jpg',
  '/assets/images/hero-1.webp', '/assets/font/oxanium-latin.woff2',
  '/assets/font/material-symbols-outlined.woff2',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(key).then(cache => cache.addAll(shell)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(name => name.startsWith('extay-chungmuro-') && name !== key)
    .map(name => caches.delete(name)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const {request} = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode !== 'navigate' && !url.pathname.startsWith('/assets/')) return;

  // Opening a guide PDF in a new tab must never replace the offline homepage.
  if (url.pathname.startsWith('/assets/manuals/')) return;
  const offlineKey = request.mode === 'navigate' ? '/' : request;
  event.respondWith((async () => {
    const cache = await caches.open(key);
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(offlineKey,response.clone());
      return response;
    } catch {
      return await cache.match(offlineKey) || Response.error();
    }
  })());
});
