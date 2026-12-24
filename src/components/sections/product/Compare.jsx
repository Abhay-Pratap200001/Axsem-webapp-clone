import { motion } from "motion/react";
import Heading from "../service/Heading.jsx";

const from = (x, delay) => ({ initial: { opacity: 0, x }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true }, transition: { type: "spring", stiffness: 80, damping: 15, delay } });

export default function Compare({ before, after, rows, ...heading }) {
  return (
    <section>
      <Heading {...heading} />
      <div className="pd-compare" role="table">
        <div className="pd-row pd-row-head" role="row">
          <span role="columnheader" />
          <span role="columnheader" className="pd-old">{before}</span>
          <span role="columnheader" className="pd-new">{after}</span>
        </div>
        {rows.map(([label, old, now], i) => (
          <div key={label} className="pd-row" role="row">
            <motion.span role="rowheader" className="pd-row-label" {...from(0, i * 0.08)}>{label}</motion.span>
            <motion.span role="cell" className="pd-old" {...from(-70, i * 0.08)}>{old}</motion.span>
            <motion.span role="cell" className="pd-new" {...from(70, 0.2 + i * 0.08)}>{now}</motion.span>
          </div>
        ))}
      </div>
    </section>
  );
}
