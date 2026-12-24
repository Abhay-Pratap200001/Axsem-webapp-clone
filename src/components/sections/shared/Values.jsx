import { motion } from "motion/react";
import SectionHeading from "../../ui/SectionHeading.jsx";
import TiltCard from "../../ui/TiltCard.jsx";
import { values } from "../../../data/home.js";

// One colour pair per card, in order.
const tones = [["#f05a28", "#ffb347"], ["#6b3fa0", "#b57bff"], ["#e63b2a", "#ff6f91"], ["#3d3d9e", "#45b7ff"]];

export default function Values() {
  return (
    <section className="dot-grid relative overflow-hidden py-24">
      <span aria-hidden className="fx-blob -left-24 top-10 size-80 bg-brand/15" />
      <span aria-hidden className="fx-blob -right-24 bottom-0 size-96 bg-violet/15 [animation-delay:-7s]" />
      <div className="container-x relative">
        <SectionHeading eyebrow="Core values" title="The principles we" highlight="never compromise on" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }, i) => (
            <motion.li key={title} initial={{ opacity: 0, y: 70, rotateX: -55, scale: 0.85 }} whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ type: "spring", stiffness: 90, damping: 13, delay: i * 0.13 }} style={{ transformPerspective: 1000 }}>
              <TiltCard max={10}>
                <article className="fx-value group" style={{ "--from": tones[i][0], "--to": tones[i][1], "--delay": `${i * -0.9}s` }}>
                  <span aria-hidden className="fx-value-number">0{i + 1}</span>
                  <span className="fx-value-icon"><Icon className="size-7" /></span>
                  <h3 className="relative text-lg font-bold">{title}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted transition-colors group-hover:text-white/90">{text}</p>
                </article>
              </TiltCard>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
