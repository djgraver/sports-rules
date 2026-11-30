"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { parents, parseRoute, routeHash, sameRoute, type Modal, type Route } from "@/lib/route.ts";

// History-driven navigation for the single-page app.
//
// Each screen change and each modal open pushes one history entry, and the popstate handler renders
// whatever entry the browser lands on, so Android's back button (and swipe-back) steps back through
// screens and closes modals instead of leaving or reloading the app. Entries carry { rr: 1, depth },
// where depth 0 is a base entry under the first screen: landing on it means back was pressed on the
// first screen, so a fresh entry is pushed over it and the app stays open.
//
// Next.js keeps its own keys (__NA and its route tree) in history.state and reloads the page on a
// popstate whose state lacks __NA, so every entry written here keeps those keys.

interface Entry {
  rr: 1;
  depth: number;
  modal?: Modal;
}

function current(): Entry | null {
  const s = history.state as Partial<Entry> | null;
  return s?.rr ? (s as Entry) : null;
}

export function useNav() {
  const [route, setRoute] = useState<Route>({ screen: "home" });
  const [modal, setModal] = useState<Modal | null>(null);
  const [depth, setDepth] = useState(1);
  const nextState = useRef<Record<string, unknown>>({});

  const write = useCallback((how: "push" | "replace", entry: Entry, hash?: string) => {
    const data = { ...nextState.current, ...entry };
    if (how === "push") history.pushState(data, "", hash);
    else history.replaceState(data, "", hash);
  }, []);

  const sync = useCallback(() => {
    setRoute(parseRoute(location.hash));
    setModal(current()?.modal ?? null);
    setDepth(current()?.depth ?? 1);
  }, []);

  useEffect(() => {
    const s = (history.state ?? {}) as Record<string, unknown>;
    nextState.current = Object.fromEntries(Object.entries(s).filter(([k]) => k.startsWith("__")));
    if (!current()) {
      // A fresh launch (not a reload): base entry, the home screen, then the screens above the
      // requested one, so back from a deep link steps up to its parent screens and then home.
      const target = parseRoute(location.hash);
      write("replace", { rr: 1, depth: 0 }, "#/");
      write("push", { rr: 1, depth: 1 }, "#/");
      let d = 1;
      for (const r of [...parents(target), target]) {
        if (r.screen !== "home") write("push", { rr: 1, depth: ++d }, routeHash(r));
      }
    }
    sync();

    const onPop = () => {
      const e = current();
      if (!e) {
        // A hash typed into the address bar: treat it as a new screen on top.
        write("replace", { rr: 1, depth: (Number(sessionStorage.getItem("rr.depth")) || 1) + 1 });
      } else if (e.depth === 0) {
        // Back from the first screen: stay in the app on the home screen.
        write("push", { rr: 1, depth: 1 }, "#/");
      }
      sync();
    };
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, [sync, write]);

  useEffect(() => {
    try {
      sessionStorage.setItem("rr.depth", String(depth));
    } catch {
      // storage blocked: only matters for hand-typed URLs
    }
  }, [depth]);

  /** Show a screen. Pushes one entry; does nothing if it's already showing (no duplicates). */
  const go = useCallback(
    (to: Route, opts: { replace?: boolean } = {}) => {
      const e = current() ?? { rr: 1 as const, depth: 1 };
      if (!e.modal && sameRoute(parseRoute(location.hash), to)) return;
      // From inside a modal the modal's entry becomes the new screen, so back doesn't reopen it.
      if (opts.replace || e.modal) write("replace", { rr: 1, depth: e.depth }, routeHash(to));
      else write("push", { rr: 1, depth: e.depth + 1 }, routeHash(to));
      sync();
    },
    [sync, write],
  );

  /** Open a modal over the current screen as its own history entry. */
  const openModal = useCallback(
    (m: Modal) => {
      const e = current() ?? { rr: 1 as const, depth: 1 };
      if (e.modal === m) return;
      write("push", { rr: 1, depth: e.depth + 1, modal: m });
      sync();
    },
    [sync, write],
  );

  /** One step back: closes the open modal, or returns to the previous screen. */
  const back = useCallback(() => {
    const e = current();
    if (e && e.depth > 1) history.back();
    else if (parseRoute(location.hash).screen !== "home") {
      write("replace", { rr: 1, depth: 1 }, "#/");
      sync();
    }
  }, [sync, write]);

  const closeModal = useCallback(() => {
    if (current()?.modal) back();
  }, [back]);

  /** Back to the home screen, unwinding the history so back doesn't revisit the screens left. */
  const home = useCallback(() => {
    const e = current();
    if (e && e.depth > 1) history.go(1 - e.depth);
    else if (parseRoute(location.hash).screen !== "home") {
      write("replace", { rr: 1, depth: 1 }, "#/");
      sync();
    }
  }, [sync, write]);

  const canGoBack = !!modal || route.screen !== "home";
  return { route, modal, go, openModal, closeModal, back, home, canGoBack };
}
