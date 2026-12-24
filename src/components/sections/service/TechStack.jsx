import { motion } from "motion/react";
import Heading from "./Heading.jsx";
import Flip from "../../ui/Flip.jsx";

export default function TechStack({ groups, ...heading }) {
  return (
    <section>
      <Heading {...heading} />
      <div className="sv-tech">
        {groups.map(([category, items], g) => (
          <Flip key={category} index={g} columns={4} className="h-full">
            <div className="sv-tech-card fx-edge">
              <h3 className="sv-tech-cat">{category}</h3>
              <ul>
                {items.map((item, i) => (
                  <motion.li key={item} initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: g * 0.1 + i * 0.07, type: "spring" }}>
                    <span className="sv-chip fx-bobbing" style={{ animationDelay: `${(g + i) * -0.6}s` }}>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Flip>
        ))}
      </div>
    </section>
  );
}
