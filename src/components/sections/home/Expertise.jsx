import { useState } from "react";
import { useReducedMotion } from "motion/react";
import { useInView } from "react-intersection-observer";
import ProcessSteps from "./ProcessSteps.jsx";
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

  const [step, setStep] = useState(0);

  return (
    <section className="ex relative overflow-hidden py-24" data-tone={theme.tone} style={{ "--bg": theme.bg, "--fg": theme.fg, "--text": theme.text, "--from": theme.from, "--to": theme.to }}>
      <span aria-hidden className="aurora-still absolute inset-0 opacity-60" />
      <span aria-hidden className="fx-grid-floor" />
      <div className="container-x relative">
        <ProcessHeading />
        <div ref={tabsRef} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
          <TechStage active={active} onPick={setActive} playing={playing} seconds={SECONDS} />
        </div>
        <ProcessSteps steps={process} current={step} onChange={setStep} />
      </div>
      <Marquee items={techGroups.flatMap((g) => g.items)} className="relative mt-12 py-2" itemClassName="ex-chip transition" />
      <Marquee reverse items={process.map((p, i) => <span key={p} data-on={i === step || undefined}>✦ {p}</span>)} className="relative py-2" itemClassName="ex-chip transition" />
    </section>
  );
}
