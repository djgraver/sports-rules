import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { ANIMATED } from "../lib/anim/ids.ts";
import { ANIMATIONS } from "../lib/anim/index.ts";
import { BODY, World } from "../lib/anim/pose.ts";
import type { ScenarioFile } from "../lib/types.ts";

const scenes = Object.entries(ANIMATIONS).flatMap(([id, v]) => v.map((s, i) => ({ name: `${id} ${i + 1}`, s })));

test("the list of animated calls matches the scenes: three calls to make, then one play-on", () => {
  assert.deepEqual([...ANIMATED].sort(), Object.keys(ANIMATIONS).sort());
  for (const [id, v] of Object.entries(ANIMATIONS)) assert.deepEqual(v.map((s) => s.verdict === "legal"), [false, false, false, true], id);
});

test("every scene has a blue and an orange player, cues and a contact point inside its running time", () => {
  for (const { name, s } of scenes) {
    assert.ok(s.actors.some((a) => a.team === "orange") && s.actors.some((a) => a.team === "blue"), name);
    assert.ok(s.cues.length > 0 && s.contacts.length > 0, name);
    assert.match(s.call, /Rules? \d/, name);
    for (const c of s.cues) assert.ok(c.t < c.to && c.to <= s.length && c.label.length <= 26, `${name}: ${c.label}`);
    for (const c of s.contacts) assert.ok(c.t < s.length - 0.5, `${name}: ${c.label}`);
    if (s.whistle !== undefined) assert.ok(s.whistle < s.length, name);
  }
});

test("a penalty is signalled: arm up while the other team has the puck, or a whistle", () => {
  for (const { name, s } of scenes) {
    if (s.verdict !== "legal") assert.ok(s.arm !== undefined || s.whistle !== undefined, name);
    if (s.arm === undefined) continue;
    assert.ok(s.arm < s.length - 0.5 && s.arm < (s.whistle ?? Infinity), name);
    // Orange fouls while blue has the puck, so a whistle only follows orange getting it, a freeze or a goal.
    const last = [...(s.puck ?? [])].filter((k) => k.t <= (s.whistle ?? s.arm!)).at(-1);
    if (s.whistle !== undefined) assert.ok(!(typeof last?.at === "string" && s.actors.some((a) => a.team === "blue" && a.id === String(last.at).split(".")[0])), `${name}: whistle while blue has the puck`);
  }
});

test("bodies hold together: finite positions, bones keep their length, nobody sinks through the floor", () => {
  for (const { name, s } of scenes) {
    const w = new World(s);
    for (let t = 0; t <= s.length; t += 0.1) {
      const m = w.at(t);
      for (const [id, r] of m.rigs) {
        const at = `${name} ${id} t=${t.toFixed(1)}`;
        for (const p of [r.pelvis, r.chest, r.head, ...r.knees, ...r.ankles, ...r.elbows, ...r.hands, r.heel, r.toe]) {
          assert.ok(Number.isFinite(p.x + p.y + p.z), at);
          assert.ok(p.y > -0.01, `${at}: below the floor`);
        }
        for (const i of [0, 1]) {
          assert.ok(r.hips[i].distanceTo(r.knees[i]) < BODY.thigh + 0.08, `${at}: thigh`);
          assert.ok(r.shoulders[i].distanceTo(r.elbows[i]) < BODY.upper + 0.08, `${at}: upper arm`);
          assert.ok(r.elbows[i].distanceTo(r.hands[i]) < BODY.fore + 0.08, `${at}: forearm`);
        }
      }
      if (m.puck) assert.ok(Number.isFinite(m.puck.x + m.puck.y + m.puck.z) && Math.abs(m.puck.x) < 12.6 && m.puck.y < 4, `${name} puck t=${t.toFixed(1)}`);
      for (const c of [...s.cues, ...s.contacts]) w.point(c.at, t, m.rigs);
    }
  }
});

test("the puck never jumps", () => {
  for (const { name, s } of scenes) {
    const w = new World(s);
    let prev = w.puck(0);
    for (let t = 0.02; t <= s.length; t += 0.02) {
      const p = w.puck(t);
      if (p && prev) assert.ok(p.distanceTo(prev) < 0.75, `${name}: ${p.distanceTo(prev).toFixed(2)} m in one step at t=${t.toFixed(2)}`);
      prev = p;
    }
  }
});

test("every inline hockey common call is animated", { skip: !existsSync("data/scenarios/inline-hockey.json") }, () => {
  const { scenarios } = JSON.parse(readFileSync("data/scenarios/inline-hockey.json", "utf8")) as ScenarioFile;
  for (const s of scenarios) assert.ok(ANIMATED.has(s.id), s.id);
});
