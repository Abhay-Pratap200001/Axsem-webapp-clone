import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import TapPill from "../../ui/TapPill.jsx";
import { techGroups } from "../../../data/home.js";
import { cn } from "../../../lib/cn.js";
import { techIcons } from "../../../data/techIcons.js";
import "./tech-stage.css";

// Each group tints the panel its own way.
const TINTS = ["#f05a28", "#10b981", "#38bdf8", "#f59e0b", "#a855f7"];

const grid = { show: { transition: { staggerChildren: 0.07 } }, exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } } };
const tile = {
  hidden: { opacity: 0, y: 34, rotateX: -55, scale: 0.85 },
  show: { opacity: 1, y: 0, rotateX: 0, scale: 1, transition: { type: "spring", stiffness: 190, damping: 17 } },
  exit: { opacity: 0, y: -16, scale: 0.9, transition: { duration: 0.18 } },
};

/** Technology groups down one side, the chosen group's cards on the other. */
export default function TechStage({ active, onPick, playing, seconds }) {
  const reduced = useReducedMotion();
  const group = techGroups[active];
  const GroupIcon = group.icon;

  return (
    <div className="ts" style={{ "--tint": TINTS[active % TINTS.length] }}>
      <div className="ts-tabs">
        {techGroups.map(({ icon: Icon, name, items }, i) => (
          <button key={name} type="button" onClick={() => onPick(i)} aria-pressed={i === active} className={cn("ts-tab", i === active && "ts-tab-on")}>
            {i === active && <TapPill id="tech-pill" className="absolute inset-0 rounded-2xl bg-gradient-to-r from-brand to-ember shadow-lg shadow-brand/30" />}
            <Icon className="relative size-5 shrink-0" />
            <span className="relative grow text-left">{name}</span>
            <span className="ts-count relative">{items.length}</span>
            {i === active && playing && <motion.span key={name} aria-hidden className="ts-timer" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: seconds, ease: "linear" }} onAnimationComplete={() => onPick((active + 1) % techGroups.length)} />}
          </button>
        ))}
      </div>

      <div className="ts-panel">
        <span aria-hidden className="ts-glow" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={group.name} initial="hidden" animate="show" exit="exit" variants={grid} className="relative">
            <motion.div variants={reduced ? undefined : tile} className="ts-head">
              <span className="ts-head-icon"><GroupIcon className="size-6" /></span>
              <h3 className="font-display text-xl font-bold">{group.name}</h3>
            </motion.div>
            <GroupIcon aria-hidden className="ts-mark" />
            <motion.ul variants={grid} className={cn("ts-grid", `ts-grid-${group.items.length}`)}>
              {group.items.map((item) => {
                const [Icon = group.icon, colour = "#f05a28", move = "float"] = techIcons[item] ?? [];
                return (
                  <motion.li key={item} variants={reduced ? undefined : tile} style={{ "--c": colour }}>
                    <span className="ts-tile">
                      <span className="ts-badge"><Icon aria-hidden className={`ti ti-${move}`} /></span>
                      <span className="ts-name">{item}</span>
                    </span>
                  </motion.li>
                );
              })}
            </motion.ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
