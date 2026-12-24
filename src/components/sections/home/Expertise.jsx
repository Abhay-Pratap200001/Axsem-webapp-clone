import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useInView } from "react-intersection-observer";
import SectionHeading from "../../ui/SectionHeading.jsx";
import Marquee from "../../ui/Marquee.jsx";
import Aurora from "../../effects/Aurora.jsx";
import { process, techGroups } from "../../../data/home.js";
import { cn } from "../../../lib/cn.js";
import TapPill from "../../ui/TapPill.jsx";

const SECONDS = 4;
const list = { show: { transition: { staggerChildren: 0.08 } }, exit: { transition: { staggerChildren: 0.04, staggerDirection: -1 } } };
const chip = {
  hidden: { opacity: 0, rotateY: -100, y: 40, scale: 0.6, filter: "blur(8px)" },
  show: { opacity: 1, rotateY: 0, y: 0, scale: 1, filter: "blur(0px)", transition: { type: "spring", stiffness: 160, damping: 14 } },
  exit: { opacity: 0, rotateY: 90, y: -30, scale: 0.7, filter: "blur(8px)", transition: { duration: 0.2 } },
};

export default function Expertise() {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const reduced = useReducedMotion();
  const { ref: tabsRef, inView } = useInView({ threshold: 0.4 });
  const group = techGroups[active];
  // The tabs move on by themselves until someone points at them or focuses them.
  const playing = inView && !held && !reduced;

  const steps = useRef(null);

  // The line fills and each step lights up as the list scrolls through.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(steps);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const scrollTrigger = { trigger: steps.current, start: "top 85%", end: "bottom 55%", scrub: true };
      gsap.fromTo("[data-progress]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger });
      gsap.fromTo("[data-dot]", { left: "0%" }, { left: "100%", ease: "none", scrollTrigger: { ...scrollTrigger } });
      gsap.fromTo("[data-step]", { opacity: 0.2, y: 60, rotateX: -60, transformPerspective: 800 }, { opacity: 1, y: 0, rotateX: 0, stagger: 0.2, ease: "none", scrollTrigger: { ...scrollTrigger } });
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white">
      <div className="opacity-60"><Aurora /></div>
      <span aria-hidden className="fx-grid-floor" />
      <div className="container-x relative">
        <SectionHeading dark title="Our" highlight="Process" />
        <div ref={tabsRef} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
          <div className="flex flex-wrap justify-center gap-3">
            {techGroups.map(({ icon: Icon, name }, i) => (
              <button key={name} type="button" onClick={() => setActive(i)} aria-pressed={i === active} className={cn("relative flex cursor-pointer items-center gap-2 overflow-hidden rounded-full px-5 py-3 text-sm font-semibold transition-colors", i !== active && "glass hover:bg-white/20")}>
                {i === active && <TapPill id="tech-pill" className="absolute inset-0 bg-gradient-to-r from-brand to-ember" />}
                <Icon className="relative size-4" /><span className="relative">{name}</span>
                {i === active && playing && <motion.span key={name} aria-hidden className="absolute bottom-0 left-0 h-1 w-full origin-left bg-white/70" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: SECONDS, ease: "linear" }} onAnimationComplete={() => setActive((active + 1) % techGroups.length)} />}
              </button>
            ))}
          </div>
          <div className="mx-auto mt-10 min-h-48 max-w-3xl sm:min-h-36">
            <AnimatePresence mode="wait">
              <motion.ul key={group.name} variants={list} initial="hidden" animate="show" exit="exit" className="flex flex-wrap justify-center gap-4" style={{ perspective: 900 }}>
                {group.items.map((item, i) => (
                  <motion.li key={item} variants={chip}>
                    <span className="fx-chip" style={{ animationDelay: `${i * -0.5}s` }}><group.icon className="size-5 text-brand" />{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
        <div ref={steps} className="mt-14">
          <div className="relative mb-6 h-1 rounded bg-white/10">
            <div data-progress className="h-full origin-left rounded bg-gradient-to-r from-brand via-ember to-violet" />
            <span data-dot aria-hidden className="fx-dot" />
          </div>
          <ol className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {process.map((step, i) => (
              <li key={step} data-step>
                <div className="fx-step group" style={{ "--delay": `${i * 0.5}s` }}>
                  <span className="fx-step-number">0{i + 1}</span>
                  <p className="mt-2 font-semibold">{step}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Marquee items={techGroups.flatMap((g) => g.items)} className="relative mt-14" itemClassName="border-white/10 bg-white/5 text-white/80 transition hover:-translate-y-1 hover:border-brand hover:bg-brand/30 hover:text-white" />
      <Marquee reverse items={process.map((p) => `✦ ${p}`)} className="relative mt-4" itemClassName="border-brand/30 bg-brand/10 text-white/80 transition hover:-translate-y-1 hover:bg-brand hover:text-white" />
    </section>
  );
}
