import { useRef } from "react";
import { motion } from "motion/react";
import Heading from "../service/Heading.jsx";

/** The industry names drop in like loose tiles and can be dragged about. */
export default function Industries({ tags, ...heading }) {
  const box = useRef(null);
  return (
    <section>
      <Heading center {...heading} />
      <ul ref={box} className="pf-industries">
        {tags.map((tag, i) => (
          <motion.li key={tag} initial={{ opacity: 0, y: -160, rotate: i % 2 ? 40 : -40 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 170, damping: 10, delay: i * 0.07 }} drag dragConstraints={box} dragSnapToOrigin whileDrag={{ scale: 1.2 }} whileHover={{ scale: 1.1 }}>
            <span style={{ animationDelay: `${i * -0.4}s` }}>{tag}</span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
