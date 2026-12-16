"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** project names that get "shipped" at each milestone */
  milestones: string[];
  /** tech tokens floating around to collect */
  tokens: string[];
};

type Phase = "idle" | "playing" | "over";

const MILESTONE_EVERY = 120;

/**
 * "Ship It" — a tiny endless runner. Jump the bugs, grab the tech tokens,
 * and every few hundred commits one of my real projects ships.
 */
export default function ShipIt({ milestones, tokens }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [shipped, setShipped] = useState<string[]>([]);
  const api = useRef<{ start: () => void; jump: (down: boolean) => void }>({ start: () => {}, jump: () => {} });

  useEffect(() => {
    const canvas = canvasRef.current!;
    const wrap = wrapRef.current!;
    const ctx = canvas.getContext("2d")!;
    setBest(Number(localStorage.getItem("shipit-best") || 0));

    let W = 800, H = 320, dpr = 1;
    const GROUND = () => H - 54;
    const css = (v: string) => `hsl(${getComputedStyle(document.documentElement).getPropertyValue(v).trim()})`;
    let pal = { ink: "#17130F", paper: "#F1ECE2", paper2: "#E2DACB", tomato: "#FF4A1C", lime: "#C8F031", bubble: "#FF9EC7", sun: "#FFB000" };
    const readPalette = () => {
      pal = {
        ink: css("--ink"),
        paper: css("--paper"),
        paper2: css("--paper-2"),
        tomato: css("--tomato"),
        lime: css("--lime"),
        bubble: css("--bubble"),
        sun: css("--sun"),
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = wrap.clientWidth;
      H = Math.max(260, Math.min(380, Math.round(W * 0.42)));
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readPalette();
      if (state.phase !== "playing") draw(0);
    };

    // ---- game state ----
    type Bug = { x: number; w: number; h: number; fly: boolean; leg: number };
    type Tok = { x: number; y: number; label: string; got: boolean; t: number };
    type Pop = { x: number; y: number; text: string; t: number };
    const state = {
      phase: "idle" as Phase,
      t: 0,
      speed: 360,
      dist: 0,
      score: 0,
      shippedCount: 0,
      banner: { text: "", t: 0 },
      player: { y: 0, vy: 0, onGround: true, holding: false, squash: 0 },
      bugs: [] as Bug[],
      toks: [] as Tok[],
      pops: [] as Pop[],
      nextBug: 1.2,
      nextTok: 0.8,
      tokIdx: 0,
      shake: 0,
    };
    const P = { x: 90, w: 34, h: 40 };

    const reset = () => {
      Object.assign(state, {
        t: 0, speed: 360, dist: 0, score: 0, shippedCount: 0,
        banner: { text: "", t: 0 },
        bugs: [], toks: [], pops: [], nextBug: 1.1, nextTok: 0.7, shake: 0,
      });
      state.player = { y: 0, vy: 0, onGround: true, holding: false, squash: 0 };
      setScore(0);
      setShipped([]);
    };

    const start = () => {
      reset();
      state.phase = "playing";
      setPhase("playing");
      last = performance.now();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };

    const jump = (down: boolean) => {
      if (state.phase !== "playing") {
        if (down) start();
        return;
      }
      state.player.holding = down;
      if (down && state.player.onGround) {
        state.player.vy = 760;
        state.player.onGround = false;
        state.player.squash = -0.25;
      }
    };
    api.current = { start, jump };

    const over = () => {
      state.phase = "over";
      setPhase("over");
      state.shake = 12;
      const b = Number(localStorage.getItem("shipit-best") || 0);
      if (state.score > b) {
        localStorage.setItem("shipit-best", String(state.score));
        setBest(state.score);
      }
    };

    // ---- update ----
    const update = (dt: number) => {
      state.t += dt;
      state.speed = Math.min(780, 360 + state.t * 9);
      state.dist += state.speed * dt;
      const newScore = Math.floor(state.dist / 40) + state.toks.filter((t) => t.got).length * 0;
      if (newScore !== state.score) {
        state.score = newScore;
        setScore(newScore);
      }
      // milestones: ship a project
      const due = Math.floor(state.score / MILESTONE_EVERY);
      if (due > state.shippedCount && state.shippedCount < milestones.length) {
        const name = milestones[state.shippedCount];
        state.shippedCount = due;
        state.banner = { text: `Shipped ${name}!`, t: 2.2 };
        setShipped((s) => [...s, name]);
      }

      // player physics (hold for a higher jump)
      const p = state.player;
      const g = p.vy > 0 && p.holding ? 1500 : 2900;
      p.vy -= g * dt;
      p.y += p.vy * dt;
      if (p.y <= 0) {
        if (!p.onGround) p.squash = 0.3;
        p.y = 0;
        p.vy = 0;
        p.onGround = true;
      }
      p.squash *= 0.82;

      // spawn
      state.nextBug -= dt;
      if (state.nextBug <= 0) {
        const fly = state.t > 12 && Math.random() < 0.22;
        state.bugs.push({ x: W + 40, w: fly ? 34 : 22 + Math.random() * 22, h: fly ? 20 : 20 + Math.random() * 18, fly, leg: 0 });
        const gap = Math.max(0.55, 1.35 - state.t * 0.012) + Math.random() * 0.7;
        state.nextBug = gap;
      }
      state.nextTok -= dt;
      if (state.nextTok <= 0) {
        state.toks.push({ x: W + 40, y: 70 + Math.random() * 70, label: tokens[state.tokIdx++ % tokens.length], got: false, t: 0 });
        state.nextTok = 1.4 + Math.random() * 1.6;
      }

      const gy = GROUND();
      const px1 = P.x + 4, px2 = P.x + P.w - 4;
      const py2 = gy - p.y, py1 = py2 - P.h + 4;

      for (const b of state.bugs) {
        b.x -= state.speed * dt;
        b.leg += dt * 18;
        const by2 = b.fly ? gy - 58 : gy;
        const by1 = by2 - b.h;
        if (px2 > b.x + 3 && px1 < b.x + b.w - 3 && py2 > by1 + 3 && py1 < by2) over();
      }
      state.bugs = state.bugs.filter((b) => b.x > -80);

      for (const t of state.toks) {
        t.x -= state.speed * dt;
        t.t += dt;
        if (!t.got) {
          const ty = gy - t.y;
          if (Math.abs(t.x - (P.x + P.w / 2)) < 30 && Math.abs(ty - (py1 + P.h / 2)) < 34) {
            t.got = true;
            state.dist += 400; // +10 commits
            state.pops.push({ x: t.x, y: ty, text: `+${t.label}`, t: 0 });
          }
        }
      }
      state.toks = state.toks.filter((t) => t.x > -80 && !t.got);
      for (const pop of state.pops) pop.t += dt;
      state.pops = state.pops.filter((p) => p.t < 0.9);
      if (state.banner.t > 0) state.banner.t -= dt;
      if (state.shake > 0) state.shake *= 0.85;
    };

    // ---- draw ----
    const roundRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
    };

    const draw = (dt: number) => {
      const gy = GROUND();
      ctx.save();
      if (state.shake > 0.5) ctx.translate((Math.random() - 0.5) * state.shake, (Math.random() - 0.5) * state.shake);
      ctx.fillStyle = pal.paper2;
      ctx.fillRect(-20, -20, W + 40, H + 40);

      // giant parallax backdrop words
      ctx.save();
      ctx.font = `800 ${Math.round(H * 0.5)}px "Bricolage Grotesque Variable", sans-serif`;
      ctx.fillStyle = pal.paper;
      ctx.textBaseline = "alphabetic";
      const text = "SHIP IT · SHIP IT · ";
      const tw = ctx.measureText(text).width;
      const off = -((state.dist * 0.15) % tw);
      ctx.fillText(text + text, off, gy - 8);
      ctx.restore();

      // ground
      ctx.fillStyle = pal.ink;
      ctx.fillRect(0, gy, W, 3);
      ctx.setLineDash([10, 14]);
      ctx.strokeStyle = pal.ink;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 2;
      ctx.beginPath();
      const dash = (state.dist * 1) % 24;
      ctx.moveTo(-dash, gy + 18);
      ctx.lineTo(W, gy + 18);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      // tokens
      ctx.font = `700 12px "Geist Mono Variable", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const t of state.toks) {
        const ty = gy - t.y + Math.sin(t.t * 5) * 4;
        const w = ctx.measureText(t.label).width + 20;
        roundRect(t.x - w / 2, ty - 13, w, 26, 13);
        ctx.fillStyle = pal.lime;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = pal.ink;
        ctx.stroke();
        ctx.fillStyle = "#17130F";
        ctx.fillText(t.label, t.x, ty + 1);
      }

      // bugs: little beetles
      for (const b of state.bugs) {
        const by2 = b.fly ? gy - 58 : gy;
        const cx = b.x + b.w / 2;
        ctx.fillStyle = pal.ink;
        // legs
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 2;
        for (let i = 0; i < 3; i++) {
          const lx = b.x + 4 + i * ((b.w - 8) / 2);
          const swing = Math.sin(b.leg + i) * 3;
          ctx.beginPath();
          ctx.moveTo(lx, by2 - 4);
          ctx.lineTo(lx + swing - 2, by2 + (b.fly ? 4 : 0));
          ctx.stroke();
        }
        // body
        ctx.beginPath();
        ctx.ellipse(cx, by2 - b.h / 2 - 2, b.w / 2, b.h / 2, 0, 0, Math.PI * 2);
        ctx.fill();
        // shell split + eyes
        ctx.strokeStyle = pal.tomato;
        ctx.beginPath();
        ctx.moveTo(cx, by2 - b.h - 1);
        ctx.lineTo(cx, by2 - 3);
        ctx.stroke();
        ctx.fillStyle = pal.paper;
        ctx.beginPath();
        ctx.arc(b.x + 5, by2 - b.h / 2 - 4, 2.5, 0, Math.PI * 2);
        ctx.fill();
        if (b.fly) {
          ctx.globalAlpha = 0.5;
          ctx.fillStyle = pal.paper;
          const flap = Math.abs(Math.sin(b.leg * 1.5)) * 10;
          ctx.beginPath();
          ctx.ellipse(cx, by2 - b.h - 2, 12, 4 + flap * 0.4, -0.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      // player: a chunky tomato block with a face
      const p = state.player;
      const sq = p.squash;
      const pw = P.w * (1 + sq * 0.5);
      const ph = P.h * (1 - sq * 0.5);
      const px = P.x - (pw - P.w) / 2;
      const py = gy - p.y - ph;
      // shadow
      ctx.globalAlpha = Math.max(0.08, 0.25 - p.y / 800);
      ctx.fillStyle = pal.ink;
      ctx.beginPath();
      ctx.ellipse(P.x + P.w / 2, gy + 4, (P.w / 2) * (1 - p.y / 400), 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      roundRect(px, py, pw, ph, 9);
      ctx.fillStyle = pal.tomato;
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = pal.ink;
      ctx.stroke();
      // eyes
      ctx.fillStyle = "#17130F";
      const blink = state.phase === "over" ? 0 : Math.sin(state.t * 3) > 0.97 ? 0.3 : 1;
      ctx.beginPath();
      ctx.ellipse(px + pw - 11, py + 13, 3, 4 * blink, 0, 0, Math.PI * 2);
      ctx.ellipse(px + pw - 21, py + 13, 3, 4 * blink, 0, 0, Math.PI * 2);
      ctx.fill();
      if (state.phase === "over") {
        ctx.font = `800 14px sans-serif`;
        ctx.fillText("×", px + pw - 11, py + 13);
      }
      // laptop
      ctx.fillStyle = pal.ink;
      ctx.fillRect(px + 6, py + ph - 14, pw - 10, 4);

      // pops
      ctx.font = `700 13px "Geist Mono Variable", monospace`;
      for (const pop of state.pops) {
        ctx.globalAlpha = 1 - pop.t / 0.9;
        ctx.fillStyle = pal.ink;
        ctx.fillText(pop.text, pop.x, pop.y - pop.t * 50);
      }
      ctx.globalAlpha = 1;

      // banner
      if (state.banner.t > 0) {
        const a = Math.min(1, state.banner.t * 3);
        ctx.globalAlpha = a;
        ctx.font = `800 ${Math.round(Math.min(34, W * 0.05))}px "Bricolage Grotesque Variable", sans-serif`;
        const bw = ctx.measureText(state.banner.text).width + 36;
        const by = 40 + (1 - a) * -20;
        ctx.save();
        ctx.translate(W / 2, by);
        ctx.rotate(-0.03);
        roundRect(-bw / 2, -24, bw, 48, 24);
        ctx.fillStyle = pal.tomato;
        ctx.fill();
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.fillStyle = "#17130F";
        ctx.fillText(state.banner.text, 0, 2);
        ctx.restore();
        ctx.globalAlpha = 1;
      }
      ctx.restore();
      void dt;
    };

    let raf = 0;
    let last = performance.now();
    const loop = () => {
      const now = performance.now();
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      if (state.phase === "playing") update(dt);
      draw(dt);
      if (state.phase === "playing" || state.shake > 0.5) raf = requestAnimationFrame(loop);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space" && e.code !== "ArrowUp" && e.code !== "KeyW") return;
      // only hijack keys while the game area has focus or a run is live
      const focused = wrap.contains(document.activeElement);
      if (!focused && state.phase !== "playing") return;
      e.preventDefault();
      if (e.repeat) return;
      jump(e.type === "keydown");
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKey);

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    const mo = new MutationObserver(() => {
      readPalette();
      if (state.phase !== "playing") draw(0);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    document.fonts?.ready.then(() => state.phase !== "playing" && draw(0));
    resize();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKey);
      ro.disconnect();
      mo.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const press = (down: boolean) => (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    if (down) (e.currentTarget as HTMLElement).focus();
    api.current.jump(down);
  };

  return (
    <div className="relative">
      <div
        ref={wrapRef}
        tabIndex={0}
        role="application"
        aria-label="Ship It mini-game. Press space or tap to jump over bugs."
        onPointerDown={press(true)}
        onPointerUp={press(false)}
        onPointerCancel={press(false)}
        className="relative cursor-pointer select-none overflow-hidden rounded-[28px] border-2 border-ink outline-none [touch-action:manipulation] focus-visible:ring-4 focus-visible:ring-tomato/50"
        style={{ boxShadow: "6px 6px 0 hsl(var(--ink))" }}
      >
        <canvas ref={canvasRef} className="block w-full" />

        {/* HUD */}
        <div className="pointer-events-none absolute left-4 right-4 top-4 flex items-start justify-between font-mono text-xs uppercase tracking-wider">
          <span className="rounded-full bg-ink px-3 py-1 text-paper">{score} commits</span>
          <span className="rounded-full border-2 border-ink bg-paper px-3 py-1 text-ink">best {best}</span>
        </div>

        {phase !== "playing" && (
          <div className="absolute inset-0 grid place-items-center bg-paper/70">
            <div className="flex max-w-md flex-col items-center px-6 text-center">
              {phase === "idle" ? (
                <>
                  <p className="display text-4xl md:text-5xl">Ship It!</p>
                  <p className="mt-3 text-sm text-ink-soft">
                    Jump the bugs, grab the tech tokens. Every {MILESTONE_EVERY} commits, one of my real projects ships.
                  </p>
                </>
              ) : (
                <>
                  <p className="display text-4xl md:text-5xl">Build failed 💥</p>
                  <p className="mt-3 text-sm text-ink-soft">
                    {score} commits{shipped.length > 0 ? `, shipped ${shipped.length} project${shipped.length > 1 ? "s" : ""}` : ""}.{" "}
                    {shipped.length === 0 ? "Bugs happen. Try again?" : "Not bad. Hire me and I'll fix the bugs too."}
                  </p>
                </>
              )}
              <button
                type="button"
                onClick={() => {
                  wrapRef.current?.focus();
                  api.current.start();
                }}
                className="sticker mt-5 bg-lime"
              >
                {phase === "idle" ? "▶ Press start" : "↻ Retry"}
              </button>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                Space / ↑ / tap to jump · hold to jump higher
              </p>
            </div>
          </div>
        )}
      </div>

      {shipped.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Projects shipped this run">
          {shipped.map((s) => (
            <li key={s} className="pill !border-ink !text-ink">
              ✓ {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
