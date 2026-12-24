import { motion } from "motion/react";
import { Check } from "lucide-react";
import Heading from "./Heading.jsx";
import Flip from "../../ui/Flip.jsx";
import TiltCard from "../../ui/TiltCard.jsx";

export default function Plans({ cards, ...heading }) {
  return (
    <section>
      <Heading center {...heading} />
      <div className="sv-cards">
        {cards.map(({ tag, title, meta, features }, i) => (
          <Flip key={title} index={i} className="h-full">
            <TiltCard max={5}>
              <article className="sv-card fx-edge">
                <p className="sv-card-tag">{tag}</p>
                <h3 className="sv-card-title">{title}</h3>
                <p className="sv-card-desc sv-plan-meta">{meta}</p>
                <ul className="sv-plan-list">
                  {features.map((feature, f) => (
                    <motion.li key={feature} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 + f * 0.06 }}>
                      <Check className="size-3.5 shrink-0 text-brand" />{feature}
                    </motion.li>
                  ))}
                </ul>
              </article>
            </TiltCard>
          </Flip>
        ))}
      </div>
    </section>
  );
}
