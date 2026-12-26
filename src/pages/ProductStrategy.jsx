import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import GrowthShell from "../components/sections/growth/GrowthShell.jsx";
import TapPill from "../components/ui/TapPill.jsx";
import TiltCard from "../components/ui/TiltCard.jsx";
import { rise } from "../components/sections/growth/motion.js";
import data from "../data/growth.json";

const hero = { pattern: "software-development", crumb: "Products", pill: "Our Products", title: "Built for India,", highlight: "Loved by Businesses", text: "9 industry-specific SaaS products — explore features, see the UI, understand pricing, and connect with us.", tag: "9 Products · 500+ Businesses · 6+ Years" };
// Where this site already has a page about the same kind of product.
const detail = { TripAxis: "/products/tour-booking", AxsemAI: "/products/ai-solutions", SchoolAxis: "/products/school-management", PeopleAxis: "/products/hr-payroll", NGOAxis: "/products/ngo-management", PropAxis: "/products/real-estate", CRMAxis: "/products/crm" };

export default function ProductStrategy() {
  const [name, setName] = useState(data.products[0].name);
  const product = data.products.find((p) => p.name === name);

  return (
    <GrowthShell hero={hero}>
      <div className="gh-tabs">
        {data.products.map((p) => (
          <button key={p.name} type="button" aria-pressed={p.name === name} onClick={() => setName(p.name)}>
            {p.name === name && <TapPill id="product-pill" className="gh-tab-pill" />}
            <span>{p.name}<small>{p.short}</small></span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={name} className="gh-stack" initial={{ opacity: 0, rotateX: -12, y: 30 }} animate={{ opacity: 1, rotateX: 0, y: 0 }} exit={{ opacity: 0, rotateX: 12, y: -20 }} transition={{ duration: 0.3 }} style={{ transformPerspective: 1400 }}>
          <section className="gh-intro">
            <p className="gh-pill">{product.category}</p>
            <h2>{product.name}</h2>
            <p>{product.tagline}</p>
            <div className="gh-chips">{product.badges.map((badge) => <span key={badge}>{badge}</span>)}</div>
          </section>

          {!product.features && <Link to="/contact" className="ct-send gh-cta fx-shine">Book Demo<ArrowRight className="size-4" aria-hidden /></Link>}

          {product.features && <>
            <div className="gh-split">
              <motion.section {...rise()} className="ct-card">
                <h3 className="gh-heading">About {product.name}</h3>
                <p className="ct-lead">{product.about}</p>
                <ul className="gh-features">{product.features.map((f, i) => <motion.li key={f} {...rise(i)}><Check className="size-4" aria-hidden />{f}</motion.li>)}</ul>
              </motion.section>
              <aside className="gh-aside">
                <h3>Tech Stack</h3>
                <div className="gh-chips">{product.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
                <div className="gh-help"><h3>Want a free demo?</h3><p>{product.demo}</p><Link to="/contact" className="ct-send fx-shine">Book Demo</Link></div>
              </aside>
            </div>
            <ul className="gh-stats">{product.stats.map(([value, label], i) => <motion.li key={label} {...rise(i)}><strong>{value}</strong><span>{label}</span></motion.li>)}</ul>
            <section>
              <h3 className="gh-heading">Product Screenshots</h3>
              <p className="gh-sub">{product.galleryText}</p>
              <ul className="gh-screens">
                {product.screens.map(([title, text], i) => (
                  <motion.li key={title} {...rise(i % 3)}>
                    {/* A drawn stand-in: there are no real screenshots to show yet. */}
                    <div className="gh-mock" aria-hidden><i /><i /><i /><b /><b /><b /><u /></div>
                    <span>0{i + 1}</span>
                    <strong>{title}</strong>
                    <p>{text}</p>
                  </motion.li>
                ))}
              </ul>
            </section>
            <section>
              <h3 className="gh-heading">{product.name} Plans</h3>
              <p className="gh-sub">{product.note}</p>
              <ul className="gh-plans">
                {product.plans.map((plan, i) => (
                  <motion.li key={plan.name} {...rise(i)}>
                    <TiltCard>
                      <div className={plan.best ? "gh-plan gh-best" : "gh-plan"}>
                        {plan.best && <em>Most Popular</em>}
                        <h4>{plan.name}</h4>
                        <p>{plan.price}{plan.per && <small>{plan.per}</small>}</p>
                        <ul>{plan.items.map((item) => <li key={item}><Check className="size-4" aria-hidden />{item}</li>)}</ul>
                        <Link to="/contact" className="ct-send">Get Started</Link>
                      </div>
                    </TiltCard>
                  </motion.li>
                ))}
              </ul>
            </section>
            <div className="gh-actions gh-center">
              <Link to="/contact" className="ct-send gh-cta fx-shine">Get Free Consult</Link>
              {detail[name] && <Link to={detail[name]} className="gh-ghost">View Details<ArrowRight className="size-4" aria-hidden /></Link>}
            </div>
          </>}
        </motion.div>
      </AnimatePresence>
    </GrowthShell>
  );
}
