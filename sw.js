
const CACHE_NAME = "fake-gods-v1";

const FILES = [
  "./",
  "./logo.html",
  "./manifest.json",
  "./img/aaa.png",
  "./img/PRENDA.jpeg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES);
    })
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request);
    })
  );
});
