import { P, REST, push } from "../poses.ts";
import type { Variations } from "../types.ts";

export const freezeOutside: Variations = [
  {
    title: "Falling on it past the face-off spots",
    verdict: "penalty",
    call: "Minor penalty · Goalie freezing outside the area · Rule 6.4.7 B",
    why: "The green area is where the goalie may freeze the puck. Orange's whole body is outside it.",
    length: 4.4,
    actors: [
      { id: "O", team: "orange", goalie: true, num: 30, path: [[0, 0.3, 2.4], [1.1, 0.9, 5.9], [1.7, 1.15, 7.4], [2.1, 1.2, 7.7], [4.4, 1.2, 7.7]], keys: [
        { t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.35, d: 0.45, e: "in", p: [P.kneel], stride: 0, h: 8, pitch: 50, sp: 38, py: 0.46, lh: [0.12, 0.1, 0.86], palmL: [0, -1, 0], blade: [-0.55, 0.02, 0.8], top: [-0.4, 0.45, 0.4] },
        { t: 1.9, d: 0.35, lh: [0.06, 0.09, 0.66], sp: 54, pitch: 56 },
      ] },
      { id: "B", team: "blue", num: 11, path: [[0, 2.2, 14.6], [1.2, 1.7, 11.2], [1.9, 1.6, 9.9], [4.4, 1.7, 9.7]], keys: [{ t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.4, d: 0.4, stride: 0, p: [P.low], h: 192 }, { t: 2.3, d: 0.5, py: 0.95, pitch: 12, sp: 10 }] },
    ],
    puck: [{ t: 0, at: [1.4, 0.02, 10.4] }, { t: 1.75, at: [1.18, 0.02, 8.3] }, { t: 2.2, at: [1.24, 0.02, 8.26] }, { t: 4.4, at: [1.24, 0.02, 8.26] }],
    cues: [
      { t: 0.4, to: 1.3, at: "O.feet", label: "Leaving the area", text: "The goalie skates out past the line between the end face-off spots.", side: "l" },
      { t: 1.9, to: 3.2, at: "O.feet", label: "Whole body outside", text: "Check skates and pads: no part of the goalie is touching the area.", side: "l" },
      { t: 1.85, to: 2.9, at: "O.lh", label: "Glove on the puck", text: "The goalie covers it on purpose and play stops." },
    ],
    contacts: [{ t: 1.78, at: "O.lh", label: "Puck covered" }],
    whistle: 2.3,
    zones: ["privileged"],
    cam: { dir: 78, up: 22, focus: ["O", { at: "B", from: 0.9 }, "puck", { at: [1, 0, 5.4], from: 1.4 }] },
  },
  {
    title: "Pinning it against the side boards",
    verdict: "penalty",
    call: "Minor penalty · Goalie holding the puck on the boards · Rule 6.4.7 B",
    why: "The goalie goes out to the side boards and holds the puck against them. That's outside the area too.",
    length: 4.6,
    actors: [
      { id: "O", team: "orange", goalie: true, num: 30, path: [[0, -6.4, 2.2], [1.2, -10.0, 3.6], [1.8, -11.4, 4.1], [2.2, -11.6, 4.15], [4.6, -11.6, 4.15]], keys: [
        { t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.3, d: 0.4, stride: 0, h: -86 }, { t: 1.5, d: 0.4, p: [P.oneKnee], pitch: 26, sp: 26, lh: { s: "world", v: [-12.36, 0.16, 4.1] }, palmL: [0, 0, 1], blade: [-0.5, 0.02, 0.6], top: [-0.36, 0.6, 0.3] },
      ] },
      { id: "B", team: "blue", num: 11, path: [[0, -9.2, 10.4], [1.4, -10.9, 7.0], [2.1, -11.2, 5.9], [4.6, -11.0, 5.9]], keys: [{ t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.5, d: 0.4, stride: 0, p: [P.low], h: 200, blade: [0.1, 0.02, 1.0] }, { t: 2.6, d: 0.5, py: 0.95, pitch: 12, sp: 10 }] },
    ],
    puck: [{ t: 0, at: [-12.35, 0.02, 8.4] }, { t: 1.85, at: [-12.4, 0.2, 4.15] }, { t: 2.05, at: [-12.36, 0.36, 4.18] }, { t: 4.6, at: [-12.36, 0.36, 4.18] }],
    cues: [
      { t: 0.3, to: 1.4, at: "O.feet", label: "Far from the crease", text: "The goalie has chased it all the way to the side boards.", side: "r" },
      { t: 1.95, to: 3.2, at: "O.lh", label: "Held on the boards", text: "The glove traps the puck against the boards so nobody can play it." },
    ],
    contacts: [{ t: 1.86, at: "O.lh", label: "Puck pinned" }],
    whistle: 2.6,
    zones: ["privileged"],
    cam: { dir: 86, up: 20, focus: ["O", { at: "B", from: 0.9 }, "puck"] },
  },
  {
    title: "Covering it out past the net",
    verdict: "penalty",
    call: "Minor penalty · Goalie freezing outside the area · Rules 2.3 B and 6.4.7 B",
    why: "Behind the goal line the green area ends. There the goalie must be touching the crease to freeze the puck, and orange isn't.",
    length: 4.4,
    actors: [
      { id: "O", team: "orange", goalie: true, num: 30, path: [[0, 0.8, 0.9], [1.0, 2.3, -0.4], [1.7, 3.5, -1.2], [2.1, 3.6, -1.3], [4.4, 3.6, -1.3]], keys: [
        { t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.3, d: 0.45, e: "in", p: [P.kneel], stride: 0, h: 118, pitch: 50, sp: 38, py: 0.46, lh: [0.12, 0.1, 0.86], palmL: [0, -1, 0], blade: [-0.55, 0.02, 0.8], top: [-0.4, 0.45, 0.4] },
        { t: 1.85, d: 0.35, lh: [0.06, 0.09, 0.66], sp: 54, pitch: 56 },
      ] },
      { id: "B", team: "blue", num: 11, path: [[0, 7.6, 4.6], [1.2, 6.4, 1.6], [1.9, 5.7, 0.3], [4.4, 5.6, 0.1]], keys: [{ t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.3, d: 0.4, stride: 0, p: [P.low], h: 218 }, { t: 2.3, d: 0.5, ...REST, h: 235 }] },
    ],
    puck: [{ t: 0, at: [5.6, 0.02, -2.4] }, { t: 1.7, at: [4.3, 0.02, -1.72] }, { t: 2.2, at: [4.24, 0.02, -1.66] }, { t: 4.4, at: [4.24, 0.02, -1.66] }],
    cues: [
      { t: 0.3, to: 1.2, at: "O.feet", label: "Goes out to the side", text: "The goalie leaves the crease and heads behind the goal line.", side: "l" },
      { t: 1.8, to: 2.8, at: "O.lh", label: "Smothers the puck", text: "The glove goes down on it to get a whistle." },
      { t: 1.9, to: 3.2, at: "O.feet", label: "Nothing in the crease", text: "Look back at the crease lines. No part of the goalie's body is still there.", side: "l" },
    ],
    contacts: [{ t: 1.74, at: "O.lh", label: "Puck covered" }],
    whistle: 2.3,
    zones: ["crease", "privileged"],
    cam: { dir: 24, up: 26, focus: ["O", { at: "B", from: 0.9 }, "puck", [0.9, 0, 0.6]] },
  },
  {
    title: "Playing it with the stick instead",
    verdict: "legal",
    call: "Play on · Rule 6.4.7 B",
    why: "The goalie may come out of the area and play the puck like anyone else, as far as the centre line. They just can't freeze it out there.",
    length: 4,
    actors: [
      { id: "O", team: "orange", goalie: true, num: 30, path: [[0, 0.2, 3.0], [1.2, 0.6, 6.6], [1.8, 0.7, 7.4], [2.6, 0.7, 7.5], [4, 0.5, 5.8]], keys: [
        { t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.3, d: 0.4, stride: 0, sy: -26, blade: [-0.6, 0.02, 0.5], pitch: 34, h: 4 }, { t: 1.8, d: 0.22, e: "in", sy: 22, blade: [0.0, 0.05, 0.95] }, { t: 2.5, d: 0.6, sy: 0, blade: [-0.12, 0.02, 0.62], pitch: 28 },
      ] },
      { id: "O2", team: "orange", num: 17, path: [[0, -3.2, 7.2], [2, -2.7, 9.8], [4, -1.9, 13.4]], keys: [{ t: 0, h: "v", look: "puck" }] },
      { id: "B", team: "blue", num: 11, path: [[0, 2.4, 14.4], [1.4, 1.9, 11.4], [2.4, 1.6, 10.2], [4, -0.2, 11.6]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.4, d: 0.5, h: 200, stride: 0 }, { t: 2.6, d: 0.6, h: "v" }] },
    ],
    puck: [{ t: 0, at: [0.7, 0.02, 10.6] }, { t: 1.6, at: [0.4, 0.02, 8.4] }, { t: 1.94, at: "O.blade" }, { t: 2.65, at: "O2.blade" }, { t: 4, at: "O2.blade" }],
    cues: [
      { t: 0.8, to: 1.7, at: "O.feet", label: "Outside the area", text: "The goalie is in the same place as in the first example.", side: "l" },
      { t: 1.75, to: 2.5, at: "O.blade", label: "Stick, no glove", text: "The puck is never covered, so play never stops." },
      { t: 2.6, to: 3.6, at: "O2.blade", label: "Puck keeps moving", text: "A teammate picks it up and off they go.", side: "l" },
    ],
    contacts: [{ t: 1.94, at: "O.blade", label: "Stick on puck" }],
    zones: ["privileged"],
    cam: { dir: 72, up: 20, focus: ["O", { at: "B", from: 0.5, to: 1.9 }, { at: "O2", from: 2 }] },
  },
];

export const pastCentre: Variations = [
  {
    title: "Passing from over the line",
    verdict: "penalty",
    call: "Minor penalty · Goalie past centre · Rule 6.4.7 A",
    why: "The goalie crosses the centre line and plays the puck. A teammate serves the penalty.",
    length: 4.4,
    actors: [
      { id: "O", team: "orange", goalie: true, num: 30, path: [[0, 0.2, 17.0], [1.2, 0.6, 20.8], [1.9, 0.75, 22.4], [2.8, 0.75, 22.9], [4.4, 0.6, 22.6]], keys: [
        { t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.4, d: 0.4, stride: 0.2, sy: -26, blade: [-0.6, 0.02, 0.5], pitch: 34 }, { t: 1.88, d: 0.22, e: "in", sy: 22, blade: [0.0, 0.05, 0.95] }, { t: 2.5, d: 0.6, sy: 0, blade: [-0.12, 0.02, 0.62], pitch: 28, h: 10 },
      ] },
      { id: "O2", team: "orange", num: 17, path: [[0, -4, 22.6], [2, -3.4, 25.6], [4.4, -2.4, 29.6]], keys: [{ t: 0, h: "v", look: "puck" }] },
      { id: "B", team: "blue", num: 11, path: [[0, 2.4, 28.4], [1.4, 2.0, 25.4], [2.4, 1.6, 24.8], [4.4, -0.4, 26.4]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.4, d: 0.5, h: 200, stride: 0 }, { t: 2.6, d: 0.6, h: "v" }] },
    ],
    puck: [{ t: 0, at: [0.7, 0.02, 25.2] }, { t: 1.7, at: [0.45, 0.02, 23.3] }, { t: 2.02, at: "O.blade" }, { t: 2.65, at: "O2.blade" }, { t: 4.4, at: "O2.blade" }],
    cues: [
      { t: 0.7, to: 1.8, at: "O.feet", label: "Crosses the red line", text: "The goalie's skates go over the centre line. That alone isn't a penalty.", side: "l" },
      { t: 1.85, to: 2.7, at: "O.blade", label: "Then plays the puck", text: "Playing the puck from there is. Where they started doesn't matter." },
    ],
    contacts: [{ t: 2.02, at: "O.blade", label: "Stick on puck" }],
    whistle: 2.5,
    zones: ["centre"],
    cam: { dir: 72, up: 18, focus: ["O", { at: "B", from: 0.5, to: 2.4 }, { at: [0.5, 0, 21.2], from: 0.6 }] },
  },
  {
    title: "Poke-checking an attacker",
    verdict: "penalty",
    call: "Minor penalty · Goalie past centre · Rule 6.4.7 A",
    why: "Joining in \"in any manner\" counts. Knocking the puck off an opponent over the line is still a penalty.",
    length: 4.2,
    actors: [
      { id: "O", team: "orange", goalie: true, num: 30, path: [[0, -0.6, 17.6], [1.2, -0.2, 21.2], [1.8, -0.1, 22.5], [2.6, -0.1, 22.9], [4.2, -0.2, 22.4]], keys: [
        { t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.4, d: 0.35, e: "in", stride: 0, py: 0.7, pitch: 46, sp: 26, sy: 24, blade: [-0.05, 0.02, 1.25], top: [-0.15, 0.5, 0.72] }, { t: 2.2, d: 0.6, py: 0.82, pitch: 28, sp: 14, sy: 0, blade: [-0.12, 0.02, 0.62], top: [-0.36, 0.62, 0.36] },
      ] },
      { id: "B", team: "blue", num: 11, path: [[0, 1.4, 28.4], [1.2, 0.5, 25.4], [1.8, 0.3, 24.5], [2.6, -0.6, 24.3], [4.2, -2.8, 24.6]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.3, d: 0.4, h: 186, stride: 0.2, blade: [0.1, 0.02, 0.95] }, { t: 2.2, d: 0.5, blade: [-0.34, 0.02, 0.98] }] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 1.74, at: "B.blade" }, { t: 2.5, at: [-2.6, 0.02, 24.2] }, { t: 4.2, at: [-4.8, 0.02, 24.8] }],
    cues: [
      { t: 0.8, to: 1.6, at: "O.feet", label: "Over the red line", text: "The goalie comes out to challenge and crosses the centre line.", side: "l" },
      { t: 1.7, to: 2.5, at: "O.blade", label: "Pokes it away", text: "The goalie doesn't need to keep the puck. Any touch is taking part in the play." },
    ],
    contacts: [{ t: 1.74, at: "O.blade", label: "Stick on puck" }],
    arm: 2.1,
    zones: ["centre"],
    cam: { dir: 70, up: 17, focus: ["O", { at: "B", from: 0.5 }] },
  },
  {
    title: "Blocking a pass with the pads",
    verdict: "penalty",
    call: "Minor penalty · Goalie past centre · Rule 6.4.7 A",
    why: "No stick is needed. Dropping in front of a pass past the centre line is still joining in the play.",
    length: 4.2,
    actors: [
      { id: "O", team: "orange", goalie: true, num: 30, path: [[0, -0.6, 17.6], [1.2, -0.3, 21.4], [1.8, -0.2, 22.6], [4.2, -0.2, 22.7]], keys: [
        { t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.45, d: 0.38, e: "in", p: [P.butterfly], h: 8, stride: 0 }, { t: 2.9, d: 0.7, py: 0.82, hang: 0, lf: [0.32, 0, 0.02], rf: [-0.32, 0, 0.02] },
      ] },
      { id: "B", team: "blue", num: 11, path: [[0, 1.4, 28.6], [1.2, 0.7, 26.4], [1.9, 0.5, 25.8], [4.2, 0.8, 25.6]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.0, d: 0.4, h: 184, stride: 0 }, ...push(1.8)] },
      { id: "B2", team: "blue", num: 7, path: [[0, -2.6, 23.0], [2, -2.2, 19.6], [4.2, -1.8, 17.6]], keys: [{ t: 0, h: "v", look: "puck" }] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 1.8, at: "B.blade" }, { t: 1.98, at: "O.lk", off: [0, -0.05, 0.18] }, { t: 2.6, at: [2.2, 0.02, 24.2] }, { t: 4.2, at: [3.8, 0.02, 24.8] }],
    cues: [
      { t: 0.7, to: 1.6, at: "O.feet", label: "Over the red line", text: "Both skates are past centre before the pass is made.", side: "l" },
      { t: 1.7, to: 2.6, at: "O.lk", label: "Gets in the way", text: "The goalie drops on purpose to stop the pass. \"In any manner\" covers the pads and body too." },
    ],
    contacts: [{ t: 1.98, at: "O.lk", label: "Puck hits pads" }],
    arm: 2.3,
    zones: ["centre"],
    cam: { dir: 66, up: 18, focus: ["O", { at: "B", from: 0.5 }, { at: [0, 0, 21.2], from: 0.6 }] },
  },
  {
    title: "Playing it before the line",
    verdict: "legal",
    call: "Play on · Rule 6.4.7 A",
    why: "The goalie comes a long way out, but plays the puck on their own side of the centre line.",
    length: 4,
    actors: [
      { id: "O", team: "orange", goalie: true, num: 30, path: [[0, 0.2, 14.0], [1.2, 0.6, 17.6], [1.8, 0.7, 18.4], [2.6, 0.7, 18.6], [4, 0.6, 17.6]], keys: [
        { t: 0, h: "v", look: "puck", stride: 1 }, { t: 1.3, d: 0.4, stride: 0, sy: -26, blade: [-0.6, 0.02, 0.5], pitch: 34, h: 4 }, { t: 1.8, d: 0.22, e: "in", sy: 22, blade: [0.0, 0.05, 0.95] }, { t: 2.5, d: 0.6, sy: 0, blade: [-0.12, 0.02, 0.62], pitch: 28 },
      ] },
      { id: "O2", team: "orange", num: 17, path: [[0, -4, 20.6], [2, -3.4, 23.6], [4, -2.4, 27]], keys: [{ t: 0, h: "v", look: "puck" }] },
      { id: "B", team: "blue", num: 11, path: [[0, 2.4, 25.4], [1.4, 1.9, 22.4], [2.4, 1.6, 21.2], [4, -0.2, 22.6]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.4, d: 0.5, h: 200, stride: 0 }, { t: 2.6, d: 0.6, h: "v" }] },
    ],
    puck: [{ t: 0, at: [0.7, 0.02, 21.6] }, { t: 1.6, at: [0.4, 0.02, 19.4] }, { t: 1.94, at: "O.blade" }, { t: 2.65, at: "O2.blade" }, { t: 4, at: "O2.blade" }],
    cues: [
      { t: 1.4, to: 2.6, at: "O.feet", label: "Short of the line", text: "The skates are on the goalie's own side of the red line when they play it.", side: "l" },
    ],
    contacts: [{ t: 1.94, at: "O.blade", label: "Stick on puck" }],
    zones: ["centre"],
    cam: { dir: 72, up: 18, focus: ["O", { at: "B", from: 0.5, to: 2.4 }, [0.5, 0, 21.2]] },
  },
];

export const holdsPuck: Variations = [
  {
    title: "Catching it and standing there",
    verdict: "penalty",
    call: "Minor penalty · Holding the puck over 3 seconds · Rule 6.4.7 C",
    why: "Nobody is near the goalie, so they have three seconds to put it back in play. They don't.",
    length: 5.8,
    actors: [
      { id: "O", team: "orange", goalie: true, num: 30, path: [[0, 0, 0.9], [2.4, 0.1, 1.0], [5.8, 0.1, 1.0]], from: "rest", keys: [
        { t: 0, h: -4, look: "puck", stride: 0 }, { t: 0.7, d: 0.35, lh: [0.5, 1.2, 0.42] }, { t: 1.1, d: 0.3, lh: [0.32, 0.95, 0.42], palmL: [-0.4, 0.6, 0.5] }, { t: 1.8, d: 0.6, py: 0.98, pitch: 10, sp: 8, look: [-3, 1, 6], lf: [0.24, 0, 0.02], rf: [-0.24, 0, 0.02] }, { t: 3.0, d: 0.7, look: [3, 1, 6] }, { t: 4.4, d: 0.4, look: "ahead" },
      ] },
      { id: "B", team: "blue", num: 11, path: [[0, -1.8, 8.6], [0.9, -1.2, 7.4], [2.2, -2.8, 7.4], [4, -5.2, 9.6], [5.8, -6.4, 12]], keys: [{ t: 0, h: 170, look: "puck" }, { t: 0, d: 0.1, stride: 0 }, ...push(0.75), { t: 1.3, d: 0.7, h: "v", stride: 0.7 }] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 0.75, at: "B.blade" }, { t: 1.1, at: "O.lh" }, { t: 5.8, at: "O.lh" }],
    cues: [
      { t: 1.15, to: 2.2, at: "O.lh", label: "Start counting", text: "Count from the moment the goalie has control." },
      { t: 2.3, to: 3.6, at: [1.0, 0.05, 2.1], label: "Nobody near", text: "The only attacker has turned and skated away. There's no pressure at all.", side: "r" },
      { t: 3.9, to: 5.2, at: "O.lh", label: "Still holding it", text: "Three seconds have gone and the puck is still in the glove." },
    ],
    contacts: [{ t: 1.1, at: "O.lh", label: "Caught" }],
    timer: { t: 1.1, to: 4.5, limit: 3, label: "In the glove" },
    whistle: 4.4,
    cam: { dir: 24, up: 17, focus: ["O", { at: "B", to: 0.7 }] },
  },
  {
    title: "Covering it with nobody around",
    verdict: "penalty",
    call: "Minor penalty · Holding the puck over 3 seconds · Rule 6.4.7 C",
    why: "Keeping a glove on the puck is holding it with the hand. With no pressure, the goalie has three seconds to move it.",
    length: 5.8,
    actors: [
      { id: "O", team: "orange", goalie: true, num: 30, path: [[0, -0.2, 0.9], [0.8, 0.2, 1.0], [5.8, 0.25, 1.0]], from: "rest", keys: [
        { t: 0, h: 0, look: "puck", stride: 0 }, { t: 0.65, d: 0.4, e: "in", p: [P.butterfly] }, { t: 0.95, d: 0.35, lh: [0.2, 0.09, 0.62], palmL: [0, -1, 0], sp: 36, pitch: 26 }, { t: 2.0, d: 0.6, look: [-3, 1, 6], sp: 28 }, { t: 3.2, d: 0.7, look: [3, 1, 6] },
      ] },
      { id: "B", team: "blue", num: 11, path: [[0, 1.8, 8.4], [0.6, 1.4, 7.4], [1.8, 3.2, 6.8], [3.6, 5.6, 8.6], [5.8, 6.6, 11.4]], keys: [{ t: 0, h: 190, look: "puck", stride: 0 }, ...push(0.4), { t: 0.9, d: 0.8, h: "v", stride: 0.7 }] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 0.4, at: "B.blade" }, { t: 1.15, at: [0.45, 0.02, 1.6] }, { t: 5.8, at: [0.46, 0.02, 1.58] }],
    cues: [
      { t: 1.25, to: 2.2, at: "O.lh", label: "Start counting", text: "Count from when the glove goes down on the puck." },
      { t: 2.2, to: 3.6, at: [0.9, 0.05, 2.5], label: "Nobody near", text: "Blue has skated off. No one is challenging for it.", side: "l" },
      { t: 4.1, to: 5.2, at: "O.lh", label: "Still covered", text: "The goalie looks around but never plays it." },
    ],
    contacts: [{ t: 1.2, at: "O.lh", label: "Covered" }],
    timer: { t: 1.2, to: 4.6, limit: 3, label: "Covered" },
    whistle: 4.5,
    cam: { dir: -22, up: 18, focus: ["O", { at: "B", to: 0.6 }] },
  },
  {
    title: "Skating around with it",
    verdict: "penalty",
    call: "Minor penalty · Holding the puck over 3 seconds · Rule 6.4.7 C",
    why: "The goalie is moving, but the puck isn't. It's in the glove for more than three seconds with nobody near.",
    length: 5.8,
    actors: [
      { id: "O", team: "orange", goalie: true, num: 30, path: [[0, 0, 0.9], [1.5, 0.1, 1.0], [2.8, 1.4, 2.3], [4.2, 2.7, 3.7], [5.8, 2.6, 4.4]], from: "rest", keys: [
        { t: 0, h: 4, look: "puck", stride: 0 }, { t: 0.7, d: 0.35, lh: [0.5, 1.2, 0.42] }, { t: 1.1, d: 0.3, lh: [0.34, 0.98, 0.42], palmL: [-0.4, 0.6, 0.5] }, { t: 1.6, d: 0.5, h: 42, stride: 0.6, look: "ahead", py: 0.93, pitch: 14 }, { t: 3.6, d: 0.7, look: [-3, 1, 10], stride: 0 }, { t: 4.2, d: 0.6, h: 10 },
      ] },
      { id: "B", team: "blue", num: 11, path: [[0, 1.4, 8.6], [0.9, 1.0, 7.4], [2.2, -1.2, 7.4], [4, -4.6, 9.2], [5.8, -6.0, 12]], keys: [{ t: 0, h: 188, look: "puck", stride: 0 }, ...push(0.75), { t: 1.3, d: 0.7, h: "v", stride: 0.7 }] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 0.75, at: "B.blade" }, { t: 1.1, at: "O.lh" }, { t: 5.8, at: "O.lh" }],
    cues: [
      { t: 1.15, to: 2.2, at: "O.lh", label: "Start counting", text: "Count from the catch. Skating with it doesn't restart the count." },
      { t: 2.4, to: 3.7, at: "O.lh", label: "Glove stays shut", text: "The goalie wanders out and never puts the puck down." },
      { t: 4.1, to: 5.2, at: "O.head", label: "No pressure", text: "There's no attacker anywhere close, so there's no excuse to hold it." },
    ],
    contacts: [{ t: 1.1, at: "O.lh", label: "Caught" }],
    timer: { t: 1.1, to: 4.5, limit: 3, label: "In the glove" },
    whistle: 4.4,
    cam: { dir: 20, up: 18, focus: ["O", { at: "B", to: 0.7 }] },
  },
  {
    title: "Moved on inside three seconds",
    verdict: "legal",
    call: "Play on · Rules 6.4.7 C and 6.4.20 D",
    why: "The goalie catches it, has a look and rolls it out to the side for a teammate. That's quick enough, and goalies may roll it.",
    length: 4.8,
    actors: [
      { id: "O", team: "orange", goalie: true, num: 30, path: [[0, 0, 0.9], [2.4, 0.1, 1.0], [4.8, 0.1, 1.0]], from: "rest", keys: [
        { t: 0, h: -4, look: "puck", stride: 0 }, { t: 0.7, d: 0.35, lh: [0.5, 1.2, 0.42] }, { t: 1.1, d: 0.3, lh: [0.34, 0.98, 0.42], palmL: [-0.4, 0.6, 0.5] }, { t: 1.6, d: 0.5, h: 66, look: "O2" },
        { t: 2.0, d: 0.45, py: 0.62, pitch: 44, sp: 34, lh: [0.3, 0.12, 0.5], palmL: [0, -0.4, 1], curlL: 0.3 }, { t: 2.5, d: 0.25, lh: [0.26, 0.14, 0.95] }, { t: 3.0, d: 0.6, py: 0.82, pitch: 28, sp: 14, lh: [0.46, 0.72, 0.36], h: 30, look: "puck" },
      ] },
      { id: "O2", team: "orange", num: 17, path: [[0, 5.8, -0.8], [2.0, 4.6, 0.2], [3.3, 3.6, 1.2], [4.8, 3.2, 4.2]], keys: [{ t: 0, h: "v", look: "O", stride: 0.4 }, { t: 2.6, d: 0.6, h: -8, look: "puck" }] },
      { id: "B", team: "blue", num: 11, path: [[0, -1.8, 8.6], [0.9, -1.2, 7.4], [2.2, -2.2, 7.6], [4.8, -3.6, 9.6]], keys: [{ t: 0, h: 170, look: "puck", stride: 0 }, ...push(0.75), { t: 1.3, d: 0.7, h: "v", stride: 0.7 }] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 0.75, at: "B.blade" }, { t: 1.1, at: "O.lh" }, { t: 2.62, at: "O.lh" }, { t: 3.4, at: "O2.blade" }, { t: 4.8, at: "O2.blade" }],
    cues: [
      { t: 1.15, to: 1.9, at: "O.lh", label: "Start counting", text: "The same catch and the same count as the penalties." },
      { t: 2.1, to: 2.75, at: "O.lh", label: "Straight down and out", text: "The goalie looks for a teammate and rolls it to the side, not up the floor.", side: "l" },
      { t: 3.3, to: 4.2, at: "O2.blade", label: "Back in play", text: "It's gone before three seconds is up. It isn't a hand pass, because the teammate gets it out to the side, deep in orange's own end." },
    ],
    contacts: [{ t: 1.1, at: "O.lh", label: "Caught" }, { t: 2.6, at: "O.lh", label: "Released" }],
    timer: { t: 1.1, to: 2.6, limit: 3, label: "In the glove" },
    cam: { dir: 14, up: 20, focus: ["O", { at: "O2", from: 1.4 }, { at: "B", to: 0.7 }] },
  },
];

export const netOff: Variations = [
  {
    title: "Shoving the post with an arm",
    verdict: "penalty",
    call: "Penalty shot · Net pushed off on a clear chance · Rule 6.4.35 F",
    why: "Blue is in alone with only the goalie to beat, and the goalie pushes the net off. On a breakaway or a clear chance that's a penalty shot at any time in the game.",
    length: 4.2,
    actors: [
      { id: "O", team: "orange", goalie: true, num: 30, path: [[0, 0.1, 0.8], [1.0, 0.35, 0.62], [4.2, 0.35, 0.62]], from: "rest", keys: [
        { t: 0, h: 5, look: "puck", stride: 0 }, { t: 0.9, d: 0.4, lh: { s: "world", v: [0.84, 0.86, 0.08] }, palmL: [0.4, 0, -1], h: 20, look: [0.9, 0.8, 0] },
        { t: 1.42, d: 0.25, e: "in", lh: { s: "world", v: [0.9, 0.8, -0.34] }, sy: 34, roll: -8, look: [0.9, 0.8, -0.3] }, { t: 2.0, d: 0.5, lh: [0.46, 0.72, 0.36], sy: 0, roll: 0, look: "puck", palmL: [0, 0, 1] },
      ] },
      { id: "B", team: "blue", num: 11, path: [[0, -2.6, 6.4], [1.4, -1.5, 3.8], [2.2, -1.2, 3.1], [4.2, -1.2, 3.0]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.6, d: 0.5, h: 165, stride: 0 }] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 4.2, at: "B.blade" }],
    net: [{ t: 1.48, d: 0.35, at: [0.05, 0, -0.5], turn: 24 }],
    cues: [
      { t: 0.95, to: 1.45, at: "O.lh", label: "Hand goes to the post", text: "The goalie looks at the post and reaches for it instead of facing the shooter." },
      { t: 1.6, to: 2.8, at: [0.9, 0.6, -0.35], label: "Net off its pegs", text: "The net moves because it was pushed. Nobody fell into it." },
    ],
    contacts: [{ t: 1.48, at: "O.lh", label: "Hand on post" }],
    whistle: 1.9,
    cam: { dir: 42, up: 18, focus: ["O", { at: "B", from: 0.8, to: 1.6 }, [0, 1.1, -0.8]] },
  },
  {
    title: "Kicking the post with a pad",
    verdict: "penalty",
    call: "Minor penalty · Delay of game · Rule 6.4.8 A (penalty shot in the last 2 minutes or overtime)",
    why: "The goalie drives a pad into the post while the puck is well out to the side. There's no clear chance to score, so it's a minor and not a penalty shot.",
    length: 4.2,
    actors: [
      { id: "O", team: "orange", goalie: true, num: 30, path: [[0, 0, 0.8], [1.0, -0.3, 0.55], [4.2, -0.3, 0.55]], from: "rest", keys: [
        { t: 0, h: 10, look: "puck", stride: 0 }, { t: 0.7, d: 0.4, e: "in", p: [P.oneKnee], hang: 0.9, py: 0.5, lf: [0.3, 0.1, -0.25], rf: [-0.24, 0.12, 0.3], onR: 1, lh: [0.5, 0.55, 0.3], blade: [0.0, 0.02, 0.62], top: [-0.3, 0.55, 0.38], look: "puck" },
        { t: 1.15, d: 0.25, rf: [-0.2, 0.16, 0.36], look: [-0.9, 0.3, 0] }, { t: 1.42, d: 0.2, e: "in", rf: [-0.6, 0.12, -0.66], hang: 1 }, { t: 2.1, d: 0.5, rf: [-0.46, 0.1, -0.2], look: "puck" },
      ] },
      { id: "B", team: "blue", num: 11, path: [[0, 7.4, 8.6], [1.4, 6.2, 6.2], [2.2, 5.9, 5.6], [4.2, 5.8, 5.4]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.6, d: 0.5, h: 220, stride: 0 }] },
      { id: "O2", team: "orange", num: 3, path: [[0, 4.6, 5.4], [1.4, 4.4, 4.5], [4.2, 4.3, 4.2]], keys: [{ t: 0, h: 40, look: "puck", stride: 0, p: [P.low] }] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 4.2, at: "B.blade" }],
    net: [{ t: 1.56, d: 0.35, at: [-0.05, 0, -0.5], turn: -24 }],
    cues: [
      { t: 1.1, to: 1.55, at: "O.rf", label: "Leg loads up", text: "The goalie checks the post and lifts the leg next to it.", side: "l" },
      { t: 1.65, to: 2.8, at: [-0.9, 0.6, -0.35], label: "Net knocked back", text: "The puck is on the other side, so that kick wasn't a save.", side: "l" },
    ],
    contacts: [{ t: 1.58, at: "O.rf", label: "Pad hits post" }],
    whistle: 2.0,
    cam: { dir: -38, up: 18, focus: ["O", { at: "B", to: 0.5 }, [0, 1.1, -0.8]] },
  },
  {
    title: "A skater shoves the net off",
    verdict: "penalty",
    call: "Minor penalty · Delay of game · Rule 6.4.8 A (penalty shot in the last 2 minutes or overtime)",
    why: "The rule covers every player, not just the goalie. A defender pushes the post off to stop play while blue is still out wide.",
    length: 4.2,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, 2.7, 2.6], [1.0, 1.65, 0.95], [1.5, 1.42, 0.55], [4.2, 1.4, 0.5]], keys: [
        { t: 0, h: "v", look: "puck" }, { t: 0.9, d: 0.4, h: 226, stride: 0, look: [0.9, 0.8, 0], onR: 0, rh: { s: "world", v: [0.96, 0.95, 0.08] }, palmR: [0, 0, 1], curlR: 0, blade: [0.7, 0.02, 0.7], top: [0.4, 0.85, 0.3] },
        { t: 1.42, d: 0.25, e: "in", rh: { s: "world", v: [0.96, 0.88, -0.34] }, pitch: 40, sp: 32, pz: 0.05, sy: 20 }, { t: 2.0, d: 0.5, ...REST, look: "puck", h: 280 },
      ] },
      { id: "G", team: "orange", goalie: true, num: 30, path: [[0, -0.2, 0.9], [1.4, -0.45, 0.85], [4.2, -0.5, 0.85]], keys: [{ t: 0, h: -15, look: "puck", stride: 0 }, { t: 1, d: 0.5, h: -30 }] },
      { id: "B", team: "blue", num: 11, path: [[0, -7.6, 8.4], [1.4, -6.3, 6.0], [2.2, -5.9, 5.4], [4.2, -5.8, 5.2]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.6, d: 0.5, h: 140, stride: 0 }] },
      { id: "O2", team: "orange", num: 17, path: [[0, -6.0, 5.0], [1.4, -5.3, 3.5], [4.2, -5.1, 3.2]], keys: [{ t: 0, h: -40, look: "puck", stride: 0, p: [P.low] }] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 4.2, at: "B.blade" }],
    net: [{ t: 1.48, d: 0.35, at: [0.05, 0, -0.5], turn: 24 }],
    cues: [
      { t: 0.4, to: 1.3, at: "O.head", label: "Not watching the puck", text: "Blue is attacking down the other side, but orange is looking at the post." },
      { t: 1.35, to: 1.95, at: "O.rh", label: "Reaches for the post", text: "One hand comes off the stick and pushes." },
      { t: 2.0, to: 3.0, at: [0.87, 0.6, -0.8], label: "Net off its pegs", text: "Nobody ran into it. The net only moved because it was pushed." },
    ],
    contacts: [{ t: 1.48, at: "O.rh", label: "Hand on post" }],
    whistle: 1.9,
    cam: { dir: 126, up: 22, focus: ["O", "G", { at: "B", to: 0.5 }, [0, 1.1, -0.8]] },
  },
  {
    title: "Bumped, but it stays on",
    verdict: "legal",
    call: "Play on · Rule 6.4.8 A (only a deliberate push is a penalty)",
    why: "The goalie slides into the post making a real save and the net holds. Had it come off by accident: whistle, reset the net, no penalty.",
    length: 4.2,
    actors: [
      { id: "O", team: "orange", goalie: true, num: 30, path: [[0, -0.55, 0.75], [1.2, -0.5, 0.7], [1.62, 0.42, 0.36], [2.0, 0.6, 0.2], [4.2, 0.6, 0.2]], keys: [
        { t: 0, h: -12, look: "puck", stride: 0 }, { t: 1.1, d: 0.3, e: "in", p: [P.butterfly], h: 14, lh: [0.62, 0.45, 0.32] }, { t: 1.62, d: 0.2, e: "out", roll: -12, sr: 10, lh: [0.55, 0.6, 0.2] }, { t: 2.3, d: 0.6, roll: 0, sr: 0, lh: [0.5, 0.52, 0.3] },
      ] },
      { id: "B2", team: "blue", num: 7, path: [[0, -3.2, 4.4], [1, -2.6, 3.2], [4.2, -2.4, 2.8]], keys: [{ t: 0, h: 140, look: "puck" }, { t: 0.2, d: 0.5, h: 95, stride: 0 }, ...push(0.95)] },
      { id: "B", team: "blue", num: 11, path: [[0, 2.8, 4.4], [1.0, 1.9, 2.6], [1.6, 1.6, 2.2], [4.2, 1.6, 2.2]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 0.7, d: 0.4, h: 205, stride: 0 }, ...push(1.42)] },
    ],
    puck: [{ t: 0, at: "B2.blade" }, { t: 0.95, at: "B2.blade" }, { t: 1.32, at: "B.blade" }, { t: 1.42, at: "B.blade" }, { t: 1.6, at: "O.lk", off: [0.1, 0.05, 0.16] }, { t: 2.2, at: [2.8, 0.02, 1.4] }, { t: 4.2, at: [4.6, 0.02, 1.6] }],
    cues: [
      { t: 1.12, to: 1.62, at: "O.chest", label: "Sliding to the shot", text: "The goalie is going across to stop a one-timer. The movement has a reason.", side: "l" },
      { t: 1.8, to: 2.9, at: "O.lk", label: "Carried into post", text: "They hit the post at the end of the slide, with no separate push or kick, and both posts stay on their pegs." },
    ],
    contacts: [{ t: 1.6, at: "puck", label: "Save" }, { t: 1.76, at: [0.89, 0.35, 0.02], label: "Slides into post" }],
    cam: { dir: 84, up: 20, focus: ["O", { at: "B", from: 0.8 }, [0, 1.1, -0.8]] },
  },
];
