import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.js";
import { cn } from "../../lib/cn.js";
import "./pour-section.css";

/**
 * A panel that fills like a glass while the pointer rests on it. The content is drawn twice:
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
    let last = 0;
    let scrolledAt = 0;
    let over = false;
    // A phone has no pointer to rest, so there the panel fills once the page stops with it in view.
    const touch = window.matchMedia("(hover: none)").matches;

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
      const dt = last ? Math.min(time - last, 50) : 16;
      last = time;
      const box = outer.getBoundingClientRect();
      const inView = Math.min(box.bottom, window.innerHeight) - Math.max(box.top, 0) > box.height * 0.6;
      const wanted = touch ? inView : over;
      // While the page is still moving the water holds its level; scrolling is never held up.
      const resting = performance.now() - scrolledAt > 300;
      const goal = !wanted ? 0 : resting ? 1 : level;
      const before = level;
      level += (goal - level) * (1 - Math.exp(-dt / 600));
      // Rising or draining stirs up bigger waves that settle again.
      slosh = Math.max(slosh * 0.95, Math.min(18, Math.abs(level - before) * h * 1.6));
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
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    seen.observe(outer);
    const scrolled = () => {
      scrolledAt = performance.now();
    };
    // Moving counts as well as entering: the page can scroll the panel under a still pointer.
    const enter = () => {
      over = true;
    };
    const leave = () => {
      over = false;
    };
    window.addEventListener("scroll", scrolled, { passive: true });
    outer.addEventListener("pointerenter", enter);
    outer.addEventListener("pointermove", enter);
    outer.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      window.removeEventListener("scroll", scrolled);
      outer.removeEventListener("pointerenter", enter);
      outer.removeEventListener("pointermove", enter);
      outer.removeEventListener("pointerleave", leave);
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
