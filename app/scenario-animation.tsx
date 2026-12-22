"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Stage as StageType } from "@/lib/anim/stage.ts";
import type { Scene, Variations } from "@/lib/anim/types.ts";

const LABEL: Record<Scene["verdict"], string> = { penalty: "Penalty", stoppage: "Stoppage", legal: "Play on" };
const HOLD = 1.3; // seconds on the last frame before looping

type Loaded = {
  scenes: Variations;
  Stage: typeof StageType;
  drawOverlay: typeof import("@/lib/anim/overlay.ts").drawOverlay;
};

/** Three animated examples of a common call. The 3D code loads the first time one is opened. */
export default function ScenarioAnimation({ id }: { id: string }) {
  const [mod, setMod] = useState<Loaded | null>(null);
  const [failed, setFailed] = useState(false);
  const [which, setWhich] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [rate, setRate] = useState<1 | 0.5>(1);
  const [active, setActive] = useState("");

  const holder = useRef<HTMLDivElement>(null);
  const scrub = useRef<HTMLInputElement>(null);
  const stage = useRef<StageType | null>(null);
  const time = useRef(0);
  const live = useRef({ playing, rate });
  live.current = { playing, rate };
  const redraw = useRef(true);

  useEffect(() => {
    let cancelled = false;
    Promise.all([import("@/lib/anim/index.ts"), import("@/lib/anim/stage.ts"), import("@/lib/anim/overlay.ts")])
      .then(([a, s, o]) => {
        if (!cancelled && a.ANIMATIONS[id]) setMod({ scenes: a.ANIMATIONS[id], Stage: s.Stage, drawOverlay: o.drawOverlay });
      })
      .catch(() => !cancelled && setFailed(true));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    return () => {
      cancelled = true;
    };
  }, [id]);

  const scene = mod?.scenes[which];

  // One renderer for as long as this call is open.
  useEffect(() => {
    const el = holder.current;
    if (!mod || !el) return;
    const picture = document.createElement("canvas");
    const overlay = document.createElement("canvas");
    let st: StageType;
    try {
      st = new mod.Stage(picture);
    } catch {
      setFailed(true); // no WebGL
      return;
    }
    el.append(picture, overlay);
    stage.current = st;
    const g = overlay.getContext("2d")!;

    let quality = Math.min(2, devicePixelRatio || 1);
    let w = 0;
    let h = 0;
    const size = () => {
      w = el.clientWidth;
      h = el.clientHeight;
      if (!w || !h) return;
      st.resize(w, h, quality);
      const dpr = devicePixelRatio || 1;
      overlay.width = Math.round(w * dpr);
      overlay.height = Math.round(h * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      redraw.current = true;
    };
    const ro = new ResizeObserver(size);
    ro.observe(el);
    size();

    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(el);

    let raf = 0;
    let last = 0;
    let slow = 0;
    let shown = "";
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const gap = (now - last) / 1000;
      last = now;
      const s = st.current;
      if (!visible || !w || !s) return;
      const { playing, rate } = live.current;
      if (playing) {
        time.current += Math.min(gap, 0.1) * rate;
        if (time.current > s.length + HOLD * rate) time.current = 0;
        // Struggling phones get a softer picture rather than a slow one.
        slow = gap > 0.036 && gap < 0.5 ? slow + 1 : Math.max(0, slow - 1);
        if (slow > 25 && quality > 0.8) {
          quality = Math.max(0.8, quality * 0.7);
          slow = 0;
          st.resize(w, h, quality);
        }
      } else if (!redraw.current) return;
      redraw.current = false;
      const t = Math.min(time.current, s.length);
      const frame = st.render(t);
      mod.drawOverlay(g, frame, w, h, s.whistle === undefined ? -1 : t - s.whistle);
      if (scrub.current) scrub.current.value = String(t);
      const on = frame.marks.filter((m) => m.kind === "cue").map((m) => m.index).join();
      if (on !== shown) setActive((shown = on));
    };
    raf = requestAnimationFrame(tick);

    // Drag sideways to look from another angle; up and down still scrolls the page.
    let from: { x: number; orbit: number } | null = null;
    const down = (e: PointerEvent) => {
      from = { x: e.clientX, orbit: st.orbit };
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!from) return;
      st.orbit = from.orbit - ((e.clientX - from.x) / Math.max(1, w)) * Math.PI * 1.2;
      redraw.current = true;
    };
    const up = () => {
      from = null;
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      stage.current = null;
      st.dispose();
      picture.remove();
      overlay.remove();
    };
  }, [mod]);

  useEffect(() => {
    if (!scene) return;
    stage.current?.load(scene);
    time.current = 0;
    redraw.current = true;
  }, [scene]);

  const seek = useCallback((t: number) => {
    time.current = t;
    redraw.current = true;
  }, []);

  if (failed) return <p className="muted">This device can&apos;t show the 3D examples.</p>;

  const toContact = () => {
    if (!scene) return;
    // A moment after contact, when the marker has fully opened. Press again for the next contact.
    const next = scene.contacts.find((c) => c.t + 0.13 > time.current + 0.02) ?? scene.contacts[0];
    setPlaying(false);
    seek(next.t + 0.12);
  };
  const on = new Set(active ? active.split(",").map(Number) : []);

  return (
    <section className="anim" aria-label="Animated examples">
      <div className="anim-tabs" role="tablist" aria-label="Examples">
        {[0, 1, 2, 3].map((i) => {
          const s = mod?.scenes[i];
          return (
            <button key={i} type="button" role="tab" aria-selected={which === i} className={`anim-tab${s ? ` v-${s.verdict}` : ""}`} onClick={() => setWhich(i)}>
              <span>Example {i + 1}</span>
              <strong>{s ? (s.tag ?? LABEL[s.verdict]) : "…"}</strong>
            </button>
          );
        })}
      </div>
      <h3 className="anim-title">{scene?.title ?? "Loading…"}</h3>
      <div className="anim-view" ref={holder} role="img" aria-label={scene ? `${scene.title}. ${scene.why}` : "Loading animation"} />
      <div className="anim-scrub">
        <input
          ref={scrub}
          type="range"
          min={0}
          max={scene?.length ?? 1}
          step={0.01}
          defaultValue={0}
          aria-label="Position in the animation"
          onChange={(e) => {
            setPlaying(false);
            seek(Number(e.target.value));
          }}
        />
        {scene?.contacts.map((c) => (
          <i key={c.t} style={{ left: `calc(9px + (100% - 18px) * ${c.t / scene.length})` }} />
        ))}
      </div>
      <div className="anim-controls">
        <button
          type="button"
          onClick={() => {
            if (!playing && scene && time.current >= scene.length - 0.05) seek(0);
            setPlaying(!playing);
          }}
        >
          {playing ? "❚❚ Pause" : "▶ Play"}
        </button>
        <div className="anim-speed" role="group" aria-label="Speed">
          <button type="button" aria-pressed={rate === 1} onClick={() => setRate(1)}>
            100%
          </button>
          <button type="button" aria-pressed={rate === 0.5} onClick={() => setRate(0.5)}>
            Slow 50%
          </button>
        </div>
        <button type="button" className="anim-contact" onClick={toContact}>
          Contact
        </button>
      </div>
      <p className="muted anim-key">
        <b className="o">Orange</b> is the player to judge. <b className="b">Blue</b> is the other team. Drag the picture sideways to change the angle.
      </p>
      {scene && (
        <>
          <p className={`anim-call v-${scene.verdict}`}>{scene.call}</p>
          <p className="anim-why">{scene.why}</p>
          {scene.arm !== undefined && (
            <p className="muted anim-why">
              <strong>Arm up first.</strong> Orange isn&apos;t in control of the puck, so put your arm up and let play run. Blow the whistle once orange controls the puck or it&apos;s frozen (Rule 6.3 B).
            </p>
          )}
          <h4>What to look for</h4>
          <ol className="anim-cues">
            {scene.cues.map((c, i) => (
              <li key={c.text} className={on.has(i) ? "on" : undefined}>
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    seek(Math.min(c.to - 0.16, c.t + 0.35));
                    holder.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
                  }}
                >
                  <span className="n">{i + 1}</span>
                  <span>
                    <strong>{c.label}.</strong> {c.text}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  );
}
