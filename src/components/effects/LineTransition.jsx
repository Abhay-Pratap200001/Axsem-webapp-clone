import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.js";

const DRAW = 650; // the line scribbles over the screen
const ERASE = 750; // and scribbles out again
const PATIENCE = 2500; // never stay covered longer than this waiting for the next page

const clamp = (v) => Math.min(1, Math.max(0, v));
// Softened at both ends, but still moving there: a full stop would look like a pause on a solid screen.
const ease = (t) => (t + (1 - Math.cos(Math.PI * t)) / 2) / 2;
// Orange running into blue in the light theme, violet in the dark one.
const INK = { light: ["#f05a28", "#b152b4", "#2563eb"], dark: ["#9b6be0", "#6b3fa0", "#3d3d9e"] };

/** One line that enters from the upper left and winds clockwise in to the middle. */
function spiral(w, h) {
  const TURNS = 2.3;
  const STEPS = 90;
  const points = Array.from({ length: STEPS + 1 }, (_, i) => {
    const t = i / STEPS;
    const angle = Math.PI * 1.12 + t * TURNS * Math.PI * 2;
    const reach = 1.2 - 1.08 * t + Math.sin(t * 17) * 0.035; // the wobble keeps it hand-drawn
    return [w * 0.5 + Math.cos(angle) * w * 0.57 * reach, h * 0.53 + Math.sin(angle) * h * 0.58 * reach];
  });
  let d = `M${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const [x, y] = points[i];
    const [nextX, nextY] = points[i + 1];
    d += `Q${x.toFixed(1)} ${y.toFixed(1)} ${((x + nextX) / 2).toFixed(1)} ${((y + nextY) / 2).toFixed(1)}`;
  }
  return d;
}

/** Between any two pages: a big line scribbles over the screen, then scribbles out to the next one. */
export default function LineTransition({ loadPage }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [target, setTarget] = useState(null);
  const line = useRef(null);
  const arriving = useRef(null); // the clicked page, on its way
  // `navigate` changes with every page, which must not restart a running line.
  const go = useRef(navigate);
  useEffect(() => {
    go.current = navigate;
  }, [navigate]);

  // Catch clicks on links to another page of this site, before the router sees them.
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === pathname) return;
      event.preventDefault();
      if (document.querySelector("[data-transition]")) return; // one is already running
      arriving.current = { done: false };
      const waiting = arriving.current;
      Promise.resolve(loadPage(url.pathname)).finally(() => {
        waiting.done = true;
      });
      setTarget(url.pathname + url.search + url.hash);
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [pathname, loadPage]);

  useEffect(() => {
    if (!target) return undefined;
    const path = line.current;
    const w = window.innerWidth;
    const h = window.innerHeight;
    // It starts as a line and swells until the passes join up over the whole screen.
    const thin = Math.min(w, h) * 0.11;
    const thick = Math.max(w, h) * 0.31;
    path.setAttribute("d", spiral(w, h));

    const set = (offset, fatness) => {
      path.style.strokeDashoffset = offset;
      path.style.strokeWidth = `${thin + (thick - thin) * fatness}px`;
    };

    let frame = 0;
    let leftPage = null; // the Home page's element, once we have navigated away
    let clearAt = Infinity; // when the line starts to scribble out
    let ready = 0; // frames since the next page appeared
    let t = 0;
    let last = 0;

    const tick = (now) => {
      // A slow frame, such as the one that builds the next page, must not make the line jump.
      t += last ? Math.min(now - last, 34) : 0;
      last = now;
      const out = clamp((t - clearAt) / ERASE);
      if (out > 0) set(-1.001 * ease(out), (1 - out) ** 2);
      else {
        const drawn = clamp(t / DRAW);
        set(1.001 * (1 - ease(drawn)), ease(drawn) ** 2.4);
      }
      // The next page is opened just before the screen is full, so it is built by the time it is.
      if (t >= DRAW * 0.9 && !leftPage && (arriving.current?.done || t > DRAW + PATIENCE)) {
        leftPage = document.querySelector("main");
        go.current(target);
      }
      // Uncover as soon as the next page is there; never before the line has finished drawing.
      if (leftPage && clearAt === Infinity && t >= DRAW) {
        const page = document.querySelector("main");
        if (page !== leftPage && page?.querySelector("section, article")) ready += 1;
        if (ready > 0 || t > DRAW + PATIENCE) clearAt = t;
      }
      if (out < 1) frame = requestAnimationFrame(tick);
      else setTarget(null);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  if (!target) return null;
  const [from, middle, to] = INK[document.documentElement.classList.contains("dark") ? "dark" : "light"];
  return (
    <svg aria-hidden data-transition className="fixed inset-0 z-[150] h-full w-full">
      <defs>
        <linearGradient id="line-ink" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100%" y2="100%">
          <stop stopColor={from} />
          <stop offset="0.5" stopColor={middle} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <path ref={line} fill="none" stroke="url(#line-ink)" strokeLinecap="round" strokeLinejoin="round" pathLength="1" style={{ strokeDasharray: "1 2", strokeDashoffset: 1.001, strokeWidth: 0 }} />
    </svg>
  );
}
