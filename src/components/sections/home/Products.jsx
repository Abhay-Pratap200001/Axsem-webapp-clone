import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../../ui/SectionHeading.jsx";
import Button from "../../ui/Button.jsx";
import TiltCard from "../../ui/TiltCard.jsx";
import SiteLink from "../../layout/SiteLink.jsx";
import { productImages, products } from "../../../data/home.js";
import RevealImage from "../../ui/RevealImage.jsx";
import "./services-cards.css";
import { company } from "../../../data/site.js";
import { linkProps } from "../../../data/nav.js";
import { cn } from "../../../lib/cn.js";
import TapPill from "../../ui/TapPill.jsx";

const spring = { type: "spring", stiffness: 140, damping: 18 };

export default function Products() {
  const [filter, setFilter] = useState("All");
  const visible = products.filter((p) => filter === "All" || p.category === filter);

  return (
    <section className="relative overflow-hidden py-24">
      <span aria-hidden className="fx-blob -left-32 top-1/3 size-96 bg-violet/10" />
      <span aria-hidden className="fx-blob -right-32 top-10 size-96 bg-brand/10 [animation-delay:-9s]" />
      <div className="container-x relative">
        <SectionHeading decode eyebrow="Our Products" title="Software Built to" highlight="Scale" text="Industry-leading solutions designed to transform your business operations and drive measurable growth." />
        <div className="mb-10 flex justify-center gap-3" role="group" aria-label="Filter products">
          {["All", "Business", "Education"].map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={f === filter} className={cn("relative cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-colors", f === filter ? "text-white" : "bg-mist hover:text-brand")}>
              {f === filter && <TapPill id="product-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-brand to-ember shadow-lg shadow-brand/30" />}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
        <ul className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4" style={{ perspective: 1200 }}>
          <AnimatePresence mode="popLayout">
            {visible.map(({ title, badge, tagline, text, path }, i) => (
              <motion.li
                key={title}
                layout
                initial={{ opacity: 0, rotateY: -70, scale: 0.7, y: 50 }}
                whileInView={{ opacity: 1, rotateY: 0, scale: 1, y: 0, transition: { ...spring, delay: (i % 4) * 0.09 } }}
                viewport={{ once: true, amount: 0.15 }}
                exit={{ opacity: 0, scale: 0.5, rotate: -8, transition: { duration: 0.3 } }}
                transition={{ layout: spring }}
              >
                <TiltCard>
                  <SiteLink path={path} className="card svc group">
                    <div className="svc-media">
                      <RevealImage src={productImages[title]} alt="" curtain className="h-40 !rounded-none" imgClassName="group-hover:scale-110" />
                      <span aria-hidden className="svc-shade" />
                      <span className="svc-badge">{badge}</span>
                    </div>
                    <div className="flex grow flex-col px-5 pb-5 pt-2">
                      <span className="flex items-start justify-between gap-2"><h3 className="text-lg font-bold transition-colors group-hover:text-brand">{title}</h3><span className="grid size-9 shrink-0 place-items-center rounded-full text-muted transition duration-300 group-hover:rotate-45 group-hover:bg-brand group-hover:text-white"><ArrowUpRight className="size-5" /></span></span>
                      <p className="mt-1 text-sm font-semibold text-violet">{tagline}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                    </div>
                  </SiteLink>
                </TiltCard>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <p className="mt-10 text-center font-display font-bold">12+ Software Products · 500+ Businesses · 99% Retention</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href={company.whatsapp} className="fx-shine">Get Started</Button>
          <Button {...linkProps("/product")} variant="outline">View All Products</Button>
        </div>
      </div>
    </section>
  );
}
