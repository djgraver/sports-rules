import type { Frame, Mark } from "./stage.ts";

// Draws the pointers over the 3D picture: numbered yellow rings for what to look for, a red burst
// where contact happens, and the counters and distances some calls depend on.

const FONT = "system-ui, -apple-system, 'Segoe UI', sans-serif";
const YELLOW = "#ffd60a";
const RED = "#e5102a";

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}
const overlaps = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

export function drawOverlay(g: CanvasRenderingContext2D, f: Frame, w: number, h: number, whistleAge: number) {
  g.clearRect(0, 0, w, h);
  const k = Math.max(0.85, Math.min(1.25, w / 480));
  const taken: Box[] = [];
  g.lineJoin = "round";

  const pill = (text: string, x: number, y: number, bg: string, fg: string, size = 13, bold = 700): Box => {
    g.font = `${bold} ${size * k}px ${FONT}`;
    const pw = g.measureText(text).width + 14 * k;
    const ph = size * k + 9 * k;
    g.fillStyle = bg;
    g.beginPath();
    g.roundRect(x, y, pw, ph, 6 * k);
    g.fill();
    g.fillStyle = fg;
    g.textAlign = "left";
    g.textBaseline = "middle";
    g.fillText(text, x + 7 * k, y + ph / 2 + 0.5);
    return { x, y, w: pw, h: ph };
  };

  if (f.timer) {
    const { value, over, label } = f.timer;
    taken.push(pill(`${label}: ${value.toFixed(1)} s${over ? " · over 3" : ""}`, 10, 10, over ? RED : "rgba(16,18,22,.86)", "#fff", 16, 800));
  }
  if (whistleAge >= 0 && whistleAge < 1.4) {
    g.font = `800 ${15 * k}px ${FONT}`;
    const tw = g.measureText("WHISTLE").width + 14 * k;
    taken.push(pill("WHISTLE", w - tw - 10, 10, "#ffffff", RED, 15, 800));
  }
  if (f.arm) {
    g.font = `800 ${15 * k}px ${FONT}`;
    const tw = g.measureText("ARM UP").width + 14 * k;
    taken.push(pill("ARM UP", w - tw - 10, 10, YELLOW, "#101216", 15, 800));
  }
  if (f.shoulder) {
    g.font = `700 ${11 * k}px ${FONT}`;
    const tw = g.measureText("shoulder height").width + 14 * k;
    taken.push(pill("shoulder height", Math.max(4, Math.min(w - tw - 4, f.shoulder.x - tw - 2)), f.shoulder.y - 10 * k, "rgba(255,255,255,.88)", RED, 11));
  }
  if (f.gap) taken.push(pill(`${f.gap.metres.toFixed(1)} m to the bench`, f.gap.x - 40 * k, f.gap.y + 8 * k, f.gap.metres > 3 ? RED : "#137a3f", "#fff", 13, 800));

  // Contact first, so its label gets the best spot.
  const marks = [...f.marks].sort((a, b) => (a.kind === b.kind ? 0 : a.kind === "contact" ? -1 : 1));
  for (const m of marks) if (m.kind === "contact") burst(g, m, k);
  for (const m of marks) {
    g.globalAlpha = Math.max(0, m.alpha);
    const r = (m.kind === "contact" ? 17 : 14) * k;
    if (m.kind === "cue") {
      const grow = 1 + 0.5 * Math.max(0, 1 - m.age / 0.25);
      g.lineWidth = 5.5 * k;
      g.strokeStyle = "rgba(0,0,0,.55)";
      ring(g, m.x, m.y, r * grow);
      g.lineWidth = 3 * k;
      g.strokeStyle = YELLOW;
      ring(g, m.x, m.y, r * grow);
    }
    const text = m.kind === "contact" ? `✕ ${m.label}` : `${m.index + 1}  ${m.label}`;
    const size = 13;
    g.font = `${m.kind === "contact" ? 800 : 700} ${size * k}px ${FONT}`;
    const bw = g.measureText(text).width + 14 * k;
    const bh = (size + 9) * k;
    const spots: [number, number][] = [];
    const sides = m.side === "l" ? [-1, 1] : [1, -1];
    for (const dy of [-0.5, -1.7, 0.7, -2.9, 1.9, -4.1, 3.1]) for (const s of sides) spots.push([s > 0 ? m.x + r + 7 * k : m.x - r - 7 * k - bw, m.y + dy * bh]);
    const fit = spots.find(([x, y]) => x >= 4 && x + bw <= w - 4 && y >= 4 && y + bh <= h - 4 && !taken.some((t) => overlaps({ x, y, w: bw, h: bh }, t)));
    const [x, y] = fit ?? [Math.max(4, Math.min(w - bw - 4, spots[0][0])), Math.max(4, Math.min(h - bh - 4, spots[0][1]))];
    if (Math.abs(y + bh / 2 - m.y) > bh) {
      g.strokeStyle = m.kind === "contact" ? RED : YELLOW;
      g.lineWidth = 2 * k;
      g.beginPath();
      g.moveTo(m.x, m.y + Math.sign(y - m.y) * r);
      g.lineTo(x > m.x ? x + 4 : x + bw - 4, y + bh / 2);
      g.stroke();
    }
    taken.push(m.kind === "contact" ? pill(text, x, y, RED, "#fff", size, 800) : pill(text, x, y, "rgba(16,18,22,.9)", YELLOW, size));
    g.globalAlpha = 1;
  }
}

function ring(g: CanvasRenderingContext2D, x: number, y: number, r: number) {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.stroke();
}

function burst(g: CanvasRenderingContext2D, m: Mark, k: number) {
  const r = 11 * k;
  const pop = Math.min(1, m.age / 0.18);
  g.globalAlpha = Math.max(0, m.alpha) * (1 - 0.75 * Math.min(1, m.age / 0.6));
  g.strokeStyle = RED;
  g.lineWidth = 3 * k;
  ring(g, m.x, m.y, r + 26 * k * Math.min(1, m.age / 0.5));
  g.globalAlpha = Math.max(0, m.alpha);
  // Eight-pointed star.
  const star = (outer: number, inner: number, fill: string) => {
    g.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
      const q = i % 2 ? inner : outer;
      g.lineTo(m.x + Math.cos(a) * q, m.y + Math.sin(a) * q);
    }
    g.closePath();
    g.fillStyle = fill;
    g.fill();
  };
  star(r * 1.35 * pop, r * 0.75 * pop, "#fff");
  star(r * 1.1 * pop, r * 0.58 * pop, RED);
  g.fillStyle = "#fff";
  g.beginPath();
  g.arc(m.x, m.y, 2.6 * k, 0, Math.PI * 2);
  g.fill();
  g.globalAlpha = 1;
}
