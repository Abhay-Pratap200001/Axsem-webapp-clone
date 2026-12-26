import { useContext } from "react";
import { FancyContext } from "../../../lib/fancy.js";
import LineReveal from "../../ui/LineReveal.jsx";
import SvgIcon from "../../ui/SvgIcon.jsx";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import Reveal from "../../ui/Reveal.jsx";
import RevealImage from "../../ui/RevealImage.jsx";
import TiltCard from "../../ui/TiltCard.jsx";
import Magnetic from "../../ui/Magnetic.jsx";
import Button from "../../ui/Button.jsx";
import { linkProps } from "../../../data/nav.js";
import Words from "../../ui/Words.jsx";
import FollowText from "../../effects/FollowText.jsx";

export default function Overview({ title, highlight, paragraphs, checks, actions, image, alt, badges, visual }) {
  const fancy = useContext(FancyContext);
  return (
    <section className="sv-overview">
      <div className="sv-overview-text">
        <FollowText as="h2" text={title} highlight={highlight} className="sv-h2 sv-h2-big" />
        {/* Product pages already bring their words in one by one; the others unfold line by line. */}
        {paragraphs.map((p, i) => (fancy
          ? <Reveal key={p} delay={i * 0.12} y={16}><p className="sv-para"><Words text={p} /></p></Reveal>
          : <LineReveal key={p} text={p} className="sv-para" delay={i * 0.3} />))}
        <ul className="sv-checks">
          {checks.map((check, i) => (
            <motion.li key={check} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <motion.span className="sv-check" initial={{ scale: 0, rotate: -200 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", delay: 0.15 + i * 0.1 }}><Check className="size-3" strokeWidth={3.5} /></motion.span><span><Words text={check} /></span>
            </motion.li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          {actions.map(({ label, href }, i) => <Reveal key={label}><Magnetic className="sv-cta-wrap"><Button {...linkProps(href)} variant={i ? "outline" : "primary"} className="sv-btn fx-shine">{label}</Button></Magnetic></Reveal>)}
        </div>
      </div>
      <Reveal className="sv-visual">
        <span aria-hidden className="fx-halo" />
        <span aria-hidden className="fx-orbit-line"><span /></span>
        <TiltCard max={10}>
          <div className="fx-holo relative rounded-[20px]">
            {visual ?? <RevealImage src={image} alt={alt} eager curtain className="sv-visual-box" />}
          </div>
        </TiltCard>
        {badges.map(({ icon, label }, i) => (
          <motion.span key={label} initial={{ opacity: 0, scale: 0, rotate: i ? 25 : -25 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 160, damping: 11, delay: 0.6 + i * 0.2 }} className={`sv-badge sv-badge-${i + 1}`}><SvgIcon icon={icon} className="size-3.5" />{label}</motion.span>
        ))}
      </Reveal>
    </section>
  );
}
