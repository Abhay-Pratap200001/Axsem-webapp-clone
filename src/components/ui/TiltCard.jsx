import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "../../lib/cn.js";

const spring = { stiffness: 180, damping: 18 };

/** Leans towards a mouse pointer and follows it with a soft spotlight. Touch input is ignored. */
export default function TiltCard({ children, className, max = 7 }) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, rgb(240 90 40 / 0.16), transparent 70%)`;

  const move = (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - box.left;
    const py = e.clientY - box.top;
    x.set(px);
    y.set(py);
    rotateY.set((px / box.width - 0.5) * max * 2);
    rotateX.set((0.5 - py / box.height) * max * 2);
  };
  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
    x.set(-400);
    y.set(-400);
  };

  return (
    <motion.div className={cn("relative h-full", className)} style={{ rotateX, rotateY, transformPerspective: 900 }} onPointerMove={move} onPointerLeave={reset}>
      {children}
      <motion.span aria-hidden className="pointer-events-none absolute inset-0 rounded-3xl" style={{ background: spotlight }} />
    </motion.div>
  );
}
