import { useContext } from "react";
import { motion } from "motion/react";
import { FancyContext } from "../../lib/fancy.js";

const settled = { opacity: 1, x: 0, y: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, scaleY: 1 };
const spring = (stiffness, damping) => ({ type: "spring", stiffness, damping });

// One card entrance for each product page. `side` is -1, 0 or 1 from left to right.
const entrances = {
  swing: () => [{ rotate: -18, y: -70 }, settled, spring(90, 7), { originY: 0 }],
  turn: () => [{ rotateY: -180 }, settled, spring(50, 13)],
  drop: () => [{ y: -160, scale: 0.85 }, settled, spring(160, 11)],
  stand: () => [{ rotateX: -95, y: 50 }, settled, spring(70, 11), { originY: 1 }],
  zoom: () => [{ scale: 0 }, settled, spring(150, 13)],
  spin: (side) => [{ scale: 0.2, rotate: side > 0 ? 200 : -200 }, settled, spring(70, 13)],
  fly: (side) => [{ x: side * -220, y: 130, rotate: side * 30 || 12 }, { ...settled, y: [130, -34, 0] }, { duration: 0.9, ease: "easeOut" }],
  focus: () => [{ scale: 1.4, filter: "blur(18px)" }, { ...settled, filter: "blur(0px)" }, { duration: 0.8 }],
  iris: () => [{ clipPath: "circle(0% at 50% 50%)" }, { ...settled, clipPath: "circle(160% at 50% 50%)" }, { duration: 1.1, ease: "easeInOut" }],
  unfold: () => [{ scaleY: 0, rotateX: 40 }, settled, spring(110, 12), { originY: 0 }],
  scan: () => [{ clipPath: "inset(0% 0% 100% 0%)" }, { ...settled, clipPath: "inset(-20% -20% -20% -20%)" }, { duration: 0.9, ease: "easeInOut" }],
};

/** Brings a card into view in 3D as it scrolls into view. */
export default function Flip({ children, index = 0, columns = 3, className }) {
  const fancy = useContext(FancyContext);
  const column = index % columns;
  const side = column - (columns - 1) / 2;
  const [hidden, shown, transition, style] = fancy
    ? entrances[fancy.card](Math.sign(side))
    : [{ rotateY: side < 0 ? 100 : -100, rotateX: side === 0 ? 45 : 0, x: side * -60, y: 70, scale: 0.7 }, settled, spring(60, 14)];

  // The outer box is watched, because a clipped or flat card can be invisible to the observer.
  return (
    <motion.div className={className} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.15 }}>
      <motion.div
        className="h-full"
        variants={{ hidden: { opacity: 0, ...hidden }, shown: { ...shown, transition: { ...transition, delay: column * 0.14 } } }}
        style={{ transformPerspective: 1100, ...style }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
