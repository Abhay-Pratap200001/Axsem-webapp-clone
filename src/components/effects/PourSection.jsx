import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.js";
import { cn } from "../../lib/cn.js";
import "./pour-section.css";

/**
 * A panel that fills like a glass as the page scrolls. The content is drawn twice:
 * dry, and in "under the liquid" colours clipped to the wavy surface.
 */
export default function PourSection({ children, decor, className }) {
  const track = useRef(null);
  const wet = useRef(null);
  const foam = useRef(null);
  const back = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const outer = track.current;
    const glass = wet.current.parentElement;
    let frame = 0;
    let level = 0;
    let slosh = 0;
    let lastY = window.scrollY;

    const wave = (width, surface, height, time, shift) => {
      let d = "";
      for (let x = 0; x <= width + 24; x += 24) {
        const y = surface + Math.sin(x / 95 + time / 520 + shift) * height + Math.sin(x / 41 - time / 330 + shift * 2) * height * 0.45;
        d += `${x ? "L" : "M"}${x} ${y.toFixed(1)}`;
      }
      return d;
    };

    const tick = (time) => {
      const { clientWidth: w, clientHeight: h } = glass;
      const box = outer.getBoundingClientRect();
      // Starts filling as the panel arrives and is full shortly before it lets go.
      const start = window.innerHeight * 0.75;
      const goal = Math.max(0, Math.min(1, (start - box.top) / (start - 120 + (box.height - h) * 0.82)));
      level += (goal - level) * 0.09;
      // Scrolling faster stirs up bigger waves that settle again.
      slosh = Math.max(slosh * 0.95, Math.min(22, Math.abs(window.scrollY - lastY) * 0.5));
      lastY = window.scrollY;
      const height = 8 + slosh;
      const surface = h + 40 - level * (h + 90);
      const front = wave(w, surface, height, time, 0);
      wet.current.style.clipPath = `path("${front}L${w + 24} ${h + 60}L0 ${h + 60}Z")`;
      foam.current.setAttribute("d", front);
      back.current.setAttribute("d", `${wave(w, surface - 16, height * 1.3, -time * 0.8, 2)}L${w + 24} ${h}L0 ${h}Z`);
      frame = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    seen.observe(outer);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
    };
  }, []);

  return (
    <div ref={track} className={cn("pg-track", className)}>
      <div className="pg">
        <div className="pg-layer pg-dry">{children}</div>
        <svg className="pg-waves" aria-hidden><path ref={back} className="pg-back" /></svg>
        <div ref={wet} className="pg-layer pg-wet" aria-hidden inert>
          {Array.from({ length: 22 }, (_, i) => <i key={i} className="pg-bubble" style={{ left: `${(i * 43 + 5) % 100}%`, width: 4 + (i % 4) * 3, height: 4 + (i % 4) * 3, animationDelay: `${i * -0.53}s`, animationDuration: `${3.5 + (i % 5) * 0.8}s` }} />)}
          {children}
        </div>
        <svg className="pg-waves" aria-hidden><path ref={foam} className="pg-foam" /></svg>
        {decor}
      </div>
    </div>
  );
}
