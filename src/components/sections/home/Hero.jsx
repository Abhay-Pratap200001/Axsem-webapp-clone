import { useLayoutEffect, useRef } from "react";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { Sparkles } from "lucide-react";
import Aurora from "../../effects/Aurora.jsx";
import Button from "../../ui/Button.jsx";
import Magnetic from "../../ui/Magnetic.jsx";
import TiltCard from "../../ui/TiltCard.jsx";
import RotatingWords from "../../ui/RotatingWords.jsx";
import { company } from "../../../data/site.js";
import { linkProps } from "../../../data/nav.js";
import SplitHeading from "../../ui/SplitHeading.jsx";
import CodeTyper from "./CodeTyper.jsx";
import "./hero.css";

const enter = (delay) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.6 } });

export default function Hero() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.to("[data-parallax]", { yPercent: 14, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="home-hero relative overflow-hidden bg-ink pb-28 pt-32 text-white sm:pt-40">
      <Aurora />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.p {...enter(0.1)} className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold">
            <Sparkles className="size-4 text-brand" /> Trusted software partner since {company.since}
          </motion.p>
          <SplitHeading as="h1" by="flip" text="We build next-gen" highlight="digital products" className="text-[2.6rem] font-extrabold leading-[1.08] sm:text-6xl xl:text-7xl" />
          <motion.p {...enter(0.35)} className="mt-5 flex items-center gap-2 font-display text-lg font-bold sm:text-2xl">
            <RotatingWords words={["Custom Web Applications", "iOS & Android Apps", "Cloud Infrastructure", "Product Design & UX"]} className="text-brand" />
          </motion.p>
          <motion.p {...enter(0.45)} className="hero-copy mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            We create scalable SaaS platforms, enterprise software and powerful digital experiences that accelerate your business growth.
          </motion.p>
          <motion.div {...enter(0.6)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Magnetic><Button href={company.whatsapp} className="w-full">Get Started</Button></Magnetic>
            <Magnetic><Button {...linkProps("/portfolio")} variant="ghost" className="hero-ghost w-full">View Portfolio</Button></Magnetic>
          </motion.div>
        </div>
        <div data-parallax>
          <motion.div {...enter(0.35)} className="relative">
            <TiltCard>
            <div className="hero-code glass rounded-3xl p-5 shadow-2xl">
              <CodeTyper />
            </div>
            </TiltCard>
            <div className="card absolute -bottom-16 -left-2 animate-float px-5 py-3 text-ink sm:-left-8">
              <p className="font-display text-lg font-extrabold text-brand">React · Node.js</p>
              <p className="text-xs text-muted">Flutter · AWS · MongoDB · Python</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
