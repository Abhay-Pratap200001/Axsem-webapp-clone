import { motion } from "motion/react";
import { Code2, Sparkles } from "lucide-react";
import RevealImage from "../../ui/RevealImage.jsx";
import TiltCard from "../../ui/TiltCard.jsx";

/** A framed picture with a turning glow, a holographic sheen and floating badges. */
export default function Portrait({ image, alt, imgClassName, badge }) {
  return (
    <motion.div initial={{ opacity: 0, rotateY: -70, scale: 0.75 }} whileInView={{ opacity: 1, rotateY: 0, scale: 1 }} viewport={{ once: true, amount: 0.25 }} transition={{ type: "spring", stiffness: 45, damping: 13 }} style={{ transformPerspective: 1200 }} className="relative mx-auto w-full max-w-md">
      <span aria-hidden className="fx-halo" />
      <span aria-hidden className="fx-orbit-line"><span /></span>
      <TiltCard max={10}>
        <div className="fx-holo relative rounded-3xl">
          <RevealImage src={image} alt={alt} curtain className="aspect-[4/5] w-full shadow-2xl" imgClassName={imgClassName} />
        </div>
      </TiltCard>
      <span aria-hidden className="fx-badge -left-3 top-10"><Sparkles className="size-5" /></span>
      <span aria-hidden className="fx-badge -right-3 top-1/2 [animation-delay:-2s]"><Code2 className="size-5" /></span>
      {badge && (
        <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.7, type: "spring" }} className="card absolute -bottom-6 left-1/2 w-max -translate-x-1/2 px-5 py-3 text-center">
          <strong className="block font-display text-sm">{badge.name}</strong>
          <span className="text-xs font-semibold text-brand">{badge.role}</span>
        </motion.p>
      )}
    </motion.div>
  );
}
