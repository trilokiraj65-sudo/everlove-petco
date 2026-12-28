const CACHE_NAME = "everlove-petco-v17";
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./favicon.ico",
  "./assets/favicon-48.png",
  "./assets/logo-trimmed.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-192-maskable.png",
  "./assets/icon-512-maskable.png",
  "./assets/apple-touch-icon.png",
  "./assets/photo-walk.jpg",
  "./assets/photo-puppy.jpg",
  "./assets/photo-dog-show.jpg",
  "./assets/photo-founder.jpg",
  "./assets/food.jpg",
  "./assets/toys.jpg",
  "./assets/grooming.jpg",
  "./assets/prod_pouch.jpg",
  "./assets/prod_kibble.jpg",
  "./assets/prod_rope.jpg",
  "./assets/prod_plush.jpg",
  "./assets/prod_chew.jpg",
  "./assets/prod_bowl.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const isCodeAsset =
    event.request.mode === "navigate" ||
    /\.(html|css|js|json)$/i.test(url.pathname) ||
    url.pathname.endsWith("/");

  if (isCodeAsset) {
    // Network-first for app shell so GitHub Pages updates appear immediately
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match(event.request).then((cached) => cached || caches.match("./index.html")))
    );
    return;
  }

  // Cache-first for existing images and icons
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      });
    })
  );
});
