import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.js";
import "./logo-intro.css";

const SIZE = 1563; // the logo file's own pixel size; the shapes below are traced on it
const FOCUS = [952, 640]; // a point inside the right leg of the "A", which grows to fill the screen
const SHAPES = [
  // the "A" with its swoosh
  "M821 68 L952 395 L1103 811 L918 811 L862 663 L642 829 Q565 875 510 871 C450 868 403 835 403 780 Q403 750 415 730 L455 662 Z",
  // the triangle inside it (stays solid)
  "M744 352 L802 504 L634 627 Z",
  // the purple tip
  "M967 382 L1158 244 L1027 545 Z",
];

const HOLD = 450; // the logo is shown
const CUT = 300; // it turns into a cut-out
const GROW = 800; // the cut-out opens up

/** Every full load or refresh (not page changes): the logo's "A" is cut out of the screen and grows until the site shows. */
export default function LogoIntro({ onReveal }) {
  const [on, setOn] = useState(() => !prefersReducedMotion());
  const panel = useRef(null);
  const mask = useRef(null);
  const logo = useRef(null);
  const veil = useRef(null);

  useEffect(() => {
    if (!on) return undefined;
    let frame = 0;
    let live = true;
    const done = () => {
      onReveal();
      setOn(false);
    };

    const run = () => {
      if (!live) return;
      const start = performance.now();
      const tick = (now) => {
        const t = now - start;
        const w = window.innerWidth;
        const h = window.innerHeight;
        const size = Math.min(300, w * 0.72, h * 0.6);
        const unit = size / SIZE;
        const cut = Math.min(1, Math.max(0, (t - HOLD) / CUT));
        const grow = Math.min(1, Math.max(0, (t - HOLD - CUT) / GROW));
        // Scale grows by a steady ratio, which reads as flying into the letter.
        const eased = grow * grow * (3 - 2 * grow);
        const most = Math.hypot(w, h) / (70 * unit);
        const zoom = Math.pow(most, grow * grow);
        const from = [(w - size) / 2 + FOCUS[0] * unit, (h - size) / 2 + FOCUS[1] * unit];
        const x = from[0] + (w / 2 - from[0]) * eased;
        const y = from[1] + (h / 2 - from[1]) * eased;
        mask.current.setAttribute("transform", `translate(${x} ${y}) scale(${unit * zoom}) translate(${-FOCUS[0]} ${-FOCUS[1]})`);
        if (t >= HOLD) onReveal(); // the page is built now, so it shows through the cut-out
        veil.current.style.opacity = 1 - cut;
        logo.current.style.opacity = 1 - cut;
        if (grow < 1) frame = requestAnimationFrame(tick);
        else done();
      };
      tick(start);
      panel.current.classList.add("li-ready");
    };

    // Wait for the picture, but never hold the visitor for long.
    Promise.race([logo.current.decode().catch(() => {}), new Promise((resolve) => setTimeout(resolve, 1200))]).then(run);
    window.addEventListener("keydown", done);
    return () => {
      live = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", done);
    };
  }, [on, onReveal]);

  if (!on) return null;
  return (
    <div ref={panel} className="li" aria-hidden onClick={() => { onReveal(); setOn(false); }}>
      <svg width="100%" height="100%">
        <mask id="li-cut" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <rect width="100%" height="100%" fill="#fff" />
          <g ref={mask}>
            <path d={SHAPES[0]} fill="#000" />
            <path d={SHAPES[1]} fill="#fff" />
            <path d={SHAPES[2]} fill="#000" />
          </g>
        </mask>
        <g mask="url(#li-cut)">
          <rect className="li-fill" width="100%" height="100%" />
        </g>
        {/* Covers the hole while the real logo is showing. */}
        <rect ref={veil} className="li-fill" width="100%" height="100%" />
      </svg>
      <img ref={logo} src="/brand/axsem-logo-full.jpg" alt="" className="li-logo" />
    </div>
  );
}
