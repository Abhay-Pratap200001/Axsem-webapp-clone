import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.js";
import { cn } from "../../lib/cn.js";
import "./follow-text.css";

const LOOK = 240; // how far away the pointer seems: smaller turns the letters harder
const MAX = 46; // degrees

/** A headline of solid letters that each turn to face the pointer. */
export default function FollowText({ as: Tag = "h1", text, highlight, after, className }) {
  const ref = useRef(null);
  const label = [text, highlight, after].filter(Boolean).join(" ");
  const parts = [[text, false], [highlight, true], [after, false]].filter(([part]) => part);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = ref.current;
    const letters = [...root.querySelectorAll(".ft-char")];
    const pose = letters.map(() => ({ x: 0, y: 0 }));
    const mouse = { x: 0, y: 0, at: -1e9 };
    let frame = 0;

    const tick = (time) => {
      const box = root.getBoundingClientRect();
      // With no mouse to watch (touch, or idle) the letters follow a slow wandering point.
      const idle = time - mouse.at > 3000;
      const tx = idle ? box.left + box.width * (0.5 + 0.55 * Math.sin(time / 1300)) : mouse.x;
      const ty = idle ? box.top + box.height * (0.5 + 1.1 * Math.cos(time / 1700)) : mouse.y;
      // Read every position first, then write, so the page is laid out once.
      const spots = letters.map((el) => el.getBoundingClientRect());
      letters.forEach((el, i) => {
        const clamp = (v) => Math.max(-MAX, Math.min(MAX, v));
        const yaw = clamp((Math.atan((tx - spots[i].left - spots[i].width / 2) / LOOK) * 180) / Math.PI);
        const pitch = clamp((Math.atan((ty - spots[i].top - spots[i].height / 2) / LOOK) * 180) / Math.PI);
        pose[i].x += (yaw - pose[i].x) * 0.12;
        pose[i].y += (pitch - pose[i].y) * 0.12;
        el.style.setProperty("--ry", `${pose[i].x.toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(-pose[i].y).toFixed(2)}deg`);
        el.style.setProperty("--sx", (-pose[i].x / MAX).toFixed(3));
        el.style.setProperty("--sy", (-pose[i].y / MAX + 0.35).toFixed(3));
      });
      frame = requestAnimationFrame(tick);
    };
    const move = (e) => {
      Object.assign(mouse, { x: e.clientX, y: e.clientY, at: performance.now() });
    };
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    seen.observe(root);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [label]);

  let order = 0;
  return (
    <Tag ref={ref} className={cn("ft", className)} aria-label={label}>
      <span aria-hidden="true" key={label}>
        {parts.map(([part, hot]) =>
          part.split(" ").map((word, w) => (
            <span key={`${hot}-${w}-${word}`}>
              <span className="ft-word">
                {[...word].map((letter, i) => <span key={i} className={cn("ft-char", hot && "ft-hot")} style={{ animationDelay: `${order++ * 0.03}s` }}>{letter}</span>)}
              </span>{" "}
            </span>
          )),
        )}
      </span>
    </Tag>
  );
}
