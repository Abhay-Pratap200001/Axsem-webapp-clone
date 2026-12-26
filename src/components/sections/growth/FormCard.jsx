import { motion } from "motion/react";

/** A form with a coloured heading band. */
export default function FormCard({ icon: Icon, title, text, children }) {
  return (
    <motion.section className="ct-card gh-card fx-edge" initial={{ opacity: 0, y: 50, rotateX: -18 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ type: "spring", stiffness: 60, damping: 14, delay: 0.15 }} style={{ transformPerspective: 1200 }}>
      <header className="gh-band">
        <span><Icon className="size-5" aria-hidden /></span>
        <div><h2>{title}</h2><p>{text}</p></div>
      </header>
      {children}
    </motion.section>
  );
}
