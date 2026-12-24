import NumberFlow from "@number-flow/react";
import { motion } from "motion/react";
import { useInView } from "react-intersection-observer";
import { ArrowRight, Check, Zap } from "lucide-react";
import Heading from "../service/Heading.jsx";
import TiltCard from "../../ui/TiltCard.jsx";
import { linkProps } from "../../../data/nav.js";
import Words from "../../ui/Words.jsx";
import Magnetic from "../../ui/Magnetic.jsx";

// A rupee price rolls up from zero; "Custom" is shown as it is.
function Price({ price, run }) {
  if (!price.startsWith("₹")) return price;
  return <>₹<NumberFlow value={run ? Number(price.replace(/\D/g, "")) : 0} locales="en-IN" /></>;
}

export default function Pricing({ plans, ...heading }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <section ref={ref} className="pd-pricing">
      <Heading center {...heading} />
      <div className="pd-plans">
        {plans.map(({ name, price, unit, note, features, popular, action }, i) => (
          <motion.div key={name} className={popular ? "pd-plan-wrap pd-popular" : "pd-plan-wrap"} initial={{ opacity: 0, y: 90, rotateY: (i - 1) * 45 }} whileInView={{ opacity: 1, y: 0, rotateY: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 70, damping: 14, delay: i * 0.14 }} style={{ transformPerspective: 1100 }}>
            <TiltCard max={5}>
              <article className="pd-plan">
                {popular && <span className="pd-flag"><Zap className="size-3" />Most Popular</span>}
                <h3><Words text={name} letters /></h3>
                <p className="pd-price"><Price price={price} run={inView} /><small>{unit}</small></p>
                <p className="pd-note"><Words text={note} /></p>
                <ul>
                  {features.map((feature, f) => (
                    <motion.li key={feature} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.1 + f * 0.07 }}>
                      <Check className="size-4 shrink-0" />{feature}
                    </motion.li>
                  ))}
                </ul>
                <Magnetic key={action.label}><a {...linkProps(action.href)} className="pd-plan-btn fx-shine">{action.label}<ArrowRight className="size-4" /></a></Magnetic>
              </article>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
