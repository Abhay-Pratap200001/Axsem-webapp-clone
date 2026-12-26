import { motion, useReducedMotion } from "motion/react";
import SectionHeading from "../../ui/SectionHeading.jsx";
import { techIcons } from "../../../data/techIcons.js";

// [technology, left, top, size] — placed round the heading, never over it.
const AROUND = [
  ["React", "4%", "18%", 58], ["Node.js", "15%", "58%", 46], ["Python", "24%", "4%", 40], ["Docker", "9%", "88%", 36],
  ["Flutter", "92%", "18%", 58], ["AWS", "81%", "58%", 46], ["MongoDB", "72%", "4%", 40], ["GraphQL", "87%", "88%", 36],
];

/** The "Our Process" title, with the technologies drifting around it. */
export default function ProcessHeading() {
  const reduced = useReducedMotion();
  return (
    <div className="ph">
      <span aria-hidden className="ph-ring" />
      <span aria-hidden className="ph-ring ph-ring-wide" />
      {AROUND.map(([name, left, top, size], i) => {
        const [Icon, colour] = techIcons[name];
        return (
          <motion.span key={name} aria-hidden className="ph-spot" style={{ left, top, width: size, height: size }} initial={reduced ? false : { opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 180, damping: 13, delay: 0.1 + i * 0.08 }}>
            <span className="ph-bubble" style={{ "--c": colour, animationDelay: `${i * -0.7}s` }}><Icon /></span>
          </motion.span>
        );
      })}
      <SectionHeading dark title="Our" highlight="Process" />
      <motion.span aria-hidden className="ph-line" initial={reduced ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }} />
    </div>
  );
}
