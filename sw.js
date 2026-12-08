var CACHE = 'fawateeri-v7';
var FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', function(e) {
  e.waitUntil(caches.open(CACHE).then(function(c) { return c.addAll(FILES); }).then(function() { return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e) {
  e.waitUntil(caches.keys().then(function(keys) {
    return Promise.all(keys.filter(function(k) { return k !== CACHE; }).map(function(k) { return caches.delete(k); }));
  }).then(function() { return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e) {
  if (e.request.url.indexOf('generativelanguage.googleapis.com') !== -1) return;
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request, {cache:'no-cache'}).then(function(resp) {
    var copy = resp.clone();
    caches.open(CACHE).then(function(c) { c.put(e.request, copy); });
    return resp;
  }).catch(function() { return caches.match(e.request, { ignoreSearch: true }).then(function(h){ return h || caches.match('./index.html'); }); }));
});
