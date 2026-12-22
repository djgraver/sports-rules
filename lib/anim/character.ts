import {
  BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, Color, CylinderGeometry, Group, Matrix4, Mesh, MeshStandardMaterial,
  PlaneGeometry, Quaternion, SRGBColorSpace, SphereGeometry, TorusGeometry, Vector3,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { basis, type Rig } from "./pose.ts";
import type { Actor } from "./types.ts";

// Low-poly players. The torso, arms and legs are tubes re-shaped around the joints every frame, so
// knees and elbows bend without gaps; helmet, gloves, skates, pads and stick are rigid pieces.

export const TEAM = { orange: "#ff7a14", blue: "#1f6bff", ref: "#f4f4f4" } as const;
const DARK = { orange: "#7a2c00", blue: "#0b2a78", ref: "#15171a" } as const;
const PANTS = { orange: "#2b2421", blue: "#1b2233", ref: "#17181a" } as const;
const SKIN = "#d9a17c";

const material = () => new MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.78, metalness: 0 });

/** Paints a whole geometry one colour and strips what merging doesn't need. */
export function paint(g: BufferGeometry, color: string): BufferGeometry {
  const out = g.index ? g.toNonIndexed() : g;
  out.deleteAttribute("uv");
  const c = new Color(color);
  const n = out.getAttribute("position").count;
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
  out.setAttribute("color", new BufferAttribute(a, 3));
  return out;
}
const move = (g: BufferGeometry, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => {
  if (rx) g.rotateX(rx);
  if (ry) g.rotateY(ry);
  if (rz) g.rotateZ(rz);
  return g.translate(x, y, z);
};
export const join = (gs: BufferGeometry[]) => mergeGeometries(gs, false)!;

/** A box whose far end (+y) can be a different size: the basic shape for gear. */
function wedge(w0: number, d0: number, w1: number, d1: number, h: number, bevel = 0.25): BufferGeometry {
  const ring = (w: number, d: number, y: number) => {
    const bx = w * bevel;
    const bz = d * bevel;
    return [[-w + bx, -d], [w - bx, -d], [w, -d + bz], [w, d - bz], [w - bx, d], [-w + bx, d], [-w, d - bz], [-w, -d + bz]].map(([x, z]) => [x / 2 + 0, y, z / 2]);
  };
  const a = ring(w0, d0, 0);
  const b = ring(w1, d1, h);
  const pos: number[] = [];
  const tri = (...p: number[][]) => p.forEach((q) => pos.push(...q));
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8;
    tri(a[i], b[i], b[j]);
    tri(a[i], b[j], a[j]);
  }
  for (let i = 1; i < 7; i++) {
    tri(a[0], a[i], a[i + 1]);
    tri(b[0], b[i + 1], b[i]);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  g.computeVertexNormals();
  return g;
}

interface Ring {
  c: Vector3;
  q: Quaternion;
  /** Half-width across and front-to-back. */
  rx: number;
  rz: number;
}

/** A tube through a fixed number of rings, updated in place. */
class Tube {
  readonly geo = new BufferGeometry();
  readonly mesh: Mesh;
  private pos: Float32Array;
  private readonly sides: number;
  private readonly rings: number;
  private tmp: Vector3[];

  constructor(rings: number, sides: number, color: (ring: number, side: number) => string, mat: MeshStandardMaterial) {
    this.rings = rings;
    this.sides = sides;
    const faces = (rings - 1) * sides * 2 + (sides - 2) * 2;
    this.pos = new Float32Array(faces * 9);
    const col = new Float32Array(faces * 9);
    let o = 0;
    const put = (hex: string, verts: number) => {
      const c = new Color(hex);
      for (let i = 0; i < verts; i++) {
        col.set([c.r, c.g, c.b], o);
        o += 3;
      }
    };
    for (let r = 0; r < rings - 1; r++) for (let s = 0; s < sides; s++) put(color(r, s), 6);
    put(color(0, 0), (sides - 2) * 3);
    put(color(rings - 2, 0), (sides - 2) * 3);
    this.geo.setAttribute("position", new BufferAttribute(this.pos, 3));
    this.geo.setAttribute("normal", new BufferAttribute(new Float32Array(faces * 9), 3));
    this.geo.setAttribute("color", new BufferAttribute(col, 3));
    this.mesh = new Mesh(this.geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.tmp = Array.from({ length: rings * sides }, () => new Vector3());
  }

  set(rings: Ring[]) {
    const { sides, tmp, pos } = this;
    rings.forEach((g, r) => {
      for (let s = 0; s < sides; s++) {
        const a = ((s + 0.5) / sides) * Math.PI * 2;
        const cx = Math.cos(a);
        const cz = Math.sin(a);
        // Slightly squared-off ellipse: closer to padded gear than a pipe.
        const k = 1 / Math.pow(Math.pow(Math.abs(cx), 2.5) + Math.pow(Math.abs(cz), 2.5), 1 / 2.5);
        tmp[r * sides + s].set(cx * k * g.rx, 0, cz * k * g.rz).applyQuaternion(g.q).add(g.c);
        if (tmp[r * sides + s].y < 0.012) tmp[r * sides + s].y = 0.012;
      }
    });
    let o = 0;
    const v = (i: number) => {
      const p = tmp[i];
      pos[o++] = p.x;
      pos[o++] = p.y;
      pos[o++] = p.z;
    };
    for (let r = 0; r < this.rings - 1; r++) {
      for (let s = 0; s < sides; s++) {
        const n = (s + 1) % sides;
        const a = r * sides + s;
        const b = r * sides + n;
        v(a); v(a + sides); v(b);
        v(b); v(a + sides); v(b + sides);
      }
    }
    const top = (this.rings - 1) * sides;
    for (let s = 1; s < sides - 1; s++) { v(0); v(s); v(s + 1); }
    for (let s = 1; s < sides - 1; s++) { v(top); v(top + s + 1); v(top + s); }
    this.geo.attributes.position.needsUpdate = true;
  }
}

function headGeometry(team: Actor["team"], goalie: boolean): BufferGeometry {
  const shellColor = goalie ? "#f2f2f2" : team === "ref" ? "#15171a" : TEAM[team];
  const parts: BufferGeometry[] = [];
  // Face and neck guard.
  const face = new SphereGeometry(0.098, 9, 7);
  face.scale(0.86, 1.18, 1);
  parts.push(paint(move(face, 0, -0.015, 0.012), SKIN));
  const jaw = wedge(0.1, 0.1, 0.13, 0.13, 0.07);
  parts.push(paint(move(jaw, 0, -0.125, 0.03), SKIN));
  // Eyes and brow line, so it's obvious which way they're looking.
  for (const x of [-0.033, 0.033]) parts.push(paint(move(new BoxGeometry(0.022, 0.013, 0.012), x, 0.005, 0.105), "#22201e"));
  // Helmet shell: a sphere with the face opening cut out.
  const shell = new SphereGeometry(0.135, 14, 10).toNonIndexed();
  const p = shell.getAttribute("position");
  const keep: number[] = [];
  for (let i = 0; i < p.count; i += 3) {
    let y = 0;
    let z = 0;
    let x = 0;
    for (let j = 0; j < 3; j++) {
      x += p.getX(i + j) / 3;
      y += p.getY(i + j) / 3;
      z += p.getZ(i + j) / 3;
    }
    const opening = z > 0.055 && y < 0.045 && Math.abs(x) < 0.1;
    if (opening || y < -0.105) continue;
    for (let j = 0; j < 3; j++) keep.push(p.getX(i + j) * 0.93, p.getY(i + j) * 1.02 + 0.012, p.getZ(i + j) * 1.1);
  }
  const cut = new BufferGeometry();
  cut.setAttribute("position", new BufferAttribute(new Float32Array(keep), 3));
  cut.computeVertexNormals();
  parts.push(paint(cut, shellColor));
  // Vents along the top and ear guards.
  const trim = team === "ref" ? "#2a2d31" : DARK[team];
  for (const x of [-0.04, 0.04]) parts.push(paint(move(new BoxGeometry(0.014, 0.012, 0.1), x, 0.137, -0.01, 0, 0, -x * 6), trim));
  for (const x of [-0.123, 0.123]) parts.push(paint(move(new BoxGeometry(0.01, 0.06, 0.06), x, -0.03, 0.005), trim));
  if (team !== "ref") {
    // Wire cage.
    const bar = "#c9ced6";
    for (const [y, r] of [[0.032, 0.122], [-0.012, 0.127], [-0.056, 0.124], [-0.098, 0.108]]) {
      const arc = new TorusGeometry(r, goalie ? 0.0055 : 0.004, 4, 8, Math.PI * 0.8);
      arc.rotateZ(Math.PI * 0.1).rotateX(Math.PI / 2);
      arc.scale(0.93, 1, 1.1);
      parts.push(paint(move(arc, 0, y, 0.008), bar));
    }
    for (const x of [-0.075, -0.028, 0.028, 0.075]) {
      const z = 0.008 + Math.sqrt(Math.max(0, 1 - (x / 0.115) ** 2)) * 0.137;
      parts.push(paint(move(new BoxGeometry(0.006, 0.135, 0.006), x, -0.034, z), bar));
    }
    if (goalie) parts.push(paint(move(wedge(0.12, 0.05, 0.2, 0.09, 0.08), 0, -0.185, 0.085), TEAM[team]));
  } else {
    // Half visor.
    const visor = new CylinderGeometry(0.135, 0.13, 0.07, 9, 1, true, -Math.PI * 0.38, Math.PI * 0.76);
    visor.scale(0.95, 1, 1.12);
    parts.push(paint(move(visor, 0, 0.005, 0.006), "#8fa3b5"));
  }
  return join(parts);
}

function skateGeometry(team: Actor["team"]): BufferGeometry {
  // Origin at the ankle joint, +y up the shin, +z towards the toe. Wheels touch at y = -0.19.
  const boot = "#1d1f24";
  const trim = team === "ref" ? "#8b9097" : TEAM[team];
  const parts: BufferGeometry[] = [
    paint(move(wedge(0.092, 0.27, 0.088, 0.2, 0.06), 0, -0.105, 0.045), boot),
    paint(move(wedge(0.088, 0.135, 0.1, 0.125, 0.16), 0, -0.05, -0.02), boot),
    paint(move(wedge(0.08, 0.09, 0.082, 0.05, 0.045), 0, -0.1, 0.145), "#2b2e35"),
    paint(move(new BoxGeometry(0.094, 0.03, 0.12), 0, 0.02, -0.015), trim),
    paint(move(new BoxGeometry(0.03, 0.035, 0.27), 0, -0.125, 0.04), "#c4c9cf"),
  ];
  for (const z of [-0.075, 0.003, 0.081, 0.159]) {
    const w = new CylinderGeometry(0.038, 0.038, 0.024, 9);
    parts.push(paint(move(w, 0, -0.152, z, 0, 0, Math.PI / 2), trim));
  }
  return join(parts);
}

/** Palm piece and finger piece; the fingers hinge to show an open or a closed hand. Origin at the grip, +y to the fingertips, +z out of the palm. */
function gloveGeometry(team: Actor["team"], side: number): [BufferGeometry, BufferGeometry] {
  if (team === "ref") {
    return [
      join([paint(move(wedge(0.05, 0.035, 0.085, 0.035, 0.09), 0, -0.06, -0.005), SKIN), paint(move(wedge(0.024, 0.024, 0.02, 0.02, 0.06), side * 0.048, -0.02, 0.012, 0, 0, -side * 0.5), SKIN)]),
      join([-0.03, -0.01, 0.01, 0.03].map((x) => paint(move(wedge(0.018, 0.022, 0.015, 0.018, 0.085), x, 0, 0), SKIN))),
    ];
  }
  const c = TEAM[team];
  const palm = join([
    paint(move(wedge(0.12, 0.115, 0.105, 0.085, 0.09), 0, -0.155, -0.008), c),
    paint(move(new BoxGeometry(0.124, 0.018, 0.118), 0, -0.15, -0.008), "#f5f5f5"),
    paint(move(wedge(0.1, 0.07, 0.115, 0.06, 0.1), 0, -0.07, -0.012), DARK[team]),
    paint(move(new BoxGeometry(0.095, 0.085, 0.012), 0, -0.02, 0.022), "#e8d9c3"),
    paint(move(wedge(0.038, 0.042, 0.032, 0.034, 0.085), side * 0.062, -0.05, 0.016, 0, 0, -side * 0.55), c),
  ]);
  const fingers = join([-0.043, -0.0145, 0.0145, 0.043].flatMap((x, i) => [
    paint(move(wedge(0.027, 0.048, 0.025, 0.04, i === 0 || i === 3 ? 0.075 : 0.09), x, 0.002, 0), c),
    paint(move(new BoxGeometry(0.022, 0.06, 0.008), x, 0.04, 0.024), "#e8d9c3"),
  ]));
  return [palm, fingers];
}

function goaliePad(team: "orange" | "blue"): BufferGeometry {
  // Hangs off the knee joint, +y up the thigh side, +z forward.
  const c = TEAM[team];
  return join([
    paint(move(wedge(0.27, 0.12, 0.29, 0.15, 0.42), 0, -0.44, 0.09), "#f4f4f2"),
    paint(move(wedge(0.29, 0.15, 0.27, 0.11, 0.24), 0, -0.02, 0.09), "#f4f4f2"),
    paint(move(wedge(0.25, 0.1, 0.27, 0.12, 0.12), 0, -0.53, 0.12), c),
    paint(move(new BoxGeometry(0.285, 0.05, 0.03), 0, -0.02, 0.165), c),
    paint(move(new BoxGeometry(0.28, 0.04, 0.03), 0, 0.1, 0.155), c),
    paint(move(new BoxGeometry(0.06, 0.34, 0.02), 0, -0.25, 0.158), c),
  ]);
}
function blocker(team: "orange" | "blue"): BufferGeometry {
  return join([paint(move(wedge(0.2, 0.05, 0.21, 0.05, 0.34), 0, -0.24, -0.06), "#f4f4f2"), paint(move(new BoxGeometry(0.12, 0.24, 0.012), 0, -0.07, -0.09), TEAM[team])]);
}
function catcher(team: "orange" | "blue", side: number): BufferGeometry {
  const web = new SphereGeometry(0.14, 9, 5, 0, Math.PI * 2, 0, Math.PI / 2);
  web.scale(0.95, 0.5, 1.15).rotateX(-Math.PI / 2);
  return join([
    paint(move(web, side * 0.03, 0.05, -0.03), TEAM[team]),
    paint(move(new TorusGeometry(0.135, 0.022, 5, 12), side * 0.03, 0.05, -0.02), "#f4f4f2"),
    paint(move(wedge(0.16, 0.08, 0.17, 0.09, 0.16), 0, -0.2, -0.03), "#f4f4f2"),
  ]);
}

export function stickGeometry(kind: "full" | "shaft" | "blade", team: "orange" | "blue", goalie = false, length = 1.38): BufferGeometry {
  // Runs along +y from the butt (0) to the heel (length); the blade then turns towards +z.
  const wood = "#20242b";
  const parts: BufferGeometry[] = [];
  const breakAt = length * 0.66;
  const from = kind === "blade" ? breakAt : 0;
  const to = kind === "shaft" ? breakAt : length;
  parts.push(paint(move(new BoxGeometry(0.024, to - from, 0.032), 0, (from + to) / 2, 0), wood));
  if (kind !== "blade") {
    parts.push(paint(move(new BoxGeometry(0.03, 0.12, 0.038), 0, 0.06, 0), "#f5f5f5"));
    parts.push(paint(move(new BoxGeometry(0.027, 0.2, 0.035), 0, 0.62, 0), TEAM[team]));
  }
  if (kind !== "full") {
    // Splintered end.
    const y = breakAt;
    for (const [x, z, h] of [[-0.006, 0.008, 0.07], [0.006, -0.004, 0.045], [0, -0.012, 0.06]]) {
      parts.push(paint(move(new BoxGeometry(0.008, h, 0.009), x, kind === "shaft" ? y + h / 2 : y - h / 2, z), "#e2c08d"));
    }
  }
  if (kind !== "shaft") {
    if (goalie) parts.push(paint(move(wedge(0.03, 0.09, 0.03, 0.09, 0.62), 0, length - 0.62, 0.02), "#f0ead9"));
    const h = goalie ? 0.095 : 0.07;
    // Blade in four short pieces for a gentle curve.
    let x = 0;
    for (let i = 0; i < 4; i++) {
      const u = 0.035 + i * 0.066;
      const g = new BoxGeometry(0.016, h - i * 0.004, 0.072);
      g.rotateY(-i * 0.07);
      g.translate(x, 0, 0);
      x -= i * 0.0045;
      // Along the direction halfway between the shaft and square to it, which sits flat on the floor.
      const a = Math.PI / 4;
      g.rotateX(a);
      g.translate(0, length + u * Math.sin(Math.PI / 4) * 1.02 - 0.012, u * Math.cos(Math.PI / 4) * 1.02);
      parts.push(paint(g, i < 3 ? "#0d0e10" : wood));
    }
  }
  return join(parts);
}

function numberTexture(n: number): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  g.font = "900 104px system-ui, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.lineWidth = 10;
  g.strokeStyle = "rgba(0,0,0,.45)";
  g.strokeText(String(n), 64, 70);
  g.fillStyle = "#fff";
  g.fillText(String(n), 64, 70);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

const Y = new Vector3(0, 1, 0);

export class Character {
  readonly group = new Group();
  private readonly a: Actor;
  private torso: Tube;
  private hipsTube: Tube;
  private arms: Tube[];
  private legs: Tube[];
  private neckTube: Tube;
  private head: Mesh;
  private skates: Mesh[];
  private palms: Mesh[];
  private fingers: (Mesh | null)[];
  private stick: Mesh | null = null;
  private shaft: Mesh | null = null;
  private pads: Mesh[] = [];
  private number: Mesh | null = null;

  constructor(a: Actor) {
    this.a = a;
    const mat = material();
    const { team } = a;
    const jersey = TEAM[team];
    const white = "#f6f6f4";
    const add = (m: Mesh) => {
      m.castShadow = true;
      this.group.add(m);
      return m;
    };
    const rigid = (g: BufferGeometry) => add(new Mesh(g, mat));
    this.torso = new Tube(9, 12, (r, s) => (team === "ref" ? (s % 2 ? "#17181a" : white) : r === 1 ? white : r === 2 ? DARK[team] : r === 7 ? DARK[team] : jersey), mat);
    this.hipsTube = new Tube(4, 10, () => PANTS[team], mat);
    this.neckTube = new Tube(2, 7, () => SKIN, mat);
    this.arms = [0, 1].map(() => new Tube(9, 8, (r, s) => (team === "ref" ? (s % 2 ? "#17181a" : white) : r === 4 ? white : r === 5 ? DARK[team] : jersey), mat));
    this.legs = [0, 1].map(() => new Tube(10, 8, (_, s) => (team !== "ref" && (s === 0 || s === 7) ? jersey : PANTS[team]), mat));
    for (const t of [this.torso, this.hipsTube, this.neckTube, ...this.arms, ...this.legs]) this.group.add(t.mesh);
    this.head = rigid(headGeometry(team, !!a.goalie));
    this.skates = [0, 1].map(() => rigid(skateGeometry(team)));
    const catchSide = a.shoots === "L" ? 1 : 0;
    this.palms = [];
    this.fingers = [];
    [1, -1].forEach((sg, side) => {
      if (a.goalie && team !== "ref") {
        this.palms.push(rigid(side === catchSide ? catcher(team, -sg) : join([blocker(team), ...gloveGeometry(team, -sg)])));
        this.fingers.push(null);
        return;
      }
      const [palm, fingers] = gloveGeometry(team, -sg);
      this.palms.push(rigid(palm));
      this.fingers.push(rigid(fingers));
    });
    if (team !== "ref") {
      this.stick = rigid(stickGeometry("full", team, a.goalie, a.goalie ? 1.3 : 1.38));
      if (a.stick?.broken !== undefined) this.shaft = rigid(stickGeometry("shaft", team));
      if (a.goalie) this.pads = [0, 1].map(() => rigid(goaliePad(team)));
      const plate = new PlaneGeometry(0.23, 0.23, 4, 1);
      const p = plate.getAttribute("position");
      for (let i = 0; i < p.count; i++) p.setZ(i, -((p.getX(i) / 0.23) ** 2) * 0.1);
      this.number = new Mesh(plate, new MeshStandardMaterial({ map: numberTexture(a.num ?? 9), transparent: true, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -2 }));
      this.group.add(this.number);
    }
  }

  update(r: Rig) {
    const g = this.a.goalie ? 1.14 : 1;
    const at = (q: Quaternion, c: Vector3, x: number, y: number, z: number) => new Vector3(x, y, z).applyQuaternion(q).add(c);

    // Torso: hem of the jersey up to the collar, turning from the pelvis to the chest.
    const levels: [number, number, number, number][] = [
      // u along the spine, half-width, half-depth, forward shift
      [-0.17, 0.205, 0.165, 0.0], [-0.12, 0.2, 0.16, 0], [-0.03, 0.195, 0.152, 0.004], [0.22, 0.185, 0.142, 0.01], [0.5, 0.2, 0.15, 0.012],
      [0.76, 0.222, 0.158, 0.01], [0.93, 0.218, 0.146, 0.0], [1.05, 0.15, 0.112, 0.0], [1.13, 0.075, 0.075, 0.008],
    ];
    const spine = (u: number) => {
      if (u <= 0) return r.pelvis.clone().add(new Vector3(0, u * 0.5, 0).applyQuaternion(r.pelvisQ));
      if (u >= 1) return r.chest.clone().add(new Vector3(0, (u - 1) * 0.5, 0).applyQuaternion(r.chestQ));
      // Quadratic curve that passes through the middle of the spine.
      const c = r.mid.clone().multiplyScalar(2).addScaledVector(r.pelvis, -0.5).addScaledVector(r.chest, -0.5);
      return r.pelvis.clone().multiplyScalar((1 - u) ** 2).addScaledVector(c, 2 * u * (1 - u)).addScaledVector(r.chest, u * u);
    };
    this.torso.set(levels.map(([u, rx, rz, f]) => {
      const q = r.pelvisQ.clone().slerp(r.chestQ, Math.min(1, Math.max(0, u)));
      return { c: spine(u).add(new Vector3(0, 0, f).applyQuaternion(q)), q, rx: rx * g, rz: rz * g };
    }));
    this.hipsTube.set([
      { c: at(r.pelvisQ, r.pelvis, 0, 0.12, 0), q: r.pelvisQ, rx: 0.17 * g, rz: 0.13 * g },
      { c: at(r.pelvisQ, r.pelvis, 0, 0, -0.01), q: r.pelvisQ, rx: 0.185 * g, rz: 0.15 * g },
      { c: at(r.pelvisQ, r.pelvis, 0, -0.08, -0.01), q: r.pelvisQ, rx: 0.17 * g, rz: 0.14 * g },
      { c: at(r.pelvisQ, r.pelvis, 0, -0.14, 0), q: r.pelvisQ, rx: 0.08 * g, rz: 0.08 * g },
    ]);
    const nq = r.chestQ.clone().slerp(r.headQ, 0.5);
    this.neckTube.set([
      { c: at(r.chestQ, r.chest, 0, 0.02, 0.005), q: r.chestQ, rx: 0.065, rz: 0.065 },
      { c: r.head.clone().add(new Vector3(0, -0.06, -0.01).applyQuaternion(r.headQ)), q: nq, rx: 0.058, rz: 0.06 },
    ]);
    this.head.position.copy(r.head);
    this.head.quaternion.copy(r.headQ);
    if (this.number) {
      this.number.position.copy(at(r.chestQ, r.chest, 0, -0.12, -0.182 * g));
      this.number.quaternion.copy(r.chestQ).multiply(new Quaternion().setFromAxisAngle(Y, Math.PI));
    }

    [0, 1].forEach((side) => {
      const sg = side === 0 ? 1 : -1;
      limb(this.legs[side], r.hips[side], r.knees[side], r.ankles[side], new Vector3(sg, 0, 0).applyQuaternion(r.pelvisQ), LEG, g);
      const armSide = new Vector3(sg, 0, 0).applyQuaternion(r.chestQ);
      const wrist = r.hands[side].clone().add(new Vector3(0, -0.085, 0).applyQuaternion(r.handQ[side]));
      const inner = r.shoulders[side].clone().addScaledVector(armSide, -0.07).add(new Vector3(0, 0.0, 0).applyQuaternion(r.chestQ));
      limb(this.arms[side], r.shoulders[side], r.elbows[side], wrist, armSide, ARM, g, inner);
      const skate = this.skates[side];
      skate.position.copy(r.ankles[side]);
      skate.quaternion.copy(r.footQ[side]);
      const palm = this.palms[side];
      palm.position.copy(r.hands[side]);
      palm.quaternion.copy(r.handQ[side]);
      const f = this.fingers[side];
      if (f) {
        const c = r.curl[side];
        f.position.copy(at(r.handQ[side], r.hands[side], 0, 0.026, 0.0 + c * 0.012));
        f.quaternion.copy(r.handQ[side]).multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), c * 1.85));
      }
      if (this.pads.length) {
        const shin = r.knees[side].clone().sub(r.ankles[side]).normalize();
        const fwd = new Vector3(0, 0, 1).applyQuaternion(r.footQ[side]);
        this.pads[side].position.copy(r.knees[side]);
        this.pads[side].quaternion.copy(basis(shin, fwd));
      }
    });

    if (this.stick) {
      const dir = r.heel.clone().sub(r.butt).normalize();
      const q = basis(dir, r.toe.clone().sub(r.heel));
      this.stick.visible = r.hasStick && !r.broken;
      this.stick.position.copy(r.butt);
      this.stick.quaternion.copy(q);
      if (this.shaft) {
        this.shaft.visible = r.hasStick && r.broken;
        this.shaft.position.copy(r.butt);
        this.shaft.quaternion.copy(q);
      }
    }
  }

  dispose() {
    this.group.traverse((o) => {
      if (!(o instanceof Mesh)) return;
      o.geometry.dispose();
      const m = o.material as MeshStandardMaterial;
      m.map?.dispose();
      m.dispose();
    });
  }
}

type Profile = [number, number, number][];
// Position along the limb (0-1 upper bone, 1-2 lower bone), half-width, half-depth.
const LEG: Profile = [[0.0, 0.098, 0.112], [0.25, 0.1, 0.112], [0.55, 0.09, 0.1], [0.84, 0.078, 0.086], [0.98, 0.076, 0.086], [1.14, 0.074, 0.084], [1.4, 0.075, 0.086], [1.65, 0.07, 0.078], [1.82, 0.072, 0.082], [1.92, 0.07, 0.08]];
const ARM: Profile = [[-0.02, 0.085, 0.088], [0.18, 0.092, 0.094], [0.45, 0.078, 0.08], [0.75, 0.07, 0.072], [0.95, 0.07, 0.074], [1.1, 0.069, 0.074], [1.4, 0.062, 0.064], [1.7, 0.056, 0.056], [1.95, 0.05, 0.05]];

function limb(tube: Tube, a: Vector3, b: Vector3, c: Vector3, side: Vector3, profile: Profile, g: number, cap?: Vector3) {
  const d1 = b.clone().sub(a).normalize();
  const d2 = c.clone().sub(b).normalize();
  const bendAxis = d1.clone().cross(d2);
  const x0 = bendAxis.lengthSq() > 0.01 ? bendAxis.normalize() : side.clone();
  if (x0.dot(side) < 0) x0.negate();
  tube.set(profile.map(([u, rx, rz], i) => {
    // Round the joint off over the rings either side of it.
    let p = u <= 1 ? a.clone().lerp(b, u) : b.clone().lerp(c, u - 1);
    const near = Math.max(0, 1 - Math.abs(u - 1) / 0.3);
    const dir = d1.clone().lerp(d2, Math.min(1, Math.max(0, (u - 0.75) / 0.5))).normalize();
    if (near > 0) {
      const chord = a.clone().lerp(b, 0.7).lerp(b.clone().lerp(c, 0.3), 0.5);
      p = p.lerp(chord, near * 0.18);
    }
    if (i === 0 && cap) p = cap;
    const z = x0.clone().cross(dir);
    return { c: p, q: basis(dir.negate(), z.lengthSq() > 1e-6 ? z.negate() : side), rx: rx * g, rz: rz * g };
  }));
}

/** Puts a loose stick (or a piece of one) in the world. */
export function looseStick(kind: "stick" | "blade" | "shaft", team: "orange" | "blue"): Mesh {
  const g = stickGeometry(kind === "stick" ? "full" : kind, team);
  // Centre it, lying along x.
  g.computeBoundingBox();
  const m = new Matrix4().makeRotationZ(-Math.PI / 2);
  g.translate(0, -(g.boundingBox!.min.y + g.boundingBox!.max.y) / 2, 0).applyMatrix4(m);
  const mesh = new Mesh(g, material());
  mesh.castShadow = true;
  return mesh;
}
