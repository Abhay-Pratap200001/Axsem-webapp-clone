import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, RotateCw, Search, SlidersHorizontal } from "lucide-react";
import Words from "../../ui/Words.jsx";
import TiltCard from "../../ui/TiltCard.jsx";
import { linkProps } from "../../../data/nav.js";
import { cn } from "../../../lib/cn.js";
import TapPill from "../../ui/TapPill.jsx";
import LiquidHeart from "../../ui/LiquidHeart.jsx";
import { coverFor } from "./projectImages.js";

/** The first three tags, then one "+N" for the rest. A list may already end in its own "+N". */
function fewer(tags) {
  const names = tags.filter((tag) => !tag.startsWith("+"));
  const hidden = tags.filter((tag) => tag.startsWith("+")).reduce((sum, tag) => sum + Number(tag), 0) + Math.max(names.length - 3, 0);
  return hidden ? [...names.slice(0, 3), `+${hidden}`] : names;
}

/** Searchable, filterable project cards. Case studies open on the live site. */
export default function ProjectGrid({ items, search, categories }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [round, setRound] = useState(0);
  const needle = query.trim().toLowerCase();
  const shown = items.filter((p) => (category === categories[0] || p.category === category) && [p.title, p.tagline, p.overview, ...p.tags].join(" ").toLowerCase().includes(needle));

  // Refresh clears the filters and deals the cards again.
  const refresh = () => {
    setQuery("");
    setCategory(categories[0]);
    setRound(round + 1);
  };

  return (
    <section>
      <div className="pf-filters">
        <label className="pf-search">
          <Search className="size-4" aria-hidden />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={search} aria-label={search} />
          <button type="button" onClick={refresh} title="Refresh projects" aria-label="Refresh projects"><motion.span className="block" animate={{ rotate: round * 360 }}><RotateCw className="size-4" /></motion.span></button>
        </label>
        <div className="pf-cats" role="group" aria-label="Category">
          <SlidersHorizontal className="size-4" aria-hidden />
          {categories.map((name) => (
            <button key={name} type="button" aria-pressed={name === category} onClick={() => setCategory(name)} className={cn("pf-cat", name === category && "pf-cat-on")}>
              {name === category && <TapPill id="pf-cat" className="pf-cat-bg" />}
              <span className="relative">{name}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="pf-count" aria-live="polite">{shown.length} projects found</p>
      <motion.div layout className="pf-grid">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.div key={`${round}-${p.title}`} layout initial={{ opacity: 0, y: 80, rotateX: -35, scale: 0.85 }} whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }} viewport={{ once: true, amount: 0.1 }} exit={{ opacity: 0, scale: 0.4, rotate: 12 }} transition={{ type: "spring", stiffness: 70, damping: 14, delay: (i % 3) * 0.12 }} style={{ transformPerspective: 1200 }}>
              <TiltCard max={6}>
                <article className="pf-card fx-edge">
                  <div className="pf-thumb">
                    <img src={coverFor(p.title)} alt="" loading="lazy" className="pf-cover" />
                    <span aria-hidden className="pf-shade" />
                    <span aria-hidden className="pf-number">{String(i + 1).padStart(2, "0")}</span>
                    <LiquidHeart id={`project:${p.title}`} label={p.title} className="top-3 right-3" />
                    <a className="pf-view" {...linkProps(p.href)}><span>View Project<ArrowUpRight className="size-4" /></span></a>
                  </div>
                  <div className="pf-body">
                    <span aria-hidden className="pf-letter">{p.letter}</span>
                    <p className="pf-top"><span className="pf-category">{p.category}</span><span>{p.year}</span><span className="pf-status">{p.status}</span></p>
                    <h3><Words text={p.title} letters /></h3>
                    <p className="pf-tagline"><Words text={p.tagline} /></p>
                    <ul className="pf-tags">
                      {fewer(p.tags).map((tag, t) => <motion.li key={tag} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", delay: 0.3 + t * 0.08 }}>{tag}</motion.li>)}
                    </ul>
                    <div className="pf-foot">
                      {p.results[0] && <p title={p.results[0].join(" ")}><strong>{p.results[0][0]}</strong> {p.results[0][1]}</p>}
                      <a className="pf-study" {...linkProps(p.href)}>Case Study<ArrowRight className="size-4" /></a>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
