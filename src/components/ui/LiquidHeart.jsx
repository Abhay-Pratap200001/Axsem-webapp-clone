import { useId, useState } from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/cn.js";
import "./liquid-heart.css";

const HEART = "M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.9 4.5 6.6 4.5c2.2 0 3.9 1.2 5.4 3 1.5-1.8 3.2-3 5.4-3 3.7 0 5.7 3.9 4.2 7.3C19.5 16.4 12 21 12 21z";
const KEY = "axsem-likes";
const saved = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? [];
  } catch {
    return [];
  }
};

/** The heart itself: two waves of liquid clipped to the shape, with a shine on top. */
function Heart() {
  const clip = useId();
  return (
    <svg viewBox="0 0 24 24" className="lh-svg" aria-hidden="true">
      <clipPath id={clip}><path d={HEART} /></clipPath>
      <g clipPath={`url(#${clip})`}>
        <g className="lh-level">
          <path className="lh-wave lh-back" d="M-24 4q6-4 12 0t12 0t12 0t12 0t12 0v24h-60z" />
          <path className="lh-wave" d="M-24 5q6 4 12 0t12 0t12 0t12 0t12 0v24h-60z" />
          <circle className="lh-bubble" cx="9" cy="17" r="1.1" />
          <circle className="lh-bubble lh-bubble-2" cx="15" cy="18" r="0.8" />
        </g>
      </g>
      <path d={HEART} className="lh-line" />
      <path d="M6.2 8.6c.5-1.2 1.5-1.9 2.8-2" className="lh-shine" />
    </svg>
  );
}

/** Shock rings and little hearts flying out. */
function Burst() {
  return (
    <span aria-hidden className="lh-burst">
      <b /><b />
      {Array.from({ length: 14 }, (_, i) => <i key={i} style={{ "--turn": `${(i * 360) / 14}deg`, "--far": i % 2 ? 0.7 : 1 }}>{"\u2665"}</i>)}
    </span>
  );
}

/** A heart that fills with sloshing liquid. The choice stays in this browser only. */
export default function LiquidHeart({ id, label, className, big = false }) {
  const [liked, setLiked] = useState(() => saved().includes(id));
  const [burst, setBurst] = useState(0);
  const toggle = () => {
    const next = !liked;
    setLiked(next);
    if (next) setBurst((n) => n + 1);
    try {
      const rest = saved().filter((item) => item !== id);
      localStorage.setItem(KEY, JSON.stringify(next ? [...rest, id] : rest));
    } catch {
      /* Private mode: the heart still works, it just is not remembered. */
    }
  };

  return (
    <motion.button type="button" onClick={toggle} whileTap={{ scale: 0.8 }} whileHover={{ scale: 1.14 }} aria-pressed={liked} aria-label={`Like ${label}`} className={cn("lh", big && "lh-big", liked && "lh-on", className)}>
      <span key={burst} className={cn("lh-pop", big && liked && burst > 0 && "lh-popping")}><Heart /></span>
      {liked && burst > 0 && (big ? <Burst key={`burst-${burst}`} /> : (
        <span key={`drops-${burst}`} aria-hidden className="lh-drops">
          {Array.from({ length: 6 }, (_, i) => <i key={i} style={{ "--turn": `${i * 60}deg` }} />)}
        </span>
      ))}
    </motion.button>
  );
}
