import {
  ACESFilmicToneMapping, AmbientLight, BufferAttribute, BufferGeometry, Color, CylinderGeometry, DirectionalLight, DynamicDrawUsage, Fog, Group, HemisphereLight,
  Line, LineDashedMaterial, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PCFShadowMap, PerspectiveCamera, Scene as Scene3, Vector3, WebGLRenderer,
} from "three";
import { Character, looseStick } from "./character.ts";
import { EASE, World, type Moment } from "./pose.ts";
import { RINK, buildRink, buildZone } from "./rink.ts";
import type { Anchor, Scene } from "./types.ts";

export interface Mark {
  kind: "cue" | "contact";
  index: number;
  x: number;
  y: number;
  label: string;
  /** 0-1, for fading in and out. */
  alpha: number;
  /** Seconds since it appeared. */
  age: number;
  side: "l" | "r";
}

export interface Frame {
  marks: Mark[];
  timer: { value: number; over: boolean; label: string } | null;
  gap: { x: number; y: number; metres: number } | null;
  shoulder: { x: number; y: number } | null;
  whistle: boolean;
  /** The referee's arm is up and the whistle hasn't gone yet. */
  arm: boolean;
}

export const CONTACT_SHOWN = 0.95;

const RAD = Math.PI / 180;

/** Draws one scene. Call `load` to change scene and `render(t)` for each frame. */
export class Stage {
  readonly renderer: WebGLRenderer;
  private scene = new Scene3();
  private camera = new PerspectiveCamera(34, 4 / 3, 0.1, 160);
  private rink = buildRink();
  private sun: DirectionalLight;
  private content = new Group();
  private people = new Map<string, Character>();
  private props: { mesh: Mesh; index: number }[] = [];
  private puck: Mesh;
  private trail: Mesh;
  private dashed: Line;
  private gapLine: Line;
  private world: World | null = null;
  private view = { right: new Vector3(), up: new Vector3(), back: new Vector3() };
  private shots: { look: Vector3; distance: number }[] = [];
  /** Extra camera turn from dragging, in radians. */
  orbit = 0;
  private w = 4;
  private h = 3;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.toneMapping = ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFShadowMap;
    this.scene.background = new Color("#93a6b4");
    this.scene.fog = new Fog("#93a6b4", 34, 75);
    this.scene.add(this.rink.group, this.content, new HemisphereLight("#ffffff", "#8b99a4", 1.7), new AmbientLight("#ffffff", 0.35));
    this.sun = new DirectionalLight("#fff6e6", 2.5);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1536, 1536);
    this.sun.shadow.bias = -0.0008;
    this.sun.shadow.normalBias = 0.02;
    this.sun.shadow.radius = 3;
    const c = this.sun.shadow.camera;
    c.left = c.bottom = -7;
    c.right = c.top = 7;
    c.near = 1;
    c.far = 30;
    this.scene.add(this.sun, this.sun.target);
    // Drawn half as big again as a real puck so it reads on a phone.
    this.puck = new Mesh(new CylinderGeometry(0.056, 0.056, 0.036, 16), new MeshStandardMaterial({ color: "#101114", roughness: 0.5 }));
    this.puck.castShadow = true;
    const tg = new BufferGeometry();
    tg.setAttribute("position", new BufferAttribute(new Float32Array(14 * 2 * 3), 3).setUsage(DynamicDrawUsage));
    const idx: number[] = [];
    for (let i = 0; i < 13; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    tg.setIndex(idx);
    this.trail = new Mesh(tg, new MeshBasicMaterial({ color: "#14161a", transparent: true, opacity: 0.22, depthWrite: false, side: 2 }));
    this.trail.frustumCulled = false;
    const dash = (color: string) => {
      const l = new Line(
        new BufferGeometry().setAttribute("position", new BufferAttribute(new Float32Array(6), 3)),
        new LineDashedMaterial({ color, dashSize: 0.12, gapSize: 0.08, depthTest: false }),
      );
      l.frustumCulled = false;
      l.renderOrder = 5;
      return l;
    };
    this.dashed = dash("#d3122a");
    this.gapLine = dash("#101114");
    this.scene.add(this.puck, this.trail, this.dashed, this.gapLine);
  }

  /** The scene being shown. */
  get current(): Scene | null {
    return this.world?.scene ?? null;
  }

  resize(w: number, h: number, dpr: number) {
    this.w = w;
    this.h = h;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  load(scene: Scene) {
    this.clear();
    this.world = new World(scene);
    this.orbit = 0;
    for (const a of scene.actors) {
      const c = new Character(a);
      this.people.set(a.id, c);
      this.content.add(c.group);
    }
    (scene.props ?? []).forEach((p, index) => {
      const mesh = looseStick(p.kind, p.team);
      this.props.push({ mesh, index });
      this.content.add(mesh);
    });
    for (const z of scene.zones ?? []) this.content.add(buildZone(z));
    this.plan(this.world);
  }

  /** Works out where the camera has to be, ten times a second, to keep its subjects in frame, then smooths it. */
  private plan(world: World) {
    const { cam, length } = world.scene;
    const dir = cam.dir * RAD;
    const el = (cam.up ?? 17) * RAD;
    const back = new Vector3(Math.sin(dir) * Math.cos(el), Math.sin(el), Math.cos(dir) * Math.cos(el));
    const right = new Vector3(Math.cos(dir), 0, -Math.sin(dir));
    const up = back.clone().cross(right);
    this.view = { right, up, back };
    const tanV = Math.tan((this.camera.fov / 2) * RAD);
    const tanH = tanV * (4 / 3);
    const raw: { r0: number; r1: number; u0: number; u1: number; b: number }[] = [];
    const n = Math.ceil(length * 10) + 1;
    for (let i = 0; i < n; i++) {
      const t = i / 10;
      const pts: Vector3[] = [];
      for (const f of cam.focus) {
        const w: { at: Anchor; from?: number; to?: number } = typeof f === "string" || "length" in f ? { at: f } : f;
        if (t < (w.from ?? -1) || t > (w.to ?? Infinity)) continue;
        const player = typeof w.at === "string" ? world.players.get(w.at) : undefined;
        if (player) {
          const r = player.at(t);
          pts.push(r.head.clone().setY(r.head.y + 0.2), r.ankles[0].clone().setY(0), r.ankles[1].clone().setY(0), r.hands[0], r.hands[1]);
        } else pts.push(world.point(w.at, t));
      }
      const b = { r0: Infinity, r1: -Infinity, u0: Infinity, u1: -Infinity, b: 0 };
      for (const p of pts) {
        b.r0 = Math.min(b.r0, p.dot(right));
        b.r1 = Math.max(b.r1, p.dot(right));
        b.u0 = Math.min(b.u0, p.dot(up));
        b.u1 = Math.max(b.u1, p.dot(up));
        b.b += p.dot(back) / pts.length;
      }
      raw.push(b);
    }
    const shots = raw.map((_, i) => {
      // Hold the widest framing needed over the next and last half second, so nothing leaves the edge.
      const near = raw.slice(Math.max(0, i - 4), i + 6);
      const r0 = Math.min(...near.map((x) => x.r0));
      const r1 = Math.max(...near.map((x) => x.r1));
      const u0 = Math.min(...near.map((x) => x.u0));
      const u1 = Math.max(...near.map((x) => x.u1));
      const b = near.reduce((a, x) => a + x.b, 0) / near.length;
      const distance = Math.max(cam.near ?? 4.6, (r1 - r0) / 2 / (tanH * 0.74), (u1 - u0) / 2 / (tanV * 0.72)) + 0.5;
      return { look: right.clone().multiplyScalar((r0 + r1) / 2).addScaledVector(up, (u0 + u1) / 2).addScaledVector(back, b), distance };
    });
    const w = Array.from({ length: 13 }, (_, i) => Math.exp(-((i - 6) ** 2) / 18));
    this.shots = shots.map((_, i) => {
      const out = { look: new Vector3(), distance: 0 };
      let sum = 0;
      w.forEach((k, j) => {
        const s = shots[Math.min(shots.length - 1, Math.max(0, i + j - 6))];
        out.look.addScaledVector(s.look, k);
        out.distance += s.distance * k;
        sum += k;
      });
      out.look.divideScalar(sum);
      out.distance /= sum;
      return out;
    });
  }

  private shotAt(t: number) {
    const f = Math.min(this.shots.length - 1, Math.max(0, t * 10));
    const a = this.shots[Math.floor(f)];
    const b = this.shots[Math.min(this.shots.length - 1, Math.floor(f) + 1)];
    const u = f - Math.floor(f);
    return { look: a.look.clone().lerp(b.look, u), distance: a.distance + (b.distance - a.distance) * u };
  }

  private clear() {
    for (const c of this.people.values()) c.dispose();
    this.people.clear();
    this.content.traverse((o: Object3D) => {
      if (o instanceof Mesh) o.geometry.dispose();
    });
    this.content.clear();
    this.props = [];
  }

  private project(p: Vector3): { x: number; y: number } {
    const v = p.clone().project(this.camera);
    return { x: ((v.x + 1) / 2) * this.w, y: ((1 - v.y) / 2) * this.h };
  }

  render(t: number): Frame {
    const world = this.world;
    if (!world) return { marks: [], timer: null, gap: null, shoulder: null, whistle: false, arm: false };
    const s = world.scene;
    const m: Moment = world.at(t);
    for (const [id, rig] of m.rigs) this.people.get(id)!.update(rig);

    // Puck and its trail.
    this.puck.visible = this.trail.visible = !!m.puck;
    if (m.puck) {
      this.puck.position.copy(m.puck);
      this.puck.position.y = Math.max(0.02, m.puck.y);
      const pos = this.trail.geometry.getAttribute("position") as BufferAttribute;
      let prev = m.puck;
      for (let i = 0; i < 14; i++) {
        const p = i ? (world.puck(Math.max(0, t - i * 0.014)) ?? prev) : m.puck;
        const d = prev.clone().sub(p);
        const across = new Vector3(d.z, 0, -d.x);
        if (across.lengthSq() < 1e-6) across.set(0, 0, 0);
        else across.setLength(0.045 * (1 - i / 14));
        const y = Math.max(0.018, p.y);
        pos.setXYZ(i * 2, p.x + across.x, y, p.z + across.z);
        pos.setXYZ(i * 2 + 1, p.x - across.x, y, p.z - across.z);
        prev = p;
      }
      pos.needsUpdate = true;
    }

    for (const { mesh, index } of this.props) {
      const p = s.props![index];
      mesh.visible = t >= p.from && t < (p.to ?? Infinity);
      const { pos, rot } = world.prop(p.keys, t);
      mesh.position.copy(pos);
      mesh.position.y = Math.max(0.02, pos.y);
      mesh.rotation.set(rot[0] * RAD, rot[1] * RAD, rot[2] * RAD, "YXZ");
    }

    // The goal, if it's been moved.
    const goal = this.rink.goal;
    goal.position.set(0, 0, 0);
    goal.rotation.y = 0;
    for (const k of s.net ?? []) {
      const u = EASE.out(Math.min(1, Math.max(0, (t - k.t) / k.d)));
      goal.position.lerp(new Vector3(...k.at), u);
      goal.rotation.y += (k.turn * RAD - goal.rotation.y) * u;
    }

    // Camera.
    const { look, distance } = this.shotAt(t);
    const pos = look.clone().addScaledVector(this.view.back, distance);
    if (this.orbit) pos.sub(look).applyAxisAngle(new Vector3(0, 1, 0), this.orbit).add(look);
    this.camera.position.copy(pos);
    this.camera.lookAt(look);
    this.camera.updateMatrixWorld();
    this.sun.position.set(look.x + 4.5, 12, look.z + 5);
    this.sun.target.position.copy(look).setY(0);

    const frame: Frame = { marks: [], timer: null, gap: null, shoulder: null, whistle: s.whistle !== undefined && t >= s.whistle, arm: s.arm !== undefined && t >= s.arm && !(s.whistle !== undefined && t >= s.whistle) };
    const at = (a: Anchor) => (a === "puck" ? (m.puck ?? new Vector3()) : world.point(a, t, m.rigs));

    this.dashed.visible = !!s.shoulderLine && t >= s.shoulderLine.t && t <= s.shoulderLine.to;
    if (this.dashed.visible) {
      const r = m.rigs.get(s.shoulderLine!.actor)!;
      const right = new Vector3().setFromMatrixColumn(this.camera.matrixWorld, 0).setY(0).normalize();
      const y = 1.5; // normal standing shoulder height on skates, not lowered by a crouch
      const c = r.chest.clone().setY(y);
      this.setLine(this.dashed, c.clone().addScaledVector(right, -0.95), c.clone().addScaledVector(right, 0.95));
      frame.shoulder = this.project(c.addScaledVector(right, -0.95));
    }
    this.gapLine.visible = !!s.benchGap && t >= s.benchGap.t && t <= s.benchGap.to;
    if (this.gapLine.visible) {
      const r = m.rigs.get(s.benchGap!.actor)!;
      const a = r.root.clone().setY(0.04);
      const b = new Vector3(RINK.half, 0.04, Math.min(RINK.bench[1], Math.max(RINK.bench[0], a.z)));
      this.setLine(this.gapLine, a, b);
      frame.gap = { ...this.project(a.clone().lerp(b, 0.5)), metres: a.distanceTo(b) };
    }

    s.cues.forEach((c, index) => {
      if (t < c.t || t > c.to) return;
      const p = this.project(at(c.at));
      frame.marks.push({ kind: "cue", index, ...p, label: c.label, alpha: Math.min(1, (t - c.t) / 0.15, (c.to - t) / 0.15), age: t - c.t, side: c.side ?? "r" });
    });
    s.contacts.forEach((c, index) => {
      const age = t - c.t;
      if (age < 0 || age > CONTACT_SHOWN) return;
      // Stays where contact happened.
      const p = this.project(world.point(c.at, c.t));
      frame.marks.push({ kind: "contact", index, ...p, label: c.label, alpha: Math.min(1, (CONTACT_SHOWN - age) / 0.2), age, side: "l" });
    });
    if (s.timer && t >= s.timer.t) {
      const value = Math.min(t, s.timer.to) - s.timer.t;
      frame.timer = { value, over: value > s.timer.limit, label: s.timer.label };
    }
    this.renderer.render(this.scene, this.camera);
    return frame;
  }

  private setLine(l: Line, a: Vector3, b: Vector3) {
    const p = l.geometry.getAttribute("position") as BufferAttribute;
    p.setXYZ(0, a.x, a.y, a.z);
    p.setXYZ(1, b.x, b.y, b.z);
    p.needsUpdate = true;
    l.computeLineDistances();
  }

  dispose() {
    this.clear();
    this.scene.traverse((o) => {
      if (!(o instanceof Mesh)) return;
      o.geometry.dispose();
      const m = o.material as MeshStandardMaterial;
      m.map?.dispose();
      m.dispose();
    });
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}
