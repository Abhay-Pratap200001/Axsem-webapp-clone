import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.js";

const ORANGE = "240,90,40";
const VIOLET = "142,92,220";
const INDIGO = "61,61,158";
const PALETTE = [ORANGE, VIOLET, INDIGO];
const TAU = Math.PI * 2;

const random = (max) => Math.random() * max;
const wrap = (v, max) => ((v % max) + max) % max;

const dots = (n) => Array.from({ length: n }, (_, i) => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 24, vy: (Math.random() - 0.5) * 24, r: 1.2 + random(2.4), c: PALETTE[i % 3] }));

function circle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
}

function drift(ctx, list, w, h, t, alpha, rise = 0) {
  for (const p of list) {
    const x = wrap(p.x * w + p.vx * t, w);
    const y = wrap(p.y * h + p.vy * t - rise * p.r * t, h);
    circle(ctx, x, y, p.r * 2.6, `rgba(${p.c},${alpha * 0.22})`);
    circle(ctx, x, y, p.r, `rgba(${p.c},${alpha})`);
  }
}

// Home: glowing dots joined to their neighbours and to the mouse.
function network(ctx, { w, h, t, list, mouse }) {
  const near = Math.min(150, w / 4);
  const points = list.map((p) => ({ x: wrap(p.x * w + p.vx * t, w), y: wrap(p.y * h + p.vy * t, h), r: p.r, c: p.c }));
  ctx.lineWidth = 1;
  points.forEach((a, i) => {
    for (const b of [...points.slice(i + 1), mouse]) {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d > near) continue;
      ctx.strokeStyle = `rgba(${a.c},${0.3 * (1 - d / near)})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    circle(ctx, a.x, a.y, a.r * 2.8, `rgba(${a.c},0.12)`);
    circle(ctx, a.x, a.y, a.r, `rgba(${a.c},0.6)`);
  });
}

// About Company: layered gradient waves with floating particles.
function waves(ctx, { w, h, t, list }) {
  [[0.62, ORANGE, 0.5], [0.72, VIOLET, -0.35], [0.82, INDIGO, 0.25]].forEach(([level, rgb, speed], i) => {
    const fill = ctx.createLinearGradient(0, h * level - 90, 0, h);
    fill.addColorStop(0, `rgba(${rgb},0.13)`);
    fill.addColorStop(1, `rgba(${rgb},0.02)`);
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w + 24; x += 24) ctx.lineTo(x, h * level + Math.sin(x * 0.005 + t * speed * 2 + i * 2) * 46 + Math.sin(x * 0.011 - t * speed) * 18);
    ctx.lineTo(w, h);
    ctx.fill();
  });
  drift(ctx, list, w, h, t, 0.4, 7);
}

// Our Journey: winding paths with comets travelling along them.
function trails(ctx, { w, h, t, list }) {
  const lanes = w < 700 ? 3 : 5;
  for (let i = 0; i < lanes; i++) {
    const rgb = PALETTE[i % 3];
    const at = (u) => [u * (w + 200) - 100, h * ((i + 0.5) / lanes) + Math.sin(u * 7 + i * 1.7) * 70 + Math.sin(u * 3 - i) * 40];
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 9]);
    ctx.strokeStyle = `rgba(${rgb},0.3)`;
    ctx.beginPath();
    for (let u = 0; u <= 1.001; u += 0.02) ctx.lineTo(...at(u));
    ctx.stroke();
    ctx.setLineDash([]);
    const head = wrap(t * (0.05 + i * 0.008) + i * 0.37, 1.3);
    for (let k = 0; k < 26; k++) {
      const u = head - k * 0.006;
      if (u < 0 || u > 1) continue;
      circle(ctx, ...at(u), 4 * (1 - k / 30), `rgba(${rgb},${0.55 * (1 - k / 26)})`);
    }
  }
  drift(ctx, list, w, h, t, 0.35);
}

// Our Team: a few sparkles that breathe as they rise.
function auras(ctx, { w, h, t, list }) {
  list.forEach((p, i) => {
    const pulse = (Math.sin(t * 1.3 + i) + 1) / 2;
    const x = p.x * w + Math.sin(t * 0.3 + i) * 20;
    const y = wrap(p.y * h - t * 8, h);
    circle(ctx, x, y, p.r * 6, `rgba(${p.c},${0.07 * pulse})`);
    circle(ctx, x, y, p.r * 3, `rgba(${p.c},${0.12 * pulse})`);
    circle(ctx, x, y, p.r * 0.8, `rgba(${p.c},${0.25 + 0.4 * pulse})`);
  });
}

// Services: each page drifts symbols from its own subject.
const SYMBOLS = {
  "web-development": ["</>", "{ }", "=>", "#"],
  "mobile-apps": ["▢", "◉", "↻", "⇧"],
  "ui-ux": ["✎", "◇", "⌖", "◯"],
  "digital-marketing": ["↗", "%", "₹", "★"],
  "it-maintenance": ["⚙", "✓", "↻", "⚡"],
  "software-development": ["⬡", "0 1", "( )", "⌘"],
  "graphic-design": ["▲", "●", "■", "✦"],
  seo: ["⌕", "↑", "#1", "★"],
  crm: ["◎", "✆", "✉", "↗"],
  lms: ["▶", "✎", "★", "✓"],
  ecommerce: ["₹", "◈", "★", "+"],
  "real-estate": ["⌂", "▦", "₹", "◎"],
  "hr-payroll": ["₹", "☺", "✓", "%"],
  "school-management": ["✎", "A+", "★", "▤"],
  "tour-booking": ["✈", "◎", "☀", "★"],
  "ai-solutions": ["✦", "◉", "0 1", "⌬"],
  "ngo-management": ["♥", "✚", "₹", "✓"],
  offline: ["↻", "⇅", "✓", "◌"],
  attendance: ["◉", "✓", "⌖", "◷"],
  portfolio: ["★", "▢", "↗", "✦"],
  clients: ["★", "♥", "✓", "◎"],
  blogs: ["✎", "¶", "“", "★"],
  contact: ["✉", "☎", "@", "➤"],
};

function symbols(ctx, { w, h, t, list, set }) {
  list.forEach((p, i) => {
    ctx.font = `600 ${12 + Math.round(p.r * 4)}px ui-monospace, monospace`;
    ctx.fillStyle = `rgba(${p.c},${0.14 + 0.18 * Math.abs(Math.sin(t * 0.8 + i))})`;
    ctx.fillText(set[i % set.length], wrap(p.x * w + Math.sin(t * 0.4 + i) * 24, w), wrap(p.y * h - t * (8 + p.r * 4), h));
  });
}

function sceneFor(path) {
  if (path.startsWith("/services") || path.startsWith("/products") || path.startsWith("/portfolio") || path.startsWith("/blogs") || path === "/contact") return symbols;
  if (path === "/about/company") return waves;
  if (path === "/about/journey") return trails;
  if (path === "/about/team") return auras;
  return network;
}

/** A fixed canvas behind the whole site, with a different scene for each kind of page. */
export default function PageBackdrop() {
  const ref = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const scene = sceneFor(pathname);
    const still = prefersReducedMotion();
    const mouse = { x: -999, y: -999 };
    const state = { mouse, set: SYMBOLS[pathname.split("/").pop()] ?? SYMBOLS["web-development"] };
    let frame = 0;
    let last = 0;

    const draw = (time) => {
      ctx.clearRect(0, 0, state.w, state.h);
      state.t = time / 1000;
      scene(ctx, state);
    };
    // Drawn at normal pixel density on purpose: it is a soft backdrop and stays cheap on phones.
    const resize = () => {
      state.w = canvas.width = canvas.clientWidth;
      state.h = canvas.height = canvas.clientHeight;
      state.list = dots(Math.round(Math.min(56, Math.max(18, (state.w * state.h) / 24000))));
      draw(last);
    };
    const loop = (time) => {
      if (time - last > 32) {
        last = time;
        draw(time);
      }
      frame = requestAnimationFrame(loop);
    };
    const move = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    if (!still) frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, [pathname]);

  // The colour washes are plain CSS: moving them costs far less than repainting them on the canvas.
  const scene = sceneFor(pathname);
  return (
    <>
      {(scene === network || scene === auras) && (
        <div aria-hidden className={`fx-washes ${scene === auras ? "fx-washes-strong" : ""}`}><span /><span /><span /></div>
      )}
      <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-lvh w-full" />
    </>
  );
}
