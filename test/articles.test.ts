import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { ARTICLES, articlesFor } from "../lib/articles.ts";
import { parseRoute } from "../lib/route.ts";
import { buildIndex, lookup } from "../lib/search.ts";
import { SPORTS } from "../lib/sources.ts";
import type { ScenarioFile, SportIndexFile } from "../lib/types.ts";

test("every sport has an article and ids are unique", () => {
  for (const s of SPORTS) assert.ok(articlesFor(s.id).length > 0, s.id);
  assert.equal(new Set(ARTICLES.map((a) => a.id)).size, ARTICLES.length);
  const ids = new Set<string>(SPORTS.map((s) => s.id));
  for (const a of ARTICLES) for (const s of a.sports ?? []) assert.ok(ids.has(s), `${a.id}: ${s}`);
});

// Needs the private data repo at ./data.
test("article links open a real rule or common call", { skip: !existsSync("data/rules") }, () => {
  for (const a of ARTICLES) {
    const links = [...a.body.matchAll(/\]\((#[^)]*)\)/g)].map((m) => m[1]);
    // An article for every sport can't point at one sport's rules.
    if (!a.sports) assert.deepEqual(links, [], a.id);
    for (const sport of a.sports ?? []) {
      const rules = buildIndex(JSON.parse(readFileSync(`data/rules/${sport}.json`, "utf8")) as SportIndexFile);
      const calls = (JSON.parse(readFileSync(`data/scenarios/${sport}.json`, "utf8")) as ScenarioFile).scenarios;
      for (const link of links) {
        const r = parseRoute(link);
        if (r.screen === "call") assert.ok(calls.some((c) => c.id === r.id), `${a.id}: ${link}`);
        else if (r.screen === "search") assert.equal(lookup(rules, r.q)[0]?.ref, `Rule ${r.q}`, `${a.id}: ${link}`);
        else assert.fail(`${a.id}: ${link}`);
      }
    }
  }
});
