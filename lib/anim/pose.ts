import { Quaternion, Vector3 } from "three";
import type { Actor, Anchor, Ease, Key, Pose, PuckKey, PropKey, Scene, Target, Vec } from "./types.ts";

// Turns a scene into joint positions. Everything that depends on history (heading, stride phase,
// leaning into turns) is worked out once per player when the scene loads; the rest is a pure
// function of time, so scrubbing and half speed are exact.

const RAD = Math.PI / 180;
const HZ = 120;
const v3 = (v: Vec) => new Vector3(v[0], v[1], v[2]);
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
const mix = (a: number, b: number, u: number) => a + (b - a) * u;

export const EASE: Record<Ease, (u: number) => number> = {
  io: (u) => u * u * u * (u * (u * 6 - 15) + 10),
  in: (u) => u * u,
  out: (u) => 1 - (1 - u) * (1 - u) * (1 - u),
  lin: (u) => u,
};

export const BODY = {
  hip: 0.1,
  thigh: 0.44,
  shin: 0.43,
  ankle: 0.19,
  spine: [0.18, 0.16, 0.17],
  shoulder: 0.19,
  upper: 0.3,
  fore: 0.27,
  stick: 1.38,
  goalieStick: 1.3,
} as const;

/** How a player stands when nothing else is asked of them (right-handed: right hand low, blade on the right). */
export const SKATER: Required<Omit<Pose, "stride" | "h" | "look">> = {
  px: 0, py: 0.91, pz: -0.1, pitch: 22, roll: 0, yaw: 0,
  sp: 20, sr: 0, sy: -6, hp: 0, hy: 0, hr: 0, limp: 0, hang: 0,
  lf: [0.19, 0, 0.06], rf: [-0.19, 0, -0.04], lfy: 8, rfy: -8,
  blade: [-0.34, 0.02, 0.98], top: [0.14, 0.92, 0.3], grip: 0.42, toe: [0, 1, 0.2],
  onL: 1, onR: 1,
  lh: { s: "chest", v: [0.3, -0.42, 0.2] }, rh: { s: "chest", v: [-0.3, -0.42, 0.2] },
  palmL: [-1, 0, -0.2], palmR: [1, 0, -0.2], curlL: 0.35, curlR: 0.35,
};

export const GOALIE: typeof SKATER = {
  ...SKATER,
  py: 0.82, pz: -0.14, pitch: 28, sp: 14, sy: 0,
  lf: [0.32, 0, 0.02], rf: [-0.32, 0, 0.02], lfy: 14, rfy: -14,
  blade: [-0.12, 0.02, 0.62], top: [-0.36, 0.62, 0.36], onL: 0, onR: 1,
  lh: [0.46, 0.72, 0.36], palmL: [0, 0, 1], curlL: 0.1,
};

const REF: typeof SKATER = {
  ...SKATER,
  py: 1.0, pz: -0.03, pitch: 8, sp: 8, sy: 0, onL: 0, onR: 0,
  lh: { s: "chest", v: [0.27, -0.52, 0.08] }, rh: { s: "chest", v: [-0.27, -0.52, 0.08] },
};

type NumKey = "px" | "py" | "pz" | "pitch" | "roll" | "yaw" | "sp" | "sr" | "sy" | "hp" | "hy" | "hr" | "limp" | "hang" | "lfy" | "rfy" | "grip" | "onL" | "onR" | "curlL" | "curlR";
const NUMS: NumKey[] = ["px", "py", "pz", "pitch", "roll", "yaw", "sp", "sr", "sy", "hp", "hy", "hr", "limp", "hang", "lfy", "rfy", "grip", "onL", "onR", "curlL", "curlR"];

/** The same pose for a left-handed player. */
export function mirror(p: Pose): Pose {
  const flipV = (v: Vec): Vec => [-v[0], v[1], v[2]];
  const flipT = (t?: Target): Target | undefined => (!t ? undefined : "s" in t ? (t.s === "world" ? t : { s: t.s, v: flipV(t.v) }) : flipV(t));
  const neg = (x?: number) => (x === undefined ? undefined : -x);
  const out: Pose = {
    ...p,
    px: neg(p.px), roll: neg(p.roll), yaw: neg(p.yaw), sr: neg(p.sr), sy: neg(p.sy), hy: neg(p.hy), hr: neg(p.hr),
    lf: flipT(p.rf), rf: flipT(p.lf), lfy: neg(p.rfy), rfy: neg(p.lfy),
    blade: flipT(p.blade), top: flipT(p.top), toe: p.toe && flipV(p.toe),
    onL: p.onR, onR: p.onL, lh: flipT(p.rh), rh: flipT(p.lh),
    palmL: p.palmR && flipV(p.palmR), palmR: p.palmL && flipV(p.palmL), curlL: p.curlR, curlR: p.curlL,
  };
  for (const k of Object.keys(out) as (keyof Pose)[]) if (out[k] === undefined) delete out[k];
  return out;
}

export interface Rig {
  root: Vector3;
  heading: number;
  speed: number;
  pelvis: Vector3;
  pelvisQ: Quaternion;
  mid: Vector3;
  chest: Vector3;
  chestQ: Quaternion;
  neck: Vector3;
  head: Vector3;
  headQ: Quaternion;
  /** Left then right. */
  hips: Vector3[];
  knees: Vector3[];
  ankles: Vector3[];
  footQ: Quaternion[];
  shoulders: Vector3[];
  elbows: Vector3[];
  hands: Vector3[];
  handQ: Quaternion[];
  curl: number[];
  hasStick: boolean;
  broken: boolean;
  butt: Vector3;
  heel: Vector3;
  toe: Vector3;
}

interface Tracks {
  n: number;
  x: Float32Array;
  z: Float32Array;
  h: Float32Array;
  speed: Float32Array;
  phase: Float32Array;
  stride: Float32Array;
  back: Float32Array;
  tiltR: Float32Array;
  tiltF: Float32Array;
}

function merged(k: Key): Pose {
  return Object.assign({}, ...(k.p ?? []), k);
}

/** Smooth path through the waypoints; a repeated position is a full stop. */
function pathAt(path: Actor["path"], t: number, rest: boolean): [number, number] {
  const n = path.length;
  if (n === 1) return [path[0][1], path[0][2]];
  if (t <= path[0][0]) t = path[0][0];
  if (t >= path[n - 1][0]) t = path[n - 1][0];
  let i = 0;
  while (i < n - 2 && t > path[i + 1][0]) i++;
  const vel = (j: number, c: 1 | 2): number => {
    const slope = (a: number) => (path[a + 1][c] - path[a][c]) / (path[a + 1][0] - path[a][0]);
    const still = (a: number) => path[a + 1][1] === path[a][1] && path[a + 1][2] === path[a][2];
    if (j === 0) return rest || still(0) ? 0 : slope(0);
    if (j === n - 1) return still(n - 2) || rest ? 0 : slope(n - 2);
    if (still(j - 1) || still(j)) return 0;
    const a = path[j][0] - path[j - 1][0];
    const b = path[j + 1][0] - path[j][0];
    return (slope(j - 1) * b + slope(j) * a) / (a + b);
  };
  const [t0] = path[i];
  const T = path[i + 1][0] - t0;
  const u = (t - t0) / T;
  const h = (c: 1 | 2) => {
    const u2 = u * u;
    const u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * path[i][c] + (u3 - 2 * u2 + u) * T * vel(i, c) + (3 * u2 - 2 * u3) * path[i + 1][c] + (u3 - u2) * T * vel(i + 1, c);
  };
  return [h(1), h(2)];
}

const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const local = (h: number, x: number, z: number): [number, number] => [x * Math.cos(h) + z * Math.sin(h), -x * Math.sin(h) + z * Math.cos(h)];

export class Player {
  readonly a: Actor;
  readonly base: typeof SKATER;
  readonly leftHanded: boolean;
  private keys: (Pose & { t: number; d: number; ease: (u: number) => number })[];
  private tr: Tracks;

  constructor(a: Actor, length: number) {
    this.a = a;
    this.leftHanded = a.shoots === "L";
    const base = a.team === "ref" ? REF : a.goalie ? GOALIE : SKATER;
    this.base = (this.leftHanded ? { ...base, ...mirror(base) } : base) as typeof SKATER;
    this.keys = a.keys
      .map((k) => ({ ...merged(k), t: k.t, d: k.d ?? 0.35, ease: EASE[k.e ?? "io"] }))
      .sort((x, y) => x.t - y.t);
    this.tr = this.track(length);
  }

  private track(length: number): Tracks {
    const n = Math.ceil(length * HZ) + 2;
    const f = () => new Float32Array(n);
    const tr: Tracks = { n, x: f(), z: f(), h: f(), speed: f(), phase: f(), stride: f(), back: f(), tiltR: f(), tiltF: f() };
    const rest = this.a.from === "rest";
    const dt = 1 / HZ;
    for (let i = 0; i < n; i++) [tr.x[i], tr.z[i]] = pathAt(this.a.path, i * dt, rest);
    const vx = (i: number) => (tr.x[Math.min(n - 1, i + 1)] - tr.x[Math.max(0, i - 1)]) / ((Math.min(n - 1, i + 1) - Math.max(0, i - 1)) * dt);
    const vz = (i: number) => (tr.z[Math.min(n - 1, i + 1)] - tr.z[Math.max(0, i - 1)]) / ((Math.min(n - 1, i + 1) - Math.max(0, i - 1)) * dt);

    // Direction of travel; while standing still, the last (or next) one.
    const dir = f();
    let last: number | undefined;
    for (let i = 0; i < n; i++) {
      const s = Math.hypot(vx(i), vz(i));
      if (s > 0.35) last = Math.atan2(vx(i), vz(i));
      dir[i] = last ?? NaN;
    }
    for (let i = n - 1; i >= 0; i--) if (Number.isNaN(dir[i])) dir[i] = i === n - 1 ? 0 : dir[i + 1];

    let phase = (this.a.num ?? 0) * 0.37;
    let stride = 0;
    let tiltR = 0;
    let tiltF = 0;
    for (let i = 0; i < n; i++) {
      const t = i * dt;
      let h = dir[i];
      let first = true;
      let strideKey: number | undefined;
      for (const k of this.keys) {
        if (k.t > t) break;
        const u = k.d <= 0 ? 1 : k.ease(clamp((t - k.t) / k.d, 0, 1));
        if (k.h !== undefined) {
          const to = k.h === "v" ? dir[i] : k.h * RAD;
          h = first && k.t <= 0 ? to : h + wrap(to - h) * u;
          first = false;
        }
        if (k.stride !== undefined) strideKey = k.stride;
      }
      tr.h[i] = h;
      const s = Math.hypot(vx(i), vz(i));
      tr.speed[i] = s;
      const j = Math.min(n - 1, i + 6);
      const k0 = Math.max(0, i - 6);
      const accel = (Math.hypot(vx(j), vz(j)) - Math.hypot(vx(k0), vz(k0))) / ((j - k0) * dt);
      const turn = wrap(dir[j] - dir[k0]) / ((j - k0) * dt);
      const auto = s < 0.7 ? 0 : clamp(0.75 + accel * 0.25, 0, 1) * clamp((s - 0.7) / 1.2, 0, 1);
      stride += ((strideKey ?? auto) - stride) * (i === 0 ? 1 : 1 - Math.exp(-dt / 0.12));
      tr.stride[i] = stride;
      phase += dt * (0.62 + 0.11 * s) * (s > 0.2 ? 1 : 0);
      tr.phase[i] = phase;
      const rel = wrap(dir[i] - h);
      tr.back[i] = Math.cos(rel);
      // Lean into turns and with the push, as a skater has to in order to stay balanced.
      const side = clamp((-turn * s) / 9.8, -0.55, 0.55) * (s > 0.5 ? 1 : 0);
      const fwd = clamp(accel / 9.8, -0.3, 0.3);
      const wantR = side * Math.cos(rel) + fwd * -Math.sin(rel);
      const wantF = fwd * Math.cos(rel) + side * -Math.sin(rel);
      const g = i === 0 ? 1 : 1 - Math.exp(-dt / 0.14);
      tiltR += (wantR - tiltR) * g;
      tiltF += (wantF - tiltF) * g;
      tr.tiltR[i] = tiltR;
      tr.tiltF[i] = tiltF;
    }
    return tr;
  }

  at(t: number, look?: (what: string | Vec, t: number) => Vector3 | null): Rig {
    const tr = this.tr;
    const fi = clamp(t * HZ, 0, tr.n - 1.001);
    const i = Math.floor(fi);
    const u = fi - i;
    const g = (a: Float32Array) => mix(a[i], a[i + 1], u);
    const heading = tr.h[i] + wrap(tr.h[i + 1] - tr.h[i]) * u;
    const root = new Vector3(g(tr.x), 0, g(tr.z));
    const rootQ = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), heading);
    const active = this.keys.filter((k) => k.t <= t).map((k) => ({ k, u: k.d <= 0 ? 1 : k.ease(clamp((t - k.t) / k.d, 0, 1)) }));
    const num = (c: NumKey): number => {
      let x = this.base[c];
      for (const { k, u } of active) if (k[c] !== undefined) x = mix(x, k[c]!, u);
      return x;
    };
    const vec = (c: "toe" | "palmL" | "palmR"): Vector3 => {
      const x = v3(this.base[c]);
      for (const { k, u } of active) if (k[c]) x.lerp(v3(k[c]!), u);
      return x;
    };

    const stride = g(tr.stride);
    const phase = g(tr.phase);
    const tiltR = g(tr.tiltR);
    const tiltF = g(tr.tiltF);
    const back = g(tr.back);
    const hang = num("hang");
    const upright = 1 - hang;

    // Skating stride: each leg glides under the body, pushes out and back, then recovers.
    const gait = (off: number, sign: number) => {
      const p = (((phase + off) % 1) + 1) % 1;
      let push = 0;
      let lift = 0;
      if (p < 0.55) push = EASE.io(clamp((p - 0.12) / 0.43, 0, 1));
      else {
        const r = (p - 0.55) / 0.45;
        push = 1 - EASE.io(r);
        lift = Math.sin(Math.PI * r);
      }
      const pushing = p < 0.55 ? push : 0;
      return {
        x: sign * (0.1 + 0.3 * push - 0.05 * lift),
        y: 0.13 * lift,
        z: (0.12 - 0.42 * push) * back - 0.05 * lift,
        yaw: sign * (6 + 32 * push * Math.max(0, back)),
        pushing,
      };
    };
    const gl = gait(0, 1);
    const gr = gait(0.5, -1);
    const s = stride * upright;
    const sway = (gr.pushing - gl.pushing) * 0.07 * s; // weight over the gliding leg
    const dip = Math.max(gl.pushing, gr.pushing) * 0.035 * s;
    const swing = (gl.pushing - gr.pushing) * s;

    const px = num("px") + sway - Math.sin(tiltR) * 0.85 * upright;
    const pz = num("pz") + Math.sin(tiltF) * 0.6 * upright;
    let py = num("py") - dip - (Math.abs(tiltR) * 0.12 + Math.abs(tiltF) * 0.08) * upright - 0.03 * s;
    const breathe = Math.sin(t * 2.1 + (this.a.num ?? 0)) * 0.006 * upright;
    py += breathe;

    const axisX = new Vector3(1, 0, 0);
    const axisY = new Vector3(0, 1, 0);
    const axisZ = new Vector3(0, 0, 1);
    const q = (ax: Vector3, deg: number) => new Quaternion().setFromAxisAngle(ax, deg * RAD);
    const pelvisL = q(axisY, num("yaw") - swing * 7)
      .multiply(q(axisZ, num("roll") + (tiltR / RAD) * 0.8 * upright + swing * 3))
      .multiply(q(axisX, num("pitch") + (tiltF / RAD) * 0.7 * upright + 6 * s));
    const pelvisQ = rootQ.clone().multiply(pelvisL);
    const bend = (w: number) =>
      q(axisY, (num("sy") + swing * 12) * w).multiply(q(axisX, (num("sp") + 4 * s) * w)).multiply(q(axisZ, (num("sr") - swing * 3) * w));
    const toWorld = (x: number, y: number, z: number) => new Vector3(x, y, z).applyQuaternion(rootQ).add(root);
    const pelvis = toWorld(px, py, pz);
    const midQ = pelvisQ.clone().multiply(bend(0.5));
    const chestQ = pelvisQ.clone().multiply(bend(1));
    const up = (len: number, qq: Quaternion) => new Vector3(0, len, 0).applyQuaternion(qq);
    const mid = pelvis.clone().add(up(BODY.spine[0], pelvisQ)).add(up(BODY.spine[1] / 2, midQ));
    const chest = mid.clone().add(up(BODY.spine[1] / 2, midQ)).add(up(BODY.spine[2], chestQ));

    // Keep whoever is on the floor on top of it, not through it.
    if (hang > 0.01) {
      const low = Math.min(pelvis.y - 0.13, chest.y - 0.15, mid.y - 0.13);
      if (low < 0) {
        for (const v of [pelvis, mid, chest]) v.y -= low * hang;
      }
    }

    const neck = chest.clone().add(new Vector3(0, 0.07, 0.015).applyQuaternion(chestQ));
    const resolve = (tg: Target): Vector3 => {
      if (!("s" in tg)) return toWorld(tg[0], tg[1], tg[2]);
      switch (tg.s) {
        case "root": return toWorld(...(tg.v as [number, number, number]));
        case "world": return v3(tg.v);
        case "pelvis": return v3(tg.v).applyQuaternion(pelvisQ).add(pelvis);
        case "chest": return v3(tg.v).applyQuaternion(chestQ).add(chest);
        case "head": return v3(tg.v).applyQuaternion(headQ).add(head);
      }
    };

    // Head: eyes on what matters, within what a neck allows.
    let gaze = new Vector3(0, -0.12, 1).applyQuaternion(rootQ);
    for (const { k, u } of active) {
      if (k.look === undefined) continue;
      const target = k.look === "ahead" ? null : look?.(k.look, t);
      const to = target ? target.clone().sub(neck) : new Vector3(0, -0.12, 1).applyQuaternion(rootQ);
      if (to.lengthSq() > 1e-4) gaze = gaze.lerp(to.normalize(), u).normalize();
    }
    const cg = gaze.clone().applyQuaternion(chestQ.clone().invert());
    const yawL = clamp(Math.atan2(cg.x, cg.z), -1.25, 1.25);
    const pitchL = clamp(-Math.atan2(cg.y, Math.hypot(cg.x, cg.z)), -1.05, 0.7);
    const limp = num("limp");
    const headQ = chestQ.clone()
      .multiply(q(axisY, (yawL / RAD) * (1 - limp) + num("hy")))
      .multiply(q(axisX, (pitchL / RAD) * (1 - limp) + num("hp")))
      .multiply(q(axisZ, num("hr")));
    const head = neck.clone().add(new Vector3(0, 0.135, 0.025).applyQuaternion(headQ));
    if (hang > 0.01 && head.y < 0.15) head.y = mix(head.y, 0.15, hang);

    const target = (c: "lf" | "rf" | "lh" | "rh" | "blade" | "top"): Vector3 => {
      const x = resolve(this.base[c]);
      for (const { k, u } of active) if (k[c]) x.lerp(resolve(k[c]!), u);
      return x;
    };

    // Legs.
    const fwd = new Vector3(0, 0, 1);
    const hips = [1, -1].map((sg) => new Vector3(sg * BODY.hip, -0.02, 0).applyQuaternion(pelvisQ).add(pelvis));
    const knees: Vector3[] = [];
    const ankles: Vector3[] = [];
    const footQ: Quaternion[] = [];
    [gl, gr].forEach((gg, side) => {
      const sole = target(side === 0 ? "lf" : "rf");
      sole.lerp(toWorld(gg.x - Math.sin(tiltR) * 0.0, gg.y, gg.z), s);
      const yaw = mix(num(side === 0 ? "lfy" : "rfy"), gg.yaw, s);
      const flat = rootQ.clone().multiply(q(axisY, yaw)).multiply(q(axisX, gg.y * 130 * s));
      const ankle = sole.clone().add(new Vector3(0, BODY.ankle, 0).applyQuaternion(flat)).lerp(sole, hang);
      if (ankle.y < 0.07) ankle.y = 0.07;
      const pole = fwd.clone().applyQuaternion(flat).multiplyScalar(upright)
        .add(fwd.clone().applyQuaternion(pelvisQ).multiplyScalar(1 + hang))
        .add(new Vector3(side === 0 ? 0.15 : -0.15, 0, 0).applyQuaternion(pelvisQ));
      const knee = ik(hips[side], ankle, BODY.thigh, BODY.shin, pole);
      if (knee.y < 0.075) knee.y = 0.075;
      knees.push(knee);
      ankles.push(ankle);
      // A hanging foot sits square to the shin.
      const shin = knee.clone().sub(ankle).normalize();
      const f = pole.clone().addScaledVector(shin, -pole.dot(shin)).normalize();
      if (f.y < 0 && ankle.y < 0.25) f.y *= clamp((ankle.y - 0.06) / 0.19, 0, 1); // toes can't go through the floor
      f.addScaledVector(shin, -0.25).normalize();
      const hangQ = basis(shin, f);
      footQ.push(flat.slerp(hangQ, hang));
    });

    // Arms and stick.
    const reachBase = [1, -1].map((sg) => new Vector3(sg * BODY.shoulder, -0.015, 0).applyQuaternion(chestQ).add(chest));
    const reach = BODY.upper + BODY.fore - 0.005;
    const hasStick = this.a.team !== "ref" && t >= (this.a.stick?.from ?? -1) && t < (this.a.stick?.until ?? Infinity);
    const broken = this.a.stick?.broken !== undefined && t >= this.a.stick.broken;
    const on = hasStick ? [num("onL"), num("onR")] : [0, 0];
    const primary = this.a.goalie ? (this.leftHanded ? 0 : 1) : this.leftHanded ? 1 : 0;
    const len: number = this.a.goalie ? BODY.goalieStick : BODY.stick;
    const hold = this.a.goalie ? 0.62 : 0.05;
    const swingV = new Vector3(0, 0, swing * 0.05).applyQuaternion(rootQ);
    const wantBlade = target("blade").add(swingV);
    if (wantBlade.y < 0.02) wantBlade.y = 0.02;
    const wantTop = target("top");
    // If only the lower hand holds the stick, that hand carries it.
    const carrier = on[primary] >= on[1 - primary] ? primary : 1 - primary;
    const down = carrier === primary ? hold : hold + num("grip");
    const dir = wantBlade.clone().sub(wantTop).normalize();
    let hand = wantBlade.clone().addScaledVector(dir, -(len - down));
    const sh = reachBase[carrier];
    if (hand.distanceTo(sh) > reach) {
      hand = sh.clone().add(hand.sub(sh).setLength(reach));
      dir.copy(wantBlade).sub(hand).normalize();
    }
    const heel = hand.clone().addScaledVector(dir, len - down);
    if (heel.y < 0.02) {
      heel.y = 0.02;
      dir.copy(heel).sub(hand).normalize();
    }
    const butt = hand.clone().addScaledVector(dir, -down);
    const hint = vec("toe").applyQuaternion(rootQ);
    if (heel.y < 0.25) hint.lerp(new Vector3(0, 1, 0), 1 - heel.y / 0.25);
    const out = hint.addScaledVector(dir, -hint.dot(dir)).normalize();
    const toe = heel.clone().addScaledVector(dir, 0.27 * 0.72).addScaledVector(out, 0.27 * 0.7);
    if (heel.y < 0.12) toe.y = Math.max(0.02, mix(heel.y, toe.y, heel.y / 0.12));

    const hands: Vector3[] = [];
    const handQ: Quaternion[] = [];
    const elbows: Vector3[] = [];
    const shoulders: Vector3[] = [];
    for (const side of [0, 1]) {
      const sg = side === 0 ? 1 : -1;
      const gripAt = butt.clone().addScaledVector(dir, side === primary ? hold : hold + num("grip"));
      const free = target(side === 0 ? "lh" : "rh");
      const h = free.clone().lerp(gripAt, on[side]);
      if (h.y < 0.05) h.y = 0.05;
      const sho = reachBase[side].clone();
      const d = h.clone().sub(sho);
      sho.addScaledVector(d.clone().normalize(), 0.05 * clamp((d.length() - 0.3) / 0.25, 0, 1)); // shoulder blade slides
      if (h.distanceTo(sho) > reach) h.sub(sho).setLength(reach).add(sho);
      const pole = new Vector3(sg * 0.7, -0.75, -0.55).applyQuaternion(chestQ);
      const elbow = ik(sho, h, BODY.upper, BODY.fore, pole);
      if (elbow.y < 0.06) elbow.y = 0.06;
      const along = h.clone().sub(elbow).normalize();
      // On the stick the fingers wrap the shaft; a free hand faces its palm the way it's told.
      const palmFree = vec(side === 0 ? "palmL" : "palmR").applyQuaternion(rootQ);
      const palmStick = dir.clone().cross(along).multiplyScalar(sg);
      const palm = palmFree.normalize().lerp(palmStick.lengthSq() > 1e-4 ? palmStick.normalize() : palmFree, on[side]);
      handQ.push(basis(along, palm.addScaledVector(along, -palm.dot(along)).normalize()));
      hands.push(h);
      elbows.push(elbow);
      shoulders.push(sho);
    }

    return {
      root, heading, speed: g(tr.speed), pelvis, pelvisQ, mid, chest, chestQ, neck, head, headQ, hips, knees, ankles, footQ,
      shoulders, elbows, hands, handQ, curl: [mix(num("curlL"), 0.95, on[0]), mix(num("curlR"), 0.95, on[1])],
      hasStick, broken, butt, heel, toe,
    };
  }
}

/** Rotation whose +y is `y` and whose +z is as close to `z` as possible. */
export function basis(y: Vector3, z: Vector3): Quaternion {
  const Y = y.clone().normalize();
  const X = Y.clone().cross(z);
  if (X.lengthSq() < 1e-8) X.set(1, 0, 0);
  X.normalize();
  const Z = X.clone().cross(Y);
  const m = [X.x, Y.x, Z.x, X.y, Y.y, Z.y, X.z, Y.z, Z.z];
  const tr = m[0] + m[4] + m[8];
  const q = new Quaternion();
  if (tr > 0) {
    const s = 0.5 / Math.sqrt(tr + 1);
    q.set((m[7] - m[5]) * s, (m[2] - m[6]) * s, (m[3] - m[1]) * s, 0.25 / s);
  } else if (m[0] > m[4] && m[0] > m[8]) {
    const s = 2 * Math.sqrt(1 + m[0] - m[4] - m[8]);
    q.set(0.25 * s, (m[1] + m[3]) / s, (m[2] + m[6]) / s, (m[7] - m[5]) / s);
  } else if (m[4] > m[8]) {
    const s = 2 * Math.sqrt(1 + m[4] - m[0] - m[8]);
    q.set((m[1] + m[3]) / s, 0.25 * s, (m[5] + m[7]) / s, (m[2] - m[6]) / s);
  } else {
    const s = 2 * Math.sqrt(1 + m[8] - m[0] - m[4]);
    q.set((m[2] + m[6]) / s, (m[5] + m[7]) / s, 0.25 * s, (m[3] - m[1]) / s);
  }
  return q.normalize();
}

/** Two-bone joint position. Moves `end` in if it's out of reach. */
function ik(from: Vector3, end: Vector3, a: number, b: number, pole: Vector3): Vector3 {
  const d = end.clone().sub(from);
  let L = d.length();
  const max = (a + b) * 0.995;
  if (L > max) {
    end.copy(from).add(d.setLength(max));
    L = max;
  }
  const min = Math.abs(a - b) + 0.12;
  if (L < min) L = min;
  const n = end.clone().sub(from).normalize();
  const cos = clamp((a * a + L * L - b * b) / (2 * a * L), -1, 1);
  const p = pole.clone().addScaledVector(n, -pole.dot(n));
  if (p.lengthSq() < 1e-6) p.set(0, 1, 0);
  p.normalize();
  return from.clone().addScaledVector(n, a * cos).addScaledVector(p, a * Math.sqrt(1 - cos * cos));
}

function between(a: Vector3, b: Vector3, u: number, T: number, arc?: boolean): Vector3 {
  const p = a.clone().lerp(b, u);
  if (arc) p.y += 0.5 * 9.8 * T * T * u * (1 - u);
  return p;
}

export interface Moment {
  t: number;
  rigs: Map<string, Rig>;
  puck: Vector3 | null;
}

export class World {
  readonly scene: Scene;
  readonly players: Map<string, Player>;

  constructor(scene: Scene) {
    this.scene = scene;
    this.players = new Map(scene.actors.map((a) => [a.id, new Player(a, scene.length)]));
  }

  point(at: Anchor, t: number, rigs?: Map<string, Rig>): Vector3 {
    if (typeof at !== "string") return v3(at);
    if (at === "puck") return this.puck(t) ?? new Vector3();
    const [id, part = "chest"] = at.split(".");
    const r = rigs?.get(id) ?? this.players.get(id)?.at(t);
    if (!r) throw new Error(`Unknown player in "${at}"`);
    switch (part) {
      case "blade": return r.heel.clone().lerp(r.toe, 0.5);
      case "shaft": return r.butt.clone().lerp(r.heel, 0.5);
      case "tip": return r.butt.clone().lerp(r.heel, 0.68);
      case "lh": return r.hands[0].clone();
      case "rh": return r.hands[1].clone();
      case "le": return r.elbows[0].clone();
      case "re": return r.elbows[1].clone();
      case "ls": return r.shoulders[0].clone();
      case "rs": return r.shoulders[1].clone();
      case "lk": return r.knees[0].clone();
      case "rk": return r.knees[1].clone();
      case "lf": return r.ankles[0].clone();
      case "rf": return r.ankles[1].clone();
      case "head": return r.head.clone();
      case "chest": return r.chest.clone().lerp(r.mid, 0.4);
      case "back": return r.chest.clone().lerp(r.mid, 0.3).add(new Vector3(0, 0, -0.17).applyQuaternion(r.chestQ));
      case "pelvis": return r.pelvis.clone();
      case "feet": return r.ankles[0].clone().lerp(r.ankles[1], 0.5).setY(0.05);
      default: throw new Error(`Unknown body part in "${at}"`);
    }
  }

  puck(t: number): Vector3 | null {
    const ks = this.scene.puck;
    if (!ks?.length) return null;
    const at = (k: PuckKey, tt: number) => {
      const p = this.point(k.at, tt);
      if (k.off) p.add(v3(k.off));
      if (typeof k.at === "string" && k.at.endsWith(".blade") && p.y < 0.2) p.y = 0.02;
      return p;
    };
    let i = 0;
    while (i < ks.length - 1 && t >= ks[i + 1].t) i++;
    const a = ks[i];
    const b = ks[i + 1];
    if (!b || t <= a.t) return at(a, b ? a.t : t);
    if (a.at === b.at && typeof a.at === "string" && !b.arc) {
      const u = (t - a.t) / (b.t - a.t);
      const off = v3(a.off ?? [0, 0, 0]).lerp(v3(b.off ?? [0, 0, 0]), u);
      return at({ ...a, off: [off.x, off.y, off.z] }, t);
    }
    const T = b.t - a.t;
    return between(at(a, a.t), at(b, b.t), (t - a.t) / T, T, b.arc);
  }

  prop(keys: PropKey[], t: number): { pos: Vector3; rot: Vec } {
    let i = 0;
    while (i < keys.length - 1 && t >= keys[i + 1].t) i++;
    const a = keys[i];
    const b = keys[i + 1];
    if (!b || t <= a.t) return { pos: v3(a.at), rot: a.rot ?? [0, 0, 0] };
    const T = b.t - a.t;
    const u = (t - a.t) / T;
    const ra = a.rot ?? [0, 0, 0];
    const rb = b.rot ?? ra;
    return { pos: between(v3(a.at), v3(b.at), b.arc ? u : EASE.out(u), T, b.arc), rot: [mix(ra[0], rb[0], u), mix(ra[1], rb[1], u), mix(ra[2], rb[2], u)] };
  }

  at(t: number): Moment {
    const puck = this.puck(t);
    const look = (what: string | Vec): Vector3 | null => {
      if (typeof what !== "string") return v3(what);
      if (what === "puck") return puck;
      return this.players.get(what)?.at(t).head ?? null;
    };
    const rigs = new Map<string, Rig>();
    for (const [id, p] of this.players) rigs.set(id, p.at(t, look));
    return { t, rigs, puck };
  }
}
