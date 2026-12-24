import { motion, useReducedMotion, useSpring } from "motion/react";

/** Pulls its child gently towards the mouse pointer. */
export default function Magnetic({ children, className }) {
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 200, damping: 15 });
  const y = useSpring(0, { stiffness: 200, damping: 15 });

  const move = (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - box.left - box.width / 2) * 0.25);
    y.set((e.clientY - box.top - box.height / 2) * 0.35);
  };

  return (
    <motion.div className={className} style={{ x, y }} whileTap={{ scale: 0.95 }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
  );
}
