// Service Worker : stale-while-revalidate, hors appels Supabase
const CACHE = 'soukala-v1';
const SHELL = ['./', './index.html', './offline.html', './manifest.json', './assets/logo.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.hostname.endsWith('supabase.co')) return; // jamais l'API
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(r);
    const net = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; })
      .catch(() => hit || (r.mode === 'navigate' ? c.match('./offline.html') : Response.error()));
    return hit || net;
  }));
});
self.addEventListener('push', e => {
  const d = e.data ? e.data.json() : { title: 'Soukala', body: 'Nouvelle notification' };
  e.waitUntil(self.registration.showNotification(d.title, { body: d.body, icon: './assets/logo.svg' }));
});
