import { P, REST } from "../poses.ts";
import type { Prop, Variations } from "../types.ts";
import { tripped } from "./game.ts";

/** Blue's stick, dropped at time t and sliding to a stop at (x, z). dir is 1 up the floor, -1 towards the goal. */
const looseStick = (t: number, x: number, z: number, dir = 1): Prop => ({ kind: "stick", team: "blue", from: t, keys: [{ t, at: [x + 0.3, 0.45, z - 0.9 * dir], rot: [0, 60, 15] }, { t: t + 0.3, at: [x, 0.02, z], rot: [0, 90, 0], arc: true }, { t: t + 0.8, at: [x - 0.15, 0.02, z + 0.4 * dir], rot: [0, 112, 0] }] });

export const tripping: Variations = [
  {
    title: "Stick in the skates from behind",
    verdict: "penalty",
    call: "Minor penalty · Tripping · Rule 6.4.33 A",
    why: "Orange is beaten and reaches in with the stick. It gets blue's skates and no puck, and blue goes down.",
    length: 4.2,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, 0, 2.2], [1.0, 0, 5.9], [1.5, 0, 7.9], [2.1, 0, 9.6], [2.7, 0, 10.1], [4.2, 0, 10.15]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.35, d: 0.1, h: 0 }, ...tripped(1.5)], stick: { until: 1.75 } },
      { id: "O", team: "orange", num: 21, path: [[0, 1.8, 0.8], [1.0, 1.0, 4.8], [1.5, 0.78, 6.85], [2.2, 1.2, 8.1], [3.2, 2.0, 8.6], [4.2, 2.2, 8.7]], keys: [
        { t: 0, h: "v", look: "B", stride: 1 }, { t: 1.08, d: 0.4, e: "in", p: [P.reach], h: 0, onR: 0, rh: [-0.45, 0.8, 0.1], blade: [-0.76, 0.05, 1.02], top: [0.02, 0.62, 0.5], sy: -14 },
        { t: 1.8, d: 0.5, ...REST, look: "B" },
      ] },
    ],
    props: [looseStick(1.75, -0.7, 10.9)],
    puck: [{ t: 0, at: "B.blade" }, { t: 1.55, at: "B.blade" }, { t: 2.8, at: [-0.7, 0.02, 13.4] }, { t: 4.2, at: [-0.9, 0.02, 14.2] }],
    cues: [
      { t: 0.35, to: 1.1, at: "O.chest", label: "Beaten, chasing", text: "Orange is behind the play. That's when a lazy stick comes out, so watch it, not the puck." },
      { t: 1.15, to: 1.9, at: "O.blade", label: "Stick goes to the skates", text: "The blade is at blue's feet and nowhere near the puck.", side: "l" },
      { t: 2.0, to: 3.2, at: "B.feet", label: "Feet stop, body doesn't", text: "The skates are taken away and blue pitches straight forwards." },
    ],
    contacts: [{ t: 1.5, at: "O.blade", label: "Stick on skates" }],
    arm: 1.9,
    cam: { dir: -62, up: 14, focus: ["B", { at: "O", to: 3 }] },
  },
  {
    title: "Leg left out",
    verdict: "penalty",
    call: "Minor penalty · Tripping · Rule 6.4.33 A",
    why: "It doesn't have to be the stick. A knee, foot, arm, hand or elbow that brings a player down is tripping too.",
    length: 4.2,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, -0.2, 2.0], [1.0, -0.05, 5.5], [1.5, 0, 7.4], [2.1, 0, 9.1], [2.7, 0, 9.6], [4.2, 0, 9.65]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 0.8, d: 0.35, blade: [-0.6, 0.02, 0.75] }, { t: 1.35, d: 0.1, h: 0 }, ...tripped(1.5)], stick: { until: 1.75 } },
      { id: "O", team: "orange", num: 21, path: [[0, 0.7, 10.4], [1.0, 0.95, 8.5], [1.5, 0.98, 7.75], [2.3, 1.05, 7.6], [4.2, 1.3, 7.9]], keys: [
        { t: 0, h: 180, look: "B", stride: 0 }, { t: 1.12, d: 0.34, e: "in", px: 0.14, py: 0.76, roll: -10, sr: 12, pitch: 18, lf: [0.88, 0.1, 0.24], rf: [-0.2, 0, -0.04], blade: [-0.55, 0.02, 0.85], lfy: 30 },
        { t: 1.9, d: 0.5, ...REST, look: "B" }, { t: 2.3, d: 0.6, h: 70 },
      ] },
    ],
    props: [looseStick(1.75, -0.8, 10.4)],
    puck: [{ t: 0, at: "B.blade" }, { t: 1.55, at: "B.blade" }, { t: 2.8, at: [-0.9, 0.02, 13.0] }, { t: 4.2, at: [-1.1, 0.02, 13.8] }],
    cues: [
      { t: 0.5, to: 1.15, at: "puck", label: "Blue goes round", text: "Blue pulls the puck wide and is about to get past." },
      { t: 1.2, to: 2.0, at: "O.lk", label: "Leg sticks out", text: "Orange's body stays put but the leg comes across into blue's path." },
      { t: 2.05, to: 3.2, at: "B.feet", label: "Brought down", text: "Blue falls because of the leg, not by losing an edge." },
    ],
    contacts: [{ t: 1.5, at: "O.lf", label: "Leg on skates" }],
    arm: 1.9,
    cam: { dir: -34, up: 15, focus: ["B", { at: "O", to: 3 }] },
  },
  {
    title: "Diving sweep that misses the puck",
    verdict: "penalty",
    call: "Penalty shot · Tripped from behind on a breakaway · Rules 6.4.33 A and 6.4.35 H",
    why: "Blue is past centre with only the goalie to beat when orange takes the skates from behind. That's more than a minor: blue gets a penalty shot.",
    length: 4.6,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, 0.4, 14.0], [1.0, 0.5, 10.4], [1.5, 0.5, 8.6], [2.1, 0.5, 6.9], [2.7, 0.5, 6.4], [4.6, 0.5, 6.35]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.35, d: 0.1, h: 180 }, ...tripped(1.5)], stick: { until: 1.75 } },
      { id: "O", team: "orange", num: 21, path: [[0, -2.2, 14.4], [0.9, -1.2, 11.7], [1.5, -0.6, 10.2], [2.1, -0.3, 9.5], [2.7, -0.2, 9.3], [4.6, -0.2, 9.3]], keys: [
        { t: 0, h: "v", look: "B", stride: 1 }, { t: 0.95, d: 0.45, e: "in", p: [P.prone], stride: 0, limp: 0.2, onL: 1, top: [0.05, 0.12, 0.85], blade: [-0.75, 0.04, 1.75], h: 148 },
        { t: 1.34, d: 0.2, e: "in", blade: [0.05, 0.04, 1.98] }, { t: 1.6, d: 0.3, e: "out", blade: [0.6, 0.04, 1.85] }, { t: 2.8, d: 0.7, p: [P.handsAndKnees], onL: 1, onR: 0, top: [0.3, 0.12, 0.5], blade: [0.5, 0.02, 1.65] },
      ] },
      { id: "G", team: "orange", goalie: true, num: 30, path: [[0, 0.3, 0.9], [1.6, 0.6, 1.0], [2.8, 1.05, 1.75], [4.6, 1.05, 1.75]], keys: [{ t: 0, h: 5, look: "puck", stride: 0 }, { t: 2.35, d: 0.4, p: [P.butterfly] }, { t: 2.65, d: 0.3, lh: [0.12, 0.09, 0.64], palmL: [0, -1, 0], sp: 38, pitch: 27 }] },
    ],
    props: [looseStick(1.75, 0.9, 5.7, -1)],
    puck: [{ t: 0, at: "B.blade" }, { t: 1.55, at: "B.blade" }, { t: 2.9, at: [1.17, 0.02, 2.4] }, { t: 4.6, at: [1.17, 0.02, 2.38] }],
    cues: [
      { t: 0.3, to: 1.05, at: "B.chest", label: "Only the goalie left", text: "Blue has the puck over the centre line and nobody but the goalie to beat. Notice this before the foul happens." },
      { t: 1.05, to: 1.5, at: "O.blade", label: "Stick sweeps the feet", text: "Follow the blade along the floor. It goes through the skates and the puck never changes direction.", side: "l" },
      { t: 2.95, to: 4.0, at: "puck", label: "Now blow it", text: "Blue's side has lost the puck to the goalie. Whistle, then signal the penalty shot: arms crossed above your head, fists closed." },
    ],
    contacts: [{ t: 1.5, at: "O.blade", label: "Stick on skates" }],
    arm: 1.9,
    whistle: 3.15,
    cam: { dir: -70, up: 18, focus: ["B", { at: "O", to: 2.8 }, { at: "G", from: 2.6 }] },
  },
  {
    title: "Hook-check wins the puck first",
    verdict: "legal",
    call: "Play on · Rule 6.4.33 A note",
    why: "Orange clearly plays the puck, gets it and keeps it. Blue then falls over the stick, and that isn't a penalty.",
    length: 4.4,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, -0.1, 2.4], [1.0, 0, 5.7], [1.45, 0, 7.2], [1.7, 0, 8.05], [2.3, 0, 9.5], [2.9, 0, 9.9], [4.4, 0, 9.95]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.4, d: 0.1, h: 0 }, ...tripped(1.7)], stick: { until: 1.95 } },
      { id: "O", team: "orange", num: 21, path: [[0, 1.7, 12.0], [1.0, 1.15, 9.7], [1.45, 1.0, 8.95], [2.1, 1.05, 8.3], [3.0, 1.4, 6.4], [4.4, 1.6, 3.2]], keys: [
        { t: 0, h: 180, look: "puck" }, { t: 1.0, d: 0.42, e: "in", p: [P.oneKnee], stride: 0, onR: 0, rh: [-0.42, 0.62, 0.1], sp: 34, sy: 24, blade: [1.28, 0.02, 0.74], top: [0.4, 0.34, 0.5], look: "puck" },
        { t: 1.58, d: 0.42, blade: [0.3, 0.02, 1.15], top: [0.2, 0.5, 0.45], sy: 6 }, { t: 2.0, d: 0.5, ...REST }, { t: 2.5, d: 0.5, h: "v", stride: 1 },
      ] },
    ],
    props: [looseStick(1.95, -0.7, 10.7)],
    puck: [{ t: 0, at: "B.blade" }, { t: 1.38, at: "B.blade" }, { t: 1.46, at: "O.blade" }, { t: 4.4, at: "O.blade" }],
    cues: [
      { t: 0.95, to: 1.6, at: "O.blade", label: "Going for the puck", text: "The stick is flat on the floor and aimed at the puck, not the feet.", side: "l" },
      { t: 1.75, to: 2.5, at: "B.feet", label: "Falls after", text: "Blue only trips once the puck is already gone.", side: "l" },
      { t: 2.3, to: 3.6, at: "puck", label: "Orange keeps it", text: "This is the test. If orange doesn't come away with the puck, call the trip." },
    ],
    contacts: [{ t: 1.44, at: "O.blade", label: "Puck first" }, { t: 1.72, at: "B.feet", label: "Then the trip" }],
    cam: { dir: -36, up: 17, focus: ["O", { at: "B", to: 3.4 }] },
  },
];

export const hooking: Variations = [
  {
    title: "Stick round the waist",
    verdict: "penalty",
    call: "Minor penalty · Hooking · Rule 6.4.23 A",
    why: "Orange can't keep up, so the blade goes round blue's waist and pulls. Blue slows down and loses the puck.",
    length: 4.2,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, 0, 1.6], [1.0, 0, 5.4], [1.35, 0, 6.6], [1.9, 0, 7.8], [2.4, 0, 8.7], [3.2, 0.1, 10.3], [4.2, 0.3, 12.2]], keys: [
        { t: 0, h: 0, look: "puck", stride: 1 }, { t: 1.36, d: 0.3, e: "out", pitch: 6, sp: 2, pz: -0.16, hp: -8, stride: 0.5, yaw: -8, blade: [-0.3, 0.05, 1.1] }, { t: 1.8, d: 0.25, pitch: 14, sp: 8 }, { t: 2.05, d: 0.25, pitch: 5, sp: 0 }, { t: 2.4, d: 0.5, ...REST, stride: 0.6 },
      ] },
      { id: "O", team: "orange", num: 21, path: [[0, 0.8, 0.0], [1.0, 0.42, 4.15], [1.35, 0.34, 5.42], [1.9, 0.34, 6.6], [2.4, 0.36, 7.4], [3.2, 0.7, 8.2], [4.2, 1.0, 8.6]], keys: [
        { t: 0, h: 0, look: "B", stride: 1 }, { t: 0.98, d: 0.34, e: "in", blade: [-0.58, 0.98, 1.08], top: [0.02, 0.98, 0.32], toe: [1, 0.05, 0], grip: 0.4, stride: 0.5 },
        { t: 1.38, d: 0.3, pitch: 4, sp: 8, pz: -0.2, stride: 0, blade: [-0.57, 0.98, 1.06], top: [0.1, 1.0, 0.26] }, { t: 2.35, d: 0.5, ...REST },
      ] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 1.6, at: "B.blade" }, { t: 2.8, at: [-0.7, 0.02, 11.8] }, { t: 4.2, at: [-0.8, 0.02, 13.4] }],
    cues: [
      { t: 0.95, to: 1.6, at: "O.shaft", label: "Stick comes up level", text: "The stick lifts off the floor to waist height. There's no puck up there." },
      { t: 1.45, to: 2.35, at: "B.chest", label: "Pulled upright", text: "Blue straightens up and slows down while still trying to skate." },
      { t: 1.75, to: 2.8, at: "puck", label: "Puck gets away", text: "The hook cost blue the puck. That's impeding their progress.", side: "l" },
    ],
    contacts: [{ t: 1.34, at: "O.blade", label: "Blade on waist" }],
    arm: 1.8,
    cam: { dir: -72, up: 14, focus: ["B", "O"] },
  },
  {
    title: "Hook on the arms as they shoot",
    verdict: "penalty",
    call: "Minor penalty · Hooking · Rule 6.4.23 A",
    why: "Orange pulls blue's arm back just as the shot is coming. A second orange player is still in front, so it's a minor. With only the goalie to beat it would be a penalty shot (Rule 6.4.35 H).",
    length: 4.2,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, 0.6, 12.2], [1.0, 0.5, 8.6], [1.5, 0.45, 7.3], [2.2, 0.4, 6.2], [3.0, 0.4, 5.4], [4.2, 0.5, 4.8]], keys: [
        { t: 0, h: 180, look: "puck" }, { t: 1.0, d: 0.35, p: [P.pushLoad], stride: 0, look: [0, 0.6, 0] }, { t: 1.52, d: 0.2, e: "out", onR: 0, rh: [-0.55, 0.86, -0.12], curlR: 0.2, sy: -34, sr: 8, sp: 12, pitch: 14 },
        { t: 2.1, d: 0.6, ...REST, look: "O" },
      ] },
      { id: "O", team: "orange", num: 21, path: [[0, 2.6, 13.6], [1.0, 1.75, 9.6], [1.5, 1.5, 8.1], [2.2, 1.55, 7.2], [3.0, 1.8, 6.6], [4.2, 2.0, 6.2]], keys: [
        { t: 0, h: 180, look: "B", stride: 1 }, { t: 1.12, d: 0.36, e: "in", sy: 20, blade: [0.72, 0.92, 1.1], top: [0.02, 0.98, 0.34], toe: [0.5, -0.8, 0], stride: 0 },
        { t: 1.52, d: 0.26, e: "out", blade: [0.55, 0.84, 0.78], pitch: 8, pz: -0.16, sp: 10 }, { t: 1.95, d: 0.5, ...REST },
      ] },
      { id: "O2", team: "orange", num: 3, path: [[0, -1.2, 5.0], [1.5, -1.0, 4.2], [2.6, -0.5, 3.4], [3.2, -0.5, 3.4], [4.2, -1.3, 4.4]], keys: [{ t: 0, h: 8, look: "puck", stride: 0, p: [P.low] }, { t: 2.2, d: 0.5, h: 30 }, { t: 3.3, d: 0.5, ...REST, h: -30 }] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 1.55, at: "B.blade" }, { t: 2.7, at: [0.3, 0.02, 4.1] }, { t: 3.05, at: "O2.blade" }, { t: 4.2, at: "O2.blade" }],
    cues: [
      { t: 0.95, to: 1.5, at: "B.blade", label: "About to shoot", text: "The puck is back and blue is loading up. Look at the hands now." },
      { t: 1.55, to: 2.3, at: "B.rh", label: "Hand pulled off", text: "Blue's lower hand is dragged off the stick. Players don't let go mid-shot by themselves." },
      { t: 2.1, to: 3.2, at: "puck", label: "Shot fizzles", text: "The puck just dribbles away. A weak shot from a good position is a clue." },
    ],
    contacts: [{ t: 1.5, at: "O.blade", label: "Hook on arm" }],
    arm: 1.95,
    whistle: 3.3,
    cam: { dir: 152, up: 16, focus: ["B", "O", { at: "puck", from: 1.9, to: 3.2 }, { at: "O2", from: 0.6 }] },
  },
  {
    title: "One-handed tug on the arm",
    verdict: "penalty",
    call: "Minor penalty · Hooking · Rule 6.4.23 A",
    why: "Both are racing to a loose puck. Orange is losing, so the stick hooks blue's arm and turns them off it.",
    length: 4.2,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, 0, 3.0], [1.0, 0, 6.4], [1.4, 0, 7.8], [2.0, 0.15, 9.1], [2.6, 0.35, 10.0], [4.2, 0.8, 12.0]], keys: [
        { t: 0, h: 0, look: "puck", stride: 1 }, { t: 1.44, d: 0.26, e: "out", onR: 0, rh: [-0.55, 1.0, -0.22], curlR: 0.2, palmR: [0, -1, 0], sy: -32, yaw: -12, sp: 6, pitch: 8, sr: 6, stride: 0.3 }, { t: 2.2, d: 0.5, ...REST, stride: 0.6 },
      ] },
      { id: "O", team: "orange", num: 21, path: [[0, -1.5, 1.7], [1.0, -1.0, 5.1], [1.4, -0.85, 6.55], [2.0, -0.85, 8.0], [2.6, -1.05, 9.5], [4.2, -1.2, 13.0]], keys: [
        { t: 0, h: 0, look: "B", stride: 1 }, { t: 1.02, d: 0.36, e: "in", onR: 0, rh: [-0.5, 0.85, 0.05], blade: [0.6, 1.1, 1.3], top: [0.06, 1.12, 0.42], toe: [1, 0, 0], stride: 0.5, sy: -8 },
        { t: 1.44, d: 0.3, e: "out", blade: [0.5, 1.06, 1.04], top: [0.1, 1.05, 0.2], pitch: 14, sp: 8 }, { t: 2.0, d: 0.5, ...REST, look: "puck", stride: 1 },
      ] },
    ],
    puck: [{ t: 0, at: [-0.4, 0.02, 9.6] }, { t: 2.9, at: "O.blade" }, { t: 4.2, at: "O.blade" }],
    cues: [
      { t: 0.3, to: 1.05, at: "B.chest", label: "Blue is ahead", text: "Nobody has the puck yet and blue is going to win the race." },
      { t: 1.1, to: 1.9, at: "O.blade", label: "Blade round the arm", text: "The stick is up at chest height with one hand on it. It can't be playing the puck." },
      { t: 1.6, to: 2.5, at: "B.chest", label: "Turned sideways", text: "The shoulder is dragged back and blue loses speed. That's the clue if you didn't see the hook." },
    ],
    contacts: [{ t: 1.42, at: "O.blade", label: "Hook on arm" }],
    arm: 1.9,
    whistle: 3.1,
    cam: { dir: -58, up: 15, focus: ["B", "O"] },
  },
  {
    title: "Stick on stick only",
    verdict: "legal",
    call: "Play on · Rule 6.4.23 note",
    why: "Orange turns their stick down over blue's stick. It never touches the body, so it's neither hooking nor holding.",
    length: 4.4,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, 0, 2.0], [1.0, 0, 5.0], [1.5, 0, 6.5], [2.3, -0.1, 8.5], [3.2, 0.0, 10.2], [4.4, 0.6, 12.0]], keys: [
        { t: 0, h: 0, look: "puck" }, { t: 1.5, d: 0.25, blade: [-0.42, 0.02, 0.72], sp: 30, sy: -12, stride: 0.3 }, { t: 2.2, d: 0.5, ...REST, look: "puck" },
      ] },
      { id: "O", team: "orange", num: 21, shoots: "L", path: [[0, -2.0, 1.6], [1.0, -1.35, 4.7], [1.5, -1.2, 6.3], [2.3, -1.15, 8.7], [3.2, -1.7, 11.2], [4.4, -2.2, 14.2]], keys: [
        { t: 0, h: 0, look: "puck", stride: 1 }, { t: 1.0, d: 0.28, blade: [0.8, 0.5, 0.98], toe: [0.5, -0.8, 0.2], stride: 0.4 }, { t: 1.3, d: 0.18, e: "in", blade: [0.84, 0.13, 0.98], pitch: 30, sp: 26 },
        { t: 1.75, d: 0.35, blade: [0.6, 0.02, 1.0], toe: [0, 1, 0.2] }, { t: 2.4, d: 0.5, blade: [0.34, 0.02, 1.0], pitch: 22, sp: 20, stride: 1 },
      ] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 1.48, at: "B.blade" }, { t: 2.3, at: "O.blade" }, { t: 4.4, at: "O.blade" }],
    cues: [
      { t: 1.0, to: 1.45, at: "O.blade", label: "Over the stick", text: "The blade comes down across blue's shaft, below the hands." },
      { t: 1.55, to: 2.4, at: "B.chest", label: "Body not touched", text: "Blue isn't pulled or turned. Only the stick stops." },
      { t: 2.35, to: 3.6, at: "puck", label: "Clean steal", text: "If that blade slides up to the gloves or body, it becomes a penalty.", side: "l" },
    ],
    contacts: [{ t: 1.48, at: "O.blade", label: "Stick on stick" }],
    cam: { dir: -20, up: 17, focus: ["B", "O"] },
  },
];

/** Two-handed swings. */
const SWING_UP = { blade: [-0.72, 1.72, 0.12], top: [-0.05, 1.22, 0.36], grip: 0.3, toe: [0.3, 0.8, 0.5], sy: -34, sp: 8, pitch: 12, stride: 0 } as const;

export const slashing: Variations = [
  {
    title: "Chop on the hands",
    verdict: "penalty",
    call: "Minor penalty · Slashing · Rule 6.4.30 A",
    why: "Orange swings down on blue's gloves instead of the puck. If blue is hurt, it's a major and game misconduct.",
    length: 4,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, 0, 3.6], [1.0, 0, 6.2], [1.5, 0, 7.2], [2.2, -0.1, 7.9], [4, -0.2, 8.1]], keys: [
        { t: 0, h: 0, look: "puck" }, { t: 1.52, d: 0.18, e: "out", onL: 0, onR: 0, lh: [0.16, 0.98, 0.3], rh: [-0.14, 0.94, 0.3], palmL: [0, 0, -1], palmR: [0, 0, -1], curlL: 0.7, curlR: 0.8, sp: 34, pitch: 24, stride: 0 },
        { t: 1.8, d: 0.4, rh: [-0.04, 0.9, 0.28], lh: [0.06, 0.94, 0.3], sp: 44, pitch: 28, hp: 16, sy: 10 },
      ], stick: { until: 1.54 } },
      { id: "O", team: "orange", num: 21, path: [[0, 0.9, 11.6], [1.0, 0.5, 9.4], [1.5, 0.4, 8.66], [2.2, 0.6, 8.7], [4, 1.2, 9.3]], keys: [
        { t: 0, h: 180, look: "B", stride: 0 }, { t: 0.85, d: 0.36, ...SWING_UP }, { t: 1.3, d: 0.2, e: "in", blade: [0.4, 0.98, 0.98], top: [0.12, 1.0, 0.36], grip: 0.3, toe: [0.4, -0.6, 0.5], sy: 12, sp: 28, pitch: 26 },
        { t: 1.7, d: 0.5, ...REST, look: "B" },
      ] },
    ],
    props: [looseStick(1.54, -0.6, 8.4)],
    puck: [{ t: 0, at: "B.blade" }, { t: 1.5, at: "B.blade" }, { t: 2.6, at: [-1.6, 0.02, 9.6] }, { t: 4, at: [-1.9, 0.02, 10.1] }],
    cues: [
      { t: 0.95, to: 1.42, at: "O.blade", label: "Stick goes up", text: "A poke at the puck starts low. This one starts above the shoulders." },
      { t: 1.55, to: 2.2, at: [-0.85, 0.05, 8.1], label: "Stick drops", text: "Blue's stick falls straight out of the hands.", side: "l" },
      { t: 1.85, to: 3.2, at: "B.rh", label: "Hands pulled in", text: "Blue tucks the glove in to protect it. Check for an injury before the restart." },
    ],
    contacts: [{ t: 1.5, at: "O.blade", label: "Stick on gloves" }],
    arm: 1.9,
    cam: { dir: -66, up: 14, focus: ["B", "O"] },
  },
  {
    title: "Wild swing that misses",
    verdict: "penalty",
    call: "Minor penalty · Slashing · Rule 6.4.30 note",
    why: "Contact isn't needed. Swinging the stick at a player is slashing even if it misses or they're out of range.",
    length: 4,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, 0, 3.6], [1.0, 0, 6.2], [1.5, 0, 6.9], [2.2, -0.5, 7.1], [4, -1.0, 7.5]], keys: [
        { t: 0, h: 0, look: "puck" }, { t: 1.12, d: 0.28, e: "out", pz: -0.3, pitch: -8, sp: -4, stride: 0, look: "O", blade: [-0.6, 0.1, 0.7], top: [-0.04, 0.98, 0.18], lf: [0.2, 0, 0.18], rf: [-0.2, 0, 0.1] }, { t: 1.9, d: 0.6, ...REST },
      ] },
      { id: "O", team: "orange", num: 21, path: [[0, 0.8, 11.3], [1.0, 0.25, 9.3], [1.4, 0.15, 8.65], [2.2, 0.35, 8.7], [4, 0.9, 9.2]], keys: [
        { t: 0, h: 180, look: "B", stride: 0 }, { t: 0.75, d: 0.36, ...SWING_UP, blade: [-1.0, 1.45, -0.05] }, { t: 1.2, d: 0.2, e: "in", blade: [0.05, 1.02, 1.28], top: [0.05, 1.0, 0.42], grip: 0.3, toe: [1, 0.2, 0], sy: 4, sp: 22, pitch: 22 },
        { t: 1.4, d: 0.22, e: "out", blade: [1.05, 1.15, 0.5], top: [0.3, 1.02, 0.36], sy: 42, sp: 16, toe: [0.6, 0.4, -0.6] }, { t: 1.9, d: 0.6, ...REST, look: "B" },
      ] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 1.15, at: "B.blade" }, { t: 1.9, at: [-0.6, 0.02, 7.7] }, { t: 2.8, at: "B.blade" }, { t: 4, at: "B.blade" }],
    cues: [
      { t: 0.85, to: 1.35, at: "O.blade", label: "Big swing", text: "Two hands, waist to shoulder height. Nobody plays a puck like that." },
      { t: 1.45, to: 2.3, at: "B.chest", label: "Has to jump back", text: "Blue only avoids it by leaning out of the way.", side: "l" },
      { t: 1.75, to: 2.8, at: "puck", label: "Puck on the floor", text: "The puck was never what the swing was aimed at.", side: "l" },
    ],
    contacts: [{ t: 1.4, at: "O.blade", label: "Misses, still a slash" }],
    arm: 1.8,
    cam: { dir: -68, up: 14, focus: ["B", "O"] },
  },
  {
    title: "Whacking the goalie's glove",
    verdict: "penalty",
    call: "Minor penalty · Slashing · Rule 6.4.30 D",
    why: "The goalie has it covered. A player without the puck can't touch the goalie with a stick at all, even with a light tap.",
    length: 4.2,
    actors: [
      { id: "G", team: "blue", goalie: true, num: 31, path: [[0, -0.2, 0.9], [0.8, 0.2, 1.0], [4.2, 0.25, 1.0]], from: "rest", keys: [
        { t: 0, h: 0, look: "puck", stride: 0 }, { t: 0.65, d: 0.4, e: "in", p: [P.butterfly] }, { t: 0.95, d: 0.3, lh: [0.2, 0.09, 0.62], palmL: [0, -1, 0], sp: 36, pitch: 26 }, { t: 2.2, d: 0.4, look: "O", sp: 26 },
      ] },
      { id: "O", team: "orange", num: 19, path: [[0, 1.6, 7.2], [1.0, 0.95, 3.8], [1.55, 0.72, 2.75], [2.4, 0.75, 2.75], [4.2, 1.2, 3.3]], keys: [
        { t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.0, d: 0.3, h: 188, stride: 0, blade: [-0.05, 0.75, 1.0], top: [0.1, 1.05, 0.34], toe: [0.3, -0.7, 0.4], grip: 0.36 },
        { t: 1.42, d: 0.16, e: "in", blade: [-0.1, 0.24, 1.1], sp: 30, pitch: 30 }, { t: 1.66, d: 0.16, blade: [-0.12, 0.62, 1.02], sp: 24 }, { t: 1.86, d: 0.15, e: "in", blade: [-0.1, 0.24, 1.1], sp: 32 }, { t: 2.2, d: 0.5, ...REST, look: "G" },
      ] },
      { id: "O2", team: "orange", num: 14, path: [[0, -2.6, 7.4], [0.6, -2.4, 6.7], [4.2, -2.0, 5.2]], keys: [{ t: 0, h: 158, look: "puck", stride: 0 }, { t: 0.0, d: 0.25, p: [P.pushLoad] }, { t: 0.3, d: 0.2, p: [P.pushHit] }, { t: 0.7, d: 0.5, ...REST }] },
    ],
    puck: [{ t: 0, at: "O2.blade" }, { t: 0.42, at: "O2.blade" }, { t: 1.12, at: [0.45, 0.02, 1.62] }, { t: 4.2, at: [0.46, 0.02, 1.6] }],
    cues: [
      { t: 1.1, to: 1.5, at: "G.lh", label: "Already covered", text: "The glove is on the puck before orange gets there.", side: "l" },
      { t: 1.6, to: 2.2, at: "O.blade", label: "Second whack", text: "Hitting the glove again is often what starts a scrum. Whistle early and step in." },
    ],
    contacts: [{ t: 1.57, at: "O.blade", label: "Stick on goalie" }],
    whistle: 1.75,
    cam: { dir: 48, up: 18, focus: ["G", "O"] },
  },
  {
    title: "Low poke at the puck",
    verdict: "legal",
    call: "Play on · Rule 6.4.30 A",
    why: "The stick stays on the floor, goes to the puck and touches nothing else. That's a good poke check.",
    length: 4,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, 0, 3.2], [1.0, 0, 5.6], [1.5, 0, 6.9], [2.3, -0.3, 8.2], [4, -0.6, 9.8]], keys: [{ t: 0, h: 0, look: "puck" }, { t: 1.6, d: 0.4, blade: [-0.2, 0.02, 0.9] }, { t: 2.2, d: 0.5, ...REST, h: -4 }] },
      { id: "O", team: "orange", num: 21, path: [[0, -0.5, 12.6], [1.0, -0.4, 10.3], [1.5, -0.38, 9.55], [2.2, 0.8, 9.6], [3.2, 2.2, 10.6], [4, 2.7, 12.4]], keys: [
        { t: 0, h: 180, look: "puck", stride: 0 }, { t: 1.12, d: 0.34, e: "in", p: [P.reach], onR: 0, rh: [-0.45, 0.8, 0.1] }, { t: 1.5, d: 0.2, e: "out", blade: [-0.75, 0.02, 1.4] },
        { t: 1.9, d: 0.5, ...REST }, { t: 2.0, d: 0.9, h: 15, stride: 1 },
      ] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 1.48, at: "B.blade" }, { t: 2.4, at: [1.9, 0.02, 11.0] }, { t: 3.2, at: "O.blade" }, { t: 4, at: "O.blade" }],
    cues: [
      { t: 0.8, to: 1.45, at: "O.blade", label: "Stick stays low", text: "There's no wind-up. The blade never leaves the floor." },
      { t: 1.55, to: 2.3, at: "B.lh", label: "Hands not touched", text: "Blue still has both hands on the stick and nothing hits the gloves, arms or legs." },
      { t: 1.9, to: 3.0, at: "puck", label: "Only the puck moves", text: "The stick got the puck and nothing but the puck." },
    ],
    contacts: [{ t: 1.48, at: "O.blade", label: "Stick on puck" }],
    cam: { dir: -56, up: 16, focus: ["B", "O", { at: "puck", from: 1.6 }] },
  },
];
