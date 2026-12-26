import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import GrowthShell from "../components/sections/growth/GrowthShell.jsx";
import TapPill from "../components/ui/TapPill.jsx";
import TiltCard from "../components/ui/TiltCard.jsx";
import { rise } from "../components/sections/growth/motion.js";
import data from "../data/growth.json";

const hero = { pattern: "seo", crumb: "Marketing Strategy", pill: "Marketing Services", title: "Every Channel.", highlight: "Maximum Impact.", text: "From search rankings to social feeds to your customer's inbox — we run marketing that drives real, measurable business growth.", tag: "Marketing Strategy" };

export default function Marketing() {
  const [tab, setTab] = useState(data.marketing[0].tab);
  const channel = data.marketing.find((c) => c.tab === tab);

  return (
    <GrowthShell hero={hero}>
      <div className="gh-tabs">
        {data.marketing.map((c) => (
          <button key={c.tab} type="button" aria-pressed={c.tab === tab} onClick={() => setTab(c.tab)}>
            {c.tab === tab && <TapPill id="marketing-pill" className="gh-tab-pill" />}
            <span>{c.tab}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} className="gh-stack" initial={{ opacity: 0, y: 30, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }} exit={{ opacity: 0, y: -20, filter: "blur(10px)" }} transition={{ duration: 0.3 }}>
          <section className="gh-intro">
            <p className="gh-pill">{channel.badge}</p>
            <h2>{channel.title}</h2>
            <p>{channel.text}</p>
            <Link to="/contact" className="ct-send gh-cta fx-shine">Get Started<ArrowRight className="size-4" aria-hidden /></Link>
          </section>
          <ul className="gh-stats">{channel.stats.map(([value, label], i) => <motion.li key={label} {...rise(i)}><strong>{value}</strong><span>{label}</span></motion.li>)}</ul>
          <section>
            <h3 className="gh-heading">Our Process</h3>
            <ol className="gh-process">{channel.steps.map((step, i) => <motion.li key={step} {...rise(i)}><b>0{i + 1}</b>{step}</motion.li>)}</ol>
          </section>
          <section>
            <h3 className="gh-heading">Packages & Pricing</h3>
            <Link to="/packages/digital-basic" className="gh-more">See all packages</Link>
            <ul className="gh-plans">
              {channel.plans.map((plan, i) => (
                <motion.li key={plan.name} {...rise(i)}>
                  <TiltCard>
                    <div className={plan.best ? "gh-plan gh-best" : "gh-plan"}>
                      {plan.best && <em>Best Value</em>}
                      <h4>{plan.name}</h4>
                      <p>{plan.price}</p>
                      <ul>{plan.items.map((item) => <li key={item}><Check className="size-4" aria-hidden />{item}</li>)}</ul>
                      <Link to="/contact" className="ct-send">Get Started</Link>
                    </div>
                  </TiltCard>
                </motion.li>
              ))}
            </ul>
          </section>
        </motion.div>
      </AnimatePresence>
    </GrowthShell>
  );
}
