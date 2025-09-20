self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open("timecalc-cache").then((cache) => {
      return cache.addAll([
        "index.html",
        "styles.css",
        "script.js",
        "icon.png"
      ]);
    })
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
