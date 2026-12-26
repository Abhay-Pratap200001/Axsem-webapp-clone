import { motion } from "motion/react";
import Rupees from "./Rupees.jsx";
import { Check } from "lucide-react";
import Heading from "../service/Heading.jsx";
import Flip from "../../ui/Flip.jsx";
import TiltCard from "../../ui/TiltCard.jsx";
import Button from "../../ui/Button.jsx";
import Magnetic from "../../ui/Magnetic.jsx";
import { linkProps } from "../../../data/nav.js";
import { cn } from "../../../lib/cn.js";

/** Three priced plans side by side; the badged one stands out. */
export default function PlanCards({ cards, per, ...heading }) {
  return (
    <section>
      <Heading center {...heading} />
      <div className="pk-plans">
        {cards.map(([name, amount, points, badge], i) => (
          <Flip key={name} index={i} className="h-full">
            <TiltCard max={6}>
              <article className={cn("pk-plan", badge && "pk-plan-top")}>
                {badge && <span className="pk-badge">{badge}</span>}
                <p className="pk-label">{name}</p>
                <p className="pk-amount text-gradient"><Rupees amount={amount} /></p>
                <p className="pk-note">{per}</p>
                <ul className="pk-points grow">
                  {points.map((point, p) => (
                    <motion.li key={point} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 + p * 0.05 }}>
                      <Check aria-hidden className="size-4 shrink-0 text-brand" />{point}
                    </motion.li>
                  ))}
                </ul>
                <Magnetic><Button {...linkProps("/contact")} variant={badge ? "primary" : "outline"} className="w-full justify-center">Get Started</Button></Magnetic>
              </article>
            </TiltCard>
          </Flip>
        ))}
      </div>
    </section>
  );
}
