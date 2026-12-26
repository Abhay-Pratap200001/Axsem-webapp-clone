import { motion } from "motion/react";
import { Star } from "lucide-react";
import Heading from "../service/Heading.jsx";
import Flip from "../../ui/Flip.jsx";
import Words from "../../ui/Words.jsx";
import LiquidHeart from "../../ui/LiquidHeart.jsx";

export default function Testimonials({ items, ...heading }) {
  return (
    <section>
      <Heading {...heading} />
      <div className="pf-quotes">
        {items.map(({ quote, initial, name, role }, i) => (
          <Flip key={name} index={i} columns={2} className="h-full">
            <figure className="sv-card pf-quote fx-edge">
              <p className="pf-stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, s) => <motion.span key={s} initial={{ scale: 0, rotate: -180 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", delay: 0.3 + s * 0.12 }}><Star className="size-4 fill-current" aria-hidden /></motion.span>)}
              </p>
              <blockquote><Words text={quote} /></blockquote>
              <figcaption>
                <span className="pf-avatar">{initial}</span>
                <span><strong>{name}</strong><small>{role}</small></span>
              </figcaption>
            </figure>
          </Flip>
        ))}
      </div>
      <div className="mt-8 text-center"><LiquidHeart id="page:clients" label="our clients" className="lh-inline mx-auto" /></div>
    </section>
  );
}
