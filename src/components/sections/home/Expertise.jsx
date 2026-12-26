import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useReducedMotion } from "motion/react";
import { useInView } from "react-intersection-observer";
import ProcessHeading from "./ProcessHeading.jsx";
import Marquee from "../../ui/Marquee.jsx";
import { process, techGroups } from "../../../data/home.js";
import TechStage from "./TechStage.jsx";
import { themes } from "./tech-themes.js";
import "./tech-themes.css";

const SECONDS = 4;
export default function Expertise() {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const reduced = useReducedMotion();
  const theme = themes[active % themes.length];
  const { ref: tabsRef, inView } = useInView({ threshold: 0.4 });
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
    <section className="ex relative overflow-hidden py-24" data-tone={theme.tone} style={{ "--bg": theme.bg, "--fg": theme.fg, "--text": theme.text, "--from": theme.from, "--to": theme.to }}>
      <span aria-hidden className="aurora-still absolute inset-0 opacity-60" />
      <span aria-hidden className="fx-grid-floor" />
      <div className="container-x relative">
        <ProcessHeading />
        <div ref={tabsRef} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
          <TechStage active={active} onPick={setActive} playing={playing} seconds={SECONDS} />
        </div>
        <div ref={steps} className="mt-14">
          <div className="relative mb-6 h-1 rounded ex-track">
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
      <Marquee items={techGroups.flatMap((g) => g.items)} className="relative mt-14" itemClassName="ex-chip transition hover:-translate-y-1" />
      <Marquee reverse items={process.map((p) => `✦ ${p}`)} className="relative mt-4" itemClassName="ex-chip transition hover:-translate-y-1" />
    </section>
  );
}
