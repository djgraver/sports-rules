import { P, REST, push, slapShot } from "../poses.ts";
import type { Key, Variations } from "../types.ts";

/** Blue lofts the puck up the floor at time t. */
const loft = (t: number): Key[] => [{ t: t - 0.5, d: 0.3, p: [P.pushLoad] }, { t: t - 0.14, d: 0.24, p: [P.pushHit], blade: [-0.2, 0.8, 1.2] }, { t: t + 0.3, d: 0.5, sy: -6, sp: 20, blade: [-0.34, 0.02, 0.98], top: [0.14, 0.92, 0.3] }];

export const highBat: Variations = [
  {
    title: "Batted down to a teammate",
    verdict: "stoppage",
    call: "Whistle, face-off where it happened, no penalty · High stick on the puck · Rule 6.4.21 B",
    why: "The blade meets the puck above shoulder height and a teammate plays it next.",
    length: 4,
    actors: [
      { id: "O", team: "orange", num: 9, path: [[0, 0.2, 7.6], [1.5, 0.1, 9.2], [4, 0.4, 10.6]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.75, d: 0.6, stride: 0.1, py: 0.98, pitch: 6, sp: 2, top: [0.16, 1.42, 0.35], blade: [-0.5, 2.2, 0.75], toe: [0, 0.3, 1], grip: 0.5 },
        { t: 1.42, d: 0.12, e: "in", blade: [-0.42, 1.92, 0.98] }, { t: 1.53, d: 0.3, e: "out", blade: [-0.5, 0.75, 1.15], top: [0.12, 1.05, 0.4], sp: 24, sy: -14 }, { t: 2.0, d: 0.5, ...REST },
      ] },
      { id: "O2", team: "orange", num: 17, path: [[0, -3.3, 8], [1.5, -3.0, 9.8], [2.5, -2.9, 11], [4, -2.6, 13.2]], keys: [{ t: 0, h: "v", look: "puck" }] },
      { id: "B", team: "blue", num: 5, path: [[0, 1.6, 14.8], [0.6, 1.7, 14.2], [2.4, 2.4, 12.2], [4, 2, 12.4]], keys: [{ t: 0, h: 184, look: "puck" }, ...loft(0.55)] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 0.55, at: "B.blade" }, { t: 1.53, at: "O.blade", arc: true }, { t: 1.95, at: [-1.4, 0.02, 10.7], arc: true }, { t: 2.35, at: "O2.blade" }, { t: 4, at: "O2.blade" }],
    cues: [
      { t: 0.95, to: 1.48, at: "O.blade", label: "Blade above shoulders", text: "Compare the blade with the dashed line at normal shoulder height, not a crouched one.", side: "l" },
      { t: 2.2, to: 3.2, at: "O2.blade", label: "Own team plays it", text: "Orange's teammate gets it next, so blow the whistle. Orange is defending here, so if blue got it you'd play on.", side: "l" },
    ],
    contacts: [{ t: 1.53, at: "puck", label: "Stick on puck" }],
    shoulderLine: { actor: "O", t: 0.8, to: 2.1 },
    whistle: 2.45,
    cam: { dir: -8, up: 13, focus: ["O", "O2", { at: "O.blade", from: 0.6, to: 1.8 }, { at: "B", to: 0.9 }] },
  },
  {
    title: "One-handed swat to themselves",
    verdict: "stoppage",
    call: "Whistle, face-off where it happened, no penalty · High stick on the puck · Rule 6.4.21 B",
    why: "Orange reaches up one-handed, knocks the puck down from above the shoulders and skates onto it.",
    length: 4,
    actors: [
      { id: "O", team: "orange", num: 9, path: [[0, -0.6, 7.4], [1.5, -0.2, 9.4], [2.6, 0.2, 11], [4, 0.6, 13.4]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.7, d: 0.55, stride: 0.2, onR: 0, rh: [-0.45, 0.85, 0.15], py: 1.0, pitch: 4, sp: -2, sr: -6, top: [0.3, 1.6, 0.4], blade: [0.15, 2.5, 1.05], toe: [0, 0.3, 1] },
        { t: 1.36, d: 0.14, e: "in", blade: [0.12, 2.1, 1.4] }, { t: 1.49, d: 0.35, e: "out", blade: [0.05, 0.5, 1.45], top: [0.2, 1.05, 0.5], sp: 24, pitch: 22 }, { t: 2.0, d: 0.5, ...REST },
      ] },
      { id: "B", team: "blue", num: 5, path: [[0, 1.8, 15.2], [0.6, 1.9, 14.6], [2.4, 2.4, 12.6], [4, 2.1, 13.2]], keys: [{ t: 0, h: 186, look: "puck" }, ...loft(0.55)] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 0.55, at: "B.blade" }, { t: 1.49, at: "O.blade", arc: true }, { t: 1.98, at: [0.0, 0.02, 11.4], arc: true }, { t: 2.4, at: "O.blade" }, { t: 4, at: "O.blade" }],
    cues: [
      { t: 0.9, to: 1.44, at: "O.blade", label: "Well over the line", text: "With one hand on the stick the blade goes well above the shoulders.", side: "l" },
      { t: 2.1, to: 3, at: "O.blade", label: "Plays it themselves", text: "The same player gets the benefit, so it's a stoppage." },
    ],
    contacts: [{ t: 1.49, at: "puck", label: "Stick on puck" }],
    shoulderLine: { actor: "O", t: 0.8, to: 2.0 },
    whistle: 2.4,
    cam: { dir: -40, up: 12, focus: ["O", { at: "O.blade", from: 0.5, to: 1.8 }, { at: "B", to: 0.3 }], near: 4.4 },
  },
  {
    title: "Swinging high next to an opponent",
    verdict: "penalty",
    call: "Minor penalty · High sticking · Rule 6.4.21 C",
    why: "Orange swings above the shoulders at a puck right beside blue. No contact is needed for this to be a penalty.",
    length: 3.8,
    actors: [
      { id: "O", team: "orange", num: 9, path: [[0, -0.8, 7.4], [1.4, -0.35, 9.1], [3.8, -0.2, 9.8]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.65, d: 0.55, stride: 0.1, sy: -40, py: 0.97, pitch: 8, sp: 6, top: [0.05, 1.35, 0.35], blade: [-1.0, 1.95, 0.4], toe: [0, 0.6, 0.8], grip: 0.5 },
        { t: 1.3, d: 0.18, e: "in", sy: 0, blade: [-0.1, 1.82, 1.35] }, { t: 1.47, d: 0.28, e: "out", sy: 40, blade: [0.95, 1.5, 0.85], top: [0.25, 1.15, 0.4] }, { t: 2.1, d: 0.6, ...REST },
      ] },
      { id: "B", team: "blue", num: 5, path: [[0, 1.5, 12.8], [1.3, 0.62, 10.55], [2.0, 0.75, 10.75], [3.8, 0.9, 11]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.9, d: 0.4, h: 205, stride: 0 }, { t: 1.24, d: 0.2, e: "out", py: 0.72, pitch: 40, sp: 40, hp: 26, limp: 0.5, look: "O", px: 0.1, onR: 0, rh: { s: "head", v: [-0.15, 0.12, 0.15] }, palmR: [0, 0, 1] },
        { t: 2.0, d: 0.6, py: 0.95, pitch: 12, sp: 8, hp: 0, limp: 0, onR: 1, px: 0 },
      ] },
    ],
    puck: [{ t: 0, at: [2.4, 0.8, 14] }, { t: 0.45, at: [1.3, 1.9, 12.6], arc: true }, { t: 1.42, at: "O.blade", arc: true }, { t: 1.95, at: [3.0, 0.02, 10.4], arc: true }, { t: 2.8, at: [5.2, 0.02, 10.6] }, { t: 3.8, at: [5.6, 0.02, 10.6] }],
    cues: [
      { t: 0.75, to: 1.35, at: "O.blade", label: "Stick up and back", text: "The stick is above the shoulders and loaded for a full swing.", side: "l" },
      { t: 1.3, to: 2.2, at: "B.head", label: "Opponent in range", text: "Blue is within a stick's length and has to duck." },
    ],
    contacts: [{ t: 1.42, at: "puck", label: "High on puck" }],
    shoulderLine: { actor: "O", t: 0.7, to: 1.9 },
    whistle: 1.9,
    cam: { dir: -65, up: 12, focus: ["O", "B", { at: "O.blade", from: 0.5, to: 1.8 }] },
  },
  {
    title: "Batted straight to an opponent",
    verdict: "legal",
    call: "Play on · Rule 6.4.21 C (a)",
    why: "It's still a high stick on the puck, but orange is defending and blue gets it. Stopping play would punish the wrong team. If orange was attacking, you'd blow it.",
    length: 4,
    actors: [
      { id: "O", team: "orange", num: 9, path: [[0, 0.2, 7.6], [1.5, 0.1, 9.2], [4, -0.2, 9.0]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.75, d: 0.6, stride: 0.1, py: 0.98, pitch: 6, sp: 2, top: [0.16, 1.42, 0.35], blade: [-0.5, 2.2, 0.75], toe: [0, 0.3, 1], grip: 0.5, h: 0 },
        { t: 1.42, d: 0.12, e: "in", blade: [-0.42, 1.92, 0.98] }, { t: 1.53, d: 0.3, e: "out", blade: [-0.5, 0.75, 1.15], top: [0.12, 1.05, 0.4], sp: 24, sy: -14 }, { t: 2.0, d: 0.5, ...REST, h: -30 },
      ] },
      { id: "B2", team: "blue", num: 11, path: [[0, -3.4, 14.6], [1.5, -2.8, 12.2], [2.4, -2.5, 11.0], [4, -2.6, 7.6]], keys: [{ t: 0, h: "v", look: "puck" }] },
      { id: "B", team: "blue", num: 5, path: [[0, 1.6, 14.8], [0.6, 1.7, 14.2], [2.4, 2.0, 12.0], [4, 1.8, 9.6]], keys: [{ t: 0, h: 184, look: "puck" }, ...loft(0.55)] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 0.55, at: "B.blade" }, { t: 1.53, at: "O.blade", arc: true }, { t: 1.95, at: [-1.4, 0.02, 10.5], arc: true }, { t: 2.35, at: "B2.blade" }, { t: 4, at: "B2.blade" }],
    cues: [
      { t: 0.95, to: 1.48, at: "O.blade", label: "Blade above shoulders", text: "The bat is high, so get ready. Don't blow it yet.", side: "l" },
      { t: 1.65, to: 2.3, at: "puck", label: "Who gets it?", text: "Wait for the next touch. That decides whether there's a whistle.", side: "l" },
      { t: 2.35, to: 3.4, at: "B2.blade", label: "Blue has it", text: "The other team gained the puck, so let them attack.", side: "l" },
    ],
    contacts: [{ t: 1.53, at: "puck", label: "Stick on puck" }],
    shoulderLine: { actor: "O", t: 0.8, to: 2.1 },
    cam: { dir: -16, up: 14, focus: ["O", { at: "B2", from: 1.3 }, { at: "O.blade", from: 0.6, to: 1.8 }, { at: "B", to: 0.6 }] },
  },
];

export const followThrough: Variations = [
  {
    title: "Follow-through clips the helmet",
    verdict: "penalty",
    call: "Minor penalty · High sticking · Rule 6.4.21 D",
    why: "A high blade is allowed at the end of a slap shot. Hitting someone with it isn't.",
    length: 3.8,
    actors: [
      { id: "O", team: "orange", num: 9, path: [[0, -1.8, 10], [1.3, -0.5, 8.7], [2, -0.1, 8.4], [3.8, 0.2, 8.2]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.4, d: 0.6, h: 90, stride: 0 }, ...slapShot(1.6), { t: 1.72, d: 0.3, look: [0, 0.8, 0] }, { t: 2.2, d: 0.5, look: "B" },
      ] },
      { id: "B", team: "blue", num: 4, path: [[0, 0.7, 5.0], [1.1, 0.45, 6.3], [1.6, 0.32, 6.75], [2.2, 0.36, 6.5], [3.8, 0.5, 6.1]], keys: [
        { t: 0, h: 10, look: "puck" }, { t: 0.8, d: 0.4, p: [P.low], stride: 0, blade: [-0.2, 0.02, 0.95], sp: 14 },
        { t: 1.79, d: 0.12, e: "out", limp: 1, hp: -24, hy: 26, hr: -14, sp: -6, pitch: 8, py: 0.93 },
        { t: 1.98, d: 0.5, limp: 0.4, hp: 10, hy: 0, hr: 0, onL: 0, lh: { s: "head", v: [0.12, 0, 0.12] }, palmL: [-1, 0, 0], sp: 26, pitch: 24, py: 0.86 },
      ] },
    ],
    puck: [{ t: 0, at: [-0.4, 0.02, 9.0] }, { t: 1.4, at: [0.55, 0.02, 8.5] }, { t: 1.6, at: "O.blade" }, { t: 2.05, at: [1.9, 0.5, -0.5] }, { t: 2.22, at: [2.25, 0.4, -3.6] }, { t: 2.6, at: [2.5, 0.02, -3.0], arc: true }, { t: 3.8, at: [2.9, 0.02, -2.4] }],
    cues: [
      { t: 0.95, to: 1.45, at: "O.blade", label: "High here is OK", text: "The blade may go above the shoulders in the wind-up, as long as it doesn't hit anyone.", side: "l" },
      { t: 1.85, to: 2.7, at: "B.head", label: "Head snaps back", text: "Look at blue's head, not just the stick. It moves on contact." },
    ],
    contacts: [{ t: 1.79, at: "O.blade", label: "Blade on helmet" }],
    whistle: 2.1,
    shoulderLine: { actor: "O", t: 0.9, to: 2.4 },
    cam: { dir: 84, up: 12, focus: ["O", "B", { at: "O.blade", from: 0.8, to: 2 }] },
  },
  {
    title: "Wind-up hits the player behind",
    verdict: "penalty",
    call: "Minor penalty · High sticking · Rule 6.4.21 D",
    why: "The backswing comes up into blue's helmet. The shooter is responsible for the stick on the way back too.",
    length: 3.8,
    actors: [
      { id: "O", team: "orange", num: 9, path: [[0, -2.0, 8.6], [1.2, -0.5, 7.6], [2, -0.1, 7.4], [3.8, 0.1, 7.3]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.3, d: 0.6, h: 90, stride: 0 }, { t: 0.85, d: 0.55, e: "in", p: [P.slapWind], blade: [-1.2, 1.7, 0.2] }, { t: 1.4, d: 0.3, blade: [-1.05, 1.6, 0.35] }, { t: 1.8, d: 0.6, ...REST, look: "B" },
      ] },
      { id: "B", team: "blue", num: 4, path: [[0, -1.0, 12.6], [1.0, -0.4, 9.4], [1.4, -0.3, 8.85], [2, -0.4, 9.3], [3.8, -0.5, 9.7]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.8, d: 0.4, h: 178, stride: 0, p: [P.low], sp: 16, blade: [-0.5, 0.02, 0.85] },
        { t: 1.37, d: 0.12, e: "out", limp: 1, hp: -26, hr: 12, sp: -8, pitch: 6, py: 0.95 }, { t: 1.6, d: 0.5, limp: 0.4, hp: 10, hr: 0, onR: 0, rh: { s: "head", v: [-0.12, 0, 0.12] }, palmR: [1, 0, 0], sp: 26, pitch: 22, py: 0.88 },
      ] },
    ],
    puck: [{ t: 0, at: [-0.7, 0.02, 7.6] }, { t: 1.3, at: [0.45, 0.02, 7.45] }, { t: 2.6, at: [1.3, 0.02, 7.1] }, { t: 3.8, at: [1.5, 0.02, 7.0] }],
    cues: [
      { t: 0.5, to: 1.3, at: "B.chest", label: "Blue closing in", text: "Blue is coming up behind the shooter, inside the arc of the backswing.", side: "l" },
      { t: 1.42, to: 2.3, at: "B.head", label: "Head knocked back", text: "The blade is above the shoulders and hits the head on the way up.", side: "l" },
    ],
    contacts: [{ t: 1.37, at: "O.blade", label: "Blade on helmet" }],
    whistle: 1.9,
    shoulderLine: { actor: "O", t: 0.8, to: 2.0 },
    cam: { dir: 78, up: 12, focus: ["O", "B", { at: "O.blade", from: 0.8, to: 2 }] },
  },
  {
    title: "Blade to the face, player hurt",
    verdict: "penalty",
    call: "Major and game misconduct · High sticking causing injury · Rule 6.4.21 E",
    why: "The same swing, but blue goes down holding their face. Once there's an injury to the face or head you have no choice.",
    length: 4.6,
    actors: [
      { id: "O", team: "orange", num: 9, path: [[0, -1.8, 10], [1.3, -0.5, 8.7], [2, -0.1, 8.4], [4.6, 0, 8.5]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.4, d: 0.6, h: 90, stride: 0 }, ...slapShot(1.6), { t: 1.72, d: 0.3, look: [0, 0.8, 0] }, { t: 2.2, d: 0.6, look: "B", h: 150 },
      ] },
      { id: "B", team: "blue", num: 4, path: [[0, 0.7, 5.0], [1.1, 0.45, 6.3], [1.6, 0.32, 6.75], [2.2, 0.4, 6.3], [4.6, 0.4, 6.2]], keys: [
        { t: 0, h: 10, look: "puck" }, { t: 0.8, d: 0.4, p: [P.low], stride: 0, blade: [-0.2, 0.02, 0.95], sp: 10 },
        { t: 1.79, d: 0.12, e: "out", limp: 1, hp: -34, hy: 34, hr: -20, sp: -16, pitch: 2, py: 0.93 },
        { t: 1.95, d: 0.4, p: [P.holdFace], hy: 0, hr: 0, pitch: 20, py: 0.86 }, { t: 2.25, d: 0.5, e: "in", p: [P.kneel, P.holdFace], pitch: 30, sp: 44 },
      ], stick: { until: 1.98 } },
    ],
    props: [{ kind: "stick", team: "blue", from: 1.98, keys: [{ t: 1.98, at: [0.2, 0.7, 7.1], rot: [0, 80, 35] }, { t: 2.32, at: [0.75, 0.02, 7.2], rot: [0, 110, 0], arc: true }] }],
    puck: [{ t: 0, at: [-0.4, 0.02, 9.0] }, { t: 1.4, at: [0.55, 0.02, 8.5] }, { t: 1.6, at: "O.blade" }, { t: 2.05, at: [1.9, 0.5, -0.5] }, { t: 2.22, at: [2.25, 0.4, -3.6] }, { t: 2.6, at: [2.5, 0.02, -3.0], arc: true }, { t: 4.6, at: [2.9, 0.02, -2.4] }],
    cues: [
      { t: 1.3, to: 1.75, at: "O.blade", label: "Watch it come up", text: "Keep watching the blade after the puck has gone.", side: "l" },
      { t: 2.05, to: 3.6, at: "B.head", label: "Hands to the face", text: "Blue drops the stick and goes down with both hands on the face. Check for blood." },
    ],
    contacts: [{ t: 1.79, at: "O.blade", label: "Blade on face" }],
    whistle: 2.1,
    shoulderLine: { actor: "O", t: 0.9, to: 2.4 },
    cam: { dir: 84, up: 13, focus: ["O", "B", { at: "O.blade", from: 0.8, to: 2 }] },
  },
  {
    title: "High follow-through, nobody near",
    verdict: "legal",
    call: "Play on · Rule 6.4.21 C note",
    why: "The blade may go above the shoulders at the start and end of a slap shot. It doesn't touch anyone or put anyone at risk.",
    length: 3.8,
    actors: [
      { id: "O", team: "orange", num: 9, path: [[0, -1.8, 10], [1.3, -0.5, 8.7], [2, -0.1, 8.4], [3.8, 0.2, 8.0]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.4, d: 0.6, h: 90, stride: 0 }, ...slapShot(1.6), { t: 1.72, d: 0.3, look: [0, 0.8, 0] }, { t: 2.4, d: 0.6, h: 150, look: "puck" },
      ] },
      { id: "B", team: "blue", num: 4, path: [[0, -2.4, 5.6], [1.6, -1.9, 5.2], [2.6, -0.6, 4.0], [3.8, 1.2, 3.4]], keys: [{ t: 0, h: 20, look: "puck", stride: 0 }, { t: 0.5, d: 0.4, p: [P.low] }, { t: 2.0, d: 0.5, ...REST, h: "v" }] },
      { id: "G", team: "blue", goalie: true, num: 31, path: [[0, 0.1, 0.9], [1.5, 0.25, 1.0], [3.8, 0.3, 0.95]], keys: [{ t: 0, h: 0, look: "puck", stride: 0 }, { t: 1.7, d: 0.28, p: [P.butterfly] }] },
    ],
    puck: [{ t: 0, at: [-0.4, 0.02, 9.0] }, { t: 1.4, at: [0.55, 0.02, 8.5] }, { t: 1.6, at: "O.blade" }, { t: 1.98, at: "G.lk", off: [0, 0.05, 0.2] }, { t: 2.35, at: [2.0, 0.02, 2.6], arc: true }, { t: 3.8, at: [3.6, 0.02, 3.6] }],
    cues: [
      { t: 0.95, to: 1.45, at: "O.blade", label: "High wind-up is OK", text: "The rule allows a high blade at both ends of a slap shot.", side: "l" },
      { t: 1.7, to: 2.4, at: "O.blade", label: "High finish", text: "The blade comes up just as high as in the penalty examples." },
      { t: 1.75, to: 2.7, at: "B.chest", label: "Well clear", text: "The nearest opponent is about three metres away. Check who's inside the swing before you decide.", side: "l" },
    ],
    contacts: [{ t: 1.6, at: "puck", label: "Shot" }],
    shoulderLine: { actor: "O", t: 0.9, to: 2.4 },
    cam: { dir: 74, up: 15, focus: ["O", "B", { at: "O.blade", from: 0.8, to: 2 }] },
  },
];

/** Down on one knee with the shaft stretched flat along the floor. */
const shaftBlock = { ...P.oneKnee, onR: 0, sp: 40, pitch: 34, top: [0.02, 0.3, 0.74], blade: [-0.1, 0.02, 2.1], rh: [-0.42, 0.5, 0.3] } as const;

export const brokenStick: Variations = [
  {
    title: "Blocking a pass with the shaft",
    verdict: "penalty",
    call: "Minor penalty · Playing with a broken stick · Rule 6.4.11 A",
    why: "The stick is broken and orange keeps hold of it, then uses the shaft to stop a pass.",
    length: 5,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, 0.3, 4.2], [0.9, 0.2, 5.0], [1.8, 0.0, 5.2], [2.5, -0.2, 5.4], [5, -0.2, 5.4]], keys: [
        { t: 0, h: 0, look: "puck", stride: 0, p: [P.low], blade: [-0.2, 0.02, 1.1] }, { t: 1.02, d: 0.14, e: "out", sy: -26, blade: [-0.6, 0.35, 0.8] }, { t: 1.3, d: 0.4, sy: 0, blade: [-0.25, 0.3, 1.2] },
        { t: 2.0, d: 0.42, p: [shaftBlock], h: -6 }, { t: 3.3, d: 0.6, ...REST, h: 0 },
      ], stick: { broken: 1.02 } },
      { id: "B", team: "blue", num: 11, path: [[0, 0.7, 9.0], [0.9, 0.5, 8.2], [5, 0.9, 7.6]], keys: [{ t: 0, h: 184, look: "puck", stride: 0 }, ...push(0.85), { t: 1.35, d: 0.3, h: 215 }, ...push(2.3)] },
      { id: "B2", team: "blue", num: 7, path: [[0, -3.6, 7.6], [2, -3.2, 6.4], [5, -2.8, 5.6]], keys: [{ t: 0, h: 150, look: "puck" }, { t: 0.5, d: 0.6, h: 95, stride: 0 }] },
    ],
    props: [{ kind: "blade", team: "orange", from: 1.02, keys: [{ t: 1.02, at: [-0.1, 0.2, 6.3], rot: [0, 80, 20] }, { t: 1.5, at: [1.5, 0.02, 5.6], rot: [0, 300, 0], arc: true }, { t: 1.9, at: [1.9, 0.02, 5.4], rot: [0, 350, 0] }] }],
    puck: [{ t: 0, at: "B.blade" }, { t: 0.85, at: "B.blade" }, { t: 1.02, at: "O.blade" }, { t: 1.6, at: [0.35, 0.02, 7.0] }, { t: 1.95, at: "B.blade" }, { t: 2.3, at: "B.blade" }, { t: 2.52, at: "O.tip", off: [0, -0.08, 0.05] }, { t: 3.0, at: [-0.2, 0.02, 8.4] }, { t: 5, at: [0.2, 0.02, 9.4] }],
    cues: [
      { t: 1.05, to: 1.8, at: "O.tip", label: "Stick snaps", text: "The blade breaks off. From this moment orange has to let go straight away.", side: "l" },
      { t: 1.85, to: 2.5, at: "O.lh", label: "Still holding it", text: "Orange is still gripping the shaft instead of dropping it.", side: "l" },
    ],
    contacts: [{ t: 2.52, at: "O.tip", label: "Shaft stops the pass" }],
    arm: 2.9,
    cam: { dir: 108, up: 18, focus: ["O", "B", { at: "B2", from: 1.6 }] },
  },
  {
    title: "Poking at the puck carrier",
    verdict: "penalty",
    call: "Minor penalty · Playing with a broken stick · Rule 6.4.11 A",
    why: "Orange chases with half a stick and pokes the puck away with it.",
    length: 4.6,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, 1.2, 5.6], [0.8, 0.9, 6.4], [1.6, 1.15, 8.1], [2.5, 1.3, 10.8], [4.6, 1.4, 13.0]], keys: [
        { t: 0, h: 10, look: "puck", p: [P.low] }, { t: 0.55, d: 0.2, blade: [-0.1, 0.02, 1.3] }, { t: 0.8, d: 0.14, e: "out", sy: -20, blade: [-0.6, 0.4, 0.9] }, { t: 1.05, d: 0.4, sy: 0, blade: [-0.2, 0.25, 1.3], stride: 1 },
        { t: 2.15, d: 0.35, e: "in", onR: 0, rh: [-0.4, 0.75, 0.1], pitch: 48, sp: 36, py: 0.76, top: [0.05, 0.36, 0.82], blade: [-0.5, 0.02, 2.0], sy: 6, stride: 0.2 }, { t: 2.8, d: 0.5, ...REST },
      ], stick: { broken: 0.8 } },
      { id: "B", team: "blue", num: 11, path: [[0, 0.9, 8.2], [0.8, 0.7, 8.3], [1.5, 0.4, 9.2], [2.5, 0.3, 11.2], [4.6, 0.0, 14]], keys: [{ t: 0, h: 180, look: "puck", stride: 0 }, { t: 0.62, d: 0.2, sy: -30, blade: [-0.5, 0.35, 0.7] }, { t: 0.76, d: 0.15, sy: 10, blade: [0.1, 0.05, 1.05] }, { t: 1.0, d: 0.7, h: 8, stride: 1, sy: -6, blade: [0.3, 0.02, 0.85] }, { t: 2.6, d: 0.5, blade: [-0.3, 0.02, 1.0] }], shoots: "R" },
    ],
    props: [{ kind: "blade", team: "orange", from: 0.8, keys: [{ t: 0.8, at: [0.8, 0.25, 7.5], rot: [0, 80, 20] }, { t: 1.2, at: [-0.7, 0.02, 7.2], rot: [0, 280, 0], arc: true }, { t: 1.6, at: [-1.0, 0.02, 7.1], rot: [0, 320, 0] }] }],
    puck: [{ t: 0, at: [0.7, 0.02, 7.3] }, { t: 0.8, at: [0.72, 0.02, 7.5] }, { t: 1.3, at: "B.blade" }, { t: 2.44, at: "B.blade" }, { t: 2.95, at: [2.6, 0.02, 12.8] }, { t: 4.6, at: [4.6, 0.02, 14.4] }],
    cues: [
      { t: 0.85, to: 1.6, at: "O.tip", label: "No blade left", text: "Look at the end of the stick: the blade has gone." },
      { t: 1.7, to: 2.4, at: "O.lh", label: "Keeps chasing with it", text: "Orange has had time to drop it and hasn't." },
    ],
    contacts: [{ t: 2.46, at: "O.tip", label: "Shaft plays the puck" }],
    arm: 2.8,
    cam: { dir: 65, up: 17, focus: ["O", "B"] },
  },
  {
    title: "Passing with the broken shaft",
    verdict: "penalty",
    call: "Minor penalty · Playing with a broken stick · Rule 6.4.11 A",
    why: "The stick breaks blocking a shot. Orange keeps the shaft and shoves the loose puck across to a teammate with it.",
    length: 4.6,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, 0.3, 4.2], [0.9, 0.2, 5.0], [1.6, 0.1, 5.2], [2.4, 0.1, 5.7], [3.2, 0.2, 6.2], [4.6, 0.3, 6.6]], keys: [
        { t: 0, h: 0, look: "puck", stride: 0, p: [P.low], blade: [-0.2, 0.02, 1.1] }, { t: 1.02, d: 0.14, e: "out", sy: -26, blade: [-0.6, 0.35, 0.8] },
        { t: 1.4, d: 0.5, sy: -14, onR: 0, rh: [-0.42, 0.75, 0.1], pitch: 44, sp: 34, py: 0.76, top: [0.12, 0.42, 0.78], blade: [0.85, 0.02, 1.95] },
        { t: 2.16, d: 0.42, e: "in", sy: 16, blade: [-0.55, 0.02, 2.0], top: [-0.02, 0.4, 0.8] }, { t: 2.9, d: 0.5, ...REST },
      ], stick: { broken: 1.02 } },
      { id: "O2", team: "orange", num: 17, path: [[0, -4.2, 4.0], [1.4, -3.8, 6.0], [2.9, -3.4, 8.4], [4.6, -2.6, 12]], keys: [{ t: 0, h: "v", look: "puck" }] },
      { id: "B", team: "blue", num: 11, path: [[0, 0.7, 9.0], [0.9, 0.5, 8.2], [2.2, 1.3, 9.0], [4.6, -0.6, 10.8]], keys: [{ t: 0, h: 184, look: "puck", stride: 0 }, ...push(0.85), { t: 2.6, d: 0.6, h: "v" }] },
    ],
    props: [{ kind: "blade", team: "orange", from: 1.02, keys: [{ t: 1.02, at: [-0.1, 0.2, 6.3], rot: [0, 80, 20] }, { t: 1.5, at: [1.5, 0.02, 5.6], rot: [0, 300, 0], arc: true }, { t: 1.9, at: [1.9, 0.02, 5.4], rot: [0, 350, 0] }] }],
    puck: [{ t: 0, at: "B.blade" }, { t: 0.85, at: "B.blade" }, { t: 1.02, at: "O.blade" }, { t: 1.6, at: [0.22, 0.02, 7.1] }, { t: 2.42, at: [0.24, 0.02, 7.32] }, { t: 3.05, at: "O2.blade" }, { t: 4.6, at: "O2.blade" }],
    cues: [
      { t: 1.05, to: 1.7, at: "O.tip", label: "Blade snaps off", text: "From here the only legal thing to do with the shaft is drop it.", side: "l" },
      { t: 1.75, to: 2.35, at: "O.lh", label: "Shaft still in hand", text: "Orange has had plenty of time to let go.", side: "l" },
      { t: 2.4, to: 3.3, at: "puck", label: "Puck moved with it", text: "A quick pass still counts as playing with a broken stick.", side: "l" },
    ],
    contacts: [{ t: 2.42, at: "O.tip", label: "Shaft plays the puck" }],
    whistle: 2.7,
    cam: { dir: 94, up: 20, focus: ["O", { at: "O2", from: 2.2 }, { at: "B", to: 1.6 }] },
  },
  {
    title: "Drops it straight away",
    verdict: "legal",
    call: "Play on · Rule 6.4.11 A",
    why: "Orange lets go of the shaft as soon as it breaks and keeps defending without a stick. That's allowed.",
    length: 4.6,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, 0.3, 4.2], [0.9, 0.2, 5.0], [2, -0.3, 5.6], [3.2, -0.6, 6.4], [4.6, -0.8, 6.8]], keys: [
        { t: 0, h: 0, look: "puck", stride: 0, p: [P.low], blade: [-0.2, 0.02, 1.1] }, { t: 1.02, d: 0.14, e: "out", sy: -26, blade: [-0.6, 0.35, 0.8] },
        { t: 1.3, d: 0.35, sy: 0, onL: 0, onR: 0, lh: [0.5, 0.95, 0.35], rh: [-0.5, 0.95, 0.35], palmL: [0, 0, 1], palmR: [0, 0, 1], curlL: 0, curlR: 0 }, { t: 1.8, d: 0.5, h: -12, stride: 0.6 },
      ], stick: { broken: 1.02, until: 1.36 } },
      { id: "B", team: "blue", num: 11, path: [[0, 0.7, 9.0], [0.9, 0.5, 8.2], [2.4, 0.2, 8.6], [4.6, -1.4, 9.2]], keys: [{ t: 0, h: 184, look: "puck", stride: 0 }, ...push(0.85), { t: 2.2, d: 0.5, h: 200 }] },
    ],
    props: [
      { kind: "blade", team: "orange", from: 1.02, keys: [{ t: 1.02, at: [-0.1, 0.2, 6.3], rot: [0, 80, 20] }, { t: 1.5, at: [1.5, 0.02, 5.6], rot: [0, 300, 0], arc: true }, { t: 1.9, at: [1.9, 0.02, 5.4], rot: [0, 350, 0] }] },
      { kind: "shaft", team: "orange", from: 1.36, keys: [{ t: 1.36, at: [0.0, 0.75, 5.7], rot: [0, 30, 25] }, { t: 1.72, at: [0.55, 0.02, 5.3], rot: [0, 60, 0], arc: true }] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 0.85, at: "B.blade" }, { t: 1.02, at: "O.blade" }, { t: 1.7, at: [0.35, 0.02, 7.3] }, { t: 2.2, at: "B.blade" }, { t: 4.6, at: "B.blade" }],
    cues: [
      { t: 1.05, to: 1.4, at: "O.tip", label: "Stick snaps", text: "The blade breaks off blocking the shot.", side: "l" },
      { t: 1.45, to: 2.3, at: "O.lh", label: "Lets go at once", text: "The hands open immediately and the shaft drops to the floor.", side: "l" },
      { t: 2.5, to: 3.6, at: "O.chest", label: "Defending is fine", text: "Orange may keep playing with skates and body position, or go to the bench for a new stick.", side: "l" },
    ],
    contacts: [{ t: 1.02, at: "O.blade", label: "Stick breaks" }],
    cam: { dir: -58, up: 18, focus: ["O", "B"] },
  },
];

const brokenOnFloor = (x: number, z: number) => [
  { kind: "shaft" as const, team: "orange" as const, from: 0, keys: [{ t: 0, at: [x, 0.02, z] as const, rot: [0, 25, 0] as const }] },
  { kind: "blade" as const, team: "orange" as const, from: 0, keys: [{ t: 0, at: [x + 0.7, 0.02, z + 0.5] as const, rot: [0, 130, 0] as const }] },
];
const emptyHands = { onL: 0, onR: 0, lh: [0.42, 0.85, 0.32], rh: [-0.42, 0.85, 0.32], palmL: [0, 0, 1], palmR: [0, 0, 1], curlL: 0.1, curlR: 0.1 } as const;

export const thrownStick: Variations = [
  {
    title: "Slid along the floor",
    verdict: "penalty",
    call: "Minor to the receiver · minor and game misconduct to the thrower · Rule 6.4.11 B",
    why: "A replacement stick has to come from the bench. Sliding one across the floor penalises both players. (Rule 6.4.32 B gives a major for throwing a stick in general; 6.4.11 B is the one written for this.)",
    length: 5,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, 0.8, 6.6], [1.6, 0.6, 7.2], [2.4, 0.5, 7.4], [5, 0.6, 8]], from: "rest", keys: [
        { t: 0, h: -60, look: "O2", stride: 0, p: [P.stand, emptyHands] }, { t: 0.5, d: 0.3, rh: [-0.5, 1.4, 0.45], palmR: [0, 0, 1] }, { t: 1.4, d: 0.4, rh: [-0.42, 0.85, 0.32], look: [-0.4, 0, 7.6] },
        { t: 1.9, d: 0.5, py: 0.6, pitch: 56, sp: 44, rh: [-0.2, 0.07, 0.75], palmR: [0, -1, 0], curlR: 0.2, lf: [0.24, 0, 0.12], rf: [-0.24, 0, -0.1] },
        { t: 2.5, d: 0.5, ...REST, lf: [0.19, 0, 0.06], h: 0 },
      ], stick: { from: 2.52 } },
      { id: "O2", team: "orange", num: 17, path: [[0, -4.2, 6.6], [1.2, -3.6, 7.6], [3, -3.2, 9], [5, -2.6, 11]], keys: [
        { t: 0, h: 60, look: "O", stride: 0.4 }, { t: 0.7, d: 0.4, h: 85, pitch: 44, sp: 34, py: 0.76, top: [0.1, 0.5, 0.5], blade: [-0.5, 0.05, 1.2] }, { t: 1.18, d: 0.3, e: "out", ...emptyHands, rh: [-0.05, 0.4, 0.95], lh: [0.2, 0.45, 0.9] }, { t: 1.8, d: 0.6, ...emptyHands, py: 0.95, pitch: 16, sp: 14 },
      ], stick: { until: 1.22 } },
      { id: "B", team: "blue", num: 11, path: [[0, 4.4, 2.6], [2.5, 3.0, 3.4], [5, 1.4, 4.2]], keys: [{ t: 0, h: "v", look: "ahead" }] },
    ],
    props: [...brokenOnFloor(-0.7, 6.1), { kind: "stick", team: "orange", from: 1.22, to: 2.52, keys: [{ t: 1.22, at: [-2.7, 0.1, 7.6], rot: [0, 10, 0] }, { t: 2.3, at: [0.0, 0.02, 7.6], rot: [0, -40, 0] }] }],
    puck: [{ t: 0, at: "B.blade" }, { t: 5, at: "B.blade" }],
    cues: [
      { t: 0.1, to: 1.1, at: [-0.4, 0.05, 6.2], label: "Broken stick", side: "l", text: "Orange has correctly dropped the broken pieces." },
      { t: 1.25, to: 2.3, at: [-1.2, 0.05, 7.6], label: "Stick slides across", text: "A teammate sends a stick across the floor. It isn't handed over.", side: "l" },
    ],
    contacts: [{ t: 1.22, at: "O2.rh", label: "Thrown" }, { t: 2.5, at: "O.rh", label: "Picked up" }],
    arm: 2.8,
    cam: { dir: 12, up: 19, focus: ["O", "O2"] },
  },
  {
    title: "Tossed through the air",
    verdict: "penalty",
    call: "Minor to the receiver · minor and game misconduct to the thrower · Rule 6.4.11 B",
    why: "Tossing the stick is treated the same as sliding it. It didn't come from the bench.",
    length: 4.4,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, 0.8, 6.6], [1.6, 0.6, 7.1], [4.4, 0.8, 8.6]], from: "rest", keys: [
        { t: 0, h: -65, look: "O2", stride: 0, p: [P.stand, emptyHands] }, { t: 1.2, d: 0.4, rh: [-0.2, 1.3, 0.55], lh: [0.2, 1.1, 0.5], palmR: [0, 0.2, 1] }, { t: 1.86, d: 0.12, curlR: 1 }, { t: 2.0, d: 0.5, ...REST }, { t: 2.4, d: 0.6, h: 10, stride: 0.6 },
      ], stick: { from: 1.9 } },
      { id: "O2", team: "orange", num: 17, path: [[0, -3.4, 6.4], [1.2, -2.9, 7.2], [2.6, -2.6, 8.4], [4.4, -2.2, 10.6]], keys: [
        { t: 0, h: 70, look: "O", stride: 0.3 }, { t: 0.5, d: 0.5, h: 88, onR: 0, rh: [-0.42, 0.8, 0.3], top: { s: "chest", v: [0.3, -0.25, 0.3] }, blade: { s: "chest", v: [0.35, 1.0, 0.75] }, toe: [0, 0, 1] },
        { t: 1.0, d: 0.25, e: "in", top: [0.15, 1.35, 0.62], sy: -14 }, { t: 1.25, d: 0.3, e: "out", ...emptyHands, lh: [0.15, 1.35, 0.6], palmL: [0, 0, 1] }, { t: 1.8, d: 0.6, ...emptyHands },
      ], stick: { until: 1.27 } },
      { id: "B", team: "blue", num: 11, path: [[0, 4.4, 2.6], [2.5, 3.0, 3.4], [4.4, 1.6, 4.1]], keys: [{ t: 0, h: "v", look: "ahead" }] },
    ],
    props: [...brokenOnFloor(-0.7, 6.1), { kind: "stick", team: "orange", from: 1.27, to: 1.9, keys: [{ t: 1.27, at: [-2.1, 1.6, 7.3], rot: [0, 10, 70] }, { t: 1.9, at: [0.15, 1.2, 7.3], rot: [0, 10, 60], arc: true }] }],
    puck: [{ t: 0, at: "B.blade" }, { t: 4.4, at: "B.blade" }],
    cues: [
      { t: 0.5, to: 1.2, at: "O2.lh", label: "Offering their stick", text: "The teammate is on the floor, not at the bench." },
      { t: 1.3, to: 1.85, at: [-1, 1.9, 7.3], label: "Stick in the air", text: "It leaves the thrower's hand before the other player has hold of it." },
    ],
    contacts: [{ t: 1.27, at: "O2.lh", label: "Thrown" }, { t: 1.9, at: "O.rh", label: "Caught" }],
    arm: 2.2,
    cam: { dir: 8, up: 16, focus: ["O", "O2", { at: [-1, 2.1, 7.2], from: 1, to: 2 }] },
  },
  {
    title: "Thrown on from the bench",
    verdict: "penalty",
    call: "Minor to the receiver · bench minor and game misconduct for the throw · Rules 6.4.11 B and 6.4.32 A",
    why: "The stick comes from the right place in the wrong way. It has to be handed over at the bench, never thrown on to the floor.",
    length: 4.8,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, 7.0, 14.8], [1.6, 8.7, 16.0], [2.3, 9.0, 16.2], [4.8, 8.2, 18.2]], keys: [
        { t: 0, h: 70, look: "T", stride: 0.4, p: [emptyHands] }, { t: 1.6, d: 0.5, stride: 0, h: 74, look: "ahead", py: 0.6, pitch: 56, sp: 44, rh: [-0.2, 0.07, 0.75], palmR: [0, -1, 0], curlR: 0.2, lf: [0.24, 0, 0.12], rf: [-0.24, 0, -0.1] },
        { t: 2.3, d: 0.5, ...REST, lf: [0.19, 0, 0.06], h: 0 }, { t: 2.8, d: 0.5, h: "v", stride: 0.7 },
      ], stick: { from: 2.32 } },
      { id: "T", team: "orange", num: 22, path: [[0, 13.1, 17.8], [4.8, 13.1, 17.8]], keys: [
        { t: 0, h: -100, look: "O", p: [P.stand], blade: [-0.1, 0.6, 1.0], top: [0.2, 1.2, 0.35] }, { t: 0.6, d: 0.4, blade: [-0.6, 0.5, 0.5], top: [0.1, 1.0, 0.2], sy: -26 }, { t: 1.0, d: 0.2, e: "in", blade: [-0.05, 0.5, 1.3], top: [0.15, 0.95, 0.62], sy: 14, sp: 26 },
        { t: 1.2, d: 0.25, e: "out", onL: 0, onR: 0, lh: [0.16, 0.95, 0.75], rh: [-0.16, 0.9, 0.8], palmL: [0, -0.5, 1], palmR: [0, -0.5, 1], curlL: 0, curlR: 0 }, { t: 2.0, d: 0.6, p: [P.stand], ...emptyHands, sy: 0 },
      ], stick: { until: 1.2 } },
      { id: "B", team: "blue", num: 11, path: [[0, 5.6, 21.4], [2.4, 3.4, 18.6], [4.8, 1.4, 15]], keys: [{ t: 0, h: "v", look: "ahead" }] },
    ],
    props: [...brokenOnFloor(6.6, 13.6), { kind: "stick", team: "orange", from: 1.2, to: 2.32, keys: [{ t: 1.2, at: [12.1, 0.7, 17.6], rot: [0, 70, 20] }, { t: 1.45, at: [11.3, 0.02, 17.2], rot: [0, 60, 0], arc: true }, { t: 2.1, at: [9.7, 0.02, 16.5], rot: [0, 30, 0] }] }],
    puck: [{ t: 0, at: "B.blade" }, { t: 4.8, at: "B.blade" }],
    cues: [
      { t: 0.2, to: 1.1, at: "O.lh", label: "Needs a stick", text: "Orange dropped the broken one and is coming to the bench. So far that's correct.", side: "l" },
      { t: 1.4, to: 2.15, at: [10.3, 0.05, 16.75], label: "Stick on the floor", text: "It leaves the bench player's hands and slides out. Note who threw it, because they're gone for the game." },
      { t: 2.3, to: 3.4, at: "O.rh", label: "Takes it off the floor", text: "Taking it earns the receiver a minor. They had to keep going and collect it at the bench.", side: "l" },
    ],
    contacts: [{ t: 1.2, at: "T.rh", label: "Thrown" }, { t: 2.32, at: "O.rh", label: "Picked up" }],
    arm: 1.6,
    zones: ["bench"],
    cam: { dir: -40, up: 20, focus: ["O", "T"] },
  },
  {
    title: "Handed over at the bench",
    verdict: "legal",
    call: "Play on · Rule 6.4.11 B",
    why: "Orange skates to the bench and is handed a new stick there. This is the only way to get a replacement.",
    length: 4.6,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, 7.4, 14.4], [1.2, 10.2, 16.6], [2.0, 11.7, 17.75], [2.5, 11.8, 17.8], [3.4, 10.8, 18.6], [4.6, 8.0, 20]], keys: [
        { t: 0, h: "v", look: "T", p: [emptyHands], stride: 1 }, { t: 1.4, d: 0.5, stride: 0, h: 88 }, { t: 1.6, d: 0.4, rh: [-0.15, 1.05, 0.6], lh: [0.2, 0.95, 0.55] }, { t: 2.2, d: 0.5, ...REST }, { t: 2.6, d: 0.7, h: "v", stride: 1 },
      ], stick: { from: 2.22 } },
      { id: "T", team: "orange", num: 22, path: [[0, 13.25, 17.8], [4.6, 13.25, 17.8]], keys: [
        { t: 0, h: -90, look: "O", p: [P.stand], blade: [-0.1, 0.6, 1.0], top: [0.2, 1.2, 0.35] }, { t: 1.3, d: 0.6, blade: [-0.5, 0.35, 1.0], top: [0.05, 1.15, 0.62] }, { t: 2.2, d: 0.4, onL: 0, onR: 0 },
      ], stick: { until: 2.22 } },
      { id: "B", team: "blue", num: 11, path: [[0, 5, 20], [2, 3, 17.6], [4.6, 1, 14]], keys: [{ t: 0, h: "v" }] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 4.6, at: "B.blade" }],
    cues: [
      { t: 0.3, to: 1.5, at: "O.lh", label: "No stick", text: "Orange has dropped the broken stick and goes to the bench empty-handed.", side: "l" },
      { t: 1.6, to: 2.8, at: "T.lh", label: "At their own bench", text: "A teammate at the bench holds the stick out and it goes from hand to hand." },
    ],
    contacts: [{ t: 2.22, at: "O.rh", label: "Hand to hand" }],
    cam: { dir: -20, up: 18, focus: ["O", "T"] },
  },
];
