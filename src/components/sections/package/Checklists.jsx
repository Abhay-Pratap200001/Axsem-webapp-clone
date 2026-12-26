import { motion } from "motion/react";
import { BadgeCheck, Check } from "lucide-react";
import Flip from "../../ui/Flip.jsx";

/** One list per plan, side by side. */
export default function Checklists({ lists }) {
  return (
    <section className="pk-lists">
      {lists.map(([title, items], g) => (
        <Flip key={title} index={g} className="h-full">
          <div className="pk-box fx-edge">
            <h3 className="pk-box-title"><BadgeCheck aria-hidden className="size-5 text-brand" />{title}</h3>
            <ul className="pk-list">
              {items.map((item, i) => (
                <motion.li key={item} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                  <span className="pk-tick"><Check aria-hidden className="size-3" /></span>{item}
                </motion.li>
              ))}
            </ul>
          </div>
        </Flip>
      ))}
    </section>
  );
}
