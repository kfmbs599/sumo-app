const CACHE = 'sumo-v1';   // index.htmlや画像を更新したら v2, v3… に変える
const FILES = ['./', './index.html',
  './kimono1.png','./kimono2.png','./kimono3.png','./kimono4.png','./kimono5.png',
  './mawashi1.png','./mawashi2.png','./mawashi3.png','./mawashi4.png','./mawashi5.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request, {ignoreSearch:true}).then(r => r || fetch(e.request)));
});
