import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useInView } from "react-intersection-observer";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "../../ui/SectionHeading.jsx";
import Button from "../../ui/Button.jsx";
import SiteLink from "../../layout/SiteLink.jsx";
import { projects } from "../../../data/home.js";
import { linkProps } from "../../../data/nav.js";
import { cn } from "../../../lib/cn.js";

const count = projects.length;
const top = count + 1; // above every card in the pile
// Where a card rests, by how many cards are in front of it.
const resting = (depth) => ({ y: depth * -30, scale: 1 - depth * 0.065, rotate: 0, opacity: 1, zIndex: count - depth });

const glide = [0.22, 1, 0.36, 1]; // quick to start, very soft to stop

/** How a card gets to its place: most slide forward, one falls off the front or drops back onto it. */
function movement(depth, by, seen) {
  if (!seen) return { animate: { y: -420, scale: 1, rotate: 0, opacity: 0, zIndex: count - depth }, transition: { duration: 0 } };
  const rest = resting(depth);
  const settle = { duration: 0.75, ease: glide, zIndex: { duration: 0 } };
  // The first time, the pile is built from the back card up.
  if (by === 0) return { animate: rest, transition: { ...settle, delay: (count - 1 - depth) * 0.13 } };
  // A card changes places in the pile only while it cannot be seen.
  const swap = (from, to, at) => ({ zIndex: [from, from, to, to], transition: { duration: 0.9, times: [0, at, at, 1], ease: "linear" } });
  if (by > 0 && depth >= count - by) {
    const layer = swap(top, rest.zIndex, 0.5);
    return {
      animate: { y: [null, 260, rest.y - 50, rest.y], rotate: [null, 7, 0, 0], scale: [null, 0.94, rest.scale, rest.scale], opacity: [null, 0, 0, 1], zIndex: layer.zIndex },
      transition: { duration: 0.9, times: [0, 0.5, 0.5, 1], ease: [[0.45, 0, 0.75, 0.4], "linear", glide], zIndex: layer.transition },
    };
  }
  if (by < 0 && depth < -by) {
    const layer = swap(0, top, 0.35);
    return {
      animate: { y: [null, resting(count - 1).y - 50, -260, rest.y], rotate: [null, 0, -6, 0], scale: [null, resting(count - 1).scale, 1.02, rest.scale], opacity: [null, 0, 0, 1], zIndex: layer.zIndex },
      transition: { duration: 0.9, times: [0, 0.35, 0.35, 1], ease: ["easeIn", "linear", glide], zIndex: layer.transition },
    };
  }
  return { animate: rest, transition: { ...settle, delay: 0.15 } };
}

function StackCard({ project, depth, by, seen, still, onPick }) {
  const { title, tagline, tags, metric, image, path } = project;
  const front = depth === 0;
  const move = still ? { animate: resting(depth), transition: { duration: 0 } } : movement(depth, by, seen);

  return (
    <motion.li initial={still ? false : { y: -420, opacity: 0 }} animate={move.animate} transition={move.transition} style={{ transformOrigin: "50% 0%" }} className={cn("relative w-full max-w-md justify-self-center [grid-area:1/1]", !front && "cursor-pointer")} onClick={front ? undefined : onPick}>
      {/* Cards behind the front one are only there to be picked. */}
      <div className="h-full" inert={!front}>
        <article className={cn("card group flex h-full flex-col overflow-hidden transition-shadow duration-500", front && "fx-front")}>
          <div className="aspect-[900/620] overflow-hidden">
            <img src={image} alt={`Illustrative cover for the ${title} project`} loading="lazy" draggable="false" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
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
        {/* Shades the cards further down the pile. */}
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl bg-ink transition-opacity duration-500" style={{ opacity: depth * 0.22 }} />
      </div>
    </motion.li>
  );
}

export default function Projects() {
  // `position` keeps counting up or down; `by` is the last move, which decides what falls.
  const [{ position, by }, setDeck] = useState({ position: 0, by: 0 });
  const [held, setHeld] = useState(false);
  const still = useReducedMotion();
  const { ref, inView } = useInView({ threshold: 0.3 });
  // The pile drops in when you first get to it.
  const pile = useInView({ rootMargin: "0px 0px -25% 0px", triggerOnce: true });
  const active = ((position % count) + count) % count;
  const depthOf = (i) => (i - active + count) % count;

  const go = useCallback((step) => step && setDeck((deck) => ({ position: deck.position + step, by: step })), []);
  // Take the shorter way to a chosen card.
  const show = (i) => go((((i - active + count + count / 2) % count) - count / 2));

  useEffect(() => {
    if (!inView || held || still) return;
    const timer = setInterval(() => go(1), 3800);
    return () => clearInterval(timer);
  }, [inView, held, still, go, position]);

  // Small, beside the card at picture height, so they are on screen whenever the card is.
  const arrow = "absolute top-64 z-20 grid size-7 cursor-pointer place-items-center rounded-full bg-brand text-white shadow-lg shadow-brand/40 ring-1 ring-white transition hover:scale-110 hover:bg-ember";

  return (
    <section ref={ref} className="overflow-hidden py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Recent work" title="Projects That" highlight="Speak for Themselves" text="A glimpse into what we've built — scalable, impactful, and delivered on time." />
        <div role="group" aria-roledescription="carousel" aria-label="Projects" onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
          <div className="relative">
            <motion.ul ref={pile.ref} className="relative grid touch-pan-y pt-24" onPanEnd={(_, { offset }) => Math.abs(offset.x) > 40 && go(offset.x < 0 ? 1 : -1)}>
              {projects.map((project, i) => <StackCard key={project.title} project={project} depth={depthOf(i)} by={by} seen={pile.inView} still={still} onPick={() => show(i)} />)}
            </motion.ul>
            <button type="button" className={cn(arrow, "left-[max(0px,calc(50%-280px))]")} onClick={() => go(-1)} aria-label="Previous project"><ChevronLeft className="size-3.5" /></button>
            <button type="button" className={cn(arrow, "right-[max(0px,calc(50%-280px))]")} onClick={() => go(1)} aria-label="Next project"><ChevronRight className="size-3.5" /></button>
          </div>
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="flex gap-1.5">
              {projects.map(({ title }, i) => <button key={title} type="button" onClick={() => show(i)} aria-label={`Show ${title}`} aria-current={i === active} className={cn("h-1.5 cursor-pointer rounded-full transition-all", i === active ? "w-4 bg-brand" : "w-1.5 bg-ink/20")} />)}
            </div>
          </div>
        </div>
        <div className="mt-10 text-center"><Button {...linkProps("/portfolio")} variant="outline">View All Projects</Button></div>
      </div>
    </section>
  );
}
