import { P, REST, push, slapShot } from "../poses.ts";
import type { Key, Pose, Variations } from "../types.ts";

/** Right glove off the stick and up to meet a puck in the air. */
const gloveUp: Pose = { onR: 0, rh: [-0.3, 1.34, 0.52], palmR: [0, 0, 1], curlR: 0, sp: 8, pitch: 12, py: 0.96 };
/** Blue flips the puck up the floor, releasing at time t. */
const flip = (t: number): Key[] => [{ t: t - 0.5, d: 0.3, p: [P.pushLoad] }, { t: t - 0.14, d: 0.24, p: [P.pushHit], blade: [-0.2, 0.75, 1.2] }, { t: t + 0.3, d: 0.5, sy: -6, sp: 20, blade: [-0.34, 0.02, 0.98], top: [0.14, 0.92, 0.3] }];

export const handPass: Variations = [
  {
    title: "Swatted across to a teammate",
    verdict: "stoppage",
    call: "Hand pass · whistle, face-off in orange's end, no penalty · Rules 6.4.20 C and E",
    why: "Orange swings the glove sideways so the puck goes straight to a teammate. That's directing it, so stop play.",
    length: 4.2,
    actors: [
      { id: "O", team: "orange", num: 8, path: [[0, 0.2, 7.8], [1.4, 0.1, 9.4], [2.4, 0.2, 10], [4.2, 0.6, 10.8]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.75, d: 0.5, p: [gloveUp], stride: 0.2 }, { t: 1.28, d: 0.14, e: "in", rh: [-0.42, 1.28, 0.55], sy: -14 },
        { t: 1.4, d: 0.24, e: "out", rh: [-0.8, 1.12, 0.3], palmR: [-1, 0, 0.1], sy: -40 }, { t: 1.95, d: 0.5, onR: 1, sy: -6, sp: 20, pitch: 22, py: 0.91 }, { t: 2.2, d: 0.1, stride: 0.5 },
      ] },
      { id: "O2", team: "orange", num: 17, path: [[0, -3.6, 8.2], [1.4, -3.4, 9.6], [2.6, -3.3, 11.2], [4.2, -2.9, 14]], keys: [{ t: 0, h: "v", look: "puck" }] },
      { id: "B", team: "blue", num: 5, path: [[0, 1.6, 14.8], [0.6, 1.7, 14.2], [2.4, 2.4, 12.2], [4.2, 1.6, 12.2]], keys: [{ t: 0, h: 180, look: "puck" }, ...flip(0.6), { t: 1.6, h: "v", d: 0.6 }] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 0.6, at: "B.blade" }, { t: 1.42, at: "O.rh", arc: true }, { t: 1.8, at: [-1.6, 0.02, 10.2], arc: true }, { t: 2.35, at: "O2.blade" }, { t: 4.2, at: "O2.blade" }],
    cues: [
      { t: 0.85, to: 1.42, at: "O.rh", label: "Open glove", text: "The glove is open, so stopping or batting the puck is fine so far.", side: "l" },
      { t: 1.48, to: 2.2, at: "O.rh", label: "Glove swings sideways", text: "Watch the glove after contact: it swings towards the teammate instead of dropping down." },
      { t: 2.2, to: 3.2, at: "O2.blade", label: "Teammate gets it", text: "The puck goes straight to the teammate. Blow it as soon as they play it.", side: "l" },
    ],
    contacts: [{ t: 1.42, at: "O.rh", label: "Glove on puck" }],
    whistle: 2.5,
    cam: { dir: -8, up: 15, focus: ["O", "O2", { at: "B", to: 0.5 }, "puck"] },
  },
  {
    title: "Pushed along the floor to a teammate",
    verdict: "stoppage",
    call: "Hand pass · whistle, face-off in orange's end, no penalty · Rules 6.4.20 C and E",
    why: "Pushing the puck along the floor by hand is allowed, until it's deliberately sent to a teammate.",
    length: 4.4,
    actors: [
      { id: "O", team: "orange", num: 8, path: [[0, -7.8, 6.2], [1.1, -9.2, 7.4], [1.5, -9.3, 7.5], [4.4, -9.3, 7.5]], from: "rest", keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.7, d: 0.55, p: [P.oneKnee], h: 20, stride: 0 }, { t: 1.1, d: 0.45, onR: 0, rh: [-0.3, 0.12, 0.42], palmR: [0.3, -0.3, 1], curlR: 0, sp: 46, pitch: 32, sy: 10, blade: [0.5, 0.05, 0.9] },
        { t: 1.75, d: 0.4, e: "in", rh: [0.05, 0.1, 0.78], sy: 34 }, { t: 2.5, d: 0.8, sp: 18, pitch: 16, rh: [-0.25, 0.6, 0.35], look: "O2" },
      ] },
      { id: "B", team: "blue", num: 5, path: [[0, -10.9, 10.2], [1.0, -10.5, 8.9], [1.5, -10.3, 8.5], [2.4, -9.7, 9.0], [4.4, -7.6, 10.2]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 0.8, d: 0.5, h: 150, p: [P.low], blade: [-0.1, 0.02, 0.95] }, { t: 1.6, d: 0.3, blade: [0.1, 0.02, 1.0] }, { t: 2.3, d: 0.6, h: "v", py: 0.9 }] },
      { id: "O2", team: "orange", num: 17, path: [[0, -5, 11.2], [2, -5.6, 10.2], [3, -5.4, 10.6], [4.4, -4.2, 12.4]], keys: [{ t: 0, h: -120, look: "puck" }, { t: 2.6, d: 0.7, h: "v" }] },
    ],
    puck: [{ t: 0, at: [-9.7, 0.02, 7.6] }, { t: 1.1, at: [-9.5, 0.02, 7.95] }, { t: 1.75, at: [-9.42, 0.02, 7.98] }, { t: 2.1, at: "O.rh" }, { t: 2.75, at: "O2.blade" }, { t: 4.4, at: "O2.blade" }],
    cues: [
      { t: 1.2, to: 1.95, at: "O.rh", label: "Hand behind the puck", text: "Orange is down and puts an open hand behind the puck.", side: "l" },
      { t: 2.05, to: 2.7, at: "puck", label: "Aimed at a teammate", text: "The push has a direction: straight to orange's teammate, not just away from blue." },
    ],
    contacts: [{ t: 2.0, at: "O.rh", label: "Hand pushes puck" }],
    whistle: 2.9,
    cam: { dir: 8, up: 18, focus: ["O", "B", "O2"] },
  },
  {
    title: "Knocked across in front of the net",
    verdict: "stoppage",
    call: "Hand pass · whistle, face-off at centre, no penalty · Rules 6.4.20 C and E",
    why: "Orange is attacking and bats a high pass across to a teammate. In the attacking zone the face-off goes back to centre.",
    length: 4.2,
    actors: [
      { id: "O", team: "orange", num: 8, path: [[0, -1.3, 2.4], [1.2, -0.95, 3.2], [4.2, -0.8, 3.4]], from: "rest", keys: [
        { t: 0, h: 5, look: "puck", stride: 0 }, { t: 0.75, d: 0.5, p: [gloveUp] }, { t: 1.28, d: 0.14, e: "in", rh: [-0.3, 1.3, 0.58], sy: -8 },
        { t: 1.4, d: 0.24, e: "out", rh: [0.12, 1.14, 0.6], palmR: [1, 0, 0.2], sy: 32 }, { t: 1.95, d: 0.5, onR: 1, sy: -6, sp: 20, pitch: 22, py: 0.91, look: "O2", h: 40 },
      ] },
      { id: "O2", team: "orange", num: 17, path: [[0, 3.8, 5.6], [1.4, 2.95, 3.9], [2.4, 2.4, 3.1], [4.2, 2.2, 2.7]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.2, d: 0.5, h: 205, stride: 0 }] },
      { id: "O3", team: "orange", num: 14, path: [[0, -2.2, 11.0], [0.6, -2.0, 10.4], [4.2, -1.6, 9.2]], keys: [{ t: 0, h: 172, look: "puck", stride: 0 }, ...flip(0.6)] },
      { id: "G", team: "blue", goalie: true, num: 31, path: [[0, -0.3, 0.85], [1.4, -0.25, 0.85], [2.2, 0.35, 0.85], [4.2, 0.4, 0.85]], keys: [{ t: 0, h: -10, look: "puck", stride: 0 }, { t: 1.6, d: 0.5, h: 35 }] },
    ],
    puck: [{ t: 0, at: "O3.blade" }, { t: 0.6, at: "O3.blade" }, { t: 1.42, at: "O.rh", arc: true }, { t: 1.8, at: [0.8, 0.02, 3.3], arc: true }, { t: 2.25, at: "O2.blade" }, { t: 4.2, at: "O2.blade" }],
    cues: [
      { t: 0.85, to: 1.42, at: "O.rh", label: "Open glove", text: "Knocking a high puck down is fine. Watch where it goes next.", side: "l" },
      { t: 1.5, to: 2.2, at: "puck", label: "Sent to a teammate", text: "The glove turns and the puck goes sideways to the open teammate, not down to orange's own stick.", side: "l" },
      { t: 2.25, to: 3.3, at: "O2.blade", label: "Teammate gets it", text: "Whistle straight away, before the teammate can shoot. Play should already be dead.", side: "l" },
    ],
    contacts: [{ t: 1.42, at: "O.rh", label: "Glove on puck" }],
    whistle: 2.4,
    cam: { dir: 6, up: 19, focus: ["O", "O2", "G", { at: "O3", to: 0.6 }, { at: "puck", to: 1.4 }] },
  },
  {
    title: "Knocked down to their own stick",
    verdict: "legal",
    call: "Play on · Rule 6.4.20 C",
    why: "An open glove drops the puck at orange's own feet and orange plays it. It never goes to a teammate.",
    length: 4,
    actors: [
      { id: "O", team: "orange", num: 8, path: [[0, 0.2, 7.8], [1.4, 0.1, 9.2], [2.4, 0.3, 10.2], [4, 1.4, 13.6]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.75, d: 0.5, p: [gloveUp], stride: 0.2 },
        { t: 1.38, d: 0.24, e: "out", rh: [-0.3, 0.92, 0.6], palmR: [0, -0.8, 0.5] }, { t: 1.7, d: 0.35, onR: 1, sp: 28, pitch: 26, py: 0.86 }, { t: 2.2, d: 0.6, sp: 20, pitch: 22, py: 0.91, stride: 1 },
      ] },
      { id: "O2", team: "orange", num: 17, path: [[0, -3.6, 8.2], [2, -3.4, 10], [4, -2.6, 13]], keys: [{ t: 0, h: "v", look: "puck" }] },
      { id: "B", team: "blue", num: 5, path: [[0, 1.6, 14.8], [0.6, 1.7, 14.2], [2.4, 2.6, 12.2], [4, 2.6, 13.2]], keys: [{ t: 0, h: 180, look: "puck" }, ...flip(0.6)] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 0.6, at: "B.blade" }, { t: 1.4, at: "O.rh", arc: true }, { t: 1.82, at: [-0.25, 0.02, 10.75], arc: true }, { t: 2.1, at: "O.blade" }, { t: 4, at: "O.blade" }],
    cues: [
      { t: 0.85, to: 1.4, at: "O.rh", label: "Open glove", text: "The glove is open and never closes around the puck.", side: "l" },
      { t: 1.45, to: 2.1, at: "puck", label: "Drops straight down", text: "The puck falls to orange's own feet, not towards anyone else.", side: "l" },
      { t: 2.2, to: 3.2, at: "O.blade", label: "Same player plays it", text: "Orange is the next to touch it, so there's no pass." },
    ],
    contacts: [{ t: 1.4, at: "O.rh", label: "Glove on puck" }],
    cam: { dir: -20, up: 15, focus: ["O", { at: "B", to: 0.6 }, "puck"], near: 4.2 },
  },
];

const catchIt = (t: number): Key[] => [
  { t: t - 0.6, d: 0.5, p: [gloveUp], stride: 0.2 },
  { t: t - 0.05, d: 0.12, e: "out", curlR: 1 },
  { t: t + 0.02, d: 0.22, e: "out", rh: [-0.26, 1.16, 0.4], palmR: [0.5, 0.2, 0.8] },
];

export const closedHand: Variations = [
  {
    title: "Catch, hold, drop to the stick",
    verdict: "penalty",
    call: "Minor penalty · Closing the hand on the puck · Rule 6.4.20 A",
    why: "The fingers close around the puck. How long it's held doesn't matter; closing the hand is the offence.",
    length: 4.2,
    actors: [
      { id: "O", team: "orange", num: 8, path: [[0, 0.2, 8.4], [1.4, 0.1, 9.4], [2.6, 0.2, 10.1], [4.2, 0.5, 11]], keys: [
        { t: 0, h: "v", look: "puck" }, ...catchIt(1.4), { t: 2.15, d: 0.3, rh: [-0.3, 0.8, 0.62], palmR: [0, -1, 0.2], sp: 30, pitch: 24 }, { t: 2.45, d: 0.12, curlR: 0 },
        { t: 2.7, d: 0.35, onR: 1 }, { t: 2.9, d: 0.5, sp: 20 },
      ] },
      { id: "B", team: "blue", num: 5, path: [[0, 1.3, 15], [0.6, 1.2, 14.4], [2.4, 1.4, 12.6], [4.2, 1.7, 12.2]], keys: [{ t: 0, h: 185, look: "puck" }, ...flip(0.6)] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 0.6, at: "B.blade" }, { t: 1.4, at: "O.rh", arc: true }, { t: 2.5, at: "O.rh" }, { t: 2.8, at: [-0.15, 0.02, 11.1], arc: true }, { t: 3.0, at: "O.blade" }, { t: 4.2, at: "O.blade" }],
    cues: [
      { t: 0.85, to: 1.38, at: "O.rh", label: "Open so far", text: "Reaching up with an open glove is legal.", side: "l" },
      { t: 1.46, to: 2.4, at: "O.rh", label: "Fingers close", text: "The fingers wrap round the puck and it stays in the glove. Stopping it with an open hand would have been legal.", side: "l" },
      { t: 2.5, to: 3.3, at: "puck", label: "Dropped to own stick", text: "Orange opens the hand and drops it to their own stick to gain control." },
    ],
    contacts: [{ t: 1.41, at: "O.rh", label: "Caught here" }],
    whistle: 1.9,
    cam: { dir: -35, focus: ["O", { at: "B", to: 0.9 }, { at: "puck", from: 0.8 }], near: 4 },
  },
  {
    title: "Catch and carry past an opponent",
    verdict: "penalty",
    call: "Minor penalty · Closing the hand on the puck · Rule 6.4.20 A",
    why: "Orange skates with the puck in a closed glove to get past blue, then puts it down.",
    length: 4.6,
    actors: [
      { id: "O", team: "orange", num: 8, path: [[0, -1.2, 6.6], [1.2, -0.9, 8.6], [2.2, -0.9, 10.8], [3.2, -0.6, 13.2], [4.6, 0.2, 16.6]], keys: [
        { t: 0, h: "v", look: "puck" }, ...catchIt(1.2), { t: 1.35, d: 0.3, stride: 1, rh: [-0.3, 1.02, 0.28], pitch: 24, sp: 18 },
        { t: 2.85, d: 0.3, rh: [-0.32, 0.72, 0.62], palmR: [0, -1, 0.2], sp: 30 }, { t: 3.15, d: 0.12, curlR: 0 }, { t: 3.4, d: 0.35, onR: 1, sp: 20 },
      ] },
      { id: "B", team: "blue", num: 5, path: [[0, 0.7, 13.4], [0.45, 0.6, 13], [1.6, 0.5, 11.8], [2.3, 0.3, 11.5], [3.4, -0.1, 12.6], [4.6, 0.2, 14.8]], keys: [{ t: 0, h: 190, look: "puck" }, ...flip(0.45), { t: 1.5, d: 0.4, p: [P.low], h: 215, blade: [0.1, 0.02, 1.2] }, { t: 2.4, d: 0.7, h: "v", py: 0.91 }] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 0.45, at: "B.blade" }, { t: 1.2, at: "O.rh", arc: true }, { t: 3.2, at: "O.rh" }, { t: 3.5, at: [-0.55, 0.02, 14.9], arc: true }, { t: 3.7, at: "O.blade" }, { t: 4.6, at: "O.blade" }],
    cues: [
      { t: 1.25, to: 2.0, at: "O.rh", label: "Glove closes", text: "The puck disappears into a closed fist.", side: "l" },
      { t: 2.0, to: 3.1, at: "O.rh", label: "Carried, no puck down", text: "There's no puck on the floor. If you lose sight of it, check the hands.", side: "l" },
    ],
    contacts: [{ t: 1.21, at: "O.rh", label: "Caught here" }],
    whistle: 2.4,
    cam: { dir: -75, focus: ["O", "B"] },
  },
  {
    title: "Picked up off the floor",
    verdict: "penalty",
    call: "Minor penalty · Picking up the puck · Rule 6.4.20 B",
    why: "Orange bends down, closes the hand on a loose puck and lifts it off the floor during play.",
    length: 4.4,
    actors: [
      { id: "O", team: "orange", num: 8, path: [[0, -1.6, 7], [1.2, -0.5, 8.8], [1.8, -0.35, 9.1], [2.6, -0.3, 9.2], [4.4, 0.2, 10.6]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.8, d: 0.6, p: [P.low], h: 25, stride: 0 },
        { t: 1.0, d: 0.5, onR: 0, rh: [-0.12, 0.07, 0.72], palmR: [0, -1, 0.1], curlR: 0, pitch: 58, sp: 44, py: 0.7, blade: [0.5, 0.02, 1.0] },
        { t: 1.55, d: 0.15, curlR: 1 }, { t: 1.8, d: 0.45, rh: [-0.28, 0.98, 0.42], palmR: [0.5, 0.3, 0.8], pitch: 24, sp: 16, py: 0.93 },
        { t: 2.7, d: 0.3, rh: [-0.3, 0.72, 0.64], palmR: [0, -1, 0.2] }, { t: 3.0, d: 0.12, curlR: 0 }, { t: 3.3, d: 0.4, onR: 1, h: "v" },
      ] },
      { id: "B", team: "blue", num: 5, path: [[0, 2.8, 12.4], [1.3, 1.6, 10.8], [2, 1.35, 10.4], [4.4, 1.5, 10.8]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.0, d: 0.4, p: [P.low], h: 235, stride: 0, blade: [0, 0.02, 1.0] }, { t: 2.0, d: 0.6, py: 0.95 }] },
    ],
    puck: [{ t: 0, at: [0.6, 0.02, 11] }, { t: 1.2, at: [-0.08, 0.02, 9.86] }, { t: 1.62, at: "O.rh" }, { t: 3.05, at: "O.rh" }, { t: 3.35, at: [0.0, 0.02, 10.6], arc: true }, { t: 3.6, at: "O.blade" }, { t: 4.4, at: "O.blade" }],
    cues: [
      { t: 0.9, to: 1.55, at: "O.rh", label: "Hand goes to floor", text: "The hand comes off the stick and reaches down over the puck.", side: "l" },
      { t: 1.8, to: 2.8, at: "O.rh", label: "Puck leaves the floor", text: "The puck comes up with the hand. Pushing it along the floor would have been legal; lifting it isn't.", side: "l" },
    ],
    contacts: [{ t: 1.62, at: "O.rh", label: "Hand closes on puck" }],
    whistle: 2.1,
    cam: { dir: -55, focus: ["O", "B", "puck"], near: 4 },
  },
  {
    title: "Open hand, pushed along the floor",
    verdict: "legal",
    call: "Play on · Rule 6.4.20 C",
    why: "The hand stays open and the puck never leaves the floor. Orange pushes it to their own stick.",
    length: 4.4,
    actors: [
      { id: "O", team: "orange", num: 8, path: [[0, -1.6, 7], [1.2, -0.5, 8.7], [1.8, -0.4, 9.1], [2.6, -0.5, 10.0], [4.4, -0.8, 13]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.8, d: 0.6, p: [P.low], h: 5, stride: 0 },
        { t: 1.0, d: 0.45, onR: 0, rh: [-0.12, 0.1, 0.62], palmR: [0, -0.2, 1], curlR: 0, pitch: 58, sp: 44, py: 0.7, blade: [0.5, 0.02, 1.0] },
        { t: 1.55, d: 0.3, e: "in", rh: [-0.2, 0.12, 1.0] }, { t: 1.95, d: 0.45, ...REST }, { t: 2.3, d: 0.5, h: "v", stride: 1 },
      ] },
      { id: "B", team: "blue", num: 5, path: [[0, 3.0, 12.6], [1.3, 1.6, 10.8], [2, 1.3, 10.6], [3, 0.9, 11.6], [4.4, 0.6, 13.4]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.0, d: 0.4, p: [P.low], h: 235, stride: 0, blade: [0, 0.02, 1.0] }, { t: 2.0, d: 0.7, ...REST, h: -20 }] },
    ],
    puck: [{ t: 0, at: [0.6, 0.02, 11] }, { t: 1.3, at: [-0.4, 0.02, 9.6] }, { t: 1.6, at: "O.rh", off: [0, -0.08, 0.08] }, { t: 1.82, at: "O.rh", off: [0, -0.08, 0.08] }, { t: 2.4, at: [-0.8, 0.02, 11.0] }, { t: 2.75, at: "O.blade" }, { t: 4.4, at: "O.blade" }],
    cues: [
      { t: 0.95, to: 1.6, at: "O.rh", label: "Hand stays open", text: "The palm is behind the puck with the fingers straight. They never wrap around it.", side: "l" },
      { t: 1.65, to: 2.3, at: "puck", label: "Puck on the floor", text: "It slides the whole time. A pick-up would have lifted it off the floor.", side: "l" },
      { t: 2.6, to: 3.7, at: "O.blade", label: "Own stick next", text: "Orange plays it, not a teammate, so it isn't a hand pass either.", side: "l" },
    ],
    contacts: [{ t: 1.62, at: "O.rh", label: "Open hand pushes" }],
    cam: { dir: -50, up: 17, focus: ["O", "B", "puck"], near: 4 },
  },
];

export const coverInCrease: Variations = [
  {
    title: "Dive and smother",
    verdict: "penalty",
    call: "Penalty shot · Falling on the puck in the crease · Rule 6.4.18 B",
    why: "Only the goalie may cover the puck in the crease. Orange is a skater, so blue gets a penalty shot.",
    length: 4.2,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, 3.0, 4.6], [0.9, 1.7, 2.9], [1.5, 1.0, 1.75], [2, 0.86, 1.45], [4.2, 0.86, 1.45]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.7, d: 0.3, p: [P.low], h: 208 }, { t: 0.98, d: 0.42, e: "in", p: [P.prone], stride: 0, limp: 0.2, rh: [-0.1, 0.07, 1.02], lh: [0.2, 0.07, 0.98], h: 208 },
        { t: 1.6, d: 0.3, rh: [0.02, 0.06, 0.86], lh: [0.12, 0.09, 0.84], curlR: 0.7, curlL: 0.6, limp: 0.6 },
      ], stick: { until: 1.05 } },
      { id: "G", team: "orange", goalie: true, num: 30, path: [[0, -0.5, 0.9], [0.5, -1.0, 1.0], [0.95, -1.5, 0.9], [4.2, -1.5, 0.9]], keys: [{ t: 0, h: -20, look: "puck" }, { t: 0.35, d: 0.45, p: [P.butterfly], h: -30, stride: 0, roll: 14 }, { t: 1.4, d: 0.6, h: 40 }] },
      { id: "B", team: "blue", num: 11, path: [[0, -1.7, 5.2], [0.9, -0.6, 3.5], [1.5, -0.3, 2.9], [4.2, -0.2, 2.7]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 0.8, d: 0.5, p: [P.reach], h: 165, stride: 0 }, { t: 1.9, d: 0.6, py: 0.94, pitch: 14, sp: 12, blade: [-0.3, 0.02, 1.0], h: 160 }] },
    ],
    props: [{ kind: "stick", team: "orange", from: 1.05, keys: [{ t: 1.05, at: [1.8, 0.5, 2.5], rot: [0, 60, 30] }, { t: 1.35, at: [2.3, 0.02, 2.4], rot: [0, 95, 0], arc: true }] }],
    puck: [{ t: 0, at: [-1.4, 0.02, 2.2] }, { t: 0.55, at: [-0.6, 0.05, 1.0] }, { t: 1.2, at: [0.36, 0.02, 0.62] }, { t: 4.2, at: [0.36, 0.02, 0.62] }],
    cues: [
      { t: 0.4, to: 1.1, at: "G.chest", label: "Goalie out of it", text: "The goalie is down and out of position, so the puck is loose.", side: "l" },
      { t: 0.7, to: 1.4, at: "puck", label: "Puck in the crease", text: "Check where the puck is. Inside the crease makes this a penalty shot, not a minor." },
      { t: 1.65, to: 2.9, at: "O.rh", label: "Skater's hands on it", text: "A skater, not the goalie, is lying on it with both hands." },
    ],
    contacts: [{ t: 1.58, at: "O.rh", label: "Puck covered" }],
    whistle: 1.9,
    zones: ["crease"],
    cam: { dir: 82, up: 24, focus: ["O", { at: "B", from: 0.4 }, "puck", { at: "G", to: 1.4 }] },
  },
  {
    title: "Kneel and pull it into the body",
    verdict: "penalty",
    call: "Penalty shot · Gathering the puck in the crease · Rule 6.4.18 B",
    why: "Orange scoops the puck in under their body with both hands while inside the crease.",
    length: 4.4,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, 1.9, 2.4], [0.9, 0.9, 1.3], [1.4, 0.45, 0.72], [4.4, 0.42, 0.7]], from: "rest", keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.7, d: 0.5, h: 10 }, { t: 0.95, d: 0.4, e: "in", p: [P.kneel], stride: 0, onR: 0, onL: 0, rh: [-0.24, 0.1, 0.5], lh: [0.26, 0.1, 0.48], palmR: [0.8, 0, -0.4], palmL: [-0.8, 0, -0.4], sp: 46, pitch: 34 },
        { t: 1.55, d: 0.4, rh: [-0.1, 0.1, 0.3], lh: [0.1, 0.1, 0.3], sp: 66, pitch: 44, curlR: 0.6, curlL: 0.6, limp: 0.6 },
      ], stick: { until: 1.05 } },
      { id: "G", team: "orange", goalie: true, num: 30, path: [[0, -0.7, 1.0], [0.6, -1.3, 1.3], [4.4, -1.35, 1.35]], keys: [{ t: 0, h: -15, look: "puck" }, { t: 0.2, d: 0.45, p: [P.butterfly], h: -30, stride: 0 }, { t: 1.2, d: 0.6, h: 50 }] },
      { id: "B", team: "blue", num: 11, path: [[0, -0.4, 5.4], [1.1, 0.2, 3.3], [1.6, 0.35, 2.9], [4.4, 0.35, 2.8]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 0.8, d: 0.5, p: [P.reach], h: 180, stride: 0, blade: [-0.1, 0.02, 1.5] }, { t: 1.7, d: 0.6, py: 0.95, pitch: 14, sp: 12, blade: [-0.4, 0.02, 0.95] }] },
    ],
    props: [{ kind: "stick", team: "orange", from: 1.05, keys: [{ t: 1.05, at: [1.3, 0.4, 1.4], rot: [0, 100, 20] }, { t: 1.3, at: [1.75, 0.02, 1.5], rot: [0, 120, 0], arc: true }] }],
    puck: [{ t: 0, at: [-1.0, 0.02, 2] }, { t: 0.4, at: [-0.5, 0.05, 1.3] }, { t: 1.1, at: [0.42, 0.02, 1.04] }, { t: 1.55, at: [0.42, 0.02, 1.03] }, { t: 1.95, at: [0.42, 0.02, 0.84] }, { t: 4.4, at: [0.42, 0.02, 0.84] }],
    cues: [
      { t: 0.5, to: 1.3, at: "puck", label: "Loose in the crease", text: "The puck rebounds loose just inside the crease line.", side: "l" },
      { t: 1.35, to: 2.1, at: "O.rh", label: "Hands scoop it in", text: "Both hands go behind the puck and drag it in under the body.", side: "l" },
      { t: 2.2, to: 3.4, at: "O.chest", label: "Skater, in the crease", text: "Orange is kneeling in the crease and isn't the goalie. Signal the penalty shot: arms crossed above your head, fists closed." },
    ],
    contacts: [{ t: 1.6, at: "puck", label: "Hands on puck" }],
    whistle: 2.3,
    zones: ["crease"],
    cam: { dir: 28, up: 24, focus: ["O", { at: "B", from: 0.6 }, "puck", { at: "G", to: 1.2 }] },
  },
  {
    title: "Falling on it with the goalie pulled",
    verdict: "penalty",
    call: "Goal awarded · Falling on the puck, goalie off · Rule 6.4.18 B",
    why: "With the goalie off for an extra skater, falling on the puck in the crease gives blue the goal, not a penalty shot.",
    length: 4.4,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, 2.7, 6.4], [1.2, 1.0, 2.7], [1.75, 0.45, 1.5], [2.2, 0.36, 1.25], [4.4, 0.36, 1.25]], keys: [
        { t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.15, d: 0.5, e: "in", p: [P.prone], stride: 0, limp: 0.2, h: 200, rh: [-0.16, 0.07, 1.0], lh: [0.2, 0.07, 0.96] },
        { t: 1.8, d: 0.3, rh: [-0.02, 0.06, 0.72], lh: [0.12, 0.08, 0.74], limp: 0.6, curlR: 0.7, curlL: 0.6 },
      ], stick: { until: 1.3 } },
      { id: "B", team: "blue", num: 11, path: [[0, -1.6, 9.6], [1.4, -0.9, 6.4], [2.6, -0.6, 4.2], [4.4, -0.5, 3.4]], keys: [{ t: 0, h: "v", look: "puck" }, ...push(0.55), { t: 2.2, d: 0.8, stride: 0, py: 0.95, pitch: 14, sp: 12 }] },
    ],
    props: [{ kind: "stick", team: "orange", from: 1.3, keys: [{ t: 1.3, at: [1.2, 0.5, 2.6], rot: [0, 60, 30] }, { t: 1.6, at: [1.8, 0.02, 2.2], rot: [0, 100, 0], arc: true }] }],
    puck: [{ t: 0, at: "B.blade" }, { t: 0.55, at: "B.blade" }, { t: 1.72, at: [0.1, 0.02, 0.58] }, { t: 4.4, at: [0.1, 0.02, 0.56] }],
    cues: [
      { t: 0.2, to: 1.3, at: [0, 0.6, 0], label: "Empty net", text: "There's no goalie. The team has pulled them for an extra skater.", side: "l" },
      { t: 1.5, to: 2.0, at: "puck", label: "Puck in the crease", text: "The shot has rolled into the crease and is heading for the net.", side: "l" },
      { t: 2.0, to: 3.2, at: "O.rh", label: "Skater lands on it", text: "Orange falls on the puck to stop a certain goal." },
    ],
    contacts: [{ t: 1.76, at: "puck", label: "Puck covered" }],
    whistle: 2.3,
    zones: ["crease"],
    cam: { dir: 72, up: 22, focus: ["O", "puck", { at: "B", to: 0.7 }, [0, 1, 0]] },
  },
  {
    title: "Swept clear with the stick",
    verdict: "legal",
    call: "Play on · Rule 6.4.18 B",
    why: "A skater may defend the crease with the stick. Nobody falls on the puck, holds it or gathers it in.",
    length: 4.2,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, 3.0, 4.6], [0.9, 1.75, 2.7], [1.5, 1.4, 1.85], [2.2, 1.55, 1.75], [4.2, 2.7, 2.4]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.75, d: 0.4, p: [P.low], h: 214, stride: 0 }, { t: 1.0, d: 0.35, blade: { s: "world", v: [0.28, 0.02, 0.68] }, sy: -16 }, { t: 1.45, d: 0.28, e: "in", blade: { s: "world", v: [1.75, 0.06, 0.62] }, sy: 24 },
        { t: 2.0, d: 0.5, ...REST }, { t: 2.3, d: 0.7, h: 90, look: "puck" },
      ] },
      { id: "G", team: "orange", goalie: true, num: 30, path: [[0, -0.5, 0.9], [0.5, -1.0, 1.0], [0.95, -1.5, 0.9], [4.2, -1.45, 0.9]], keys: [{ t: 0, h: -20, look: "puck" }, { t: 0.35, d: 0.45, p: [P.butterfly], h: -30, stride: 0, roll: 14 }, { t: 1.4, d: 0.6, h: 40, roll: 0 }] },
      { id: "B", team: "blue", num: 11, path: [[0, -1.7, 5.6], [0.9, -0.7, 3.9], [1.5, -0.35, 3.2], [4.2, 0.4, 3.0]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 0.9, d: 0.5, p: [P.reach], h: 165, stride: 0 }, { t: 1.9, d: 0.6, ...REST, h: 110 }] },
    ],
    puck: [{ t: 0, at: [-1.4, 0.02, 2.2] }, { t: 0.55, at: [-0.6, 0.05, 1.0] }, { t: 1.2, at: [0.42, 0.02, 0.64] }, { t: 1.55, at: "O.blade" }, { t: 1.75, at: "O.blade" }, { t: 2.6, at: [6.2, 0.02, 0.6] }, { t: 4.2, at: [9, 0.02, 1.6] }],
    cues: [
      { t: 0.5, to: 1.3, at: "puck", label: "Loose in the crease", text: "Same danger as the other examples: the puck is free in the crease with the goalie down.", side: "l" },
      { t: 1.35, to: 2.0, at: "O.blade", label: "Stick, not body", text: "Orange stays on their feet and uses the stick. Both hands are on it.", side: "l" },
      { t: 2.0, to: 3.0, at: "puck", label: "Still in play", text: "The puck comes out and anyone can go and get it." },
    ],
    contacts: [{ t: 1.56, at: "O.blade", label: "Stick on puck" }],
    zones: ["crease"],
    cam: { dir: 84, up: 24, focus: ["O", { at: "B", from: 0.4 }, { at: "puck", to: 1.9 }, { at: "G", to: 1.4 }] },
  },
];

export const shotBlock: Variations = [
  {
    title: "Puck lodges under the pads",
    verdict: "stoppage",
    call: "No penalty · whistle, face-off at the nearest spot · Rules 6.4.18 A note and 5.5.10 A",
    why: "Orange drops to block a shot and the puck gets stuck underneath. The hands never touch it.",
    length: 4.2,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, -0.7, 3.6], [1.0, 0.0, 5.0], [1.6, 0.1, 5.2], [4.2, 0.1, 5.2]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.9, d: 0.42, e: "in", p: [P.kneel], h: 8, stride: 0, onR: 0, blade: [0.75, 0.02, 0.8], top: [0.4, 0.5, 0.36], rh: [-0.5, 0.75, 0.1], palmR: [0, 0, 1], curlR: 0, lf: [0.22, 0.08, -0.42], rf: [-0.22, 0.08, -0.44] },
        { t: 1.72, d: 0.3, py: 0.38, sp: 34, rh: [-0.55, 0.85, 0.15] },
      ] },
      { id: "B", team: "blue", num: 11, path: [[0, -1.6, 10.6], [1.2, -0.9, 9.9], [4.2, -0.6, 9.2]], keys: [{ t: 0, h: 120, look: "puck" }, { t: 0, d: 0.5, h: 90, stride: 0 }, ...slapShot(1.35)] },
    ],
    puck: [{ t: 0, at: [-0.5, 0.02, 9.95] }, { t: 1.1, at: [0.1, 0.02, 9.86] }, { t: 1.35, at: "B.blade" }, { t: 1.68, at: [0.08, 0.05, 5.5] }, { t: 1.85, at: [0.1, 0.02, 5.18] }, { t: 4.2, at: [0.1, 0.02, 5.16] }],
    cues: [
      { t: 0.95, to: 1.6, at: "O.lk", label: "Dropping to block", text: "Orange goes down before the shot, to block it." },
      { t: 1.85, to: 3.2, at: "O.rh", label: "Hands stay clear", text: "The hands are up and away from the puck the whole time.", side: "l" },
    ],
    contacts: [{ t: 1.7, at: "puck", label: "Shot hits pads" }],
    whistle: 2.7,
    cam: { dir: -50, up: 18, focus: ["O", { at: "B", to: 1.5 }, "puck"], near: 4 },
  },
  {
    title: "Hand sweeps the puck underneath",
    verdict: "penalty",
    call: "Minor penalty · Gathering the puck · Rule 6.4.18 A",
    why: "The block itself is fine. Then orange reaches out and pulls the puck in under their body to kill the play.",
    length: 4.6,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, -0.7, 3.6], [1.0, 0.0, 5.0], [1.6, 0.1, 5.2], [4.6, 0.1, 5.2]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.9, d: 0.42, e: "in", p: [P.kneel], h: 8, stride: 0, onR: 0, blade: [0.75, 0.02, 0.8], top: [0.4, 0.5, 0.36], rh: [-0.5, 0.75, 0.1], palmR: [0, 0, 1], curlR: 0 },
        { t: 1.95, d: 0.35, rh: [-0.2, 0.08, 0.92], palmR: [0, -0.4, -1], pitch: 40, sp: 40, py: 0.46 }, { t: 2.4, d: 0.4, rh: [-0.05, 0.09, 0.3], pitch: 42, sp: 62, py: 0.42, curlR: 0.6, limp: 0.4 },
      ] },
      { id: "B", team: "blue", num: 11, path: [[0, -1.6, 10.6], [1.2, -0.9, 9.9], [2.4, -1.0, 8.6], [3.2, -0.9, 7.7], [4.6, -0.9, 7.5]], keys: [{ t: 0, h: 120, look: "puck" }, { t: 0, d: 0.5, h: 90, stride: 0 }, ...slapShot(1.35), { t: 1.8, d: 0.6, h: 172, stride: 1 }, { t: 2.8, d: 0.4, stride: 0 }] },
    ],
    puck: [{ t: 0, at: [-0.5, 0.02, 9.95] }, { t: 1.1, at: [0.1, 0.02, 9.86] }, { t: 1.35, at: "B.blade" }, { t: 1.68, at: [0.08, 0.05, 5.5] }, { t: 2.1, at: [0.0, 0.02, 6.05] }, { t: 2.35, at: [0.0, 0.02, 6.06] }, { t: 2.8, at: [0.1, 0.02, 5.42] }, { t: 4.6, at: [0.1, 0.02, 5.4] }],
    cues: [
      { t: 1.75, to: 2.3, at: "puck", label: "Loose in front", text: "The puck is blocked and lying free in front of orange. Play should go on." },
      { t: 2.35, to: 3.6, at: "O.rh", label: "Hand drags it in", text: "The hand goes out past the puck and pulls it back underneath.", side: "l" },
    ],
    contacts: [{ t: 2.34, at: "O.rh", label: "Hand on puck" }],
    whistle: 3.0,
    cam: { dir: -50, up: 18, focus: ["O", { at: "B", to: 1.5 }, "puck", { at: "B", from: 2.6 }], near: 4 },
  },
  {
    title: "Flopping on a loose puck",
    verdict: "penalty",
    call: "Minor penalty · Falling on the puck · Rule 6.4.18 A",
    why: "There's no shot to block. Orange falls on a loose puck just to get a whistle.",
    length: 4.2,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, 0.8, 3.0], [1.1, 0.2, 5.1], [1.7, 0.05, 5.7], [4.2, 0.05, 5.75]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 1.05, d: 0.5, e: "in", p: [P.prone], h: -8, stride: 0, limp: 0.3, rh: [-0.2, 0.07, 0.62], lh: [0.22, 0.07, 0.6] },
        { t: 1.65, d: 0.4, rh: [-0.1, 0.07, 0.4], lh: [0.12, 0.07, 0.42], limp: 0.7, sp: 6, lf: [0.2, 0.1, -0.7], rf: [-0.2, 0.1, -0.6] },
      ], stick: { until: 1.2 } },
      { id: "B", team: "blue", num: 11, path: [[0, -1.6, 10.8], [1.2, -0.9, 8.8], [1.7, -0.8, 8.3], [4.2, -0.8, 8.2]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.0, d: 0.45, p: [P.reach], h: 172, stride: 0, blade: [0, 0.02, 1.35] }, { t: 2, d: 0.6, py: 0.95, pitch: 14, sp: 12, blade: [-0.4, 0.02, 0.95] }] },
    ],
    props: [{ kind: "stick", team: "orange", from: 1.2, keys: [{ t: 1.2, at: [0.7, 0.5, 5.9], rot: [0, 100, 20] }, { t: 1.5, at: [1.1, 0.02, 6.2], rot: [0, 120, 0], arc: true }] }],
    puck: [{ t: 0, at: [0.3, 0.02, 7.2] }, { t: 1.0, at: [0.02, 0.02, 6.2] }, { t: 4.2, at: [0.0, 0.02, 6.1] }],
    cues: [
      { t: 0.2, to: 1.1, at: "puck", label: "Loose, no shot coming", text: "Nobody is shooting. The puck is loose and both players can reach it." },
      { t: 1.6, to: 2.9, at: "O.chest", label: "Dives on top", text: "Orange goes down on purpose and lies on it with the hands tucked in." },
    ],
    contacts: [{ t: 1.55, at: "O.rh", label: "Falls on puck" }],
    whistle: 2.3,
    cam: { dir: -60, up: 20, focus: ["O", "B", "puck"], near: 4 },
  },
  {
    title: "Blocked and bounces away",
    verdict: "legal",
    call: "Play on · Rule 6.4.18 A",
    why: "Orange drops to block the shot and it bounces straight back out. The puck is free, so there's nothing to stop.",
    length: 4.4,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, -0.7, 3.6], [1.0, 0.0, 5.0], [1.6, 0.1, 5.2], [2.4, 0.3, 5.3], [3.3, 1.7, 6.5], [4.4, 3.0, 8.2]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.9, d: 0.42, e: "in", p: [P.kneel], h: 8, stride: 0, onR: 0, blade: [0.75, 0.02, 0.8], top: [0.4, 0.5, 0.36], rh: [-0.5, 0.75, 0.1], palmR: [0, 0, 1], curlR: 0, lf: [0.22, 0.08, -0.42], rf: [-0.22, 0.08, -0.44] },
        { t: 2.0, d: 0.45, ...REST }, { t: 2.3, d: 0.4, h: "v", stride: 1 },
      ] },
      { id: "B", team: "blue", num: 11, path: [[0, -1.6, 10.6], [1.2, -0.9, 9.9], [2.2, -0.4, 9.9], [3.3, 1.8, 9.7], [4.4, 2.9, 9.8]], keys: [{ t: 0, h: 120, look: "puck" }, { t: 0, d: 0.5, h: 90, stride: 0 }, ...slapShot(1.35), { t: 2.1, d: 0.5, h: "v", stride: 1 }] },
    ],
    puck: [{ t: 0, at: [-0.5, 0.02, 9.95] }, { t: 1.1, at: [0.1, 0.02, 9.86] }, { t: 1.35, at: "B.blade" }, { t: 1.68, at: [0.08, 0.2, 5.5] }, { t: 2.0, at: [0.9, 0.02, 6.7], arc: true }, { t: 3.3, at: [3.1, 0.02, 8.7] }, { t: 4.4, at: [3.6, 0.02, 9.1] }],
    cues: [
      { t: 0.95, to: 1.6, at: "O.lk", label: "Dropping to block", text: "Going down in front of a shot is legal." },
      { t: 1.75, to: 2.5, at: "puck", label: "Rebounds out", text: "The puck comes straight back out into open floor." },
      { t: 2.3, to: 3.5, at: "O.chest", label: "Up and chasing", text: "Orange gets up and plays on. The hands never went near it.", side: "l" },
    ],
    contacts: [{ t: 1.68, at: "puck", label: "Shot hits pads" }],
    cam: { dir: -50, up: 18, focus: ["O", { at: "B", to: 1.5 }, { at: "B", from: 2.4 }, "puck"], near: 4 },
  },
];
