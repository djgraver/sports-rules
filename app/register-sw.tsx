"use client";

import { useEffect } from "react";

// Registers the service worker that scripts/build-sw.mjs writes into the static export.
// Skipped in `next dev`, where there is no sw.js and caching would get in the way.
export default function RegisterSW({ basePath }: { basePath: string }) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register(`${basePath}/sw.js`, { scope: `${basePath}/` }).catch(() => {
      // Offline support is a bonus: the app works without it.
    });
  }, [basePath]);
  return null;
}
