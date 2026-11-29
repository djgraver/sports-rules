import { test } from "node:test";
import assert from "node:assert/strict";
import { splitRulebook } from "../lib/split.ts";
import { SPORTS } from "../lib/sources.ts";

const soccer = SPORTS.find((s) => s.id === "soccer")!.docs[0];
const filler = "Lorem ipsum dolor sit amet, the referee decides as described in this Law. ";

function soccerPages(): string[] {
  const titles = soccer.headings.knownTitles!;
  // Page 1: contents page listing every Law (should not produce chunks).
  const contents = titles.map((t, i) => `${i + 1} ${t}`).join("\n");
  const body = titles.map((t, i) => {
    const lines = [`${i + 1}`, t, filler.repeat(2)];
    if (t === "Fouls and Misconduct") {
      lines.push("1. Direct free kick", filler.repeat(3), "2. Indirect free kick", "A goalkeeper handles the ball after a deliberate kick by a team-mate.", filler);
    }
    return lines.join("\n");
  });
  return [contents, ...body];
}

test("splits IFAB-style text into Laws and numbered sections", () => {
  const res = splitRulebook({ sport: "soccer", source: soccer.name, kind: "rules", headings: soccer.headings, pages: soccerPages() });
  assert.equal(res.usedFallback, false);
  const refs = res.chunks.map((c) => c.ref);
  assert.ok(refs.includes("Law 1"));
  assert.ok(refs.includes("Law 17"));
  const ifk = res.chunks.find((c) => c.ref === "Law 12.2");
  assert.ok(ifk, "Law 12.2 found");
  assert.equal(ifk.section, "Indirect free kick");
  assert.equal(ifk.title, "Fouls and Misconduct");
  assert.match(ifk.text, /deliberate kick/);
  assert.equal(ifk.page, 13);
  // Contents page entries are too short to keep, and ids are unique.
  assert.equal(new Set(res.chunks.map((c) => c.id)).size, res.chunks.length);
});

test("ignores running headers that repeat the current rule", () => {
  const hockey = SPORTS.find((s) => s.id === "ice-hockey")!.docs[0];
  const pages = Array.from({ length: 6 }, (_, i) => [
    `RULE ${i + 1} - Title ${i + 1}`,
    `${i + 1}.1 First part`,
    filler,
    `RULE ${i + 1} - Title ${i + 1}`, // running header on the next page
    `${i + 1}.2 Second part`,
    filler,
    "3.5 m from the goal line", // false section hit unless it belongs to rule 3
  ].join("\n"));
  const res = splitRulebook({ sport: "ice-hockey", source: hockey.name, kind: "rules", headings: hockey.headings, pages });
  assert.equal(res.rulesFound, 6);
  assert.deepEqual(
    res.chunks.filter((c) => c.ref.startsWith("Rule 2.")).map((c) => c.ref),
    ["Rule 2.1", "Rule 2.2"],
  );
});

test("falls back to page chunks when no headings are recognised", () => {
  const res = splitRulebook({
    sport: "cricket",
    source: "x",
    kind: "rules",
    headings: { refPrefix: "Law" },
    pages: [filler.repeat(3), filler.repeat(3)],
  });
  assert.equal(res.usedFallback, true);
  assert.equal(res.chunks.length, 2);
  assert.equal(res.chunks[1].page, 2);
});

test("long sections are split into parts with unique ids", () => {
  const res = splitRulebook({
    sport: "soccer",
    source: soccer.name,
    kind: "rules",
    headings: soccer.headings,
    pages: soccer.headings.knownTitles!.map((t, i) => `${i + 1} ${t}\n${filler.repeat(i === 0 ? 80 : 2)}`),
  });
  const law1 = res.chunks.filter((c) => c.ref === "Law 1");
  assert.ok(law1.length > 1);
  assert.equal(new Set(law1.map((c) => c.id)).size, law1.length);
});

test("handles zero-width spaces, lone section numbers, footers and bilingual lines", () => {
  const headings = {
    rule: /^RULE\s+(\d{1,3})\s*[-–—|:]?\s*(.{2,80})$/i,
    footer: /^RULEBOOKINLINEHOCKEY\d{4}$/,
    refPrefix: "Rule",
  };
  const pages = Array.from({ length: 5 }, (_, i) =>
    [
      `RULE ${i + 1} - Title ${i + 1}`,
      "RULEBOOK INLINE HOCKEY 2027​ ​",
      `${i + 1}.2​`,
      "",
      "Management of Penalties",
      "इस नियम का हिंदी अनुवाद",
      filler,
    ].join("\n"),
  );
  const res = splitRulebook({ sport: "inline-hockey", source: "x", kind: "rules", headings, pages });
  const c = res.chunks.find((x) => x.ref === "Rule 3.2");
  assert.ok(c, "Rule 3.2 found");
  assert.equal(c.section, "Management of Penalties");
  assert.doesNotMatch(c.text, /RULEBOOK|हिंदी|​/);
});

test("part ids never collide with section ids", () => {
  const pages = soccer.headings.knownTitles!.map((t, i) =>
    i === 4 ? `${i + 1} ${t}\n${filler.repeat(80)}\n2. Second section\n${filler}` : `${i + 1} ${t}\n${filler.repeat(2)}`,
  );
  const res = splitRulebook({ sport: "soccer", source: soccer.name, kind: "rules", headings: soccer.headings, pages });
  assert.equal(new Set(res.chunks.map((c) => c.id)).size, res.chunks.length);
});

test("netball-style numbered clauses become <rule>.<clause> chunks under their sub-heading", () => {
  const netball = SPORTS.find((s) => s.id === "netball")!.docs[0];
  const pages = Array.from({ length: 6 }, (_, i) =>
    [
      `RULE ${i + 1}: TITLE NUMBER ${i + 1}`,
      "STARTING PLAY",
      "1. The centre pass is taken by the team that won the toss and play alternates after each goal.",
      "7.",
      "During a stoppage all players not affected remain on the court and umpires stay put.",
      `RULE ${i + 1}: TITLE NUMBER ${i + 1}`,
      "INJURY/ILLNESS OF A PLAYER OR BLOOD",
      "9. The umpires hold time for injury following a verifiable request by an on-court player.",
    ].join("\n"),
  );
  const res = splitRulebook({ sport: "netball", source: "x", kind: "rules", headings: netball.headings, pages });
  assert.equal(res.usedFallback, false);
  const c7 = res.chunks.find((c) => c.ref === "Rule 3.7");
  assert.ok(c7);
  assert.equal(c7.section, "STARTING PLAY");
  assert.match(c7.text, /During a stoppage/);
  const c9 = res.chunks.find((c) => c.ref === "Rule 3.9");
  assert.equal(c9?.section, "INJURY/ILLNESS OF A PLAYER OR BLOOD");
  assert.match(c9!.text, /^The umpires hold time/);
});

test("known titles wrapped over two lines are recognised", () => {
  const titles = soccer.headings.knownTitles!;
  const pages = titles.map((t, i) => {
    const words = t.split(" ");
    const heading = i === 8 ? `${words.slice(0, 3).join(" ")}\n${words.slice(3).join(" ")}` : t;
    return `${heading}\n1. First section\n${filler.repeat(2)}`;
  });
  const res = splitRulebook({ sport: "soccer", source: soccer.name, kind: "rules", headings: soccer.headings, pages });
  const law9 = res.chunks.find((c) => c.ref === "Law 9.1");
  assert.ok(law9, "Law 9.1 found");
  assert.equal(law9.title, "The Ball In and Out of Play");
});

test("inline hockey: glossary, top-level rules and annexes get their own chunks", () => {
  const aus = SPORTS.find((s) => s.id === "inline-hockey")!.docs[0];
  const body = "The referee shall decide as set out in this rule, and play continues afterwards. ";
  const pages = [
    "cover", "contents", "contents", "contents",
    ["GLOSSARY", "Hand Pass", "Directing the puck to a teammate with the hand. " + body].join("\n"),
    ["1 GENERAL", body, "2 FACILITIES", body, "3 TEAMS", body, "4 GAME OFFICIALS", body].join("\n"),
    ["6 PENALTIES", "6.1 Minor Penalties", body.repeat(2), "6.2 Major Penalties", body.repeat(2)].join("\n"),
    ["9.3 Final positioning", body.repeat(2), "11 BLOOD RULE", "Any player who causes another player to bleed " + body].join("\n"),
    ["Annex B", "Penalty Signals", "Boarding", "Strike the clenched fist of one hand into the open palm. " + body].join("\n"),
  ];
  const res = splitRulebook({ sport: "inline-hockey", source: aus.name, kind: "rules", headings: aus.headings, pages, firstPage: aus.firstPage });
  const by = (ref: string) => res.chunks.find((c) => c.ref === ref);
  assert.equal(by("Glossary")?.title, "Glossary");
  assert.equal(by("Rule 6.1")?.title, "Penalties");
  assert.equal(by("Rule 11")?.title, "Blood Rule");
  assert.ok(!by("Rule 9.3")?.text.includes("bleed"), "the blood rule isn't glued onto 9.3");
  assert.equal(by("Annex B")?.title, "Penalty Signals");
  assert.ok(!by("Rule 11")?.text.includes("clenched fist"), "the annex isn't glued onto rule 11");
});

test("list items keep their own lines", () => {
  const aus = SPORTS.find((s) => s.id === "inline-hockey")!.docs[0];
  const pages = [
    "cover", "contents", "contents", "contents",
    ["1 GENERAL", "x".repeat(70), "2 FACILITIES", "x".repeat(70), "3 TEAMS", "x".repeat(70), "4 OFFICIALS", "x".repeat(70)].join("\n"),
    [
      "6 PENALTIES",
      "6.4.20 Handling Puck with Hand",
      "A.",
      "A Minor Penalty shall be imposed on a player who closes the hand",
      "on the puck.",
      "B. A player may bat the puck with an open hand and play is not",
      "stopped unless it was directed to a team-",
      "mate.",
      "• charges",
      "(c) trips",
      "NOTE: The object of this rule is continuous action.",
    ].join("\n"),
  ];
  const res = splitRulebook({ sport: "inline-hockey", source: aus.name, kind: "rules", headings: aus.headings, pages, firstPage: aus.firstPage });
  const text = res.chunks.find((c) => c.ref === "Rule 6.4.20")!.text;
  assert.deepEqual(text.split("\n"), [
    "A. A Minor Penalty shall be imposed on a player who closes the hand on the puck.",
    "B. A player may bat the puck with an open hand and play is not stopped unless it was directed to a teammate.",
    "• charges",
    "(c) trips",
    "NOTE: The object of this rule is continuous action.",
  ]);
});
