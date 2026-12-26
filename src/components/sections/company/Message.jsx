import { motion } from "motion/react";
import Portrait from "./Portrait.jsx";
import ScrollHighlight from "../../ui/ScrollHighlight.jsx";
import { cn } from "../../../lib/cn.js";
import FollowText from "../../effects/FollowText.jsx";
import LiquidHeart from "../../ui/LiquidHeart.jsx";

export default function Message({ message, image, alt, imageFirst = false, signature, badge, imgClassName }) {
  return (
    <section className="container-x grid items-center gap-14 py-16 lg:grid-cols-2 lg:gap-16">
      <div className={cn(!imageFirst && "lg:order-2")}>
        <Portrait image={image} alt={alt} imgClassName={imgClassName} badge={badge} />
      </div>
      <div className="relative">
        {/* A quotation mark that draws itself. */}
        <svg aria-hidden viewBox="0 0 120 90" className="pointer-events-none absolute -left-4 -top-14 w-28 text-brand/40" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <motion.path d="M48 10C24 18 10 38 10 62c0 12 7 19 17 19 9 0 16-7 16-16s-7-15-15-15c-2 0-4 0-5 1 2-14 12-26 27-33M106 10C82 18 68 38 68 62c0 12 7 19 17 19 9 0 16-7 16-16s-7-15-15-15c-2 0-4 0-5 1 2-14 12-26 27-33" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.2, ease: "easeInOut" }} />
        </svg>
        <FollowText as="h2" text={message.title} className="relative text-3xl font-extrabold text-indigo-brand sm:text-4xl" />
        <motion.span aria-hidden initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.3 }} className="mt-3 block h-1 w-24 origin-left rounded-full bg-gradient-to-r from-brand to-violet" />
        <div className="mt-6 space-y-4 leading-8 text-muted">
          <p className="font-bold text-ink">{message.greeting}</p>
          {message.paragraphs.map((p) => <ScrollHighlight key={p} text={p} />)}
          {/* The wrapper is watched for scrolling; its child is what gets written in. */}
          {signature && (
            <motion.div initial="hidden" whileInView="shown" viewport={{ once: true }} className="pt-3 leading-6">
              <motion.p variants={{ hidden: { clipPath: "inset(0 100% 0 0)" }, shown: { clipPath: "inset(0 0% 0 0)", transition: { duration: 1.6, ease: "easeInOut" } } }}>
                <strong className="block font-display text-xl text-gradient">{signature.name}</strong><span className="text-sm">{signature.role}</span>
              </motion.p>
            </motion.div>
          )}
          {signature && <LiquidHeart id={`message:${message.title}`} label={message.title} className="lh-inline" />}
        </div>
      </div>
    </section>
  );
}
