import {
  BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CylinderGeometry, FrontSide, Group, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, Shape, ShapeGeometry, Vector3,
} from "three";
import { join, paint } from "./character.ts";
import type { Zone } from "./types.ts";

// The rink, to the sizes in the Inline Hockey Australia rulebook: 50 x 25 m, goal line 3.8 m from
// the end boards, 1.70 x 1.05 m goal, crease 30 cm outside each post and 1.2 m deep, end face-off
// spots 6.1 m out and 6.7 m from the middle.

export const RINK = { half: 12.5, back: -3.8, front: 46.2, corner: 5, centre: 21.2, spotZ: 6.1, spotX: 6.7, bench: [15.5, 20.2] as const, gate: [17.0, 18.7] as const };
export const GOAL = { half: 0.85, height: 1.05, top: 0.74, depth: 1.09 };

function outline(): [number, number][] {
  const { half, back, front, corner } = RINK;
  const pts: [number, number][] = [];
  const arc = (cx: number, cz: number, from: number) => {
    for (let i = 0; i <= 8; i++) {
      const a = from + (i / 8) * (Math.PI / 2);
      pts.push([cx + Math.cos(a) * corner, cz + Math.sin(a) * corner]);
    }
  };
  arc(half - corner, front - corner, 0);
  arc(-half + corner, front - corner, Math.PI / 2);
  arc(-half + corner, back + corner, Math.PI);
  arc(half - corner, back + corner, Math.PI * 1.5);
  // The bench gate, which wall() leaves open.
  pts.push([half, RINK.gate[0]], [half, RINK.gate[1]]);
  return pts;
}

function floorTexture(): CanvasTexture {
  const S = 40; // pixels per metre
  const c = document.createElement("canvas");
  c.width = 25 * S;
  c.height = 50 * S;
  const g = c.getContext("2d")!;
  g.fillStyle = "#b9c6cf";
  g.fillRect(0, 0, c.width, c.height);
  // Sport tile: a faint one-metre checker with fine joints.
  for (let x = 0; x < 25; x++) {
    for (let z = 0; z < 50; z++) {
      if ((x + z) % 2) {
        g.fillStyle = "rgba(255,255,255,.1)";
        g.fillRect(x * S, z * S, S, S);
      }
    }
  }
  g.strokeStyle = "rgba(60,80,95,.14)";
  g.lineWidth = 1;
  g.beginPath();
  for (let x = 0; x <= 50; x++) { g.moveTo((x * S) / 2, 0); g.lineTo((x * S) / 2, c.height); }
  for (let z = 0; z <= 100; z++) { g.moveTo(0, (z * S) / 2); g.lineTo(c.width, (z * S) / 2); }
  g.stroke();
  const X = (x: number) => (x + RINK.half) * S;
  const Z = (z: number) => (z - RINK.back) * S;
  const red = "#d0202e";
  const line = (x0: number, z0: number, x1: number, z1: number, w: number) => {
    g.strokeStyle = red;
    g.lineWidth = w * S;
    g.beginPath();
    g.moveTo(X(x0), Z(z0));
    g.lineTo(X(x1), Z(z1));
    g.stroke();
  };
  line(-12.5, RINK.centre, 12.5, RINK.centre, 0.3);
  const end = (z: number, s: number) => {
    line(-12.5, z, 12.5, z, 0.06);
    g.fillStyle = "rgba(70,140,220,.35)";
    g.fillRect(X(-1.15), Z(Math.min(z, z + s * 1.2)), 2.3 * S, 1.2 * S);
    g.strokeStyle = red;
    g.lineWidth = 0.06 * S;
    g.strokeRect(X(-1.15), Z(Math.min(z, z + s * 1.2)), 2.3 * S, 1.2 * S);
    for (const x of [-RINK.spotX, RINK.spotX]) circle(x, z + s * RINK.spotZ, red);
  };
  const circle = (x: number, z: number, color: string) => {
    g.strokeStyle = color;
    g.fillStyle = color;
    g.lineWidth = 0.06 * S;
    g.beginPath();
    g.arc(X(x), Z(z), 3 * S, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.arc(X(x), Z(z), 0.18 * S, 0, Math.PI * 2);
    g.fill();
  };
  end(0, 1);
  end(42.4, -1);
  circle(0, RINK.centre, red);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function wall(y0: number, y1: number, color: string, opacity = 1, inset = 0): Mesh {
  // Single-sided and facing in, so a camera outside the rink looks straight through the near boards.
  const pts = outline();
  const pos: number[] = [];
  const mid = (RINK.back + RINK.front) / 2;
  const p = ([x, z]: [number, number]) => [x - Math.sign(x) * inset, z - Math.sign(z - mid) * inset];
  for (let i = 0; i < pts.length; i++) {
    if (i === pts.length - 2) continue;
    const [ax, az] = p(pts[i]);
    const [bx, bz] = p(pts[(i + 1) % pts.length]);
    pos.push(ax, y0, az, bx, y1, bz, ax, y1, az, ax, y0, az, bx, y0, bz, bx, y1, bz);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  g.computeVertexNormals();
  const m = new Mesh(g, new MeshStandardMaterial({ color, side: FrontSide, roughness: 0.6, transparent: opacity < 1, opacity, depthWrite: opacity === 1 }));
  m.receiveShadow = opacity === 1;
  return m;
}

export function buildGoal(): Group {
  const goal = new Group();
  const { half, height, top, depth } = GOAL;
  const red = "#e3202b";
  const bar = (a: Vector3, b: Vector3, r: number, color: string) => {
    const d = b.clone().sub(a);
    const g = new CylinderGeometry(r, r, d.length(), 8);
    g.rotateX(Math.PI / 2).lookAt(d);
    g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
    return paint(g, color);
  };
  const v = (x: number, y: number, z: number) => new Vector3(x, y, z);
  const o = half + 0.038;
  const frame = new Mesh(
    join([
      bar(v(-o, 0, 0), v(-o, height + 0.075, 0), 0.038, red),
      bar(v(o, 0, 0), v(o, height + 0.075, 0), 0.038, red),
      bar(v(-o - 0.038, height + 0.04, 0), v(o + 0.038, height + 0.04, 0), 0.038, red),
      bar(v(-o, 0.03, 0), v(-o * 0.8, 0.03, -depth), 0.028, "#f4f4f4"),
      bar(v(o, 0.03, 0), v(o * 0.8, 0.03, -depth), 0.028, "#f4f4f4"),
      bar(v(-o * 0.8, 0.03, -depth), v(o * 0.8, 0.03, -depth), 0.028, "#f4f4f4"),
      bar(v(-o, height + 0.04, 0), v(-o * 0.8, height + 0.04, -top), 0.024, "#f4f4f4"),
      bar(v(o, height + 0.04, 0), v(o * 0.8, height + 0.04, -top), 0.024, "#f4f4f4"),
      bar(v(-o * 0.8, height + 0.04, -top), v(o * 0.8, height + 0.04, -top), 0.024, "#f4f4f4"),
      bar(v(0, 0.03, -depth), v(0, height + 0.04, -top), 0.024, "#f4f4f4"),
    ]),
    new MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }),
  );
  frame.castShadow = true;
  goal.add(frame);
  // Netting.
  const seg: number[] = [];
  const l = (a: Vector3, b: Vector3) => seg.push(a.x, a.y, a.z, b.x, b.y, b.z);
  const grid = (a: Vector3, b: Vector3, c: Vector3, d: Vector3, n: number, m: number) => {
    for (let i = 0; i <= n; i++) l(a.clone().lerp(b, i / n), d.clone().lerp(c, i / n));
    for (let i = 0; i <= m; i++) l(a.clone().lerp(d, i / m), b.clone().lerp(c, i / m));
  };
  const H = height + 0.04;
  const [bl, br, tl, tr] = [v(-o * 0.8, 0.03, -depth), v(o * 0.8, 0.03, -depth), v(-o * 0.8, H, -top), v(o * 0.8, H, -top)];
  grid(bl, br, tr, tl, 22, 16);
  grid(v(-o, 0.03, 0), bl, tl, v(-o, H, 0), 13, 16);
  grid(v(o, 0.03, 0), br, tr, v(o, H, 0), 13, 16);
  grid(v(-o, H, 0), v(o, H, 0), tr, tl, 24, 11);
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(seg), 3));
  goal.add(new LineSegments(g, new LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.62 })));
  return goal;
}

export function buildRink(): { group: Group; goal: Group } {
  const group = new Group();
  const floorShape = new Shape();
  outline().forEach(([x, z], i) => (i ? floorShape.lineTo(x, -z) : floorShape.moveTo(x, -z)));
  const fg = new ShapeGeometry(floorShape);
  fg.rotateX(-Math.PI / 2);
  const pos = fg.getAttribute("position");
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) + RINK.half) / 25;
    uv[i * 2 + 1] = 1 - (pos.getZ(i) - RINK.back) / 50;
  }
  fg.setAttribute("uv", new BufferAttribute(uv, 2));
  const floor = new Mesh(fg, new MeshStandardMaterial({ map: floorTexture(), roughness: 0.55 }));
  floor.receiveShadow = true;
  group.add(floor);
  group.add(wall(0, 0.2, "#f2c230", 1, 0.02), wall(0, 1.07, "#f3f4f1"), wall(1.04, 1.12, "#27455f", 1, 0.03), wall(1.12, 2.3, "#cfe3ee", 0.22));
  // Surroundings.
  const ground = new Mesh(new PlaneGeometry(160, 160).rotateX(-Math.PI / 2), new MeshStandardMaterial({ color: "#5d6b75", roughness: 1 }));
  ground.position.y = -0.01;
  group.add(ground);
  // Player benches along the +x side, either side of centre.
  const seats: BufferGeometry[] = [];
  for (const [z0, z1] of [[RINK.bench[0], RINK.bench[1]], [22.4, 27.1]]) {
    const len = z1 - z0;
    const box = (w: number, h: number, d: number, x: number, y: number, z: number, c: string) => seats.push(paint(new BoxGeometry(w, h, d).translate(x, y, z), c));
    box(0.4, 0.06, len, 13.9, 0.45, (z0 + z1) / 2, "#8a5a33");
    box(0.08, 0.45, len, 13.9, 0.22, (z0 + z1) / 2, "#3b434a");
    box(0.06, 1.6, len + 0.6, 14.6, 0.8, (z0 + z1) / 2, "#33424e");
  }
  const bench = new Mesh(join(seats), new MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }));
  bench.castShadow = true;
  group.add(bench);
  const goal = buildGoal();
  group.add(goal);
  const far = buildGoal();
  far.position.z = 42.4;
  far.rotation.y = Math.PI;
  group.add(far);
  return { group, goal };
}

/** Translucent patches for the areas a call depends on. */
export function buildZone(zone: Zone): Mesh {
  const rect = (x0: number, z0: number, x1: number, z1: number) => new PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0.012, (z0 + z1) / 2);
  const g = {
    crease: () => rect(-1.15, 0, 1.15, 1.2),
    privileged: () => rect(-RINK.spotX, 0, RINK.spotX, RINK.spotZ),
    bench: () => rect(RINK.half - 3, RINK.bench[0], RINK.half, RINK.bench[1]),
    centre: () => rect(-RINK.half, RINK.centre - 0.15, RINK.half, RINK.centre + 0.15),
  }[zone]();
  const color = { crease: "#ffe14a", privileged: "#39d98a", bench: "#ffe14a", centre: "#ffe14a" }[zone];
  return new Mesh(g, new MeshBasicMaterial({ color, transparent: true, opacity: 0.3, depthWrite: false }));
}
