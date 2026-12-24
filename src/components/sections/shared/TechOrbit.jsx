import { motion } from "motion/react";
import { capabilities } from "../../../data/about.js";

const colours = ["#0e9fc4", "#2563eb", "#d98a00", "#3776ab", "#10a36a", "#7a63d9"];
const spin = (direction) => ({ animate: { rotate: 360 * direction }, transition: { duration: 40, repeat: Infinity, ease: "linear" } });

export default function TechOrbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-72">
      <div className="absolute inset-0 rounded-full border-2 border-[#5b6ee1]/55" />
      <span aria-hidden className="fx-sonar" />
      <span aria-hidden className="fx-sonar [animation-delay:-1.5s]" />
      <span aria-hidden className="fx-comet-ring" />
      <div className="absolute inset-[9%] rounded-full border-2 border-[#9b59d6]/65" />
      <div className="absolute inset-[18%] rounded-full border-2 border-brand/80" />
      <img src="/brand/logo-192.png" alt="Axsem" className="absolute inset-0 m-auto size-24 rounded-full shadow-[0_0_40px_rgb(61_61_158/0.3)]" />
      <motion.ul className="absolute inset-[9%]" {...spin(1)}>
        {capabilities.map(({ icon: Icon, title }, i) => {
          const angle = (i / capabilities.length) * 2 * Math.PI;
          return (
            <li key={title} className="absolute hover:z-10 focus-within:z-10 -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}>
              <motion.span tabIndex={0} className="fx-planet" style={{ "--tech": colours[i % colours.length] }} {...spin(-1)}>
                <Icon className="size-5" aria-hidden /><span className="fx-planet-name">{title}</span>
              </motion.span>
            </li>
          );
        })}
      </motion.ul>
    </div>
  );
}
