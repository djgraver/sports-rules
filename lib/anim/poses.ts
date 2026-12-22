import { mirror } from "./pose.ts";
import type { Key, Pose, Vec } from "./types.ts";

// A library of body positions, written for a right-handed player (right hand low on the stick, blade
// on the right).

export const P = {
  /** Upright, stick down in front. */
  stand: { py: 0.97, pz: -0.05, pitch: 10, sp: 10, hang: 0 } satisfies Pose,
  /** Low and braced. */
  low: { py: 0.8, pz: -0.16, pitch: 34, sp: 24, lf: [0.26, 0, 0.1], rf: [-0.26, 0, -0.04] } satisfies Pose,
  /** Carrying the puck out in front, head up. */
  carry: { blade: [-0.3, 0.02, 1.0], top: [0.16, 0.92, 0.3] } satisfies Pose,
  /** Stretching the stick along the floor ahead. */
  reach: { py: 0.78, pz: -0.05, pitch: 42, sp: 26, sy: 14, blade: [-0.05, 0.02, 1.65], top: [0.0, 0.72, 0.62], grip: 0.36 } satisfies Pose,

  // Slap shot. The target is off to the player's left, the puck in front of them.
  slapWind: {
    sy: -58, sp: 14, pitch: 20, roll: 6, px: -0.09, yaw: -12, blade: [-1.15, 1.72, -0.15], top: [-0.12, 1.12, 0.32], grip: 0.55, toe: [-0.6, 0.6, 0.6],
    lf: [0.3, 0, 0.1], rf: [-0.28, 0, -0.02],
  } satisfies Pose,
  slapHit: { sy: -8, sp: 34, pitch: 30, roll: -4, px: 0.05, py: 0.84, yaw: 6, blade: [0.05, 0.02, 0.9], top: [0.22, 0.86, 0.34], grip: 0.58, toe: [0, 1, 0.3] } satisfies Pose,
  slapFollow: { sy: 46, sp: 12, pitch: 14, roll: -8, px: 0.12, py: 0.93, yaw: 20, blade: [1.32, 1.62, 0.5], top: [0.3, 1.02, 0.42], grip: 0.55, toe: [-0.2, 0.9, 0.4] } satisfies Pose,
  /** Quick wrist shot or pass to the left. */
  passLoad: { sy: -30, blade: [-0.55, 0.02, 0.75], top: [0.12, 0.92, 0.42] } satisfies Pose,
  passHit: { sy: 18, blade: [0.55, 0.1, 0.95], top: [0.2, 0.9, 0.46] } satisfies Pose,
  /** Forward pass or shot, straight ahead. */
  pushLoad: { sy: -34, blade: [-0.6, 0.02, 0.35], top: [0.05, 0.92, 0.42] } satisfies Pose,
  pushHit: { sy: 16, sp: 26, blade: [-0.2, 0.22, 1.35], top: [0.1, 0.88, 0.52] } satisfies Pose,

  // Falls. pitch 90 is face down, -90 on the back, roll 90 on the right side.
  stumble: { py: 0.72, pz: 0.12, pitch: 58, sp: 22, hang: 0.55, lf: [0.16, 0.18, -0.42], rf: [-0.16, 0.12, -0.2], onL: 0, lh: [0.34, 0.55, 0.85], rh: [-0.34, 0.55, 0.85], palmL: [0, -1, 0.3], palmR: [0, -1, 0.3], curlL: 0, curlR: 0 } satisfies Pose,
  handsAndKnees: { py: 0.5, pz: 0, pitch: 70, sp: 12, hang: 1, lf: [0.17, 0.08, -0.48], rf: [-0.17, 0.08, -0.5], onL: 0, onR: 0, lh: [0.24, 0.06, 0.52], rh: [-0.24, 0.06, 0.5], palmL: [0, -1, 0], palmR: [0, -1, 0], curlL: 0, curlR: 0 } satisfies Pose,
  prone: { py: 0.15, pz: 0, pitch: 88, sp: -8, hang: 1, limp: 0.5, lf: [0.2, 0.09, -0.88], rf: [-0.17, 0.09, -0.86], onL: 0, onR: 0, lh: [0.36, 0.06, 0.72], rh: [-0.38, 0.06, 0.64], palmL: [0, -1, 0], palmR: [0, -1, 0], curlL: 0, curlR: 0 } satisfies Pose,
  onSide: { py: 0.17, pz: 0, pitch: 12, roll: 82, sr: -6, hang: 1, limp: 0.6, sp: 16, lf: [-0.86, 0.12, 0.2], rf: [-0.7, 0.08, 0.42], onL: 0, onR: 0, lh: [0.25, 0.1, 0.42], rh: [0.42, 0.06, 0.38], palmL: [0, -1, 0], palmR: [0, -1, 0] } satisfies Pose,
  sit: { py: 0.16, pz: -0.12, pitch: -28, sp: 22, hang: 1, lf: [0.24, 0.12, 0.76], rf: [-0.22, 0.1, 0.7], onL: 0, onR: 0, lh: [0.38, 0.05, -0.36], rh: [-0.38, 0.05, -0.36], palmL: [0, -1, 0], palmR: [0, -1, 0], curlL: 0, curlR: 0 } satisfies Pose,
  kneel: { py: 0.52, pz: -0.08, pitch: 12, sp: 16, hang: 1, lf: [0.15, 0.08, -0.48], rf: [-0.15, 0.08, -0.5] } satisfies Pose,
  oneKnee: { py: 0.56, pz: -0.06, pitch: 20, sp: 18, hang: 0.75, lf: [0.18, 0.12, 0.34], rf: [-0.16, 0.08, -0.46] } satisfies Pose,

  // Goalie.
  butterfly: { py: 0.46, pz: -0.04, pitch: 14, sp: 10, hang: 1, lf: [0.58, 0.09, -0.2], rf: [-0.58, 0.09, -0.2], blade: [-0.05, 0.02, 0.5], top: [-0.34, 0.5, 0.32], lh: [0.5, 0.52, 0.3] } satisfies Pose,

  /** Glove to the face. */
  holdFace: { onL: 0, onR: 0, lh: { s: "head", v: [0.05, -0.02, 0.19] }, rh: { s: "head", v: [-0.07, -0.05, 0.18] }, palmL: [0, 0, -1], palmR: [0, 0, -1], curlL: 0.2, curlR: 0.2, sp: 34, hp: 18 } satisfies Pose,
  /** Both arms driven straight ahead at chest height. */
  shoveLoad: { onL: 0, sp: 16, lh: { s: "chest", v: [0.24, -0.2, 0.2] }, rh: { s: "chest", v: [-0.24, -0.2, 0.2] }, onR: 0, palmL: [0, 0.2, 1], palmR: [0, 0.2, 1], curlL: 0.1, curlR: 0.1 } satisfies Pose,
  shoveHit: { onL: 0, onR: 0, py: 0.88, pz: 0.06, pitch: 30, sp: 16, lh: { s: "chest", v: [0.17, -0.08, 0.54] }, rh: { s: "chest", v: [-0.17, -0.08, 0.54] }, palmL: [0, 0.4, 1], palmR: [0, 0.4, 1], curlL: 0, curlR: 0 } satisfies Pose,
  /** Stick held across the chest in both hands, off the floor. */
  crossLoad: { sp: 14, sy: 0, grip: 0.72, top: { s: "chest", v: [0.36, -0.2, 0.24] }, blade: { s: "chest", v: [-0.96, -0.12, 0.26] }, toe: [0, 0.4, 1] } satisfies Pose,
  crossHit: { py: 0.88, pz: 0.06, pitch: 28, sp: 16, sy: 0, grip: 0.72, top: { s: "chest", v: [0.36, -0.1, 0.52] }, blade: { s: "chest", v: [-0.96, -0.06, 0.52] }, toe: [0, 0.4, 1] } satisfies Pose,
  /** Leading with a shoulder. */
  shoulderL: { yaw: -26, sy: -34, sr: -10, pitch: 28, sp: 18, py: 0.84, blade: [-0.5, 0.05, 0.6] } satisfies Pose,
  shoulderR: { yaw: 26, sy: 34, sr: 10, pitch: 28, sp: 18, py: 0.84, blade: [-0.2, 0.05, 0.95] } satisfies Pose,
} as const;

/** Wind-up, strike and follow-through of a slap shot, striking at time t. */
export function slapShot(t: number, contact?: Vec): Key[] {
  return [
    { t: t - 0.75, d: 0.55, p: [P.slapWind] },
    { t: t - 0.2, d: 0.2, e: "in", p: [P.slapHit], ...(contact ? { blade: { s: "world" as const, v: contact } } : {}) },
    { t, d: 0.3, e: "out", p: [P.slapFollow] },
    { t: t + 0.5, d: 0.7, ...REST },
  ];
}

/** Puts everything a shot or a fall moves back where it normally lives. */
export const REST: Pose = {
  px: 0, py: 0.91, pz: -0.1, pitch: 22, roll: 0, yaw: 0, sp: 20, sr: 0, sy: -6, hp: 0, hy: 0, hr: 0, limp: 0, hang: 0, lf: [0.19, 0, 0.06], rf: [-0.19, 0, -0.04],
  blade: [-0.34, 0.02, 0.98], top: [0.14, 0.92, 0.3], grip: 0.42, toe: [0, 1, 0.2], onL: 1, onR: 1,
};

/** A pass or wrist shot straight ahead, releasing at time t. */
export function push(t: number): Key[] {
  return [{ t: t - 0.45, d: 0.3, p: [P.pushLoad] }, { t: t - 0.13, d: 0.2, p: [P.pushHit] }, { t: t + 0.25, d: 0.5, sy: -6, sp: 20, blade: [-0.34, 0.02, 0.98], top: [0.14, 0.92, 0.3] }];
}
