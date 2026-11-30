"use client";

import { useEffect, useState } from "react";

// Registers the service worker that scripts/build-sw.mjs writes into the static export, and shows
// "Tap to update" when a new version has downloaded. The new version only takes over when tapped,
// so a page never changes under someone mid-game.
// Skipped in `next dev`, where there is no sw.js and caching would get in the way.
export default function RegisterSW({ basePath }: { basePath: string }) {
  const [waiting, setWaiting] = useState<ServiceWorker | null>(null);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    const sw = navigator.serviceWorker;
    let reloading = false;
    const hadController = !!sw.controller;
    const onControllerChange = () => {
      // The first install takes control without a reload; only reload for an update the person tapped.
      if (!hadController || reloading) return;
      reloading = true;
      location.reload();
    };
    sw.addEventListener("controllerchange", onControllerChange);

    let reg: ServiceWorkerRegistration | undefined;
    const check = () => {
      if (document.visibilityState === "visible") reg?.update().catch(() => {});
    };
    sw.register(`${basePath}/sw.js`, { scope: `${basePath}/` })
      .then((r) => {
        reg = r;
        const offer = (w: ServiceWorker | null) => w && sw.controller && setWaiting(w);
        offer(r.waiting);
        r.addEventListener("updatefound", () => {
          const next = r.installing;
          next?.addEventListener("statechange", () => next.state === "installed" && offer(next));
        });
      })
      .catch(() => {
        // Offline support is a bonus: the app works without it.
      });
    // Look for a new version whenever the app comes back to the foreground.
    document.addEventListener("visibilitychange", check);
    return () => {
      sw.removeEventListener("controllerchange", onControllerChange);
      document.removeEventListener("visibilitychange", check);
    };
  }, [basePath]);

  if (!waiting) return null;
  return (
    <button type="button" className="update-toast" onClick={() => waiting.postMessage({ type: "SKIP_WAITING" })}>
      New version ready. Tap to update.
    </button>
  );
}
