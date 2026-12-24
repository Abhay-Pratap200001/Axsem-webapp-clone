import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import Heading from "./Heading.jsx";
import { motion } from "motion/react";
import { prefersReducedMotion } from "../../../lib/prefersReducedMotion.js";
import Words from "../../ui/Words.jsx";

export default function Process({ steps, ...heading }) {
  const grid = useRef(null);
  const fill = useRef(null);
  const dot = useRef(null);

  // The connecting line fills as the steps scroll past.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const items = grid.current.querySelectorAll(".sv-step");
    const light = ({ progress }) => items.forEach((item, i) => item.classList.toggle("sv-step-lit", progress > 0 && progress >= i / (items.length - 1) - 0.02));
    const tween = gsap.timeline({ scrollTrigger: { trigger: grid.current, start: "top 85%", end: "top 40%", scrub: true, onUpdate: light } })
      .fromTo(fill.current, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0)
      .fromTo(dot.current, { left: "0%" }, { left: "100%", ease: "none" }, 0);
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section>
      <Heading center {...heading} />
      <div ref={grid} className="sv-steps">
        <span className="sv-steps-track" aria-hidden><span ref={fill} /><i ref={dot} className="fx-dot" /></span>
        {steps.map(([title, text], i) => (
          <motion.div key={title} initial={{ opacity: 0, y: 60, scale: 0.4, rotate: i % 2 ? 12 : -12 }} whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 110, damping: 12, delay: i * 0.1 }}>
            <div className="sv-step">
              <span className="sv-step-num"><span>{String(i + 1).padStart(2, "0")}</span></span>
              <h3 className="sv-step-title"><Words text={title} letters /></h3>
              <p className="sv-step-desc"><Words text={text} /></p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
