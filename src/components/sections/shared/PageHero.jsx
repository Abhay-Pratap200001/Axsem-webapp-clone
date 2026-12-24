import { lazy, Suspense, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ChevronRight, House } from "lucide-react";
import TechOrbit from "./TechOrbit.jsx";
import HeroPattern from "../../effects/HeroPattern.jsx";
import FollowText from "../../effects/FollowText.jsx";

const Aurora = lazy(() => import("../../effects/Aurora.jsx"));
const spring = { stiffness: 90, damping: 16 };
const rise = (delay) => ({ initial: { opacity: 0, y: 24, filter: "blur(8px)" }, animate: { opacity: 1, y: 0, filter: "blur(0px)" }, transition: { delay, duration: 0.7 } });

// Small shapes floating at different depths; position, size and drift speed.
const shapes = [
  ["left-[6%] top-[22%] size-5 rounded-md border-2 border-brand/50", 9],
  ["left-[48%] top-[18%] size-3 rounded-full bg-violet/50", 7],
  ["left-[56%] bottom-[16%] size-8 rounded-full border-2 border-indigo-brand/30", 11],
  ["right-[6%] top-[30%] size-4 rotate-45 bg-brand/40", 8],
  ["right-[30%] bottom-[8%] size-6 rounded-lg border-2 border-violet/40", 10],
  ["left-[28%] bottom-[6%] size-3 rounded-full bg-brand/50", 6],
];

/** About-page header: breadcrumb, badge, title, chip and the orbiting logo. */
export default function PageHero({ crumb, eyebrow, title, highlight, after, text, chip, pattern }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 90]);
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, reduced ? 1 : 0.2]);
  const orbitScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.3]);
  const orbitSpin = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 70]);
  const tiltX = useSpring(useMotionValue(0), spring);
  const tiltY = useSpring(useMotionValue(0), spring);

  const look = (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    tiltY.set(((e.clientX - box.left) / box.width - 0.5) * 36);
    tiltX.set((0.5 - (e.clientY - box.top) / box.height) * 30);
  };

  return (
    <section ref={ref} onPointerMove={look} onPointerLeave={() => { tiltX.set(0); tiltY.set(0); }} className="fx-hero relative overflow-hidden bg-[#f3f2fb]/70 pb-16 pt-32 lg:pt-40">
      <div className="opacity-30"><Suspense fallback={null}><Aurora /></Suspense></div>
      <HeroPattern variant={pattern} />
      {shapes.map(([className, speed]) => <span key={className} aria-hidden className={`fx-shape absolute ${className}`} style={{ animationDuration: `${speed}s` }} />)}
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
        <motion.div style={{ y: textY, opacity: fade }}>
          <motion.nav {...rise(0)} aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs font-semibold text-muted">
            <Link to="/" className="flex items-center gap-1 hover:text-brand"><House className="size-3.5" />Home</Link>
            <ChevronRight className="size-3" />
            <span className="rounded-full bg-brand/10 px-2.5 py-1 text-brand">{crumb}</span>
          </motion.nav>
          <motion.p {...rise(0.1)} className="fx-shine mb-4 inline-block rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-brand">{eyebrow}</motion.p>
          <FollowText text={title} highlight={highlight} after={after} className="fx-hero-title max-w-xl text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl" />
          <motion.span aria-hidden initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.7, duration: 0.9, ease: "easeOut" }} className="mt-4 block h-1.5 w-32 origin-left rounded-full bg-gradient-to-r from-brand via-violet to-indigo-brand" />
          <motion.p {...rise(0.35)} className="mt-5 max-w-xl leading-relaxed text-muted">{text}</motion.p>
          <motion.p {...rise(0.5)} className="fx-glow-chip mt-6 inline-block rounded-full border border-ink/10 bg-white px-4 py-1.5 text-xs font-bold text-brand">{chip}</motion.p>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.3, rotate: -180 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 50, damping: 13, delay: 0.2 }}>
          <motion.div style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 800 }}>
            <motion.div style={{ scale: orbitScale, rotate: orbitSpin }}>
              <TechOrbit />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
