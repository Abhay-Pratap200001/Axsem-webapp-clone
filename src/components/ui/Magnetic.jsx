import { cloneElement, useEffect, useRef } from "react";
import { motion, useReducedMotion, useSpring, useTransform } from "motion/react";
import { cn } from "../../lib/cn.js";
import "./magnetic.css";

const REACH = 14; // the pull starts this far outside the button
// Well damped, so it eases without bouncing; the label trails a little behind.
const BODY = { stiffness: 150, damping: 20, mass: 0.6 };
const LABEL = { stiffness: 130, damping: 18, mass: 0.5 };

const px = (value) => `${value.toFixed(2)}px`;

/** Draws its child button towards the mouse; the text leans further than the button. */
export default function Magnetic({ children, className }) {
  const reduced = useReducedMotion();
  const host = useRef(null);
  const x = useSpring(0, BODY);
  const y = useSpring(0, BODY);
  const labelX = useSpring(0, LABEL);
  const labelY = useSpring(0, LABEL);
  const tx = useTransform(labelX, px);
  const ty = useTransform(labelY, px);
  useEffect(() => {
    if (reduced) return;
    let pulled = false;
    const pull = (dx, dy) => {
      x.set(dx * 0.09);
      y.set(dy * 0.14);
      labelX.set(dx * 0.04);
      labelY.set(dy * 0.07);
    };
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      const box = host.current.getBoundingClientRect();
      if (!box.width) return; // hidden on this screen size
      // Measure from where the button rests, not from where it has moved to.
      const dx = e.clientX - (box.left - x.get() + box.width / 2);
      const dy = e.clientY - (box.top - y.get() + box.height / 2);
      const out = Math.hypot(Math.max(0, Math.abs(dx) - box.width / 2), Math.max(0, Math.abs(dy) - box.height / 2));
      if (out < REACH) {
        // Full strength over the button, fading smoothly towards the edge of its reach.
        const near = 1 - out / REACH;
        const force = near * near * (3 - 2 * near);
        pulled = true;
        pull(dx * force, dy * force);
      } else if (pulled) {
        pulled = false;
        pull(0, 0);
      }
    };
    const release = () => pull(0, 0);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", release);
    };
  }, [reduced, x, y, labelX, labelY]);

  return (
    <motion.div ref={host} className={cn("mg", className)} style={{ x, y, "--tx": tx, "--ty": ty }} whileTap={{ scale: 0.97 }}>
      {cloneElement(children, undefined, <span className="mg-label">{children.props.children}</span>)}
    </motion.div>
  );
}
