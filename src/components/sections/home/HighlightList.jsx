import { motion } from "motion/react";
import { Headphones, Layers, Repeat, Rocket } from "lucide-react";
import { highlights } from "../../../data/home.js";

const icons = [Rocket, Headphones, Repeat, Layers];

const list = { hidden: {}, shown: { transition: { staggerChildren: 0.15 } } };
const card = {
  hidden: (i) => ({ opacity: 0, x: i % 2 ? 60 : -60, rotate: i % 2 ? 6 : -6, scale: 0.85 }),
  shown: { opacity: 1, x: 0, rotate: 0, scale: 1, transition: { type: "spring", stiffness: 140, damping: 13 } },
};
const icon = {
  hidden: { scale: 0, rotate: -180 },
  shown: { scale: 1, rotate: 0, transition: { type: "spring", stiffness: 200, damping: 12, delay: 0.2 } },
};

export default function HighlightList() {
  return (
    <motion.ul className="mt-8 grid gap-4 sm:grid-cols-2" variants={list} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.4 }}>
      {highlights.map((text, i) => {
        const Icon = icons[i];
        return (
          <motion.li key={text} custom={i} variants={card}>
            {/* The outer layer is a rotating gradient that shows through as a moving border. */}
            <motion.div whileHover={{ y: -6, scale: 1.03 }} className="group relative h-full overflow-hidden rounded-2xl p-[2px] shadow-md transition-shadow hover:shadow-xl hover:shadow-brand/30">
              <span aria-hidden className="absolute left-1/2 top-1/2 aspect-square w-[180%] -translate-x-1/2 -translate-y-1/2 animate-[spin_5s_linear_infinite] bg-[conic-gradient(transparent_0_55%,#f05a28_75%,#9b5de5_90%,transparent)]" style={{ animationDelay: `${-i * 1.25}s` }} />
              <div className="relative flex h-full items-center gap-3 overflow-hidden rounded-[0.9rem] bg-mist p-4">
                <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-brand to-violet transition-transform duration-500 group-hover:scale-x-100" />
                <motion.span variants={icon} className="relative grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand to-violet text-white transition-colors group-hover:from-white group-hover:to-white group-hover:text-brand">
                  <Icon className="size-5 transition-transform duration-500 group-hover:rotate-[360deg]" aria-hidden />
                </motion.span>
                <span className="relative text-sm font-semibold transition-colors duration-300 group-hover:text-white">{text}</span>
              </div>
            </motion.div>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
