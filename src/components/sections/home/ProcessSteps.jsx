import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useInView } from "react-intersection-observer";
import { Code2, FlaskConical, LifeBuoy, PenTool, Rocket, Search } from "lucide-react";
import "./process-steps.css";

const ICONS = [Search, PenTool, Code2, FlaskConical, Rocket, LifeBuoy];
const SECONDS = 1.8;

/** The six steps light up in turn while the dot travels along the line. Pointing at a step holds it. */
export default function ProcessSteps({ steps, current, onChange }) {
  const [held, setHeld] = useState(false);
  const reduced = useReducedMotion();
  const { ref: seenRef, inView: seen } = useInView({ threshold: 0.25, triggerOnce: true });
  const { ref: liveRef, inView } = useInView({ threshold: 0.25 });
  const playing = inView && !held && !reduced;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => onChange((current + 1) % steps.length), SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [playing, current, onChange, steps.length]);

  // The dot rests over the middle of the current step's column.
  const at = `${((current + 0.5) / steps.length) * 100}%`;

  return (
    <div ref={seenRef} className={seen || reduced ? "ps ps-seen mt-14" : "ps mt-14"} style={{ "--seconds": `${SECONDS}s` }}>
      <div ref={liveRef}>
        <div className="relative mb-7 h-1 rounded ex-track">
          <div className="ps-fill h-full rounded bg-gradient-to-r from-brand via-ember to-violet" style={{ width: at }} />
          <span aria-hidden className="fx-dot ps-dot" style={{ left: at }} />
        </div>
        <ol className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6" onPointerLeave={() => setHeld(false)}>
          {steps.map((step, i) => {
            const Icon = ICONS[i % ICONS.length];
            const state = i === current ? "ps-on" : i < current ? "ps-done" : "";
            return (
              <li key={step} style={{ "--i": i }} onPointerEnter={() => { setHeld(true); onChange(i); }}>
                <div className={`ps-card ${state}`} aria-current={i === current ? "step" : undefined}>
                  <span className="ps-icon"><Icon aria-hidden className="size-5" /></span>
                  <span className="ps-number">0{i + 1}</span>
                  <p className="mt-1 font-semibold">{step}</p>
                  {i === current && playing && <span aria-hidden className="ps-timer" />}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
