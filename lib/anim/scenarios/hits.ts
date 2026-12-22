import { P, REST, push } from "../poses.ts";
import type { Key, Variations } from "../types.ts";

const REST_ARMS = { onL: 1, onR: 1, lh: { s: "chest", v: [0.3, -0.42, 0.2] }, rh: { s: "chest", v: [-0.3, -0.42, 0.2] } } as const;

/** Facing the boards and driven into them: the body whips back, hits, then crumples. Contact at t, boards at t + 0.22. */
const intoBoards = (t: number): Key[] => [
  { t, d: 0.12, e: "out", sp: -14, pitch: 14, limp: 1, hp: -26, pz: 0.05 },
  { t: t + 0.1, d: 0.16, e: "in", sp: 12, pitch: 20, py: 0.9, pz: 0.12, hp: 12, onL: 0, onR: 0, lh: [0.42, 1.25, 0.42], rh: [-0.44, 1.1, 0.4], palmL: [0, 0, 1], palmR: [0, 0, 1], curlL: 0, curlR: 0 },
  { t: t + 0.45, d: 0.6, e: "in", p: [P.kneel], pz: 0.02, pitch: 26, sp: 30, hp: 24, lh: [0.36, 0.72, 0.36], rh: [-0.4, 0.6, 0.36] },
  { t: t + 1.0, d: 0.5, p: [P.handsAndKnees], pz: -0.25, lh: [0.24, 0.06, 0.18], rh: [-0.24, 0.06, 0.16], pitch: 60, limp: 1, hp: 10 },
];

export const hitFromBehind: Variations = [
  {
    title: "Two-handed shove into the boards",
    verdict: "penalty",
    call: "Match penalty · Checking from behind into the boards · Rule 6.4.26 C",
    why: "Blue is facing the boards and can't see it coming or protect themselves. Orange drives them in with both hands.",
    length: 4,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, -10.2, 7.4], [0.9, -11.3, 8.3], [1.5, -11.55, 8.5], [2.02, -11.6, 8.5], [2.25, -11.98, 8.5], [4, -11.98, 8.5]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.5, d: 0.6, h: -90, p: [P.low], stride: 0, blade: [-0.2, 0.02, 0.8] },
        { t: 1.1, d: 0.3, blade: [-0.05, 0.02, 0.76] }, { t: 1.45, d: 0.3, blade: [-0.3, 0.02, 0.78] }, ...intoBoards(2.0),
      ], stick: { until: 2.2 } },
      { id: "O", team: "orange", num: 21, path: [[0, -6.6, 6.2], [1.2, -9.4, 7.8], [1.95, -10.95, 8.5], [2.4, -11.15, 8.5], [3.2, -10.6, 8.3], [4, -10.4, 8.2]], keys: [
        { t: 0, h: "v", look: "B" }, { t: 1.45, d: 0.35, p: [P.shoveLoad], h: -90 }, { t: 1.85, d: 0.16, e: "in", p: [P.shoveHit], stride: 0 }, { t: 2.25, d: 0.6, p: [P.stand], ...REST_ARMS, onL: 0, onR: 0 },
      ], stick: { until: 1.5 } },
    ],
    props: [
      { kind: "stick", team: "orange", from: 1.5, keys: [{ t: 1.5, at: [-10.0, 0.5, 8.9], rot: [0, 20, 40] }, { t: 1.8, at: [-9.7, 0.02, 9.6], rot: [0, 50, 0], arc: true }] },
      { kind: "stick", team: "blue", from: 2.2, keys: [{ t: 2.2, at: [-11.9, 0.5, 8.7], rot: [0, 70, 40] }, { t: 2.5, at: [-11.6, 0.02, 9.4], rot: [0, 100, 0], arc: true }] },
    ],
    puck: [{ t: 0, at: [-11.9, 0.02, 7.7] }, { t: 1.2, at: [-12.3, 0.02, 8.5] }, { t: 1.5, at: [-12.25, 0.02, 8.7] }, { t: 2.1, at: [-12.25, 0.02, 8.75] }, { t: 2.6, at: [-12.1, 0.02, 9.2] }],
    cues: [
      { t: 0.7, to: 1.8, at: "B.back", label: "Back is turned", text: "Blue is square to the boards with their back to the play. If you can read the whole number, they can't see the hit." },
      { t: 1.55, to: 2.15, at: "O.lh", label: "Both hands push", text: "Orange's hands go into the back, not towards the puck." },
      { t: 2.35, to: 3.4, at: "B.head", label: "Goes in face-first", text: "Blue hits the boards face-first and can't get their hands up in time. That can be a serious injury, so stop play at once (Rule 5.5.6 note)." },
    ],
    contacts: [{ t: 2.0, at: "B.back", label: "Hands in back" }, { t: 2.24, at: "B.head", label: "Into boards" }],
    whistle: 2.5,
    cam: { dir: 38, up: 15, focus: ["O", "B"] },
  },
  {
    title: "Cross-check into the boards",
    verdict: "penalty",
    call: "Match penalty · Checking from behind into the boards · Rule 6.4.26 C",
    why: "Orange uses the shaft of the stick across blue's back. Into the boards from behind is a match penalty, whatever they're hit with.",
    length: 4,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, 9.6, 5.6], [0.9, 11.1, 6.8], [1.5, 11.5, 7.1], [1.92, 11.55, 7.1], [2.15, 11.98, 7.1], [4, 11.98, 7.1]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.5, d: 0.6, h: 90, p: [P.low], stride: 0, blade: [-0.2, 0.02, 0.8] }, { t: 1.2, d: 0.3, blade: [0.0, 0.02, 0.76] }, ...intoBoards(1.9),
      ], stick: { until: 2.1 } },
      { id: "O", team: "orange", num: 21, path: [[0, 6.4, 4.2], [1.1, 9.2, 6.2], [1.85, 10.9, 7.1], [2.3, 11.1, 7.1], [3.2, 10.6, 6.9], [4, 10.4, 6.8]], keys: [
        { t: 0, h: "v", look: "B" }, { t: 1.2, d: 0.4, p: [P.crossLoad], h: 90 }, { t: 1.74, d: 0.17, e: "in", p: [P.crossHit], stride: 0 }, { t: 2.3, d: 0.6, ...REST, p: [P.stand] },
      ] },
    ],
    props: [{ kind: "stick", team: "blue", from: 2.1, keys: [{ t: 2.1, at: [11.9, 0.5, 6.9], rot: [0, 70, 40] }, { t: 2.4, at: [11.5, 0.02, 6.2], rot: [0, 100, 0], arc: true }] }],
    puck: [{ t: 0, at: [11.6, 0.02, 5.8] }, { t: 1.2, at: [12.3, 0.02, 7.0] }, { t: 2.0, at: [12.25, 0.02, 6.9] }, { t: 2.6, at: [12.1, 0.02, 6.3] }],
    cues: [
      { t: 1.25, to: 1.8, at: "O.shaft", label: "Both hands, stick up", text: "Both hands are on the stick and none of it is on the floor. That's a cross-check.", side: "l" },
      { t: 0.6, to: 1.7, at: "B.back", label: "Back is turned", text: "Blue is facing the boards the whole time, playing the puck." },
      { t: 2.25, to: 3.3, at: "B.head", label: "Can't brace", text: "Blue is driven in and can't defend themselves." },
    ],
    contacts: [{ t: 1.9, at: "B.back", label: "Shaft across back" }, { t: 2.14, at: "B.head", label: "Into boards" }],
    whistle: 2.4,
    cam: { dir: -40, up: 15, focus: ["O", "B"] },
  },
  {
    title: "Hit from behind in open floor",
    verdict: "penalty",
    call: "Minor and misconduct · Checking from behind · Rule 6.4.26 A",
    why: "No boards are involved, but orange still hits blue in the back. If it's reckless it becomes a major and game misconduct.",
    length: 4.2,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, -1.2, 5.2], [1.0, -0.7, 7.4], [1.72, -0.4, 8.9], [2.3, -0.3, 10.6], [2.9, -0.25, 11.2], [4.2, -0.25, 11.25]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 1.4, d: 0.3, stride: 0.3 }, { t: 1.72, d: 0.13, e: "out", limp: 0.9, hp: -24, sp: -10, pitch: 18, h: 6 },
        { t: 1.86, d: 0.3, p: [P.stumble], stride: 0, h: 6, hp: 0 }, { t: 2.1, d: 0.42, e: "in", p: [P.prone] }, { t: 3.0, d: 0.7, p: [P.handsAndKnees] },
      ], stick: { until: 2.0 } },
      { id: "O", team: "orange", num: 21, path: [[0, -0.6, 1.8], [1.0, -0.6, 5.7], [1.7, -0.38, 8.36], [2.3, -0.7, 9.6], [3.2, -1.4, 10.4], [4.2, -1.8, 10.6]], keys: [
        { t: 0, h: "v", look: "B", stride: 1 }, { t: 1.3, d: 0.3, p: [P.shoulderL], h: 4 }, { t: 1.6, d: 0.14, e: "in", pz: 0.08, pitch: 36, stride: 0 }, { t: 1.95, d: 0.6, ...REST, look: "B" }, { t: 2.5, d: 0.6, h: 40 },
      ] },
    ],
    props: [{ kind: "stick", team: "blue", from: 2.0, keys: [{ t: 2.0, at: [-0.6, 0.5, 10.4], rot: [0, 60, 20] }, { t: 2.3, at: [-1.0, 0.02, 11.6], rot: [0, 100, 0], arc: true }, { t: 2.8, at: [-1.1, 0.02, 12.2], rot: [0, 120, 0] }] }],
    puck: [{ t: 0, at: "B.blade" }, { t: 1.74, at: "B.blade" }, { t: 2.8, at: [0.4, 0.02, 13.2] }, { t: 4.2, at: [0.7, 0.02, 14] }],
    cues: [
      { t: 0.3, to: 1.5, at: "O.feet", label: "Closing from behind", text: "Orange comes from directly behind, out of blue's sight.", side: "l" },
      { t: 1.82, to: 2.6, at: "B.back", label: "Thrown forwards", text: "Blue's head goes back and the body goes forwards. That only happens when the force comes from behind." },
    ],
    contacts: [{ t: 1.71, at: "B.back", label: "Shoulder in back" }],
    arm: 2.1,
    cam: { dir: 62, up: 15, focus: ["O", "B"] },
  },
  {
    title: "Holds up and plays the puck",
    verdict: "legal",
    call: "Play on · Rule 6.4.26",
    why: "Orange sees blue's back, slows down and comes in beside them. They battle for the puck and nobody is hit from behind.",
    length: 4.4,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, -10.2, 7.4], [0.9, -11.3, 8.3], [1.5, -11.55, 8.5], [2.6, -11.55, 8.5], [3.4, -11.3, 9.2], [4.4, -11.0, 10.6]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.5, d: 0.6, h: -90, p: [P.low], stride: 0, blade: [-0.2, 0.02, 0.8] },
        { t: 1.5, d: 0.3, blade: [-0.05, 0.02, 0.74] }, { t: 2.0, d: 0.3, blade: [-0.2, 0.02, 0.76] }, { t: 2.7, d: 0.6, ...REST, h: "v" },
      ] },
      { id: "O", team: "orange", num: 21, path: [[0, -6.4, 6.6], [1.1, -9.3, 9.0], [1.8, -11.0, 9.5], [2.6, -11.4, 9.5], [3.4, -11.2, 10.8], [4.4, -10.6, 13.6]], keys: [
        { t: 0, h: "v", look: "B" }, { t: 1.1, d: 0.5, h: -100, stride: 0, p: [P.low], look: "puck" }, { t: 1.75, d: 0.4, blade: { s: "world", v: [-12.2, 0.02, 8.85] }, top: [0.1, 0.85, 0.35], sr: -4 },
        { t: 2.3, d: 0.3, e: "in", blade: { s: "world", v: [-12.15, 0.02, 9.9] }, sy: 16 }, { t: 2.7, d: 0.5, ...REST, h: "v", stride: 1 },
      ] },
    ],
    puck: [{ t: 0, at: [-11.9, 0.02, 7.7] }, { t: 1.2, at: [-12.3, 0.02, 8.5] }, { t: 2.3, at: [-12.25, 0.02, 8.85] }, { t: 2.65, at: [-12.2, 0.02, 10.0] }, { t: 3.4, at: "O.blade" }, { t: 4.4, at: "O.blade" }],
    cues: [
      { t: 0.6, to: 1.4, at: "O.feet", label: "Slows and goes wide", text: "Orange stops striding and steers to the side of blue instead of into the back." },
      { t: 1.6, to: 2.4, at: "O.ls", label: "Side by side", text: "Shoulder next to shoulder, both facing the boards. Blue can see and feel where orange is.", side: "l" },
      { t: 2.3, to: 3.3, at: "puck", label: "Stick wins it", text: "The puck is won with the stick, and blue is still standing.", side: "l" },
    ],
    contacts: [{ t: 2.32, at: "puck", label: "Stick on puck" }],
    cam: { dir: 98, up: 27, focus: ["O", "B", { at: "puck", to: 3 }] },
  },
];

export const puckBattle: Variations = [
  {
    title: "Running at the player",
    verdict: "penalty",
    call: "Minor penalty · Charging · Rule 6.4.12 A",
    why: "Orange builds up speed over a distance and hits blue to separate them from the puck.",
    length: 4.2,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, -1.8, 7.6], [1.2, -0.6, 7.7], [1.75, -0.15, 7.75], [2.1, 0.1, 6.9], [2.6, 0.2, 6.3], [4.2, 0.2, 6.25]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 1.0, d: 0.4, h: 90, stride: 0.2 }, { t: 1.75, d: 0.12, e: "out", limp: 0.9, roll: -26, sr: 16, hr: 22, h: 90, stride: 0 },
        { t: 1.85, d: 0.45, e: "in", py: 0.17, pitch: 14, roll: -82, sr: 6, hang: 1, limp: 0.7, sp: 18, lf: [0.7, 0.08, 0.42], rf: [0.86, 0.14, 0.2], onL: 0, onR: 0, lh: [-0.42, 0.06, 0.38], rh: [-0.25, 0.12, 0.42], palmL: [0, -1, 0], palmR: [0, -1, 0], hr: 0 },
        { t: 3.0, d: 0.8, p: [P.handsAndKnees], roll: 0, sr: 0, px: -0.3 },
      ], stick: { until: 1.85 } },
      { id: "O", team: "orange", num: 21, path: [[0, 0.8, 15.6], [0.9, 0.35, 11.8], [1.7, -0.1, 8.3], [2.1, 0.0, 7.6], [2.8, -0.6, 6.9], [4.2, -1.2, 6.6]], keys: [
        { t: 0, h: "v", look: "B", stride: 1 }, { t: 1.25, d: 0.35, p: [P.shoulderR], h: 184 }, { t: 1.62, d: 0.14, e: "in", pz: 0.08, py: 0.92, stride: 0 }, { t: 2.0, d: 0.6, ...REST, look: "B", p: [P.stand] },
      ] },
    ],
    props: [{ kind: "stick", team: "blue", from: 1.85, keys: [{ t: 1.85, at: [0.6, 0.6, 7.4], rot: [0, 20, 20] }, { t: 2.2, at: [1.3, 0.02, 7.6], rot: [0, 60, 0], arc: true }, { t: 2.7, at: [1.6, 0.02, 7.7], rot: [0, 80, 0] }] }],
    puck: [{ t: 0, at: "B.blade" }, { t: 1.75, at: "B.blade" }, { t: 2.8, at: [3, 0.02, 8.4] }, { t: 4.2, at: [3.8, 0.02, 8.6] }],
    cues: [
      { t: 0.2, to: 1.4, at: "O.feet", label: "Long run-up", text: "Orange takes several hard strides straight at blue from metres away.", side: "l" },
      { t: 1.3, to: 1.78, at: "O.rs", label: "Eyes on the player", text: "Orange lines up the body, not the puck. The stick isn't trying to play it.", side: "l" },
      { t: 1.95, to: 2.9, at: "B.chest", label: "Knocked off their feet", text: "The force puts blue on the floor. A ride-off doesn't." },
    ],
    contacts: [{ t: 1.74, at: "O.rs", label: "Shoulder hit" }],
    arm: 2.1,
    cam: { dir: 70, up: 15, focus: [{ at: "O", from: 0.4 }, "B"] },
  },
  {
    title: "Pushing off with the arms",
    verdict: "penalty",
    call: "Minor penalty · Roughing · Rule 6.4.34 A",
    why: "It starts as a fair race, but orange turns and shoves blue away with both hands.",
    length: 4.2,
    actors: [
      { id: "O", team: "orange", num: 21, path: [[0, -1.6, 2.6], [1.0, -0.8, 5.3], [1.7, -0.42, 7.2], [2.4, -0.4, 8.8], [3.2, -0.2, 10.4], [4.2, 0, 12.2]], keys: [
        { t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.2, d: 0.35, h: 30, sy: 26, onR: 0, onL: 1, look: "B", rh: { s: "chest", v: [-0.16, -0.12, 0.26] }, palmR: [0.6, 0.2, 0.8], curlR: 0, top: { s: "chest", v: [0.16, -0.14, 0.28] }, blade: { s: "chest", v: [0.5, -0.9, 1.1] } },
        { t: 1.6, d: 0.15, e: "in", rh: { s: "chest", v: [-0.05, -0.06, 0.55] }, top: { s: "chest", v: [0.17, -0.08, 0.5] }, sy: 34, pitch: 28 }, { t: 2.1, d: 0.5, ...REST, h: "v", look: "puck" },
      ] },
      { id: "B", team: "blue", num: 7, shoots: "L", path: [[0, 1.4, 2.7], [1.0, 0.6, 5.4], [1.72, 0.3, 7.45], [2.2, 1.1, 8.7], [2.8, 1.9, 9.6], [4.2, 2.2, 10.0]], keys: [
        { t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.2, d: 0.35, sp: 26, py: 0.88, h: 0, blade: [0.1, 0.02, 1.15] }, { t: 1.72, d: 0.13, e: "out", sr: 22, roll: -14, limp: 0.8, hr: 18, hy: 14, stride: 0 },
        { t: 1.88, d: 0.45, p: [P.stumble], roll: -16, sr: 0, hr: 0, hy: 0, h: 40 }, { t: 2.35, d: 0.4, e: "in", p: [P.oneKnee], roll: 0, onL: 0, onR: 0, lh: [0.3, 0.07, 0.5], rh: [-0.3, 0.6, 0.4], pitch: 44, limp: 0.3 },
      ], stick: { until: 2.0 } },
    ],
    props: [{ kind: "stick", team: "blue", from: 2.0, keys: [{ t: 2.0, at: [1.3, 0.5, 9.2], rot: [0, 40, 20] }, { t: 2.3, at: [2.6, 0.02, 9.9], rot: [0, 70, 0], arc: true }, { t: 2.8, at: [3.2, 0.02, 10.1], rot: [0, 90, 0] }] }],
    puck: [{ t: 0, at: [0, 0.02, 7.4] }, { t: 2.5, at: [-0.4, 0.02, 10.6] }, { t: 2.9, at: "O.blade" }, { t: 4.2, at: "O.blade" }],
    cues: [
      { t: 1.15, to: 1.62, at: "O.rh", label: "Hands come up", text: "A hand leaves the stick and orange turns towards blue instead of the puck.", side: "l" },
      { t: 1.68, to: 2.2, at: "O.rh", label: "Arms extend", text: "The arms straighten. Leaning is fine; pushing isn't.", side: "l" },
      { t: 2.2, to: 3.2, at: "B.chest", label: "Pushed well away", text: "Blue ends up more than a metre from the race." },
    ],
    contacts: [{ t: 1.73, at: "O.rh", label: "Hands push" }],
    arm: 2.1,
    whistle: 3.1,
    cam: { dir: 8, up: 14, focus: ["O", "B"] },
  },
  {
    title: "Jumping into the hit",
    verdict: "penalty",
    call: "Minor penalty · Charging · Rule 6.4.12 A",
    why: "Orange leaves the floor to hit blue high. Jumping into an opponent is charging even without a long run-up.",
    length: 4.2,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, -0.5, 3.4], [1.0, -0.15, 6.2], [1.6, 0, 7.7], [2.0, 0, 7.55], [2.5, 0, 7.1], [4.2, 0, 7.05]], keys: [
        { t: 0, h: 4, look: "puck" }, { t: 1.62, d: 0.12, e: "out", limp: 1, sp: -18, pitch: -8, hp: -20, stride: 0, h: 0 },
        { t: 1.76, d: 0.42, e: "in", p: [P.sit], limp: 0.7, hp: 0 }, { t: 3.0, d: 0.6, sp: 30, pitch: -14, limp: 0.4 },
      ], stick: { until: 1.76 } },
      { id: "O", team: "orange", num: 21, path: [[0, 1.5, 12.0], [0.9, 0.75, 9.8], [1.6, 0.1, 8.16], [2.2, 0.55, 8.1], [3, 1.3, 8.0], [4.2, 1.7, 8.3]], keys: [
        { t: 0, h: "v", look: "B" }, { t: 1.0, d: 0.25, py: 0.7, pitch: 34, sp: 28, h: 186, stride: 0, blade: [-0.5, 0.05, 0.6] },
        { t: 1.3, d: 0.26, e: "out", p: [P.shoulderL], py: 1.18, pitch: 18, hang: 0.6, lf: [0.18, 0.34, -0.12], rf: [-0.18, 0.4, -0.22], h: 186, blade: [-0.55, 0.45, 0.55] },
        { t: 1.66, d: 0.24, e: "in", py: 0.8, hang: 0, lf: [0.24, 0, 0.1], rf: [-0.24, 0, -0.04] }, { t: 1.98, d: 0.5, ...REST, look: "B" },
      ] },
    ],
    props: [{ kind: "stick", team: "blue", from: 1.76, keys: [{ t: 1.76, at: [-0.5, 0.6, 8.2], rot: [0, 20, 20] }, { t: 2.1, at: [-1.2, 0.02, 8.6], rot: [0, 60, 0], arc: true }, { t: 2.6, at: [-1.5, 0.02, 8.7], rot: [0, 80, 0] }] }],
    puck: [{ t: 0, at: "B.blade" }, { t: 1.62, at: "B.blade" }, { t: 2.8, at: [-1.6, 0.02, 11.0] }, { t: 4.2, at: [-2.0, 0.02, 11.8] }],
    cues: [
      { t: 0.85, to: 1.35, at: "O.lk", label: "Knees bend to spring", text: "Orange crouches and loads up. Nobody does that to reach a puck on the floor." },
      { t: 1.4, to: 1.85, at: "O.feet", label: "Both feet off the floor", text: "Look for air under the wheels before the contact, not after it." },
      { t: 1.9, to: 2.9, at: "B.head", label: "Hit up high", text: "The jump takes the shoulder up to blue's head and neck.", side: "l" },
    ],
    contacts: [{ t: 1.61, at: "O.ls", label: "Shoulder, up high" }],
    arm: 2.0,
    cam: { dir: -76, up: 10, focus: ["O", "B"] },
  },
  {
    title: "Shoulder-to-shoulder ride-off",
    verdict: "legal",
    call: "Play on · Rule 6.4.34 note",
    why: "Both are chasing the puck, side by side, and orange leans in to win the position. That isn't roughing.",
    length: 4.2,
    actors: [
      { id: "O", team: "orange", num: 21, path: [[0, -1.7, 2.2], [1.0, -0.75, 5.2], [1.6, -0.3, 7.0], [2.4, -0.05, 9.3], [3.2, 0.25, 11.2], [4.2, 0.6, 13.4]], keys: [
        { t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.15, d: 0.4, roll: -10, sr: -8, sp: 24, py: 0.86, h: 4, blade: [-0.1, 0.02, 1.15] }, { t: 2.3, d: 0.5, roll: 0, sr: 0, blade: [-0.2, 0.02, 1.05] }, { t: 2.7, d: 0.4, h: "v", ...REST },
      ] },
      { id: "B", team: "blue", num: 7, shoots: "L", path: [[0, 1.7, 2.4], [1.0, 0.65, 5.2], [1.6, 0.24, 7.0], [2.4, 0.6, 9.2], [3.2, 1.5, 10.8], [4.2, 2.1, 12.4]], keys: [
        { t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.15, d: 0.4, roll: 8, sr: 8, sp: 24, py: 0.87, h: -2, blade: [0.15, 0.02, 1.15] }, { t: 1.8, d: 0.4, roll: -10, sr: 4 }, { t: 2.4, d: 0.5, roll: 0, sr: 0, h: 14, py: 0.91, sp: 20, blade: [0.34, 0.02, 0.98] },
      ] },
    ],
    puck: [{ t: 0, at: [0, 0.02, 7.4] }, { t: 2.4, at: [-0.1, 0.02, 10.7] }, { t: 2.65, at: "O.blade" }, { t: 4.2, at: "O.blade" }],
    cues: [
      { t: 0.3, to: 1.3, at: "puck", label: "Both chasing it", text: "Both players are after a loose puck and both sticks are on the floor." },
      { t: 1.55, to: 2.3, at: "O.ls", label: "Side to side, leaning", text: "Shoulder meets shoulder. No arms extend, nobody leaves their feet, and nobody speeds up into it.", side: "l" },
      { t: 2.6, to: 3.6, at: "B.feet", label: "Still on their feet", text: "Blue loses the position but isn't knocked down." },
    ],
    contacts: [{ t: 1.58, at: "O.ls", label: "Shoulder to shoulder" }],
    cam: { dir: 12, up: 14, focus: ["O", "B", "puck"] },
  },
];

export const goalieContact: Variations = [
  {
    title: "Running through the goalie",
    verdict: "penalty",
    call: "No goal · Minor · Charging the goalie · Rules 6.4.12 note and 6.3",
    why: "The goalie is out of the crease but isn't fair game. The foul is on orange, so play is over as soon as orange has the puck. The shot that follows can't count.",
    length: 4.6,
    actors: [
      { id: "G", team: "blue", goalie: true, num: 31, path: [[0, 0.4, 2.2], [1.1, 0.7, 4.8], [1.6, 0.75, 5.4], [1.95, 0.72, 5.1], [2.4, 0.68, 4.5], [4.6, 0.68, 4.4]], keys: [
        { t: 0, h: 5, look: "puck", stride: 0.8 }, { t: 1.0, d: 0.4, stride: 0, blade: [-0.2, 0.02, 0.9], pitch: 36 }, { t: 1.7, d: 0.13, e: "out", limp: 0.9, sp: -16, pitch: -4, hp: -16 },
        { t: 1.82, d: 0.42, e: "in", p: [P.sit], pitch: -52, sp: 14, onR: 1, blade: [-0.75, 0.05, 0.5], lh: [0.62, 0.3, -0.1], limp: 0.7 },
      ] },
      { id: "O", team: "orange", num: 19, path: [[0, 0.9, 12.4], [1.0, 0.8, 8.6], [1.68, 0.76, 6.0], [2.0, 0.4, 5.3], [2.8, -0.3, 3.7], [4.6, -0.2, 2.8]], keys: [
        { t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.2, d: 0.35, p: [P.shoulderL], h: 180, look: "G" }, { t: 1.85, d: 0.4, stride: 0, py: 0.93, h: 205 }, { t: 2.4, d: 0.6, ...REST, look: "puck", h: 190 },
      ] },
      { id: "O2", team: "orange", num: 14, path: [[0, -3.4, 9.6], [1.6, -2.2, 6.6], [2.4, -1.9, 5.2], [4.6, -1.8, 3.6]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.8, d: 0.4, h: 165, stride: 0 }, ...push(2.5)] },
    ],
    puck: [{ t: 0, at: [0.8, 0.02, 8.2] }, { t: 1.4, at: [0.55, 0.02, 6.4] }, { t: 1.7, at: [0.4, 0.02, 6.2] }, { t: 2.15, at: "O2.blade" }, { t: 2.5, at: "O2.blade" }, { t: 2.95, at: [0.1, 0.15, -0.3] }, { t: 3.2, at: [0.15, 0.02, -0.8] }, { t: 4.6, at: [0.15, 0.02, -0.8] }],
    cues: [
      { t: 0.3, to: 1.4, at: "O.feet", label: "Never slows or turns", text: "Orange has time to stop or go around and does neither." },
      { t: 1.78, to: 2.6, at: "G.chest", label: "Goalie flattened", text: "The goalie is taken out of the play, and that's what opens the net." },
      { t: 2.95, to: 3.9, at: [0, 0.7, 0], label: "Too late to count", text: "Orange's team already had the puck and the whistle has gone. Wash it out and give the minor (a major if it's a heavy hit).", side: "l" },
    ],
    contacts: [{ t: 1.7, at: "O.ls", label: "Shoulder into goalie" }],
    arm: 1.95,
    whistle: 2.4,
    cam: { dir: 58, up: 19, focus: ["O", "G", { at: "puck", from: 2.0 }] },
  },
  {
    title: "Clipping the goalie on the way past",
    verdict: "penalty",
    call: "Minor penalty · Interference with the goalie · Rule 6.4.12 note",
    why: "Orange goes around but leaves a shoulder in and spins the goalie. It was avoidable, so it's a penalty.",
    length: 4.2,
    actors: [
      { id: "G", team: "blue", goalie: true, num: 31, path: [[0, 0.2, 2.4], [1.2, 0.35, 4.6], [1.7, 0.35, 4.9], [2.2, 0.55, 4.65], [4.2, 0.6, 4.6]], keys: [
        { t: 0, h: 0, look: "puck", stride: 0.6 }, { t: 1.0, d: 0.4, stride: 0, blade: [-0.2, 0.02, 0.9], pitch: 34 }, { t: 1.72, d: 0.16, e: "out", roll: -18, sr: 10, limp: 0.7, sy: 26 },
        { t: 1.9, d: 0.45, e: "in", p: [P.oneKnee], h: 55, roll: -8, sr: 0, sy: 0, limp: 0.2, lh: [0.5, 0.1, 0.4], pitch: 34, blade: [-0.6, 0.02, 0.7] },
      ] },
      { id: "O", team: "orange", num: 19, path: [[0, -0.4, 11.4], [1.0, -0.4, 7.6], [1.7, -0.2, 5.0], [2.3, -0.6, 3.0], [3.2, -2.4, 1.2], [4.2, -4.4, 1.2]], keys: [
        { t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.3, d: 0.35, p: [P.shoulderL], h: 178, look: "G", sr: -16 }, { t: 1.95, d: 0.5, ...REST, h: "v" },
      ] },
    ],
    puck: [{ t: 0, at: [0.6, 0.02, 7.4] }, { t: 1.5, at: [0.3, 0.02, 5.9] }, { t: 2.2, at: [1.2, 0.02, 6.4] }, { t: 4.2, at: [2.2, 0.02, 7] }],
    cues: [
      { t: 0.6, to: 1.55, at: "O.feet", label: "Room to go wide", text: "There's open floor on orange's right. A player who wants to miss the goalie uses it.", side: "l" },
      { t: 1.35, to: 1.9, at: "O.ls", label: "Leans in, not away", text: "The near shoulder dips towards the goalie as orange passes.", side: "l" },
      { t: 1.9, to: 2.9, at: "G.chest", label: "Goalie spun around", text: "The goalie is turned and knocked down to a knee." },
    ],
    contacts: [{ t: 1.71, at: "O.ls", label: "Shoulder clips goalie" }],
    arm: 2.1,
    cam: { dir: 28, up: 17, focus: ["G", "O"] },
  },
  {
    title: "Late bump beside the net",
    verdict: "penalty",
    call: "Minor penalty · Interference with the goalie · Rule 6.4.12 note",
    why: "The goalie comes out to play the puck and has already passed it. Orange finishes the hit anyway.",
    length: 4.4,
    actors: [
      { id: "G", team: "blue", goalie: true, num: 31, path: [[0, 0.7, 0.9], [1.0, 2.4, 0.1], [1.9, 2.7, -0.2], [2.3, 2.45, -0.7], [2.8, 2.4, -0.85], [4.4, 2.4, -0.85]], keys: [
        { t: 0, h: "v", look: "puck", stride: 0.8 }, { t: 0.8, d: 0.35, h: 60, stride: 0, sy: -22, blade: [-0.5, 0.02, 0.5], pitch: 34 }, { t: 1.12, d: 0.2, e: "in", sy: 18, blade: [0, 0.05, 0.95] }, { t: 1.5, d: 0.35, sy: 0, blade: [-0.12, 0.02, 0.62], h: 40, look: "puck" },
        { t: 1.93, d: 0.13, e: "out", limp: 0.9, sp: -16, pitch: -4, hp: -16 }, { t: 2.05, d: 0.42, e: "in", p: [P.sit], pitch: -40, sp: 14, onR: 1, blade: [-0.75, 0.05, 0.5], lh: [0.62, 0.3, -0.1], limp: 0.7 },
      ] },
      { id: "O", team: "orange", num: 19, path: [[0, 4.4, 8.2], [1.0, 3.6, 3.9], [1.9, 2.87, 0.24], [2.3, 3.3, -0.3], [3.0, 4.3, -0.6], [4.4, 5.8, 0.4]], keys: [
        { t: 0, h: "v", look: "G", stride: 1 }, { t: 1.45, d: 0.35, p: [P.shoulderL], h: 198 }, { t: 2.1, d: 0.5, ...REST, h: "v", stride: 0.3 },
      ] },
      { id: "B", team: "blue", num: 5, path: [[0, 7.6, 1.0], [1.7, 7.2, 3.4], [4.4, 6.0, 9.6]], keys: [{ t: 0, h: "v", look: "puck" }] },
    ],
    puck: [{ t: 0, at: [4.6, 0.02, -1.6] }, { t: 1.0, at: [3.1, 0.02, 0.3] }, { t: 1.24, at: "G.blade" }, { t: 1.8, at: "B.blade" }, { t: 4.4, at: "B.blade" }],
    cues: [
      { t: 1.2, to: 1.8, at: "puck", label: "Puck has gone", text: "The goalie has passed it on. Orange has time to see that and pull up." },
      { t: 1.4, to: 2.0, at: "O.ls", label: "Shoulder still goes in", text: "Orange drops a shoulder and keeps coming.", side: "l" },
      { t: 2.05, to: 3.1, at: "G.chest", label: "Goalie put down", text: "Being out of the crease doesn't make a goalie fair game.", side: "l" },
    ],
    contacts: [{ t: 1.92, at: "O.ls", label: "Shoulder into goalie" }],
    arm: 2.3,
    cam: { dir: 104, up: 20, focus: ["G", "O"] },
  },
  {
    title: "Swerving to miss the goalie",
    verdict: "legal",
    tag: "Goal counts",
    call: "Goal counts · no penalty · Rule 6.4.12 note",
    why: "Orange turns away and avoids the goalie. The goalie simply lost the race to the puck.",
    length: 4.6,
    actors: [
      { id: "G", team: "blue", goalie: true, num: 31, path: [[0, 0.4, 2.2], [1.2, 0.7, 4.6], [1.8, 0.75, 5.2], [3, 0.6, 4.4], [4.6, 0.4, 3.4]], keys: [
        { t: 0, h: 5, look: "puck", stride: 0.8 }, { t: 1.2, d: 0.4, stride: 0, blade: [-0.2, 0.02, 0.95], pitch: 40 }, { t: 2.4, d: 0.6, h: -120, blade: [-0.12, 0.02, 0.62], pitch: 28 },
      ] },
      { id: "O", team: "orange", num: 19, path: [[0, 0.9, 12.4], [1.0, 0.9, 8.4], [1.5, 1.35, 6.7], [1.9, 2.0, 5.4], [2.6, 2.3, 3.6], [4.6, 1.6, 1.6]], keys: [
        { t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.1, d: 0.3, stride: 0.2 }, { t: 1.35, d: 0.3, sr: 14, pitch: 26, top: [0.3, 1.15, 0.2], blade: [0.35, 0.5, 1.0] }, { t: 2.1, d: 0.5, ...REST },
      ] },
      { id: "O2", team: "orange", num: 14, path: [[0, -3.4, 9.6], [1.6, -2.2, 6.6], [2.4, -1.9, 5.2], [4.6, -1.8, 3.6]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.8, d: 0.4, h: 165, stride: 0 }, ...push(2.6)] },
    ],
    puck: [{ t: 0, at: [0.8, 0.02, 8.2] }, { t: 1.55, at: [0.5, 0.02, 6.35] }, { t: 1.75, at: [0.35, 0.02, 6.2] }, { t: 2.25, at: "O2.blade" }, { t: 2.6, at: "O2.blade" }, { t: 3.05, at: [-0.1, 0.15, -0.3] }, { t: 3.3, at: [-0.1, 0.02, -0.8] }, { t: 4.6, at: [-0.1, 0.02, -0.8] }],
    cues: [
      { t: 1.1, to: 1.75, at: "O.feet", label: "Turns away early", text: "Orange stops striding and turns before reaching the goalie." },
      { t: 1.65, to: 2.4, at: "O.chest", label: "Clear gap", text: "There's daylight between them. Orange even lifts the stick out of the way." },
    ],
    contacts: [{ t: 1.8, at: [1.38, 0.95, 5.45], label: "No contact" }],
    cam: { dir: 58, up: 19, focus: ["O", "G", { at: "puck", from: 2.0 }] },
  },
];
