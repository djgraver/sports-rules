import assert from "node:assert/strict";
import { test } from "node:test";
import { parents, parseRoute, routeHash, type Route } from "../lib/route.ts";

test("routes round-trip through the hash", () => {
  const routes: Route[] = [
    { screen: "home" },
    { screen: "search", q: "high stick" },
    { screen: "search", q: "6.4.20 & more?" },
    { screen: "calls" },
    { screen: "call", id: "hand-batted-to-teammate" },
    { screen: "article", id: "reffing-an-amateur-league" },
  ];
  for (const r of routes) assert.deepEqual(parseRoute(routeHash(r)), r);
});

test("unknown or empty hashes are the home screen", () => {
  for (const h of ["", "#", "#/", "#/nope", "#/search?q=", "#/search", "#/articles"]) assert.deepEqual(parseRoute(h), { screen: "home" });
});

test("a common call sits on top of the calls list", () => {
  assert.deepEqual(parents({ screen: "call", id: "x" }), [{ screen: "calls" }]);
  assert.deepEqual(parents({ screen: "calls" }), []);
});
