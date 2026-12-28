// Seite: zuerst aus dem Netz, sonst aus dem Speicher. Bilder und Modelle: zuerst aus dem Speicher.
// Bei geänderten Bildern oder Modellen CACHE hochzählen.
const CACHE = 'astrid-app-2';
const KERN = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'bilder/portraet.png', 'bilder/oberkoerper.png', 'bilder/mund-offen.png', 'bilder/augen-zu.png', 'daten/mundnetz.json', 'daten/probe.mp3'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(KERN)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('astrid-app-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || /\/Astrid_[\d_]+\.html$/.test(u.pathname)) return;
  const merke = a => { if (a.status === 200) { const k = a.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r.mode === 'navigate' ? './' : r, k)).catch(() => {})); } return a; };
  if (r.mode === 'navigate') e.respondWith(fetch(r).then(merke).catch(() => caches.open(CACHE).then(c => c.match('./'))));
  else e.respondWith(caches.open(CACHE).then(c => c.match(r)).then(a => a || fetch(r).then(merke)));
});
