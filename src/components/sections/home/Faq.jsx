import { useState } from "react";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { Plus } from "lucide-react";
import SectionHeading from "../../ui/SectionHeading.jsx";
import Button from "../../ui/Button.jsx";
import { faqs } from "../../../data/faq.js";
import { linkProps } from "../../../data/nav.js";
import { cn } from "../../../lib/cn.js";

function Item({ question, answer, open, onToggle }) {
  const [ref] = useAutoAnimate();
  return (
    <div ref={ref} className="card !rounded-2xl">
      <button type="button" aria-expanded={open} onClick={onToggle} className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left font-semibold">
        {question}<Plus className={cn("size-5 shrink-0 text-brand transition-transform", open && "rotate-45")} />
      </button>
      {open && <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{answer}</p>}
    </div>
  );
}

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-mist py-24">
      <div className="container-x">
        <SectionHeading eyebrow="FAQ's" title="Frequently Asked" highlight="Questions" text="Everything you need to know about working with Axsem Softwares" />
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.6fr]">
          <div className="rounded-3xl bg-ink p-8 text-white">
            <h3 className="text-xl font-bold">Still have questions?</h3>
            <p className="mt-3 text-sm text-white/70">Can&apos;t find what you&apos;re looking for? Our support team is here to help you with any questions.</p>
            <Button {...linkProps("/contact")} className="mt-6">Contact Support</Button>
            <p className="mt-8 font-display font-bold">500+ Projects Delivered<br /><span className="text-brand">98% Client Satisfaction</span></p>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => <Item key={f.question} {...f} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
