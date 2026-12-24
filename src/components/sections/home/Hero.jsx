import { lazy, Suspense, useLayoutEffect, useRef } from "react";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { CheckCircle2, ChevronDown, Sparkles } from "lucide-react";
import Aurora from "../../effects/Aurora.jsx";
import Button from "../../ui/Button.jsx";
import StatGrid from "../../ui/StatGrid.jsx";
import Magnetic from "../../ui/Magnetic.jsx";
import TiltCard from "../../ui/TiltCard.jsx";
import RotatingWords from "../../ui/RotatingWords.jsx";
import { company, heroStats } from "../../../data/site.js";
import { linkProps } from "../../../data/nav.js";
import FollowText from "../../effects/FollowText.jsx";

const ParticleField = lazy(() => import("../../effects/ParticleField.jsx"));
const code = [
  ["import", " { Solution } ", "from", " 'Axsem Softwares'"],
  ["const", " project = ", "new", " Solution({"],
  ["", "  vision: ", "", "'ambitious',"],
  ["", "  quality: ", "", "'premium',"],
  ["", "  delivery: ", "", "'on-time',"],
  ["", "})"],
  ["await", " project.launch()"],
];
const enter = (delay) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.6 } });

export default function Hero() {
  const root = useRef(null);
  const showParticles = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches;

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.to("[data-parallax]", { yPercent: 14, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-ink pb-20 pt-32 text-white sm:pt-40">
      <Aurora />
      {showParticles && <Suspense fallback={null}><ParticleField /></Suspense>}
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.p {...enter(0.1)} className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold">
            <Sparkles className="size-4 text-brand" /> Trusted software partner since {company.since}
          </motion.p>
          <FollowText text="We build next-gen" highlight="digital products" className="ft-on-dark text-[2.6rem] font-extrabold leading-[1.08] sm:text-6xl xl:text-7xl" />
          <motion.p {...enter(0.35)} className="mt-5 flex items-center gap-2 font-display text-lg font-bold sm:text-2xl">
            <RotatingWords words={["Custom Web Applications", "iOS & Android Apps", "Cloud Infrastructure", "Product Design & UX"]} className="text-brand" />
          </motion.p>
          <motion.p {...enter(0.45)} className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            We create scalable SaaS platforms, enterprise software and powerful digital experiences that accelerate your business growth.
          </motion.p>
          <motion.div {...enter(0.6)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Magnetic><Button href={company.whatsapp} className="w-full">Get Started</Button></Magnetic>
            <Magnetic><Button {...linkProps("/portfolio")} variant="ghost" className="w-full">View Portfolio</Button></Magnetic>
          </motion.div>
        </div>
        <div data-parallax>
          <motion.div {...enter(0.35)} className="relative">
            <TiltCard>
            <div className="glass rounded-3xl p-5 shadow-2xl">
              <div className="mb-4 flex items-center gap-2">
                <span className="size-3 rounded-full bg-[#ff5f57]" /><span className="size-3 rounded-full bg-[#febc2e]" /><span className="size-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 text-xs text-white/60">axsem-project.jsx</span>
              </div>
              <pre className="overflow-hidden font-mono text-[0.68rem] leading-7 sm:text-sm">
                {code.map((parts, i) => (
                  <motion.code key={i} className="block" initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + i * 0.14 }}>
                    {parts.map((p, j) => <span key={j} className={j % 2 ? "text-white/85" : p.startsWith("'") ? "text-emerald-300" : "text-[#ff9a6e]"}>{p}</span>)}
                  </motion.code>
                ))}
              </pre>
              <p className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-400/10 px-3 py-2 text-xs text-emerald-300"><CheckCircle2 className="size-4" /> Build successful — 0 errors, 0 warnings</p>
            </div>
            </TiltCard>
            <div className="card absolute -bottom-16 -left-2 animate-float px-5 py-3 text-ink sm:-left-8">
              <p className="font-display text-lg font-extrabold text-brand">React · Node.js</p>
              <p className="text-xs text-muted">Flutter · AWS · MongoDB · Python</p>
            </div>
          </motion.div>
        </div>
      </div>
      <StatGrid stats={heroStats} className="container-x relative mt-24" />
      <p className="relative mt-10 flex flex-col items-center gap-1 text-xs font-semibold text-white/60">Scroll to explore<ChevronDown className="size-4 animate-bounce" /></p>
    </section>
  );
}
