import { P, REST, push, slapShot } from "../poses.ts";
import type { Variations } from "../types.ts";

export const kickedIn: Variations = [
  {
    title: "A clear kick",
    verdict: "stoppage",
    tag: "No goal",
    call: "No goal · Kicked in · Rule 5.5.11 G",
    why: "Orange's foot swings through the puck and sends it in. An attacker can't score with a kick.",
    length: 3.8,
    actors: [
      { id: "O", team: "orange", num: 19, path: [[0, 2.2, 5.4], [1.0, 1.2, 2.7], [1.5, 0.98, 2.2], [2.2, 0.9, 2.0], [3.8, 0.9, 2.0]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.8, d: 0.4, h: 192, stride: 0, px: 0.08 }, { t: 1.1, d: 0.35, rf: [-0.12, 0.14, -0.5], px: 0.14, sp: 26 },
        { t: 1.42, d: 0.2, e: "in", rf: [-0.08, 0.05, 0.5], sp: 12, pitch: 14 }, { t: 1.62, d: 0.2, e: "out", rf: [-0.06, 0.2, 0.62] }, { t: 1.95, d: 0.45, rf: [-0.19, 0, -0.04], px: 0, sp: 20, pitch: 22 },
      ] },
      { id: "G", team: "blue", goalie: true, num: 31, path: [[0, -0.2, 0.85], [1.0, -0.1, 0.8], [1.6, 0.05, 0.7], [3.8, 0.05, 0.7]], keys: [{ t: 0, h: 10, look: "puck" }, { t: 1.4, d: 0.35, p: [P.butterfly], stride: 0, h: 25 }, { t: 1.8, d: 0.5, hy: 40 }] },
    ],
    puck: [{ t: 0, at: [-0.4, 0.02, 3.2] }, { t: 1.1, at: [1.0, 0.02, 1.66] }, { t: 1.61, at: [1.0, 0.02, 1.62] }, { t: 1.85, at: [0.72, 0.12, -0.35], arc: true }, { t: 2.05, at: [0.55, 0.02, -0.75] }, { t: 3.8, at: [0.5, 0.02, -0.7] }],
    cues: [
      { t: 0.95, to: 1.48, at: "O.rf", label: "Foot draws back", text: "The skate goes back before the puck is played. That's a kick starting." },
      { t: 1.62, to: 2.3, at: "O.rf", label: "Swings through", text: "The skate swings towards the net and follows through after contact." },
    ],
    contacts: [{ t: 1.61, at: "puck", label: "Skate on puck" }],
    whistle: 2.0,
    cam: { dir: 60, up: 17, focus: ["O", "puck", { at: "G", from: 1 }], near: 4.2 },
  },
  {
    title: "Skate turned to steer a pass in",
    verdict: "stoppage",
    tag: "No goal",
    call: "No goal · Directed in with the skate · Rule 5.5.11 G",
    why: "There's no big swing, but orange opens the skate and pushes it at the puck to steer it in. That's deliberate.",
    length: 4,
    actors: [
      { id: "O", team: "orange", num: 19, path: [[0, 2.4, 4.4], [1.1, 1.35, 2.2], [1.7, 1.12, 1.75], [4, 1.02, 1.6]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.7, d: 0.4, h: 200, stride: 0 }, { t: 1.05, d: 0.35, rfy: -82, rf: [-0.22, 0, 0.05], px: 0.1 },
        { t: 1.5, d: 0.22, rf: [-0.1, 0, 0.42] }, { t: 2.1, d: 0.5, rfy: -8, rf: [-0.19, 0, -0.04], px: 0 },
      ] },
      { id: "O2", team: "orange", num: 14, path: [[0, -3.8, 5.8], [1.2, -3.3, 4.3], [4, -2.9, 3.6]], keys: [{ t: 0, h: 180, look: "puck" }, { t: 0.2, d: 0.5, h: 120 }, ...push(1.05)] },
      { id: "G", team: "blue", goalie: true, num: 31, path: [[0, -0.75, 0.75], [1.0, -0.6, 0.75], [1.6, -0.1, 0.75], [4, 0, 0.75]], keys: [{ t: 0, h: -35, look: "puck" }, { t: 1.1, d: 0.5, h: 20 }, { t: 1.5, d: 0.35, p: [P.butterfly], stride: 0 }] },
    ],
    puck: [{ t: 0, at: "O2.blade" }, { t: 1.05, at: "O2.blade" }, { t: 1.64, at: "O.rf", off: [-0.1, -0.15, -0.12] }, { t: 1.95, at: [0.62, 0.02, -0.4] }, { t: 2.2, at: [0.5, 0.02, -0.8] }, { t: 4, at: [0.5, 0.02, -0.78] }],
    cues: [
      { t: 1.08, to: 1.6, at: "O.rf", label: "Skate turns out", text: "The skate opens up square to the pass before the puck arrives." },
      { t: 1.7, to: 2.4, at: "O.rf", label: "Pushed towards net", text: "The foot moves at the puck. A skate that's just gliding wouldn't do that." },
    ],
    contacts: [{ t: 1.64, at: "puck", label: "Skate on puck" }],
    whistle: 2.2,
    cam: { dir: -22, up: 19, focus: ["O", "puck", { at: "G", from: 1 }], near: 4.2 },
  },
  {
    title: "Kicked, then in off a defender",
    verdict: "stoppage",
    tag: "No goal",
    call: "No goal · Kicked, then deflected in · Rule 5.5.11 H",
    why: "Orange kicks it across the front and it goes in off blue's own skate. A kick still can't lead straight to a goal.",
    length: 3.8,
    actors: [
      { id: "O", team: "orange", num: 19, path: [[0, 3.3, 6.6], [1.0, 2.15, 4.3], [1.5, 1.92, 3.75], [2.2, 1.8, 3.5], [3.8, 1.8, 3.5]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.8, d: 0.4, h: 205, stride: 0, px: 0.08 }, { t: 1.1, d: 0.35, rf: [-0.12, 0.14, -0.5], px: 0.14, sp: 26 },
        { t: 1.42, d: 0.2, e: "in", rf: [-0.08, 0.05, 0.5], sp: 12, pitch: 14 }, { t: 1.62, d: 0.2, e: "out", rf: [-0.06, 0.2, 0.62] }, { t: 1.95, d: 0.45, rf: [-0.19, 0, -0.04], px: 0, sp: 20, pitch: 22 },
      ] },
      { id: "B", team: "blue", num: 5, path: [[0, 0.5, 2.3], [1.0, 0.8, 1.9], [3.8, 0.8, 1.85]], from: "rest", keys: [{ t: 0, h: 30, look: "puck", stride: 0, p: [P.low] }, { t: 2.1, d: 0.5, hy: -60, h: -30 }] },
      { id: "G", team: "blue", goalie: true, num: 31, path: [[0, 0.1, 0.8], [1.3, 0.55, 0.62], [3.8, 0.55, 0.6]], keys: [{ t: 0, h: 15, look: "puck", stride: 0 }, { t: 1.6, d: 0.35, p: [P.butterfly], h: 30 }, { t: 2.1, d: 0.5, h: -30 }] },
    ],
    puck: [{ t: 0, at: [0.8, 0.02, 5.4] }, { t: 1.1, at: [1.72, 0.02, 3.24] }, { t: 1.61, at: [1.74, 0.02, 3.18] }, { t: 1.9, at: "B.rf", off: [0.02, -0.12, 0.12] }, { t: 2.12, at: [-0.4, 0.05, -0.2] }, { t: 2.35, at: [-0.5, 0.02, -0.75] }, { t: 3.8, at: [-0.48, 0.02, -0.72] }],
    cues: [
      { t: 0.95, to: 1.48, at: "O.rf", label: "Foot draws back", text: "Orange lines up a proper kick with the skate." },
      { t: 1.6, to: 2.2, at: "B.rf", label: "Off blue's skate", text: "Blue only gets in the way. Being the last to touch it doesn't make it a good goal.", side: "l" },
      { t: 2.2, to: 3.2, at: [0, 0.7, 0], label: "No goal", text: "Wash it out. Ask yourself who sent it at the net, and with what.", side: "l" },
    ],
    contacts: [{ t: 1.61, at: [1.74, 0.05, 3.18], label: "Kick" }, { t: 1.9, at: "B.rf", label: "Deflection" }],
    whistle: 2.3,
    cam: { dir: 66, up: 20, focus: ["O", "B", "G", "puck"], near: 4.2 },
  },
  {
    title: "Accidental bounce off a skate",
    verdict: "legal",
    tag: "Good goal",
    call: "Good goal · Deflected in · Rule 5.5.11 E",
    why: "Orange is just standing there. A teammate's shot hits the skate and goes in, and the foot never moves towards it.",
    length: 3.8,
    actors: [
      { id: "O", team: "orange", num: 19, path: [[0, 1.0, 2.5], [0.8, 0.75, 2.2], [3.8, 0.75, 2.2]], from: "rest", keys: [{ t: 0, h: 5, look: "puck", stride: 0, p: [P.stand] }, { t: 0.2, d: 0.5, lf: [0.24, 0, 0.08], rf: [-0.24, 0, 0] }, { t: 1.75, d: 0.4, h: -40, hy: -40 }, { t: 2.3, d: 0.5, onR: 1, top: [0.2, 1.4, 0.35], blade: [-0.3, 2.2, 0.8] }] },
      { id: "O2", team: "orange", num: 14, path: [[0, -2.2, 8.2], [1.1, -1.6, 7.7], [3.8, -1.2, 7.4]], keys: [{ t: 0, h: 100, look: "puck" }, { t: 0, d: 0.3, h: 80, stride: 0 }, ...slapShot(1.2)] },
      { id: "G", team: "blue", goalie: true, num: 31, path: [[0, -0.2, 0.9], [1.2, -0.3, 0.9], [1.6, -0.45, 0.8], [3.8, -0.4, 0.8]], keys: [{ t: 0, h: -10, look: "puck" }, { t: 1.25, d: 0.35, p: [P.butterfly], stride: 0 }, { t: 1.7, d: 0.5, hy: 50 }] },
    ],
    puck: [{ t: 0, at: [-1.0, 0.02, 7.7] }, { t: 1.0, at: [-0.65, 0.02, 7.6] }, { t: 1.2, at: "O2.blade" }, { t: 1.5, at: "O.rf", off: [-0.05, -0.12, 0.08] }, { t: 1.72, at: [0.68, 0.1, -0.3] }, { t: 2.0, at: [0.5, 0.02, -0.8] }, { t: 3.8, at: [0.5, 0.02, -0.78] }],
    cues: [
      { t: 0.5, to: 1.45, at: "O.rf", label: "Feet still", text: "Both skates are planted before and during the shot." },
      { t: 1.55, to: 2.4, at: "O.rf", label: "No movement to puck", text: "The skate doesn't swing, turn or push. The puck simply hits it." },
    ],
    contacts: [{ t: 1.5, at: "O.rf", label: "Puck hits skate" }],
    cam: { dir: 48, up: 16, focus: ["O", { at: "O2", to: 0.7 }, "G", { at: "puck", from: 1.2 }] },
  },
];

export const inCrease: Variations = [
  {
    title: "Parked in the crease before the puck",
    verdict: "stoppage",
    tag: "No goal",
    call: "No goal · Attacker in the crease · face-off at centre · Rule 6.4.24 D",
    why: "Orange is standing in the crease without the puck, and the puck wasn't in there yet. The goal doesn't count, even with no contact. If a defender had pushed orange in, it would (Rule 6.4.24 E).",
    length: 4,
    actors: [
      { id: "O", team: "orange", num: 19, path: [[0, 1.5, 1.7], [0.7, 0.72, 0.95], [4, 0.7, 0.92]], from: "rest", keys: [{ t: 0, h: 20, look: "puck", stride: 0, p: [P.stand] }, { t: 1.9, d: 0.4, h: -30, hy: -30 }, { t: 2.3, d: 0.5, top: [0.2, 1.4, 0.35], blade: [-0.3, 2.2, 0.8] }] },
      { id: "O2", team: "orange", num: 14, path: [[0, -3.2, 8], [1.2, -2.5, 6.2], [4, -2.0, 5]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 0.6, d: 0.4, h: 160, stride: 0 }, ...push(1.4)] },
      { id: "G", team: "blue", goalie: true, num: 31, path: [[0, -0.35, 0.7], [1.3, -0.3, 0.72], [4, -0.3, 0.7]], keys: [{ t: 0, h: -15, look: "puck" }, { t: 1.45, d: 0.3, p: [P.butterfly], stride: 0, lh: [0.62, 0.9, 0.25] }] },
    ],
    puck: [{ t: 0, at: "O2.blade" }, { t: 1.4, at: "O2.blade" }, { t: 1.8, at: [0.2, 0.86, -0.1], arc: true }, { t: 2.1, at: [0.15, 0.02, -0.75], arc: true }, { t: 4, at: [0.15, 0.02, -0.75] }],
    cues: [
      { t: 0.7, to: 1.6, at: "O.feet", label: "Skates in the crease", text: "Both skates are inside the crease lines while the puck is still outside." },
      { t: 0.2, to: 1.35, at: "O2.blade", label: "Puck still outside", text: "Compare the two: player in, puck out. That's what makes it no goal.", side: "l" },
    ],
    contacts: [{ t: 1.78, at: "puck", label: "Puck crosses line" }],
    whistle: 2.1,
    zones: ["crease"],
    cam: { dir: 32, up: 20, focus: ["O", "G", { at: "O2", to: 1.2 }, "puck"] },
  },
  {
    title: "Only the stick is in the crease",
    verdict: "stoppage",
    tag: "No goal",
    call: "No goal · Stick in the crease · face-off at centre · Rule 6.4.24 D",
    why: "Orange keeps both skates out but holds the stick in the crease while the puck is outside. That's enough to wipe out the goal.",
    length: 4,
    actors: [
      { id: "O", team: "orange", num: 19, path: [[0, 1.9, 2.7], [0.8, 1.35, 1.85], [4, 1.35, 1.85]], from: "rest", keys: [
        { t: 0, h: 205, look: "puck", stride: 0 }, { t: 0.5, d: 0.5, p: [P.low], blade: { s: "world", v: [0.52, 0.02, 0.85] }, h: 218, look: "puck" }, { t: 2.0, d: 0.5, ...REST, h: 230 },
      ] },
      { id: "O2", team: "orange", num: 14, path: [[0, -3.2, 8], [1.2, -2.5, 6.2], [4, -2.0, 5]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 0.6, d: 0.4, h: 160, stride: 0 }, ...push(1.4)] },
      { id: "G", team: "blue", goalie: true, num: 31, path: [[0, -0.35, 0.75], [1.3, -0.3, 0.75], [4, -0.3, 0.72]], keys: [{ t: 0, h: -15, look: "puck", stride: 0 }, { t: 1.45, d: 0.3, p: [P.butterfly], lh: [0.62, 0.9, 0.25] }] },
    ],
    puck: [{ t: 0, at: "O2.blade" }, { t: 1.4, at: "O2.blade" }, { t: 1.8, at: [0.2, 0.86, -0.1], arc: true }, { t: 2.1, at: [0.15, 0.02, -0.75], arc: true }, { t: 4, at: [0.15, 0.02, -0.75] }],
    cues: [
      { t: 0.5, to: 1.3, at: "O.feet", label: "Skates are outside", text: "The feet look fine, so it's easy to stop checking there." },
      { t: 1.0, to: 1.8, at: "O.blade", label: "Stick is inside", text: "The blade is over the line. The rule covers a stick held in the crease too.", side: "l" },
      { t: 0.2, to: 1.0, at: "O2.blade", label: "Puck still outside", text: "The puck isn't in the crease yet, so orange can't have a stick in there.", side: "l" },
    ],
    contacts: [{ t: 1.78, at: "puck", label: "Puck crosses line" }],
    whistle: 2.1,
    zones: ["crease"],
    cam: { dir: 30, up: 24, focus: ["O", "G", { at: "O2", to: 1.2 }, "puck"] },
  },
  {
    title: "Charging the goalie in the crease",
    verdict: "penalty",
    call: "No goal · Major and game misconduct · Charging the goalie · Rule 5.5.11 K",
    why: "Orange runs into the goalie inside the crease, so the goalie can't make the save. No goal, before or after the contact.",
    length: 4.2,
    actors: [
      { id: "O", team: "orange", num: 19, path: [[0, 2.6, 6.2], [1.0, 1.35, 3.1], [1.62, 0.52, 1.16], [1.9, 0.42, 0.92], [2.6, 0.75, 1.15], [4.2, 0.85, 1.3]], keys: [
        { t: 0, h: "v", look: "G", stride: 1 }, { t: 1.2, d: 0.35, p: [P.shoulderL], stride: 0, h: 206 }, { t: 1.62, d: 0.15, e: "out", py: 0.92, sr: -4 }, { t: 2.1, d: 0.6, p: [P.stand], sy: 0, sr: 0, yaw: 0, h: 215, blade: [-0.34, 0.02, 0.98] },
      ] },
      { id: "G", team: "blue", goalie: true, num: 31, path: [[0, 0, 0.75], [1.6, 0.06, 0.78], [1.95, -0.22, 0.42], [4.2, -0.28, 0.36]], keys: [
        { t: 0, h: -10, look: "puck" }, { t: 1.6, d: 0.14, e: "out", sp: -12, pitch: 0, sr: 12, limp: 0.9, hp: -14, roll: 14 },
        { t: 1.72, d: 0.4, e: "in", p: [P.sit], onR: 1, limp: 0.6, roll: 12, lh: [0.5, 0.35, 0.2], blade: [-0.7, 0.05, 0.6], h: 5 },
      ] },
      { id: "O2", team: "orange", num: 14, path: [[0, -3.6, 6.4], [1.2, -3.1, 5.0], [4.2, -2.9, 4.2]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 0.7, d: 0.4, h: 158, stride: 0 }, ...push(1.6)] },
    ],
    puck: [{ t: 0, at: "O2.blade" }, { t: 1.6, at: "O2.blade" }, { t: 2.02, at: [-0.6, 0.4, -0.1] }, { t: 2.3, at: [-0.45, 0.02, -0.75], arc: true }, { t: 4.2, at: [-0.45, 0.02, -0.75] }],
    cues: [
      { t: 0.4, to: 1.5, at: "O.feet", label: "Still skating hard", text: "Orange keeps striding straight at the goalie and never tries to stop." },
      { t: 1.68, to: 2.6, at: "G.chest", label: "Goalie knocked over", text: "The goalie is inside the crease and is put on the floor as the shot comes.", side: "l" },
    ],
    contacts: [{ t: 1.62, at: "O.ls", label: "Shoulder into goalie" }],
    whistle: 2.1,
    zones: ["crease"],
    cam: { dir: 4, up: 20, focus: ["O", "G", { at: "puck", from: 1.8 }] },
  },
  {
    title: "Puck in first, no contact",
    verdict: "legal",
    tag: "Good goal",
    call: "Good goal · Rules 5.5.11 F and 6.4.24 D",
    why: "The rebound is already in the crease when orange follows it in, and orange never touches the goalie.",
    length: 4,
    actors: [
      { id: "O", team: "orange", num: 19, path: [[0, 2.8, 5.4], [1.2, 1.8, 2.8], [1.9, 1.35, 1.75], [2.6, 1.2, 1.35], [4, 1.3, 1.5]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 1.2, d: 0.4, h: 212, stride: 0, p: [P.low] }, { t: 1.75, d: 0.25, blade: { s: "world", v: [1.02, 0.02, 0.9] }, sy: -20 }, { t: 2.05, d: 0.2, e: "in", blade: { s: "world", v: [0.72, 0.04, 0.35] }, sy: 14 },
        { t: 2.5, d: 0.6, py: 0.97, pitch: 10, sp: 8, sy: 0, top: [0.2, 1.4, 0.35], blade: [-0.3, 2.2, 0.8] },
      ] },
      { id: "O2", team: "orange", num: 14, path: [[0, -2.6, 7.4], [1, -2.1, 6.2], [4, -1.8, 5]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 0.4, d: 0.4, h: 160, stride: 0 }, ...push(0.95)] },
      { id: "G", team: "blue", goalie: true, num: 31, path: [[0, -0.2, 0.8], [1.2, -0.25, 0.8], [4, -0.25, 0.75]], keys: [{ t: 0, h: -10, look: "puck" }, { t: 0.98, d: 0.3, p: [P.butterfly], stride: 0 }, { t: 1.9, d: 0.4, h: 25, lh: [0.7, 0.4, 0.2] }] },
    ],
    puck: [{ t: 0, at: "O2.blade" }, { t: 0.95, at: "O2.blade" }, { t: 1.32, at: [-0.15, 0.12, 1.02] }, { t: 1.75, at: [0.86, 0.02, 0.82] }, { t: 2.12, at: [0.88, 0.02, 0.76] }, { t: 2.35, at: [0.55, 0.14, -0.3] }, { t: 2.6, at: [0.4, 0.02, -0.8] }, { t: 4, at: [0.4, 0.02, -0.78] }],
    cues: [
      { t: 1.4, to: 2.05, at: "puck", label: "Puck already in", text: "The rebound is loose inside the crease before orange gets there.", side: "l" },
      { t: 1.9, to: 2.8, at: "O.lf", label: "Clear of the goalie", text: "Orange reaches in with the stick and leaves the goalie room to move." },
    ],
    contacts: [{ t: 2.12, at: "puck", label: "Stick on puck" }],
    zones: ["crease"],
    cam: { dir: -4, up: 24, focus: ["O", "G", { at: "O2", to: 0.6 }, "puck"] },
  },
];

const TOP: readonly [number, number, number] = [0.25, 1.125, -0.4];
export const onNet: Variations = [
  {
    title: "Stuck there too long",
    verdict: "stoppage",
    call: "Whistle, face-off at centre · over 3 seconds · Rule 5.5.9 C",
    why: "Nobody gets the puck off the net within three seconds, so stop play. Orange was attacking and put it there, so the face-off goes to centre.",
    length: 5.8,
    actors: [
      { id: "O", team: "orange", num: 19, path: [[0, 3.4, 5.2], [1.5, 2.6, 3.0], [3, 1.9, 1.6], [5.8, 1.6, 1.2]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.6, d: 0.6, h: -130, stride: 0.2 }] },
      { id: "B", team: "blue", num: 5, path: [[0, 1.4, 3.2], [1.5, 1.6, 1.6], [3, 1.3, 0.6], [5.8, 1.25, 0.5]], keys: [{ t: 0, h: 180, look: "puck", stride: 0 }, { t: 1.6, d: 0.6, h: -105 }, { t: 2.6, d: 0.6, top: [0.1, 1.15, 0.4], blade: { s: "world", v: [0.72, 1.32, -0.2] }, py: 0.97, pitch: 12, sp: 10, h: -140 }, { t: 3.2, d: 0.4, blade: { s: "world", v: [0.62, 1.3, -0.05] } }, { t: 3.7, d: 0.4, blade: { s: "world", v: [0.72, 1.3, -0.25] } }] },
      { id: "O2", team: "orange", num: 14, path: [[0, -1.4, 7.6], [0.5, -1.2, 7], [5.8, -0.8, 4.4]], keys: [{ t: 0, h: 170, look: "puck", stride: 0 }, ...push(0.5)] },
      { id: "G", team: "blue", goalie: true, num: 31, path: [[0, -0.2, 0.9], [5.8, -0.35, 0.85]], keys: [{ t: 0, h: 0, look: "puck", stride: 0 }, { t: 0.7, d: 0.3, p: [P.butterfly] }, { t: 1.5, d: 0.5, py: 0.82, hang: 0, lf: [0.32, 0, 0.02], rf: [-0.32, 0, 0.02] }, { t: 2.2, d: 0.6, h: -50 }] },
    ],
    puck: [{ t: 0, at: "O2.blade" }, { t: 0.5, at: "O2.blade" }, { t: 1.15, at: [0.0, 1.125, -0.35], arc: true }, { t: 1.35, at: [-0.1, 1.125, -0.5] }, { t: 5.8, at: [-0.1, 1.125, -0.5] }],
    cues: [
      { t: 1.25, to: 2.2, at: "puck", label: "Start counting", text: "The puck settles on the net. Start your three-second count.", side: "l" },
      { t: 2.8, to: 4.1, at: "B.blade", label: "Can't reach it", text: "Players are trying, but the puck hasn't come off." },
    ],
    contacts: [{ t: 1.16, at: "puck", label: "Lands on net" }],
    timer: { t: 1.2, to: 4.4, limit: 3, label: "On the net" },
    whistle: 4.35,
    cam: { dir: 30, up: 22, focus: ["O", "B", "G", "puck"] },
  },
  {
    title: "Wedged in the side netting",
    verdict: "stoppage",
    call: "Whistle, face-off at centre · Puck stuck in the outside netting · Rules 5.5.9 B and 5.5.1 F",
    why: "The puck is jammed in the outside of the net and can't be played, so don't wait for a count. Orange was attacking and put it there, so the face-off is at centre.",
    length: 4.4,
    actors: [
      { id: "O", team: "orange", num: 19, path: [[0, 5.6, 5.2], [1.0, 4.5, 3.2], [2.2, 3.7, 2.4], [4.4, 3.5, 2.2]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 0.6, d: 0.4, h: 228, stride: 0 }, ...push(1.15)] },
      { id: "B", team: "blue", num: 5, path: [[0, 2.8, 4.6], [1.2, 2.2, 2.4], [2.0, 1.95, 0.9], [4.4, 1.9, 0.75]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.4, d: 0.5, h: 215, stride: 0 }, { t: 1.9, d: 0.4, p: [P.low], blade: { s: "world", v: [1.12, 0.12, -0.2] } }, { t: 2.4, d: 0.25, blade: { s: "world", v: [1.18, 0.12, 0.05] } }, { t: 2.7, d: 0.25, blade: { s: "world", v: [1.12, 0.12, -0.22] } }, { t: 3.2, d: 0.5, ...REST }] },
      { id: "G", team: "blue", goalie: true, num: 31, path: [[0, 0.1, 0.8], [1.0, 0.25, 0.65], [4.4, 0.25, 0.65]], keys: [{ t: 0, h: 40, look: "puck", stride: 0 }, { t: 1.0, d: 0.4, p: [P.butterfly], h: 35 }] },
    ],
    puck: [{ t: 0, at: "O.blade" }, { t: 1.15, at: "O.blade" }, { t: 1.5, at: [1.0, 0.2, -0.38] }, { t: 4.4, at: [1.0, 0.18, -0.38] }],
    cues: [
      { t: 1.5, to: 2.3, at: "puck", label: "Stuck in the mesh", text: "The puck hits the outside of the net and stays there." },
      { t: 2.3, to: 3.4, at: "B.blade", label: "Won't come out", text: "Blue tries to dig it free and can't. Blow it as soon as it's clearly unplayable." },
    ],
    contacts: [{ t: 1.5, at: "puck", label: "Lodged here" }],
    whistle: 2.9,
    cam: { dir: 122, up: 24, focus: [{ at: "O", to: 1.3 }, "B", "G", "puck"], near: 4 },
  },
  {
    title: "Goalie drops it on the net on purpose",
    verdict: "penalty",
    call: "Minor penalty · Goalie delaying play · Rule 6.4.7 E",
    why: "The orange goalie has the puck and places it on the netting to force a whistle. That's a minor.",
    length: 4.4,
    actors: [
      { id: "O", team: "orange", goalie: true, num: 30, path: [[0, 0.1, 0.8], [1.4, 0.15, 0.7], [2, 0.3, 0.55], [4.4, 0.3, 0.6]], keys: [
        { t: 0, h: 0, look: "puck", stride: 0 }, { t: 0.7, d: 0.4, lh: [0.42, 1.15, 0.42] }, { t: 1.12, d: 0.3, lh: [0.3, 0.95, 0.4], palmL: [-0.5, 0.6, 0.4] },
        { t: 1.5, d: 0.5, h: 55, look: TOP, py: 0.92, pitch: 16 }, { t: 1.7, d: 0.55, lh: { s: "world", v: [0.42, 1.3, -0.22] }, palmL: [0, -1, 0], sr: 6 }, { t: 2.6, d: 0.5, lh: [0.46, 0.72, 0.36], palmL: [0, 0, 1], h: 10 },
      ] },
      { id: "B", team: "blue", num: 11, path: [[0, -1.6, 7.4], [1, -1.2, 6], [2.4, -0.9, 3.2], [4.4, -1.0, 2.9]], keys: [{ t: 0, h: 172, look: "puck" }, ...push(0.75), { t: 2.2, d: 0.5, stride: 0 }] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 0.75, at: "B.blade" }, { t: 1.12, at: "O.lh" }, { t: 2.28, at: "O.lh" }, { t: 2.42, at: [0.42, 1.125, -0.26], arc: true }, { t: 4.4, at: [0.42, 1.125, -0.26] }],
    cues: [
      { t: 1.15, to: 1.75, at: "O.lh", label: "Goalie has control", text: "The save is made and the goalie has the puck in the glove." },
      { t: 1.8, to: 2.8, at: "O.lh", label: "Reaches back to net", text: "The goalie turns and sets it down on the netting. It didn't bounce there." },
    ],
    contacts: [{ t: 2.4, at: "puck", label: "Placed on net" }],
    whistle: 2.7,
    cam: { dir: 48, up: 22, focus: ["O", { at: "B", to: 0.5 }, "puck", [0, 1.1, -0.6]], near: 4.4 },
  },
  {
    title: "Knocked down in time",
    verdict: "legal",
    call: "Play on · under 3 seconds · Rule 5.5.9 C",
    why: "Either team may play the puck off the net. Orange gets to it inside three seconds.",
    length: 4.4,
    actors: [
      { id: "O", team: "orange", num: 19, path: [[0, 3.6, 4.6], [1.2, 2.3, 1.8], [2.0, 1.5, 0.35], [4.4, 1.45, 0.45]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 1.4, d: 0.5, h: -118, stride: 0 }, { t: 1.8, d: 0.45, py: 0.98, pitch: 14, sp: 10, top: [0.1, 1.2, 0.4], blade: { s: "world", v: [0.42, 1.2, -0.5] }, toe: [0, 0, 1] },
        { t: 2.35, d: 0.25, blade: { s: "world", v: [0.3, 1.0, 0.25] } }, { t: 2.7, d: 0.4, blade: [-0.2, 0.02, 1.0], top: [0.14, 0.92, 0.3], py: 0.88, pitch: 24, sp: 22 },
      ] },
      { id: "O2", team: "orange", num: 14, path: [[0, -1.4, 7.6], [0.5, -1.2, 7], [4.4, -0.8, 5]], keys: [{ t: 0, h: 170, look: "puck", stride: 0 }, ...push(0.5)] },
      { id: "G", team: "blue", goalie: true, num: 31, path: [[0, -0.2, 0.9], [4.4, -0.35, 0.85]], keys: [{ t: 0, h: 0, look: "puck", stride: 0 }, { t: 0.7, d: 0.3, p: [P.butterfly] }, { t: 1.5, d: 0.5, py: 0.82, hang: 0, lf: [0.32, 0, 0.02], rf: [-0.32, 0, 0.02], h: 60 }] },
    ],
    puck: [{ t: 0, at: "O2.blade" }, { t: 0.5, at: "O2.blade" }, { t: 1.15, at: [0.15, 1.125, -0.25], arc: true }, { t: 1.35, at: TOP }, { t: 2.45, at: TOP }, { t: 2.6, at: [0.38, 1.12, 0.05] }, { t: 2.95, at: [0.6, 0.02, 0.8], arc: true }, { t: 3.3, at: "O.blade" }, { t: 4.4, at: "O.blade" }],
    cues: [
      { t: 1.25, to: 1.95, at: "puck", label: "Start counting", text: "The moment the puck settles on the net, start a three-second count in your head.", side: "l" },
      { t: 2.0, to: 2.7, at: "O.blade", label: "Knocked down by stick", text: "Orange reaches up and knocks it down before three seconds is up." },
    ],
    contacts: [{ t: 2.46, at: "puck", label: "Stick on puck" }],
    timer: { t: 1.2, to: 2.45, limit: 3, label: "On the net" },
    cam: { dir: 40, up: 22, focus: ["O", "G", "puck", [0, 1, -0.6]] },
  },
];
