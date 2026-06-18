const CACHE_NAME = "ipcalc-v1";
const urlsToCache = [
    "/",
    "/ipAdresse.html",
    "/style.css",
    "/script.js",
    "/manifest.json"
];
/**Installation */
self.addEventListener("install", event => {
    event.waitUntil(caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(urlsToCache);
        })
    );
});

self.addEventListener("fetch", event => {
    event.respondWith(caches.match(event.request).then(response => {
            return response || fetch(event.request);
        })
    );
});
