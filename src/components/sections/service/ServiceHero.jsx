import SvgIcon from "../../ui/SvgIcon.jsx";
import { Link, useParams } from "react-router-dom";
import { Fragment, useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ChevronRight, House } from "lucide-react";
import ServiceOrbit from "./ServiceOrbit.jsx";
import HeroPattern from "../../effects/HeroPattern.jsx";
import Words from "../../ui/Words.jsx";
import SplitHeading from "../../ui/SplitHeading.jsx";

const rise = (delay) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.6, ease: [0.4, 0, 0.2, 1] } });

const shapes = ["left-[4%] top-[34%] size-4 rounded-md border-2 border-brand/50", "left-[46%] top-[26%] size-3 rounded-full bg-violet/60", "left-[58%] bottom-[12%] size-7 rounded-full border-2 border-indigo-brand/35", "right-[4%] top-[28%] size-4 rotate-45 bg-brand/40", "right-[28%] bottom-[6%] size-5 rounded-lg border-2 border-violet/45"];
const spring = { stiffness: 90, damping: 16 };

export default function ServiceHero({ hero, orbit }) {
  const ref = useRef(null);
  const { slug } = useParams();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 70]);
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, reduced ? 1 : 0.25]);
  const orbitScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.25]);
  const tiltX = useSpring(useMotionValue(0), spring);
  const tiltY = useSpring(useMotionValue(0), spring);
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${x}px ${y}px, rgb(240 90 40 / 0.14), transparent 70%)`;

  const look = (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - box.left);
    y.set(e.clientY - box.top);
    tiltY.set(((e.clientX - box.left) / box.width - 0.5) * 30);
    tiltX.set((0.5 - (e.clientY - box.top) / box.height) * 26);
  };
  const rest = () => {
    tiltX.set(0);
    tiltY.set(0);
    x.set(-600);
    y.set(-600);
  };

  return (
    <section ref={ref} onPointerMove={look} onPointerLeave={rest} className="sv-hero">
      <div className="sv-hero-bg" aria-hidden>
        <span className="aurora-still absolute inset-0" />
        <HeroPattern variant={hero.pattern ?? slug} />
        <motion.span className="absolute inset-0" style={{ background: spotlight }} />
        {shapes.map((shape, i) => <span key={shape} className={`fx-shape absolute ${shape}`} style={{ animationDuration: `${6 + i * 1.3}s` }} />)}
      </div>
      <div className="sv-hero-layout">
        <motion.div className="sv-hero-left" style={{ y: textY, opacity: fade }}>
          <nav aria-label="Breadcrumb" className="sv-crumbs">
            <Link to="/" className="sv-crumb"><House className="size-3.5" />Home</Link>
            {hero.section !== "" && <><ChevronRight className="sv-crumb-sep" /><span className="sv-crumb sv-crumb-on">{hero.section ?? "Services"}</span></>}
            {(hero.crumbs ?? [hero.crumb]).map((crumb, i, all) => (
              <Fragment key={crumb}><ChevronRight className="sv-crumb-sep" /><span className="sv-crumb sv-crumb-on" aria-current={i === all.length - 1 ? "page" : undefined}>{crumb}</span></Fragment>
            ))}
          </nav>
          <motion.p {...rise(0.1)} className="sv-hero-pill fx-shine">{hero.icon && <SvgIcon icon={hero.icon} className="size-3.5" />}{hero.pill}</motion.p>
          <SplitHeading as="h1" by="flip" text={hero.title} highlight={hero.highlight} after={hero.after} className="sv-title" />
          <motion.p {...rise(0.35)} className="sv-subtitle"><Words text={hero.text} /></motion.p>
          <motion.div {...rise(0.5)} className="sv-tag-row">
            <span className="sv-tag">{hero.tag}</span>
            <motion.span className="sv-line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.6, duration: 1 }} />
          </motion.div>
        </motion.div>
        <motion.div className="sv-hero-right" initial={{ opacity: 0, scale: 0.7, rotate: -20 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.2, type: "spring", stiffness: 90 }}>
          <motion.div style={{ rotateX: tiltX, rotateY: tiltY, scale: orbitScale, transformPerspective: 800 }}>
            <ServiceOrbit icons={orbit} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
