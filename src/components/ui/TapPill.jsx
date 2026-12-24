import { motion } from "motion/react";

/** Highlight that glides to the chosen item, squashing like jelly as it lands. */
export default function TapPill({ id, className }) {
  return (
    <motion.span aria-hidden layoutId={id} className={className} initial={false} animate={{ scaleY: [1, 0.68, 1.12, 1] }} transition={{ layout: { type: "spring", stiffness: 380, damping: 27 }, scaleY: { duration: 0.5 } }} />
  );
}
