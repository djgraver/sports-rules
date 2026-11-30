// Service worker for Rules Ref. Generated into out/sw.js by scripts/build-sw.mjs; don't edit out/sw.js.
//
// Offline first: everything the app needs (shell, scripts, styles, icons, manifest, every rulebook and
// common-calls file) is precached on install, so the app opens instantly with no network at all.
const VERSION = "__VERSION__";
const CACHE = `app-v${VERSION}`;
const PRECACHE = __PRECACHE__;
const SHELL = "./"; // index.html; the manifest's start_url, and the page every navigation gets

self.addEventListener("install", (event) => {
  // No skipWaiting here: a new version waits until the person taps "Update" (see register-sw.tsx).
  // On a first install there's nothing to wait for, so it activates straight away.
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      // Fetch each file separately so a failure names the file, then fail the install as addAll would.
      Promise.all(
        PRECACHE.map((url) =>
          fetch(new Request(url, { cache: "reload" })).then((res) => {
            if (!res.ok) throw new Error(`Precache failed for ${url}: HTTP ${res.status}`);
            return cache.put(url, res);
          }),
        ),
      ),
    ),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Only this app's own files. Anything else (the official PDF links) goes straight to the network.
  if (url.origin !== self.location.origin || !url.pathname.startsWith(new URL("./", self.location).pathname)) return;

  if (req.mode === "navigate") {
    // The app is a single page with hash routes, so every navigation is index.html: straight from
    // the cache, never waiting on the network.
    event.respondWith(fromCache(SHELL).then((hit) => hit || fetch(req)));
    return;
  }
  // Static files and rule data are versioned by the deploy: cache first, network if missing.
  event.respondWith(
    fromCache(req).then((hit) => hit || fetch(req).then((res) => put(req, res))),
  );
});

function fromCache(req) {
  return caches.open(CACHE).then((cache) => cache.match(req, { ignoreSearch: true }));
}

function put(req, res) {
  if (res.ok && res.type === "basic") {
    const copy = res.clone();
    caches.open(CACHE).then((cache) => cache.put(req, copy));
  }
  return res;
}
