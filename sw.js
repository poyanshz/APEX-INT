/* Offline support for the APEX card. */
const VERSION = "apex-v10";
const CACHE = `card-${VERSION}`;
const CORE = [
  "./",
  "index.html",
  "config.json",
  "manifest.webmanifest",
  "assets/style.css",
  "assets/app.js",
  "assets/tilt.js",
  "assets/logo.png",
  "assets/ArchivoBlack-Regular.ttf",
  "assets/og.jpg",
  "assets/grain.png",
  "assets/Vazirmatn-Regular.woff2",
  "assets/Vazirmatn-Medium.woff2",
  "assets/Vazirmatn-Bold.woff2",
  "assets/Vazirmatn-ExtraBold.woff2",
  "icons/icon-192.png",
  "icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  const dynamic = /\.(html|json|webmanifest|css|js)$/.test(url.pathname) || url.pathname.endsWith("/");
  if (dynamic) {
    event.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; })
        .catch(() => caches.match(req).then((hit) => hit || caches.match("index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
