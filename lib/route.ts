// Hash routes for the single-page app. Every screen has its own URL (#/calls, #/calls/<id>,
// #/articles/<id>, #/search?q=...) and they all load the same index.html, so any of them works offline and after
// a reload. Modals (the settings panel) aren't routes: they're a history entry on top of a screen.

export type Route =
  | { screen: "home" }
  | { screen: "search"; q: string }
  | { screen: "calls" }
  | { screen: "call"; id: string }
  | { screen: "article"; id: string };

export type Modal = "settings";

export function parseRoute(hash: string): Route {
  const h = hash.replace(/^#\/?/, "");
  const [path, query = ""] = h.split("?");
  const parts = path.split("/").filter(Boolean).map(decodeURIComponent);
  if (parts[0] === "search") {
    const q = (new URLSearchParams(query).get("q") ?? "").trim();
    return q ? { screen: "search", q } : { screen: "home" };
  }
  if (parts[0] === "calls") return parts[1] ? { screen: "call", id: parts[1] } : { screen: "calls" };
  if (parts[0] === "articles" && parts[1]) return { screen: "article", id: parts[1] };
  return { screen: "home" };
}

export function routeHash(r: Route): string {
  switch (r.screen) {
    case "home":
      return "#/";
    case "search":
      return `#/search?${new URLSearchParams({ q: r.q })}`;
    case "calls":
      return "#/calls";
    case "call":
      return `#/calls/${encodeURIComponent(r.id)}`;
    case "article":
      return `#/articles/${encodeURIComponent(r.id)}`;
  }
}

/** The screens a fresh load of `r` should sit on top of, so back steps up through them. */
export function parents(r: Route): Route[] {
  return r.screen === "call" ? [{ screen: "calls" }] : [];
}

export const sameRoute = (a: Route, b: Route) => routeHash(a) === routeHash(b);
