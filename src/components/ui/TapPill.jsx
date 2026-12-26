import { useLayoutEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.js";

// Where each group's pill was a moment ago, so the next one can set off from there.
const last = new Map();

const DURATION = 480;
const MAX_STRETCH = 44; // however far it travels, the pill only grows this much longer

// Keyframes for the two edges on one axis: the front sets off first, the back
// follows just far enough behind to keep the stretch short.
function glide(fromStart, fromEnd, toStart, toEnd) {
  const forward = fromStart + fromEnd <= toStart + toEnd;
  const [front0, back0, front1, back1] = forward ? [fromEnd, fromStart, toEnd, toStart] : [fromStart, fromEnd, toStart, toEnd];
  const front = front0 + (front1 - front0) * 0.65;
  const length = (Math.abs(front0 - back0) + Math.abs(front1 - back1)) / 2 + Math.min(MAX_STRETCH, Math.abs(front1 - front0) * 0.35);
  const wanted = front + (forward ? -length : length);
  const done = back1 === back0 ? 0.65 : Math.min(0.65, Math.max(0.1, (wanted - back0) / (back1 - back0)));
  const back = back0 + (back1 - back0) * done;
  return forward ? { start: [back0, back, back1], end: [front0, front, front1] } : { start: [front0, front, front1], end: [back0, back, back1] };
}

// Then a small soft wobble as it settles.
const WOBBLE = { scale: ["1 1", "1 1", "1.025 0.92", "0.99 1.05", "1 1"], offset: [0, 0.5, 0.66, 0.82, 1] };

// The pill's outline with a thinned middle, like slime being pulled (dip in pixels).
function slime(width, height, dip, upright) {
  const long = upright ? height : width;
  const thick = upright ? width : height;
  const r = Math.min(thick / 2, long / 2, upright ? 14 : 999);
  const at = (a, b) => (upright ? `${b.toFixed(1)} ${a.toFixed(1)}` : `${a.toFixed(1)} ${b.toFixed(1)}`);
  return `path("M ${at(0, r)} Q ${at(0, 0)} ${at(r, 0)} C ${at(long * 0.3, 0)} ${at(long * 0.34, dip)} ${at(long / 2, dip)} C ${at(long * 0.66, dip)} ${at(long * 0.7, 0)} ${at(long - r, 0)} Q ${at(long, 0)} ${at(long, r)} L ${at(long, thick - r)} Q ${at(long, thick)} ${at(long - r, thick)} C ${at(long * 0.7, thick)} ${at(long * 0.66, thick - dip)} ${at(long / 2, thick - dip)} C ${at(long * 0.34, thick - dip)} ${at(long * 0.3, thick)} ${at(r, thick)} Q ${at(0, thick)} ${at(0, thick - r)} Z")`;
}

/** Highlight that stretches across to the chosen item, then draws itself in. */
export default function TapPill({ id, className }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const from = last.get(id);
    let moves = [];
    let frame = 0;
    if (from && performance.now() - from.time < 150 && !prefersReducedMotion()) {
      const to = el.getBoundingClientRect();
      const base = getComputedStyle(el);
      const across = glide(from.box.left, from.box.right, to.left, to.right);
      const down = glide(from.box.top, from.box.bottom, to.top, to.bottom);
      // How far each side sits from its resting place at the three moments.
      const shifts = {
        left: across.start.map((v) => v - to.left),
        right: across.end.map((v) => to.right - v),
        top: down.start.map((v) => v - to.top),
        bottom: down.end.map((v) => to.bottom - v),
      };
      moves = Object.entries(shifts)
        .filter(([, values]) => values.some((shift) => Math.abs(shift) > 0.5))
        .map(([side, [start, middle]]) => {
          const rest = parseFloat(base[side]) || 0;
          return el.animate(
            [
              { [side]: `${rest + start}px`, easing: "cubic-bezier(0.45, 0, 0.85, 0.6)" },
              { [side]: `${rest + middle}px`, easing: "cubic-bezier(0.15, 0.5, 0.3, 1.1)" },
              { [side]: `${rest}px` },
            ],
            { duration: DURATION },
          );
        });

      if (moves.length) {
        const upright = Math.abs(from.box.top - to.top) > Math.abs(from.box.left - to.left);
        const size = () => (upright ? el.offsetHeight : el.offsetWidth);
        const still = upright ? to.height : to.width;
        moves.push(el.animate(WOBBLE, { duration: 700, easing: "ease-in-out" }));
        const shape = () => {
          const stretch = Math.min(1, Math.max(0, (size() - still) / MAX_STRETCH));
          const thick = upright ? el.offsetWidth : el.offsetHeight;
          el.style.clipPath = stretch > 0.02 ? slime(el.offsetWidth, el.offsetHeight, Math.min(thick * 0.08, 4) * stretch, upright) : "";
          if (moves.some((move) => move.playState === "running")) frame = requestAnimationFrame(shape);
          else el.style.clipPath = "";
        };
        shape();
      }
    }
    return () => {
      // Measured while still moving, so a quick second tap carries on from mid-glide.
      last.set(id, { box: el.getBoundingClientRect(), time: performance.now() });
      cancelAnimationFrame(frame);
      el.style.clipPath = "";
      moves.forEach((move) => move.cancel());
    };
  }, [id]);

  return <span ref={ref} aria-hidden className={className} />;
}
