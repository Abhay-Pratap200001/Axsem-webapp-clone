import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useInView } from "react-intersection-observer";
import { Quote, Star } from "lucide-react";
import SectionHeading from "../../ui/SectionHeading.jsx";
import Marquee from "../../ui/Marquee.jsx";
import Reveal from "../../ui/Reveal.jsx";
import { reviewers, testimonials } from "../../../data/home.js";
import { cn } from "../../../lib/cn.js";

import TapPill from "../../ui/TapPill.jsx";

export default function Clients() {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const reduced = useReducedMotion();
  const { ref, inView } = useInView({ threshold: 0.4 });
  const { quote, name, role } = testimonials[active];

  useEffect(() => {
    if (!inView || held || reduced) return;
    const timer = setTimeout(() => setActive((active + 1) % testimonials.length), 6000);
    return () => clearTimeout(timer);
  }, [active, inView, held, reduced]);

  return (
    <section ref={ref} className="py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Client Reviews" title="What Our Clients" highlight="Say About Us" text="Don't just take our word for it — hear from the businesses we've helped grow." />
        <p className="-mt-6 mb-10 flex items-center justify-center gap-2 text-sm font-semibold">
          <span className="font-display text-2xl font-extrabold text-brand">5.0</span>
          <span className="flex" aria-hidden>{Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-4 fill-amber-400 text-amber-400" />)}</span>
          from 50+ verified reviews
        </p>
      </div>
      <Reveal className="container-x">
        <div onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
          <div className="card mx-auto max-w-4xl overflow-hidden p-8 text-center [perspective:1200px] sm:p-14">
            <Quote className="mx-auto size-12 text-brand/40" />
            <AnimatePresence mode="wait">
              <motion.figure key={name} initial={{ opacity: 0, rotateY: -50, x: 80 }} animate={{ opacity: 1, rotateY: 0, x: 0 }} exit={{ opacity: 0, rotateY: 50, x: -80 }} transition={{ duration: 0.45 }}>
                <blockquote className="mt-6 font-display text-lg font-semibold leading-relaxed sm:text-2xl">&ldquo;{quote}&rdquo;</blockquote>
                <figcaption className="mt-8">
                  <p className="font-bold">{name}</p>
                  <p className="text-sm text-muted">{role}</p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="mt-6 flex justify-center gap-2">
            {testimonials.map((t, i) => <button key={t.name} type="button" onClick={() => setActive(i)} aria-label={`Show review by ${t.name}`} aria-current={i === active} className={cn("relative h-2.5 cursor-pointer rounded-full", i === active ? "w-8" : "w-2.5 bg-ink/20")}>{i === active && <TapPill id="review-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-brand to-ember" />}</button>)}
          </div>
        </div>
      </Reveal>
      <Marquee items={reviewers} className="mt-12" itemClassName="bg-mist px-7 py-4 text-sm" />
    </section>
  );
}
