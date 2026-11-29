// Service worker for Rules Ref. Generated into out/sw.js by scripts/build-sw.mjs; don't edit out/sw.js.
const VERSION = "__VERSION__";
const CACHE = `rules-ref-${VERSION}`;
const PRECACHE = __PRECACHE__;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE.map((u) => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("rules-ref-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Only this site; the optional AI answer talks to api.anthropic.com and must never be cached.
  if (url.origin !== self.location.origin || !url.pathname.startsWith(new URL("./", self.location).pathname)) return;

  if (req.mode === "navigate") {
    // Pages: the network when it answers quickly, else the cached app shell (courtside signal is patchy).
    event.respondWith(networkFirst(req, 3000));
    return;
  }
  // Everything else (scripts, styles, icons, rule data) is versioned by the deploy: cache first.
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => put(req, res))),
  );
});

function put(req, res) {
  if (res.ok && res.type === "basic") {
    const copy = res.clone();
    caches.open(CACHE).then((cache) => cache.put(req, copy));
  }
  return res;
}

async function networkFirst(req, timeoutMs) {
  const cached = () => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match("./"));
  try {
    const res = await Promise.race([
      fetch(req),
      new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), timeoutMs)),
    ]);
    return put(req, res);
  } catch {
    const hit = await cached();
    return hit || Response.error();
  }
}
