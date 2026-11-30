// Loads the app's JSON data (rulebooks, common calls) so the app works with no network.
//
// Order: the network with a 3 second limit (the service worker answers from its cache almost
// instantly, so this is normally local anyway); then the service worker's cache directly; then this
// device's own copy in IndexedDB. Every successful load is saved to IndexedDB. Only if there's no
// local copy at all (a first visit on a slow line) does it keep waiting for the network.

const DB = "rules-ref";
const STORE = "data";
export const NETWORK_TIMEOUT_MS = 3000;

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idb<T>(mode: IDBTransactionMode, run: (s: IDBObjectStore) => IDBRequest): Promise<T | undefined> {
  try {
    const db = await openDb();
    return await new Promise<T | undefined>((resolve, reject) => {
      const req = run(db.transaction(STORE, mode).objectStore(STORE));
      req.onsuccess = () => resolve(req.result as T);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return undefined; // IndexedDB blocked (private browsing): just no local copy
  }
}

const key = (url: string) => new URL(url, location.href).pathname;
export const saveLocal = (url: string, text: string) => idb("readwrite", (s) => s.put(text, key(url)));
export const readLocal = (url: string) => idb<string>("readonly", (s) => s.get(key(url)));

async function fromCacheStorage(url: string): Promise<string | undefined> {
  try {
    const hit = await caches.match(url, { ignoreSearch: true });
    return hit ? await hit.text() : undefined;
  } catch {
    return undefined;
  }
}

function timeout(ms: number): Promise<never> {
  return new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), ms));
}

/** Fetch a JSON file, falling back to local copies after NETWORK_TIMEOUT_MS or on any failure. */
export async function loadJson<T>(url: string, timeoutMs = NETWORK_TIMEOUT_MS): Promise<T> {
  const network = fetch(url).then(async (res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    void saveLocal(url, text);
    return text;
  });
  network.catch(() => {}); // handled below; avoid an unhandled rejection if a local copy wins
  try {
    return JSON.parse(await Promise.race([network, timeout(timeoutMs)])) as T;
  } catch {
    const local = (await fromCacheStorage(url)) ?? (await readLocal(url));
    if (local) return JSON.parse(local) as T;
    return JSON.parse(await network) as T; // nothing stored yet: wait for the network after all
  }
}
