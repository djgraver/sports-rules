import { P, REST, push } from "../poses.ts";
import type { Actor, Key, Variations } from "../types.ts";

/** Referee with a straight arm up: a penalty is coming. */
const armUp = (t: number): Key => ({ t, d: 0.35, rh: { s: "chest", v: [-0.22, 0.6, 0.02] }, palmR: [0, 0, 1], curlR: 0, sp: 2, pitch: 4 });
const armDown = (t: number): Key => ({ t, d: 0.4, rh: { s: "chest", v: [-0.27, -0.52, 0.08] } });
/** Hand to the mouth for the whistle. */
const blow = (t: number): Key => ({ t, d: 0.25, lh: { s: "head", v: [0.03, -0.09, 0.15] }, palmL: [0, 0, -1], curlL: 0.8 });

const mate = (id: string, num: number, path: Actor["path"]): Actor => ({ id, team: "orange", num, path, keys: [{ t: 0, h: "v", look: "puck" }] });

export const tooMany: Variations = [
  {
    title: "New player jumps on early and plays it",
    verdict: "penalty",
    call: "Bench minor · Too many players · Rule 6.4.6 B",
    why: "The player coming off is well outside the 3 m zone when the new player joins and plays the puck.",
    length: 4.6,
    actors: [
      { id: "O", team: "orange", num: 12, path: [[0, 2.4, 12.6], [1.4, 5.2, 15.0], [2.4, 7.3, 16.6], [3.4, 9.6, 17.7], [4.6, 11.6, 17.9]], keys: [{ t: 0, h: "v", look: [12.5, 1, 17.8] }, { t: 0.1, d: 0.1, stride: 0.6 }] },
      { id: "N", team: "orange", num: 27, path: [[0, 13.3, 17.8], [0.6, 13.1, 17.8], [1.4, 11.2, 17.9], [2.3, 8.8, 19.4], [3.4, 6.4, 21.6], [4.6, 4.2, 24.6]], from: "rest", keys: [{ t: 0, h: -90, look: "puck" }, { t: 0.7, d: 0.4, h: "v", stride: 1 }] },
      mate("O3", 3, [[0, -0.6, 19.4], [2.3, 0.8, 21.6], [4.6, 1.8, 25]]),
      mate("O4", 17, [[0, 3.6, 21.4], [2.3, 4.6, 23.4], [4.6, 5.6, 27]]),
      mate("O5", 8, [[0, 0.6, 15.6], [2.3, 1.8, 17.8], [4.6, 2.6, 21]]),
      { id: "B", team: "blue", num: 5, path: [[0, 10.4, 23.8], [1.4, 9.8, 22.0], [2.4, 8.8, 21.2], [4.6, 6.6, 23.6]], keys: [{ t: 0, h: "v", look: "puck" }] },
    ],
    puck: [{ t: 0, at: [5.4, 0.02, 18.6] }, { t: 2.05, at: [8.35, 0.02, 20.2] }, { t: 2.3, at: "N.blade" }, { t: 4.6, at: "N.blade" }],
    cues: [
      { t: 0.7, to: 2.0, at: "O.head", label: "Coming off, too far out", text: "Watch the player leaving first. They have to be within 3 m of the bench before anyone comes on.", side: "l" },
      { t: 1.1, to: 2.2, at: "N.head", label: "Already on the floor", text: "The new player is on. Count skaters: that makes five." },
      { t: 2.35, to: 3.4, at: "N.blade", label: "Plays the puck", text: "The new player plays the puck, which leaves no doubt." },
    ],
    contacts: [{ t: 2.28, at: "N.blade", label: "New player on puck" }],
    benchGap: { actor: "O", t: 0.7, to: 2.6 },
    whistle: 2.6,
    zones: ["bench"],
    cam: { dir: -62, up: 24, focus: ["O", "N", { at: "O5", to: 1.4 }] },
  },
  {
    title: "Player going off plays the puck",
    verdict: "penalty",
    call: "Bench minor · Too many players · Rule 6.4.6 B",
    why: "The change was close enough to the bench, but the player leaving then plays the puck while the new one is on.",
    length: 4.4,
    actors: [
      { id: "O", team: "orange", num: 12, path: [[0, 5.8, 15.0], [1.2, 9.2, 16.8], [2.0, 10.5, 17.3], [2.8, 11.1, 17.5], [4.4, 11.9, 17.8]], keys: [{ t: 0, h: "v", look: [12.5, 1, 17.8] }, { t: 1.4, d: 0.3, look: "puck", stride: 0.2 }, { t: 1.7, d: 0.3, h: 20, p: [P.low], blade: [-0.05, 0.02, 1.1], sy: -20 }, { t: 2.15, d: 0.22, sy: 20, blade: [0.3, 0.05, 1.1] }, { t: 2.8, d: 0.6, ...REST, h: "v" }] },
      { id: "N", team: "orange", num: 27, path: [[0, 13.3, 18.3], [0.9, 13.1, 18.2], [1.6, 11.6, 18.5], [2.6, 9.4, 20.2], [4.4, 6.6, 24]], from: "rest", keys: [{ t: 0, h: -90, look: "ahead" }, { t: 1.0, d: 0.4, h: "v", stride: 1 }] },
      mate("O3", 3, [[0, 1.4, 19.4], [2.3, 2.8, 21.6], [4.4, 3.8, 25]]),
      { id: "B", team: "blue", num: 5, path: [[0, 8.4, 24.8], [1.4, 9.3, 21.8], [2.2, 9.6, 20.4], [4.4, 7.4, 20.6]], keys: [{ t: 0, h: "v", look: "puck" }] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 0.9, at: "B.blade" }, { t: 2.2, at: "O.blade" }, { t: 3.2, at: [6.6, 0.02, 20.8] }, { t: 4.4, at: [4.4, 0.02, 22.6] }],
    cues: [
      { t: 1.0, to: 1.8, at: "N.head", label: "Replacement is on", text: "The new player has already joined the play." },
      { t: 1.75, to: 2.6, at: "O.blade", label: "Reaches for the puck", text: "The player leaving puts the stick out on purpose. If the puck just hits them, there's no penalty.", side: "l" },
    ],
    contacts: [{ t: 2.22, at: "O.blade", label: "Leaving player on puck" }],
    benchGap: { actor: "O", t: 0.6, to: 1.9 },
    whistle: 2.5,
    zones: ["bench"],
    cam: { dir: -58, up: 22, focus: ["O", "N", { at: "B", from: 1.2 }] },
  },
  {
    title: "Clean change",
    verdict: "legal",
    call: "Play on · Rule 5.5.4 B",
    why: "The player leaving is inside the 3 m zone before the new player steps on, and neither touches the puck.",
    length: 4.4,
    actors: [
      { id: "O", team: "orange", num: 12, path: [[0, 4.4, 14.2], [1.3, 8.8, 16.6], [2.0, 10.7, 17.3], [2.9, 12.2, 17.5], [3.4, 13.1, 17.5], [4.4, 13.3, 17.5]], keys: [{ t: 0, h: "v", look: [12.5, 1, 17.8] }] },
      { id: "N", team: "orange", num: 27, path: [[0, 13.3, 18.4], [1.75, 13.3, 18.4], [2.5, 11.8, 18.5], [3.4, 9.2, 20.4], [4.4, 7, 23]], from: "rest", keys: [{ t: 0, h: -90, look: "O" }, { t: 1.9, d: 0.4, h: "v", stride: 1, look: "puck" }] },
      mate("O3", 3, [[0, 1.4, 19.4], [2.3, 2.8, 21.6], [4.4, 3.8, 25]]),
      { id: "B", team: "blue", num: 5, path: [[0, 3.6, 25.4], [2, 5.4, 22.6], [4.4, 5.6, 18.6]], keys: [{ t: 0, h: "v", look: "puck" }] },
    ],
    puck: [{ t: 0, at: "B.blade" }, { t: 4.4, at: "B.blade" }],
    cues: [
      { t: 0.8, to: 1.9, at: "O.head", label: "Watch the distance", text: "The new player waits at the gate while the other one comes in.", side: "l" },
      { t: 1.95, to: 3.0, at: "N.head", label: "Steps on inside 3 m", text: "The change happens only once the gap is under 3 m." },
    ],
    contacts: [{ t: 2.05, at: "N.feet", label: "New player steps on" }],
    benchGap: { actor: "O", t: 0.6, to: 2.6 },
    zones: ["bench"],
    cam: { dir: -58, up: 22, focus: ["O", "N"] },
  },
];

/** Tripped from behind at time t: the feet stop and the body keeps going. */
export const tripped = (t: number): Key[] => [
  { t, d: 0.22, p: [P.stumble], stride: 0 },
  { t: t + 0.2, d: 0.4, e: "in", p: [P.prone] },
  { t: t + 1.4, d: 0.7, p: [P.handsAndKnees] },
];

export const delayedPenalty: Variations = [
  {
    title: "Trip, then a goal",
    verdict: "legal",
    tag: "Goal counts",
    call: "Goal counts · the minor is wiped off · Rule 6.3 C",
    why: "Orange trips blue but blue keeps the puck, so the arm goes up and play carries on. Blue scores, so the minor isn't served.",
    length: 5,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, 1.4, 13.6], [1.0, 1.1, 10.2], [1.4, 1.0, 8.9], [2.0, 0.9, 7.4], [2.6, 0.85, 6.9], [5, 0.85, 6.85]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 0.7, d: 0.3, blade: [-0.5, 0.02, 0.8] }, { t: 1.05, d: 0.2, blade: [-0.1, 0.02, 1.15] }, { t: 1.3, d: 0.1, h: 182 }, ...tripped(1.4)], stick: { until: 1.65 } },
      { id: "O", team: "orange", num: 21, path: [[0, 2.7, 14.4], [1.0, 1.95, 11.2], [1.4, 1.75, 10.1], [2.2, 2.0, 8.8], [3.2, 1.6, 6.4], [5, 1.0, 4.4]], keys: [{ t: 0, h: "v", look: "B", stride: 1 }, { t: 1.0, d: 0.38, e: "in", p: [P.reach], onR: 0, rh: [-0.45, 0.8, 0.1], blade: [0.68, 0.05, 1.0], top: [0.2, 0.66, 0.5], sy: 16, h: 184 }, { t: 1.7, d: 0.5, ...REST, h: "v", look: "puck" }] },
      { id: "B2", team: "blue", num: 11, path: [[0, -2.6, 12.0], [1.4, -2.0, 7.6], [2.2, -1.7, 5.6], [5, -1.4, 3.8]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.9, d: 0.4, h: 165, stride: 0 }, ...push(2.65), { t: 3.3, d: 0.5, top: [0.2, 1.4, 0.35], blade: [-0.3, 2.2, 0.8], py: 0.97, pitch: 10 }] },
      { id: "G", team: "orange", goalie: true, num: 30, path: [[0, 0.2, 0.9], [2.4, -0.4, 0.9], [5, -0.35, 0.85]], keys: [{ t: 0, h: 0, look: "puck", stride: 0 }, { t: 2.6, d: 0.35, p: [P.butterfly], h: -20 }] },
      { id: "R", team: "ref", path: [[0, 5.4, 12.4], [1.6, 4.6, 9.4], [3, 4.0, 6.8], [5, 3.8, 6.2]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.2, d: 0.6, h: 235 }, armUp(1.6), blow(3.0), armDown(3.6)] },
    ],
    props: [{ kind: "stick", team: "blue", from: 1.65, keys: [{ t: 1.65, at: [0.4, 0.4, 7.8], rot: [0, 60, 15] }, { t: 1.95, at: [-0.2, 0.02, 6.6], rot: [0, 90, 0], arc: true }, { t: 2.4, at: [-0.4, 0.02, 6.2], rot: [0, 110, 0] }] }],
    puck: [{ t: 0, at: "B.blade" }, { t: 1.24, at: "B.blade" }, { t: 1.95, at: "B2.blade" }, { t: 2.65, at: "B2.blade" }, { t: 2.92, at: [0.5, 0.3, -0.2] }, { t: 3.2, at: [0.4, 0.02, -0.8] }, { t: 5, at: [0.4, 0.02, -0.8] }],
    cues: [
      { t: 1.1, to: 1.7, at: "O.blade", label: "Stick in the skates", text: "Orange's stick goes between blue's skates, not on the puck." },
      { t: 1.75, to: 2.9, at: "R.rh", label: "Arm up, no whistle", text: "Blue still has the puck, so put your arm up and let it run." },
      { t: 2.95, to: 4.0, at: [0.3, 0.6, 0], label: "Blue scores", text: "The goal goes in before the whistle. It counts and the minor is cancelled.", side: "l" },
    ],
    contacts: [{ t: 1.4, at: "O.blade", label: "Stick on skates" }],
    whistle: 3.1,
    cam: { dir: -44, up: 20, focus: ["B", { at: "O", to: 2 }, { at: "B2", from: 1.8 }, { at: "R", from: 1.4 }, { at: "G", from: 2 }] },
  },
  {
    title: "Trip, then orange gets the puck",
    verdict: "penalty",
    call: "Minor penalty · Tripping · whistle on possession · Rules 6.3 B and 6.4.33",
    why: "The same trip, but orange gains control before blue can score. Blow the whistle straight away and the minor is served.",
    length: 4.6,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, 1.4, 13.6], [1.0, 1.1, 10.2], [1.4, 1.0, 8.9], [2.0, 0.9, 7.4], [2.6, 0.85, 6.9], [4.6, 0.85, 6.85]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 0.7, d: 0.3, blade: [-0.5, 0.02, 0.8] }, { t: 1.05, d: 0.2, blade: [-0.1, 0.02, 1.15] }, { t: 1.3, d: 0.1, h: 182 }, ...tripped(1.4)], stick: { until: 1.65 } },
      { id: "O", team: "orange", num: 21, path: [[0, 2.7, 14.4], [1.0, 1.95, 11.2], [1.4, 1.75, 10.1], [2.2, 2.0, 8.8], [3.2, 1.8, 7.0], [4.6, 1.8, 6.4]], keys: [{ t: 0, h: "v", look: "B", stride: 1 }, { t: 1.0, d: 0.38, e: "in", p: [P.reach], onR: 0, rh: [-0.45, 0.8, 0.1], blade: [0.68, 0.05, 1.0], top: [0.2, 0.66, 0.5], sy: 16, h: 184 }, { t: 1.7, d: 0.5, ...REST, h: "v", look: "puck" }] },
      { id: "B2", team: "blue", num: 11, path: [[0, -3.6, 11.6], [1.4, -3.0, 7.6], [2.2, -2.7, 6.2], [4.6, -2.2, 6]], keys: [{ t: 0, h: "v", look: "puck" }] },
      { id: "O2", team: "orange", num: 3, path: [[0, 0.2, 4.0], [1.6, -0.8, 5.0], [2.4, -1.6, 5.8], [3.2, -2.0, 7.6], [4.6, -2.0, 9.4]], keys: [{ t: 0, h: 10, look: "puck" }, { t: 1.6, d: 0.4, h: -30 }, { t: 2.4, d: 0.6, h: "v" }] },
      { id: "R", team: "ref", path: [[0, 5.4, 12.4], [1.6, 4.6, 9.4], [3, 4.0, 8.0], [4.6, 3.8, 7.8]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.2, d: 0.6, h: 235 }, armUp(1.6), blow(2.45)] },
    ],
    props: [{ kind: "stick", team: "blue", from: 1.65, keys: [{ t: 1.65, at: [0.4, 0.4, 7.8], rot: [0, 60, 15] }, { t: 1.95, at: [-0.1, 0.02, 6.6], rot: [0, 90, 0], arc: true }, { t: 2.4, at: [-0.3, 0.02, 6.4], rot: [0, 110, 0] }] }],
    puck: [{ t: 0, at: "B.blade" }, { t: 1.24, at: "B.blade" }, { t: 2.3, at: "O2.blade" }, { t: 4.6, at: "O2.blade" }],
    cues: [
      { t: 1.1, to: 1.7, at: "O.blade", label: "Stick in the skates", text: "The stick takes blue's feet away." },
      { t: 1.75, to: 2.5, at: "R.rh", label: "Arm goes up", text: "Signal the delayed penalty while blue's team can still play the puck." },
      { t: 2.35, to: 3.4, at: "O2.blade", label: "Orange in control", text: "Possession means control. A bounce off the goalie or a skate doesn't end the play.", side: "l" },
    ],
    contacts: [{ t: 1.4, at: "O.blade", label: "Stick on skates" }],
    whistle: 2.55,
    cam: { dir: -28, up: 20, focus: ["B", { at: "O", to: 2.2 }, { at: "O2", from: 1.4 }, { at: "R", from: 1.2 }] },
  },
  {
    title: "Major foul, then a goal",
    verdict: "penalty",
    call: "Goal counts · the major is still served · Rule 6.3 C",
    why: "A reckless hit from behind is a major. Blue scoring wipes off a minor, never a major.",
    length: 5,
    actors: [
      { id: "B", team: "blue", num: 7, path: [[0, 1.2, 13.4], [1.0, 1.0, 10.4], [1.42, 0.95, 9.2], [1.9, 0.9, 7.8], [2.5, 0.88, 7.1], [5, 0.88, 7.05]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 0.7, d: 0.3, blade: [-0.5, 0.02, 0.8] }, { t: 1.05, d: 0.2, blade: [-0.1, 0.02, 1.15] }, { t: 1.42, d: 0.12, e: "out", limp: 1, hp: -28, sp: -14, pitch: 16, h: 184 }, { t: 1.55, d: 0.25, p: [P.stumble], stride: 0, hp: 0 }, { t: 1.75, d: 0.4, e: "in", p: [P.prone], limp: 0.9 }], stick: { until: 1.7 } },
      { id: "O", team: "orange", num: 21, path: [[0, 1.6, 17.6], [1.0, 1.1, 12.2], [1.4, 0.97, 9.85], [2.0, 1.4, 8.8], [3.2, 2.2, 8.0], [5, 2.4, 7.6]], keys: [{ t: 0, h: "v", look: "B", stride: 1 }, { t: 0.95, d: 0.3, p: [P.crossLoad], h: 184 }, { t: 1.26, d: 0.16, e: "in", p: [P.crossHit], stride: 0 }, { t: 1.8, d: 0.6, ...REST, look: "puck" }] },
      { id: "B2", team: "blue", num: 11, path: [[0, -2.6, 12.0], [1.4, -2.0, 7.6], [2.2, -1.7, 5.6], [5, -1.4, 3.8]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.9, d: 0.4, h: 165, stride: 0 }, ...push(2.65), { t: 3.3, d: 0.5, look: "B", h: 60 }] },
      { id: "G", team: "orange", goalie: true, num: 30, path: [[0, 0.2, 0.9], [2.4, -0.4, 0.9], [5, -0.35, 0.85]], keys: [{ t: 0, h: 0, look: "puck", stride: 0 }, { t: 2.6, d: 0.35, p: [P.butterfly], h: -20 }] },
      { id: "R", team: "ref", path: [[0, 5.4, 12.8], [1.6, 4.6, 9.8], [3, 4.0, 7.2], [5, 3.8, 6.6]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.2, d: 0.6, h: 235 }, armUp(1.65), blow(3.0)] },
    ],
    props: [{ kind: "stick", team: "blue", from: 1.7, keys: [{ t: 1.7, at: [0.4, 0.4, 7.8], rot: [0, 60, 15] }, { t: 2.0, at: [-0.2, 0.02, 6.6], rot: [0, 90, 0], arc: true }, { t: 2.4, at: [-0.4, 0.02, 6.2], rot: [0, 110, 0] }] }],
    puck: [{ t: 0, at: "B.blade" }, { t: 1.24, at: "B.blade" }, { t: 1.95, at: "B2.blade" }, { t: 2.65, at: "B2.blade" }, { t: 2.92, at: [0.5, 0.3, -0.2] }, { t: 3.2, at: [0.4, 0.02, -0.8] }, { t: 5, at: [0.4, 0.02, -0.8] }],
    cues: [
      { t: 0.95, to: 1.42, at: "O.shaft", label: "Stick across the back", text: "Orange comes from behind at speed with the stick up in both hands." },
      { t: 1.8, to: 2.9, at: "R.rh", label: "Arm up, no whistle", text: "Blue still has the puck. If blue looks badly hurt, stop play instead." },
      { t: 2.95, to: 4.0, at: [0.3, 0.6, 0], label: "Goal, and a major", text: "The goal counts and orange still serves the major and game misconduct.", side: "l" },
    ],
    contacts: [{ t: 1.42, at: "B.back", label: "Cross-check in back" }],
    whistle: 3.1,
    cam: { dir: -48, up: 20, focus: ["B", { at: "O", to: 2, from: 0.5 }, { at: "B2", from: 1.8 }, { at: "R", from: 1.4 }, { at: "G", from: 2 }] },
  },
];

export const injured: Variations = [
  {
    title: "Knock, other team attacking",
    verdict: "legal",
    call: "Play on until orange gets the puck · Rule 5.5.6 E",
    why: "Orange blocks a shot and stays down sore. Blue has the puck, so play runs until orange gains possession.",
    length: 5.8,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, 0.6, 4.0], [0.8, 0.5, 5.2], [5.8, 0.5, 5.25]], from: "rest", keys: [
        { t: 0, h: 0, look: "puck", stride: 0, p: [P.low] }, { t: 1.0, d: 0.12, e: "out", py: 0.78, roll: -8, rf: [-0.16, 0.12, -0.12] },
        { t: 1.15, d: 0.5, e: "in", p: [P.oneKnee], onL: 0, onR: 0, lh: [-0.05, 0.34, 0.2], rh: [-0.24, 0.3, -0.1], sp: 44, pitch: 34, limp: 0.5 }, { t: 2.0, d: 0.7, p: [P.kneel], sp: 40, pitch: 30, lh: [0.05, 0.25, 0.16], rh: [-0.2, 0.22, 0.05], limp: 0.6 },
      ], stick: { until: 1.35 } },
      { id: "B", team: "blue", num: 7, path: [[0, 0.7, 9.6], [0.8, 0.6, 8.8], [2, -0.6, 8.2], [5.8, -1.6, 8.6]], keys: [{ t: 0, h: 180, look: "puck", stride: 0 }, ...push(0.75), { t: 1.7, d: 0.5, h: 215 }, ...push(2.4)] },
      { id: "B2", team: "blue", num: 11, path: [[0, -4.6, 8.4], [2.4, -4.0, 6.2], [3.6, -3.0, 5.6], [5.8, -2.6, 5.8]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 2.3, d: 0.5, h: 120, stride: 0 }, ...push(3.5)] },
      { id: "O2", team: "orange", num: 17, path: [[0, -1.8, 4.2], [2.4, -1.8, 4.6], [3.4, -1.7, 4.8], [4.4, -1.2, 5.9], [5.8, -0.2, 8.6]], keys: [{ t: 0, h: 0, look: "puck", stride: 0 }, { t: 2.6, d: 0.6, h: -60, p: [P.low] }, { t: 4.0, d: 0.6, ...REST, h: "v" }] },
      { id: "R", team: "ref", path: [[0, 4.4, 1.8], [2, 3.7, 2.6], [4, 2.8, 3.6], [5.8, 1.8, 4.3]], keys: [{ t: 0, h: -45, look: "puck" }, { t: 2, d: 0.6, look: "O" }, { t: 2.8, d: 0.6, look: "puck" }, blow(3.95), { t: 4.5, d: 0.5, look: "O" }] },
    ],
    props: [{ kind: "stick", team: "orange", from: 1.35, keys: [{ t: 1.35, at: [0.9, 0.4, 5.8], rot: [0, 40, 15] }, { t: 1.65, at: [1.6, 0.02, 5.9], rot: [0, 70, 0], arc: true }] }],
    puck: [{ t: 0, at: "B.blade" }, { t: 0.75, at: "B.blade" }, { t: 1.0, at: "O.rf", off: [0, 0.1, 0.12] }, { t: 1.75, at: "B.blade" }, { t: 2.4, at: "B.blade" }, { t: 2.95, at: "B2.blade" }, { t: 3.5, at: "B2.blade" }, { t: 3.8, at: "O2.blade" }, { t: 5.8, at: "O2.blade" }],
    cues: [
      { t: 1.3, to: 2.5, at: "O.head", label: "Down, but moving", text: "Orange is sore but alert, holding the ankle. Keep checking on them.", side: "l" },
      { t: 1.8, to: 3.4, at: "puck", label: "Blue has the puck", text: "The other team has possession, so let the attack finish.", side: "l" },
      { t: 3.85, to: 4.9, at: "O2.blade", label: "Orange gets it", text: "The injured player's team gains possession. Whistle now.", side: "l" },
    ],
    contacts: [{ t: 1.0, at: "O.rf", label: "Shot hits ankle" }],
    whistle: 4.05,
    cam: { dir: 46, up: 20, focus: ["O", { at: "B", to: 3 }, { at: "B2", from: 2.2, to: 3.8 }, { at: "O2", from: 2.6 }, { at: "R", from: 3 }] },
  },
  {
    title: "Knock, own team has the puck",
    verdict: "stoppage",
    tag: "Stop play",
    call: "Whistle straight away · Rule 5.5.6 E",
    why: "Orange goes down hurt and orange has the puck, away from a scoring chance. Stop play immediately.",
    length: 4.4,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, 1.6, 6.2], [1.1, 1.0, 8.6], [1.5, 0.8, 9.3], [2.0, 0.7, 9.8], [4.4, 0.7, 9.85]], keys: [
        { t: 0, h: "v", look: "ahead" }, { t: 1.2, d: 0.25, p: [P.stumble], stride: 0, h: -10 }, { t: 1.42, d: 0.4, e: "in", p: [P.onSide], h: -10 }, { t: 2.0, d: 0.6, lh: [-0.4, 0.42, 0.42], rh: [-0.1, 0.12, 0.6], sp: 34, limp: 0.7 },
      ], stick: { until: 1.4 } },
      { id: "O2", team: "orange", num: 17, path: [[0, -2.6, 5.6], [1.4, -2.0, 8.8], [2.4, -1.5, 10.8], [3.2, -1.2, 11.6], [4.4, -1.1, 11.7]], keys: [{ t: 0, h: "v", look: "ahead" }, { t: 2.3, d: 0.5, look: "O", stride: 0 }] },
      { id: "B", team: "blue", num: 7, path: [[0, -2.8, 15.4], [1.4, -3.4, 13.4], [2.4, -3.6, 13.0], [4.4, -3.4, 12.8]], keys: [{ t: 0, h: 180, look: "puck", stride: 0.3 }, { t: 0.1, h: 180 }] },
      { id: "R", team: "ref", path: [[0, 4.6, 6.4], [1.6, 4.0, 9.2], [2.4, 3.2, 9.9], [4.4, 1.9, 10.1]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.4, d: 0.4, h: -80, look: "O" }, blow(1.75)] },
    ],
    props: [{ kind: "stick", team: "orange", from: 1.4, keys: [{ t: 1.4, at: [0.5, 0.4, 10.4], rot: [0, 40, 15] }, { t: 1.7, at: [0.2, 0.02, 11.4], rot: [0, 70, 0], arc: true }, { t: 2.1, at: [0.1, 0.02, 11.7], rot: [0, 80, 0] }] }],
    puck: [{ t: 0, at: "O2.blade" }, { t: 4.4, at: "O2.blade" }],
    cues: [
      { t: 1.4, to: 2.6, at: "O.chest", label: "Down and staying down", text: "Orange catches a wheel, falls and doesn't get up." },
      { t: 0.7, to: 2.0, at: "O2.blade", label: "Own team has it", text: "Orange already has the puck, so there's nothing to wait for.", side: "l" },
      { t: 1.95, to: 3.0, at: "R.head", label: "Whistle now", text: "The only exception is when orange is in a scoring position." },
    ],
    contacts: [{ t: 1.68, at: "O.pelvis", label: "Falls hard" }],
    whistle: 1.95,
    cam: { dir: 14, up: 20, focus: ["O", "O2", { at: "R", from: 0.8 }] },
  },
  {
    title: "Head injury",
    verdict: "stoppage",
    tag: "Stop play",
    call: "Stop play at once, whoever has the puck · Rule 5.5.6 note",
    why: "Orange falls backwards, hits their head and doesn't move. Possession no longer matters.",
    length: 4.8,
    actors: [
      { id: "O", team: "orange", num: 3, path: [[0, 0.8, 9.4], [1.0, 0.6, 7.4], [1.5, 0.55, 6.6], [2.0, 0.55, 6.1], [4.8, 0.55, 6.05]], keys: [
        { t: 0, h: 0, look: "puck", stride: 0.5 }, { t: 1.05, d: 0.25, e: "in", pitch: -22, sp: -8, py: 0.72, pz: 0.05, hang: 0.5, lf: [0.18, 0.28, 0.5], rf: [-0.18, 0.2, 0.4], stride: 0, onR: 0, onL: 0, lh: [0.6, 1.15, 0.1], rh: [-0.6, 1.1, 0.1] },
        { t: 1.3, d: 0.34, e: "in", py: 0.15, pitch: -86, sp: 2, hang: 1, limp: 1, lf: [0.26, 0.1, 0.84], rf: [-0.2, 0.1, 0.82], lh: [0.66, 0.06, -0.25], rh: [-0.6, 0.06, -0.15], palmL: [0, 1, 0], palmR: [0, 1, 0], hp: 0 },
        { t: 1.62, d: 0.1, e: "out", hp: 10 }, { t: 1.74, d: 0.3, hp: -4, hy: 24 },
      ], stick: { until: 1.2 } },
      { id: "B", team: "blue", num: 7, path: [[0, -0.6, 12.4], [1.4, -1.3, 9.0], [2.4, -1.8, 7.2], [3.2, -1.9, 6.6], [4.8, -1.9, 6.5]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 2.2, d: 0.6, look: "O", stride: 0 }] },
      { id: "R", team: "ref", path: [[0, 4.8, 9.4], [1.6, 4.1, 7.2], [2.6, 3.0, 5.7], [3.6, 1.55, 4.85], [4.8, 1.45, 4.8]], keys: [{ t: 0, h: "v", look: "puck" }, { t: 1.6, d: 0.4, look: "O", h: -75 }, blow(1.75), { t: 2.9, d: 0.4, lh: { s: "chest", v: [0.27, -0.52, 0.08] } }, { t: 3.2, d: 0.6, p: [P.oneKnee], onL: 0, onR: 0, stride: 0, h: -65, rh: [-0.2, 0.7, 0.5], lh: [0.25, 0.65, 0.45] }] },
    ],
    props: [{ kind: "stick", team: "orange", from: 1.2, keys: [{ t: 1.2, at: [0.2, 0.9, 7.2], rot: [0, 40, 25] }, { t: 1.6, at: [-0.4, 0.02, 7.9], rot: [0, 80, 0], arc: true }] }],
    puck: [{ t: 0, at: "B.blade" }, { t: 4.8, at: "B.blade" }],
    cues: [
      { t: 1.62, to: 2.8, at: "O.head", label: "Head hits the floor", text: "The back of the helmet hits the floor. Treat any head hit like this as serious.", side: "l" },
      { t: 2.2, to: 3.6, at: "O.lh", label: "Not moving", text: "The arms are limp and there's no attempt to get up." },
      { t: 1.85, to: 2.9, at: "R.head", label: "Whistle at once", text: "Stop play even though blue has the puck and may score." },
    ],
    contacts: [{ t: 1.64, at: "O.head", label: "Head on floor" }],
    whistle: 1.9,
    cam: { dir: 32, up: 22, focus: ["O", { at: "B", to: 3 }, { at: "R", from: 1.2 }] },
  },
];
