import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.js";
import { cn } from "../../lib/cn.js";
import "./follow-text.css";
import { isLite } from "../../lib/lite.js";

const LOOK = 240; // how far away the pointer seems: smaller turns the letters harder
const MAX = 46; // degrees
const NEAR = 110; // the letters only react when the pointer is this close to the text

/** A headline of solid letters that turn to face the pointer while it is close by. */
export default function FollowText({ as: Tag = "h1", text, highlight, after, className }) {
  const ref = useRef(null);
  const label = [text, highlight, after].filter(Boolean).join(" ");
  const parts = [[text, false], [highlight, true], [after, false]].filter(([part]) => part);

  useEffect(() => {
    if (prefersReducedMotion() || isLite()) return;
    const root = ref.current;
    const letters = [...root.querySelectorAll(".ft-char")];
    const pose = letters.map(() => ({ x: 0, y: 0 }));
    const mouse = { x: -1e9, y: -1e9 };
    let frame = 0;

    const tick = () => {
      frame = 0;
      // Read every position first, then write, so the page is laid out once.
      const spots = letters.map((el) => el.getBoundingClientRect());
      // How far the pointer is from the words themselves, not from the full-width heading.
      const gapX = Math.max(Math.min(...spots.map((r) => r.left)) - mouse.x, 0, mouse.x - Math.max(...spots.map((r) => r.right)));
      const gapY = Math.max(Math.min(...spots.map((r) => r.top)) - mouse.y, 0, mouse.y - Math.max(...spots.map((r) => r.bottom)));
      // Full strength on the text, fading to nothing NEAR pixels away.
      const pull = Math.max(0, 1 - Math.hypot(gapX, gapY) / NEAR);
      let moving = false;
      letters.forEach((el, i) => {
        const clamp = (v) => Math.max(-MAX, Math.min(MAX, v));
        const yaw = pull && pull * clamp((Math.atan((mouse.x - spots[i].left - spots[i].width / 2) / LOOK) * 180) / Math.PI);
        const pitch = pull && pull * clamp((Math.atan((mouse.y - spots[i].top - spots[i].height / 2) / LOOK) * 180) / Math.PI);
        pose[i].x += (yaw - pose[i].x) * 0.12;
        pose[i].y += (pitch - pose[i].y) * 0.12;
        if (Math.abs(yaw - pose[i].x) > 0.05 || Math.abs(pitch - pose[i].y) > 0.05) moving = true;
        el.style.setProperty("--ry", `${pose[i].x.toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(-pose[i].y).toFixed(2)}deg`);
        el.style.setProperty("--sx", (-pose[i].x / MAX).toFixed(3));
        el.style.setProperty("--sy", (-pose[i].y / MAX + 0.35).toFixed(3));
      });
      // Rest once the letters have caught up; the next pointer move or scroll wakes them.
      if (moving) wake();
    };
    let visible = false;
    const wake = () => {
      if (visible && !frame) frame = requestAnimationFrame(tick);
    };
    const move = (e) => {
      Object.assign(mouse, { x: e.clientX, y: e.clientY });
      wake();
    };
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      frame = 0;
      wake();
    });
    seen.observe(root);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      visible = false;
      cancelAnimationFrame(frame);
      seen.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", wake);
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
