import { motion } from "motion/react";
import Rupees from "./Rupees.jsx";
import { BadgeCheck, Boxes, ChartNoAxesColumn, Check, Layers, ShieldCheck, Smartphone, Sparkles, X } from "lucide-react";
import Heading from "../service/Heading.jsx";
import Flip from "../../ui/Flip.jsx";
import TiltCard from "../../ui/TiltCard.jsx";
import Reveal from "../../ui/Reveal.jsx";
import Words from "../../ui/Words.jsx";
import Button from "../../ui/Button.jsx";
import Magnetic from "../../ui/Magnetic.jsx";
import { linkProps } from "../../../data/nav.js";

const icons = [Layers, Smartphone, ChartNoAxesColumn, Boxes, ShieldCheck, Sparkles];

const enter = (i) => ({ initial: { opacity: 0, x: -24 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true }, transition: { delay: (i % 8) * 0.05 } });

function Price({ label, name, amount, note, points, button, view }) {
  return (
    <motion.aside className="pk-price" initial={{ opacity: 0, y: 50, rotateY: -25 }} whileInView={{ opacity: 1, y: 0, rotateY: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ type: "spring", stiffness: 70, damping: 14 }} style={{ transformPerspective: 1100 }}>
      <p className="pk-label">{label}</p>
      <h3 className="font-display text-xl font-extrabold">{name}</h3>
      <p className="pk-amount text-gradient">{typeof amount === "number" ? <Rupees amount={amount} /> : amount}</p>
      <p className="pk-note">{note}</p>
      <ul className="pk-points">
        {points.map((point, i) => <motion.li key={point} {...enter(i)}><Check aria-hidden className="size-4 shrink-0 text-brand" />{point}</motion.li>)}
      </ul>
      <div className="flex flex-col gap-3">
        <Magnetic><Button {...linkProps("/contact")} className="w-full justify-center">{button}</Button></Magnetic>
        <Button {...linkProps("/projects")} variant="outline" className="w-full justify-center">{view}</Button>
      </div>
    </motion.aside>
  );
}

/** What a package holds: feature cards and full lists, with the price kept beside them. */
export default function Included({ features, checklists = [], excluded, upsell, price, listLabel = "FULL FEATURE LIST" }) {
  return (
    <section className={price ? "pk-split" : undefined}>
      <div className="min-w-0 space-y-10">
        {features && <div>
          <Heading pill={features.pill ?? "WHAT'S INCLUDED"} title={features.title} highlight={features.highlight} text={features.text} />
          <div className="pk-features">
            {features.cards.map(([title, text], i) => {
              const Icon = icons[i % icons.length];
              return (
                <Flip key={title} index={i} className="h-full">
                  <TiltCard max={6}>
                    <article className="sv-card fx-edge">
                      <span aria-hidden className="sv-card-number">{String(i + 1).padStart(2, "0")}</span>
                      <span className="sv-card-icon"><Icon className="size-[22px]" aria-hidden /></span>
                      <h3 className="sv-card-title"><Words text={title} letters /></h3>
                      <p className="sv-card-desc"><Words text={text} /></p>
                    </article>
                  </TiltCard>
                </Flip>
              );
            })}
          </div>
        </div>}

        {checklists.map(([title, items]) => (
          <Reveal key={title}>
            <div className="pk-box">
              <span className="sv-pill">{listLabel}</span>
              <h3 className="pk-box-title"><BadgeCheck aria-hidden className="size-5 text-brand" />{title}</h3>
              <ul className="pk-list">
                {items.map((item, i) => <motion.li key={item} {...enter(i)}><span className="pk-tick"><Check aria-hidden className="size-3" /></span>{item}</motion.li>)}
              </ul>
            </div>
          </Reveal>
        ))}

        {excluded && (
          <Reveal>
            <div className="pk-box pk-box-no">
              <h3 className="pk-box-title">{excluded[0]}</h3>
              <ul className="pk-list">
                {excluded[1].map((item, i) => <motion.li key={item} {...enter(i)}><X aria-hidden className="size-4 shrink-0 opacity-60" />{item}</motion.li>)}
              </ul>
            </div>
          </Reveal>
        )}

        {upsell && (
          <Reveal>
            <div className="pk-upsell fx-shine">
              <div>
                <h3 className="font-display text-lg font-extrabold">{upsell.title}</h3>
                <p className="mt-1 text-sm leading-6 opacity-85">{upsell.text}</p>
              </div>
              <Magnetic><Button {...linkProps(upsell.href)} className="shrink-0">{upsell.label}</Button></Magnetic>
            </div>
          </Reveal>
        )}
      </div>

      {price && <div><Price {...price} /></div>}
    </section>
  );
}
