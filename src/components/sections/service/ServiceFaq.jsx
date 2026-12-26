import { useState } from "react";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { Plus } from "lucide-react";
import Heading from "./Heading.jsx";
import { motion } from "motion/react";
import { cn } from "../../../lib/cn.js";
import Words from "../../ui/Words.jsx";

import TapPill from "../../ui/TapPill.jsx";

function Item({ question, answer, open, onToggle }) {
  const [ref] = useAutoAnimate();
  return (
    <div ref={ref} className={cn("sv-faq", open && "sv-faq-open")}>
      <button type="button" aria-expanded={open} onClick={onToggle} className="sv-faq-q">
        {open && <TapPill id="sv-faq-pill" className="sv-faq-pill" />}
        <span>{question}</span><Plus className="sv-faq-icon" />
      </button>
      {open && <p className="sv-faq-a"><Words text={answer} /></p>}
    </div>
  );
}

export default function ServiceFaq({ items, ...heading }) {
  const [open, setOpen] = useState(null);
  return (
    <section>
      <Heading {...heading} />
      <div className="sv-faqs">
        {items.map(([question, answer], i) => (
          <motion.div key={question} initial={{ opacity: 0, x: i % 2 ? 90 : -90, rotateX: -70 }} whileInView={{ opacity: 1, x: 0, rotateX: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 80, damping: 14, delay: i * 0.07 }} style={{ transformPerspective: 900 }} className={open === i ? "relative z-10" : undefined}>
            <Item question={question} answer={answer} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
