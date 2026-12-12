var CACHE = 'moz2027-v18';
var CORE = ['./', './index.html', './paid.html', './style.css', './app.js', './exercises.js', './finance.js', './qbank.js', './qsection.js', './qd-fin2.js', './qd-fin3.js', './qd-js1.js', './qd-js2.js', './qd-js3.js', './qd-js4.js', './qd-jsexam.js', './qd-py1.js', './qd-py2.js', './qd-pyexam.js', './qe-fin1.js', './qe-fin2.js', './qe-js1.js', './qe-js2.js', './qe-js3.js', './qe-js4.js', './qe-js5.js', './qe-js6.js', './qe-js7.js', './qe-js8.js', './qe-py1.js', './qe-py2.js', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(function (res) {
    var copy = res.clone();
    caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
    return res;
  }).catch(function () {
    return caches.match(e.request).then(function (hit) { return hit || caches.match('./index.html'); });
  }));
});
