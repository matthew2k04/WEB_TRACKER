const CACHE = "web-tracker-v3";
const FILES = [
    "./",
    "./index.html",
    "./pages/GYM.html",
    "./pages/SHELBY_PROGRESS.html",
    "./pages/DAILY.html",
    "./manifest.json",
    "./js/db.js",
    "./icons/icon-192.png",
    "./icons/icon-512.png"
];

self.addEventListener("install", event => {
    event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
    self.skipWaiting();
});

self.addEventListener("activate", event => {
    event.waitUntil(caches.keys().then(keys =>
        Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
});

self.addEventListener("fetch", event => {
    event.respondWith(caches.match(event.request).then(r => r || fetch(event.request)));
});
