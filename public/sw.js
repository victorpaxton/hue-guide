const SHELL_CACHE = "shell-v3";
const PRECACHE = [
  "/",
  "/manifest.json",
  "/icon-192.png",
  "/icon-512.png",
  "/maplibre-gl-worker.mjs",
  "/maplibre-gl-shared.mjs",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => Promise.allSettled(PRECACHE.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            // Only touch our own shell caches. Never delete "hue-guide-assets-v1",
            // which holds the user's downloaded audio.
            .filter((k) => k.startsWith("shell-") && k !== SHELL_CACHE)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  // Leave cross-origin traffic (Cloudinary, map tiles, Gemini) to the network.
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/") ||
      url.searchParams.has("neon_auth_session_verifier")) return;

  // Page loads: network first, fall back to the cached page, then the home page.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((c) => c.put(request, copy));
          }
          return res;
        })
        .catch(async () => (await caches.match(request)) || (await caches.match("/")))
    );
    return;
  }

  // Hashed build output, fonts, images and the map worker: cache first.
  const isStatic =
    url.pathname.startsWith("/_expo/") ||
    url.pathname.startsWith("/assets/") ||
    PRECACHE.includes(url.pathname);

  if (isStatic) {
    event.respondWith(
      caches.match(request).then(
        (hit) =>
          hit ||
          fetch(request).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(SHELL_CACHE).then((c) => c.put(request, copy));
            }
            return res;
          })
      )
    );
  }
});