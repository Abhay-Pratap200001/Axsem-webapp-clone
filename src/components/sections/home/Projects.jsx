import { useCallback, useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useInView } from "react-intersection-observer";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "../../ui/SectionHeading.jsx";
import Button from "../../ui/Button.jsx";
import SiteLink from "../../layout/SiteLink.jsx";
import { projects } from "../../../data/home.js";
import { linkProps } from "../../../data/nav.js";
import { cn } from "../../../lib/cn.js";

const count = projects.length;
const step = 360 / count;
const radians = (deg) => (deg * Math.PI) / 180;

// Each card sits on a ring: `turn` is how far the whole ring has been rotated.
function OrbitCard({ project, index, turn, front, onPick }) {
  const { title, tagline, tags, metric, image, path } = project;
  const angle = useTransform(turn, (t) => radians(index * step + t));
  const x = useTransform(angle, (a) => `${Math.sin(a) * 88}%`);
  const y = useTransform(angle, (a) => (1 - Math.cos(a)) * -34);
  const z = useTransform(angle, (a) => (Math.cos(a) - 1) * 230);
  const rotateY = useTransform(angle, (a) => Math.sin(a) * -42);
  const rotateZ = useTransform(angle, (a) => Math.sin(a) * 5);
  const opacity = useTransform(angle, (a) => 0.25 + 0.75 * ((Math.cos(a) + 1) / 2));
  const zIndex = useTransform(angle, (a) => Math.round(Math.cos(a) * 100) + 100);

  return (
    <motion.li style={{ x, y, z, rotateY, rotateZ, opacity, zIndex }} className={cn("w-full max-w-md justify-self-center [grid-area:1/1]", !front && "cursor-pointer")} onClick={front ? undefined : onPick}>
      {/* Cards behind the front one are only there to be picked. */}
      <div className="h-full" inert={!front}>
        <article className={cn("card group flex h-full flex-col overflow-hidden transition-shadow duration-500", front && "fx-front")}>
          <div className="aspect-[900/620] overflow-hidden [perspective:900px]">
            <motion.img src={image} alt={`Illustrative cover for the ${title} project`} loading="lazy" draggable="false" className="size-full object-cover" initial={false} animate={front ? { rotateY: 360, scale: 1 } : { rotateY: 0, scale: 1.08 }} transition={{ duration: front ? 1.1 : 0, ease: [0.2, 0.8, 0.2, 1] }} />
          </div>
          <div className="flex grow flex-col p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-brand">Web App</p>
            <h3 className="mt-2 text-xl font-bold">{title}</h3>
            <p className="mt-1 text-sm text-muted">{tagline}</p>
            <ul className="mt-4 flex grow flex-wrap content-start gap-2">{tags.map((t) => <li key={t} className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-violet">{t}</li>)}</ul>
            <p className="mt-4 text-sm font-bold">{metric}</p>
            <SiteLink path={path} className="mt-3 text-sm font-bold text-brand">View Project →</SiteLink>
          </div>
        </article>
      </div>
    </motion.li>
  );
}

export default function Projects() {
  // `position` keeps counting up or down so the ring never unwinds the long way round.
  const [position, setPosition] = useState(0);
  const [held, setHeld] = useState(false);
  const reduced = useReducedMotion();
  const { ref, inView } = useInView({ threshold: 0.3 });
  const target = useMotionValue(0);
  const spring = useSpring(target, { stiffness: 55, damping: 15 });
  const turn = reduced ? target : spring;
  const active = ((position % count) + count) % count;

  const go = useCallback((by) => setPosition((p) => p + by), []);
  // Take the shorter way to a chosen card.
  const show = (i) => go((((i - active + count + count / 2) % count) - count / 2));

  useEffect(() => { target.set(-position * step); }, [position, target]);

  useEffect(() => {
    if (!inView || held || reduced) return;
    const timer = setInterval(() => go(1), 3800);
    return () => clearInterval(timer);
  }, [inView, held, reduced, go, position]);

  const arrow = "grid size-11 cursor-pointer place-items-center rounded-full border border-ink/10 bg-white text-ink shadow-md transition hover:scale-110 hover:border-brand hover:bg-brand hover:text-white";

  return (
    <section ref={ref} className="overflow-hidden py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Recent work" title="Projects That" highlight="Speak for Themselves" text="A glimpse into what we've built — scalable, impactful, and delivered on time." />
        <div role="group" aria-roledescription="carousel" aria-label="Projects" onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
          <motion.ul className="grid touch-pan-y pt-6 [perspective:1400px] [transform-style:preserve-3d]" onPanEnd={(_, { offset }) => Math.abs(offset.x) > 40 && go(offset.x < 0 ? 1 : -1)}>
            {projects.map((project, i) => <OrbitCard key={project.title} project={project} index={i} turn={turn} front={i === active} onPick={() => show(i)} />)}
          </motion.ul>
          <div className="mt-8 flex items-center justify-center gap-4">
            <button type="button" className={arrow} onClick={() => go(-1)} aria-label="Previous project"><ChevronLeft className="size-5" /></button>
            <div className="flex gap-2">
              {projects.map(({ title }, i) => <button key={title} type="button" onClick={() => show(i)} aria-label={`Show ${title}`} aria-current={i === active} className={cn("h-2.5 cursor-pointer rounded-full transition-all", i === active ? "w-8 bg-brand" : "w-2.5 bg-ink/20")} />)}
            </div>
            <button type="button" className={arrow} onClick={() => go(1)} aria-label="Next project"><ChevronRight className="size-5" /></button>
          </div>
        </div>
        <div className="mt-10 text-center"><Button {...linkProps("/portfolio")} variant="outline">View All Projects</Button></div>
      </div>
    </section>
  );
}
