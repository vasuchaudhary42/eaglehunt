// Offline support for every EagleHunt page. Bump VERSION whenever you deploy changed files.
// The course files come from courses/registry.js, so adding a course needs no edit here.
const VERSION = 'eaglehunt-v45';
importScripts('courses/registry.js');
const CORE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'courses/registry.js',
  'core/style.css',
  'core/sync.js',
  'core/push.js',
  'core/review.js',
  'core/fonts/fonts.css',
  'core/fonts/atkinson-hyperlegible-latin-400-normal.woff2',
  'core/fonts/atkinson-hyperlegible-latin-700-normal.woff2',
  'core/fonts/jetbrains-mono-latin-400-normal.woff2',
  'core/fonts/jetbrains-mono-latin-600-normal.woff2',
  'core/icons/apple-touch-icon.png',
  'core/icons/favicon-32.png',
  'core/icons/icon-192.png',
  'core/icons/icon-512.png',
];
const FILES = CORE.concat(...self.COURSES.map(c => [c.path].concat(c.files.map(f => c.path + f))));
// Some hosts (Cloudflare among them) redirect /x/index.html to /x/. Browsers refuse a redirected
// response as the answer to a page load, so store and serve a plain copy instead.
const plain = res => res.redirected
  ? res.blob().then(b => new Response(b, { status: res.status, statusText: res.statusText, headers: res.headers }))
  : res;
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(FILES.map(f =>
    fetch(f, { cache: 'reload' }).then(plain).then(res => {
      if (!res.ok) throw new TypeError('sw: ' + f + ' returned ' + res.status);
      return c.put(f, res);
    })))).then(() => self.skipWaiting()));
});
// 'eh-data' holds content that came from the database (the words): it must outlive a new version.
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== 'eh-data').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Serve from the cache first (instant and offline), and refresh the cache in the background.
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  // The API is never cached: sync must always see the server.
  if (req.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith(new URL('api/', self.registration.scope).pathname)) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });
    const fresh = fetch(req).then(plain).then(res => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || fresh;
  }));
});
// The daily reminder (api/app.mjs sendReminders). Tapping it opens the course's Today page.
self.addEventListener('push', e => {
  let m = {};
  try { m = e.data ? e.data.json() : {}; } catch (err) { m = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(m.title || 'EagleHunt', {
    body: m.body || '', icon: 'core/icons/icon-192.png', badge: 'core/icons/icon-192.png', tag: 'eh-daily', data: { url: m.url || '' },
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || '', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(wins => {
    const w = wins.find(x => x.url.startsWith(self.registration.scope) && 'focus' in x);
    return w ? w.navigate(url).then(x => (x || w).focus()) : self.clients.openWindow(url);
  }));
});
