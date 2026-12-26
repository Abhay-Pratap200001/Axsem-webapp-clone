import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useInView } from "react-intersection-observer";
import SvgIcon from "../../ui/SvgIcon.jsx";
import TapPill from "../../ui/TapPill.jsx";

/** An app window that walks through the product's features, one at a time. */
export default function ModuleWindow({ title, items }) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const reduced = useReducedMotion();
  const { ref, inView } = useInView();
  const playing = inView && !held && !reduced;
  const current = items[active];

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setActive((active + 1) % items.length), 3000);
    return () => clearTimeout(timer);
  }, [playing, active, items.length]);

  return (
    <div ref={ref} className="pd-window" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}>
      <div className="pd-bar"><i /><i /><i /><span>{title}</span></div>
      <div className="pd-window-body">
        <div className="pd-side">
          {items.map((item, i) => (
            <button key={item.title} type="button" aria-label={item.title} aria-pressed={i === active} onClick={() => setActive(i)} className="pd-side-btn">
              {i === active && <TapPill id="pd-pick" className="pd-pick" />}
              <SvgIcon icon={item.icon} className="relative size-4" />
            </button>
          ))}
        </div>
        <div className="pd-stage">
          <AnimatePresence mode="wait">
            <motion.div key={current.title} initial={{ opacity: 0, y: 24, rotateX: -40 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.35 }} className="pd-slide">
              <span className="pd-slide-icon"><SvgIcon icon={current.icon} className="size-9" /></span>
              <p className="pd-slide-title">{current.title}</p>
              <p className="pd-slide-text">{current.text}</p>
            </motion.div>
          </AnimatePresence>
          {playing && <motion.span key={active} aria-hidden className="pd-progress" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 3, ease: "linear" }} />}
        </div>
      </div>
    </div>
  );
}
