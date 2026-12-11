/* Service worker — Sin Mong Horth portfolio
   Bump VERSION on every deploy that changes cached files. */
const VERSION = "smh-v1.5.0";
const CORE = `${VERSION}-core`;
const RUNTIME = `${VERSION}-runtime`;

const CORE_ASSETS = [
  "/",
  "/offline.html",
  "/manifest.webmanifest",
  "/favicon.svg",
  "/apple-touch-icon.png",
  "/assets/css/main.css",
  "/assets/js/i18n.js",
  "/assets/js/data.js",
  "/assets/js/app.js",
  "/assets/img/profile.webp",
  "/assets/img/profile.jpg",
  "/assets/brand/smh-logo-dark.svg",
  "/assets/brand/smh-logo-light.svg",
  "/assets/icons/icon-192.png",
  "/assets/icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CORE).then((c) => c.addAll(CORE_ASSETS)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k)));
    if (self.registration.navigationPreload) await self.registration.navigationPreload.enable();
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Pages: network first, fall back to cache, then offline page.
  if (req.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const preload = await event.preloadResponse;
        const res = preload || await fetch(req);
        const copy = res.clone();
        caches.open(CORE).then((c) => { if (new URL(req.url).pathname === "/") c.put("/", copy); }).catch(() => {});
        return res;
      } catch {
        return (await caches.match(req, { ignoreSearch: true })) || (await caches.match("/")) || caches.match("/offline.html");
      }
    })());
    return;
  }

  // Never cache the GitHub API (live repo count).
  if (url.hostname === "api.github.com") return;
  if (url.pathname.startsWith("/_vercel/")) return; // analytics: always network

  const sameOrigin = url.origin === self.location.origin;
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  const isIcon = url.hostname === "cdn.simpleicons.org";

  // CSS/JS/data: stale-while-revalidate so updates arrive on the next visit.
  if (sameOrigin && /\.(css|js|webmanifest)$/.test(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CORE);
      const cached = await cache.match(req);
      const network = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => cached);
      return cached || network;
    })());
    return;
  }

  // Images, fonts and icons: cache first.
  if ((sameOrigin && /\.(png|jpe?g|webp|svg|gif|ico|avif)$/.test(url.pathname)) || isFont || isIcon) {
    event.respondWith((async () => {
      const cached = await caches.match(req);
      if (cached) return cached;
      try {
        const res = await fetch(req);
        if (res.ok || res.type === "opaque") {
          const cache = await caches.open(RUNTIME);
          cache.put(req, res.clone());
          trim(RUNTIME, 120);
        }
        return res;
      } catch {
        return new Response("", { status: 504, statusText: "Offline" });
      }
    })());
  }
});
