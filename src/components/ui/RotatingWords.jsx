import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export default function RotatingWords({ words, className }) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), 2200);
    return () => clearInterval(timer);
  }, [words.length, reduced]);

  return (
    <span className={className}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden className="relative inline-flex h-[1.5em] items-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={words[index]} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={{ duration: 0.4 }} className="whitespace-nowrap">
            {words[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
