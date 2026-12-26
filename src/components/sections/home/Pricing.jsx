import { useState } from "react";
import { motion } from "motion/react";
import NumberFlow from "@number-flow/react";
import { Check, X } from "lucide-react";
import SectionHeading from "../../ui/SectionHeading.jsx";
import Button from "../../ui/Button.jsx";
import { pricing } from "../../../data/pricing.js";
import { linkProps } from "../../../data/nav.js";
import { cn } from "../../../lib/cn.js";
import TapPill from "../../ui/TapPill.jsx";
import MeltSwap from "../../ui/MeltSwap.jsx";

const promises = ["Fixed-price contracts — no surprise invoices", "Detailed scope document before we start", "Unlimited revisions until you're 100% happy", "Full source code ownership on delivery"];

// Amounts in rupees roll to their new value; words such as "Custom" are shown as they are.
function Price({ price }) {
  const amount = Number(price.replace(/[₹,]/g, ""));
  return price.startsWith("₹") && amount ? <NumberFlow value={amount} locales="en-IN" prefix="₹" /> : price;
}

export default function Pricing() {
  const [active, setActive] = useState(pricing[0].category);
  const plansFor = (category) => pricing.find((p) => p.category === category).plans;

  return (
    <section className="relative overflow-hidden bg-mist py-24">
      <span aria-hidden className="fx-blob -left-24 top-24 size-96 bg-brand/10" />
      <span aria-hidden className="fx-blob -right-24 bottom-24 size-96 bg-violet/15 [animation-delay:-8s]" />
      <div className="container-x relative">
        <SectionHeading eyebrow="Transparent pricing" title="Simple Pricing," highlight="No Hidden Costs" text="Fixed pricing on every project. You know exactly what you're paying before we start — no surprises, no scope creep charges." />
        <div className="mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Pricing category">
          {pricing.map(({ category }) => (
            <button key={category} type="button" onClick={() => setActive(category)} aria-pressed={category === active} className={cn("relative cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-colors", category === active ? "text-white" : "bg-white hover:text-brand")}>
              {category === active && <TapPill id="price-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-brand to-ember shadow-lg shadow-brand/30" />}
              <span className="relative">{category}</span>
            </button>
          ))}
        </div>
        {/* Cards are keyed by position so the prices can roll from one category to the next. */}
        <MeltSwap value={active}>
          {(shown) => (
        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {plansFor(shown).map((plan, i) => (
            <motion.article key={i} initial={{ opacity: 0, y: 80, rotateY: -35 }} whileInView={{ opacity: 1, y: 0, rotateY: 0 }} whileHover={{ y: -12 }} viewport={{ once: true, amount: 0.2 }} transition={{ type: "spring", stiffness: 100, damping: 15, delay: i * 0.1 }} style={{ transformPerspective: 1100 }} className={cn("card fx-plan relative flex flex-col p-8", plan.highlight && "fx-plan-popular shadow-xl shadow-brand/20")}>
              <span key={`sweep-${shown}`} aria-hidden className="fx-sweep" style={{ animationDelay: `${i * 0.12}s` }} />
              {plan.tag && <p className="fx-pulse absolute -top-3.5 left-8 rounded-full bg-brand px-4 py-1 text-xs font-bold uppercase text-white">{plan.tag}</p>}
              <h3 className="text-sm font-bold uppercase tracking-widest text-violet">{plan.name}</h3>
              <p className="mt-3 font-display text-4xl font-extrabold"><Price price={plan.price} /><span className="ml-2 text-sm font-medium text-muted">{plan.per}</span></p>
              <p className="mt-3 text-sm text-muted">{plan.desc}</p>
              <ul key={shown} className="my-6 grow space-y-3 text-sm">
                {plan.features.map(({ text, yes }) => (
                  <li key={text}>
                    <span className={cn("flex gap-3", !yes && "text-muted line-through opacity-60")}>
                    {yes ? <Check className="size-5 shrink-0 text-brand" /> : <X className="size-5 shrink-0" />}
                    {text}{!yes && <span className="sr-only">(not included)</span>}
                    </span>
                  </li>
                ))}
              </ul>
              <Button {...linkProps(plan.path)} variant={plan.highlight ? "primary" : "outline"}>{plan.cta}</Button>
            </motion.article>
          ))}
        </div>
          )}
        </MeltSwap>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-semibold">
          {promises.map((p) => <li key={p} className="flex items-center gap-2"><Check className="size-4 text-brand" />{p}</li>)}
        </ul>
        <div className="card mt-8 flex flex-col items-center justify-between gap-5 p-8 text-center md:flex-row md:text-left">
          <div>
            <h3 className="text-lg font-bold">Not sure which package fits you?</h3>
            <p className="text-sm text-muted">Tell us your requirements — we&apos;ll recommend the right package and give you a detailed quote in 24 hours.</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Button {...linkProps("/contact")}>Get a Custom Quote</Button>
            <Button {...linkProps("/packages")} variant="outline">See All Packages</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
