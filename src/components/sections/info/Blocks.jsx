import { motion } from "motion/react";
import { Check, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import SiteLink from "../../layout/SiteLink.jsx";
import { rise } from "../growth/motion.js";

export const Section = ({ title, children }) => (
  <section className="container-x py-10 sm:py-14">
    {title && <motion.h2 {...rise(0)} className="mb-8 text-center text-2xl font-extrabold text-ink sm:text-3xl">{title}</motion.h2>}
    {children}
  </section>
);

/** A row of cards, each a short title over a line or two of text. */
export const Cards = ({ items }) => (
  <ul className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr))]">
    {items.map(([title, text], i) => (
      <motion.li key={title} {...rise(i)} className="in-card card p-6">
        <span className="in-number">{String(i + 1).padStart(2, "0")}</span>
        <h3 className="text-lg font-bold text-ink">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
      </motion.li>
    ))}
  </ul>
);

export const Ticks = ({ items, note }) => (
  <div className="mx-auto grid max-w-4xl items-center gap-6 md:grid-cols-2">
    <ul className="space-y-3">
      {items.map((text, i) => (
        <motion.li key={text} {...rise(i)} className="in-card card flex items-center gap-3 px-5 py-3.5 text-sm font-semibold text-ink">
          <Check className="size-4 shrink-0 text-brand" aria-hidden />{text}
        </motion.li>
      ))}
    </ul>
    {note && (
      <motion.div {...rise(2)} className="rounded-3xl bg-gradient-to-br from-brand via-ember to-violet p-8 text-center text-white">
        <ShieldCheck className="mx-auto mb-3 size-10" aria-hidden />
        <h3 className="text-xl font-bold">{note[0]}</h3>
        <p className="mt-2 text-sm text-white/85">{note[1]}</p>
      </motion.div>
    )}
  </div>
);

export const Closing = ({ title, text, label = "Contact Us", path = "/contact" }) => (
  <Section>
    <motion.div {...rise(0)} className="in-card card mx-auto max-w-2xl p-8 text-center">
      <h2 className="text-xl font-extrabold text-ink sm:text-2xl">{title}</h2>
      <p className="mt-2 text-muted">{text}</p>
      <SiteLink path={path} className="in-button fx-shine">{label}</SiteLink>
    </motion.div>
  </Section>
);

export const LinkList = ({ groups }) => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {groups.map(([title, links], i) => (
      <motion.div key={title} {...rise(i % 3)} className="in-card card p-6">
        <h3 className="mb-3 text-lg font-bold text-ink">{title}</h3>
        <ul className="space-y-2 text-sm">
          {links.map(([label, to]) => (
            <li key={to}><Link to={to} className="in-link">→ {label}</Link></li>
          ))}
        </ul>
      </motion.div>
    ))}
  </div>
);
