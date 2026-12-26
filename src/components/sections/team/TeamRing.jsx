import { useState } from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useInView } from "react-intersection-observer";
import { members } from "../../../data/team.js";

const step = 360 / members.length;

function Face({ member, angle, turn }) {
  // Every card stays readable: it travels round an oval but only leans a little.
  const radians = useTransform(turn, (t) => ((t + angle) * Math.PI) / 180);
  const x = useTransform(radians, (a) => `${Math.sin(a) * 165}%`);
  const y = useTransform(radians, (a) => (Math.cos(a) - 1) * 16);
  const scale = useTransform(radians, (a) => 0.66 + 0.34 * ((Math.cos(a) + 1) / 2));
  const rotateY = useTransform(radians, (a) => Math.sin(a) * -38);
  const opacity = useTransform(radians, (a) => 0.3 + 0.7 * ((Math.cos(a) + 1) / 2));
  const zIndex = useTransform(radians, (a) => Math.round(Math.cos(a) * 100) + 100);

  return (
    <motion.li className="fx-face" style={{ x, y, scale, rotateY, opacity, zIndex, transformPerspective: 900 }}>
      <figure className="card overflow-hidden text-center">
        <img src={member.image} alt={member.name} draggable="false" className="aspect-square w-full object-cover object-top" />
        <figcaption className="px-2 py-3"><strong className="block text-sm">{member.name}</strong><span className="text-xs font-semibold text-brand">{member.role}</span></figcaption>
      </figure>
    </motion.li>
  );
}

/** The team on a slowly turning 3D ring that can be dragged round. */
export default function TeamRing() {
  const turn = useMotionValue(0);
  const reduced = useReducedMotion();
  const [held, setHeld] = useState(false);
  const { ref, inView } = useInView();

  useAnimationFrame((_, delta) => {
    if (inView && !held && !reduced) turn.set(turn.get() + delta * 0.014);
  });

  return (
    <div ref={ref} className="fx-ring-stage isolate" onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)} onPointerLeave={() => setHeld(false)}>
      <motion.ul className="fx-ring-list cursor-grab touch-pan-y active:cursor-grabbing" onPan={(_, { delta }) => turn.set(turn.get() + delta.x * 0.4)}>
        {members.map((m, i) => <Face key={m.id} member={m} angle={i * step} turn={turn} />)}
      </motion.ul>
      <span aria-hidden className="fx-ring-floor" />
    </div>
  );
}
