import { useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Quote } from "lucide-react";
import GrowthShell from "../components/sections/growth/GrowthShell.jsx";
import { Cards, Closing, LinkList, Section, Ticks } from "../components/sections/info/Blocks.jsx";
import { rise } from "../components/sections/growth/motion.js";
import SiteLink from "../components/layout/SiteLink.jsx";
import * as info from "../data/info.js";
import { faqs } from "../data/faq.js";
import { testimonials } from "../data/home.js";
import { pricing } from "../data/pricing.js";
import { menu } from "../data/nav.js";
import { company } from "../data/site.js";
import "../components/sections/info/info.css";

// The links of a menu entry, whether it lists them directly or in groups.
const links = (entry) => (entry.items ?? entry.groups.flatMap((group) => group.items)).map((item) => [item.name, item.path]);

function Careers() {
  const { stats, culture, perks, roles } = info.careers;
  const apply = (role) => `mailto:${company.email}?subject=${encodeURIComponent(`Job application: ${role}`)}`;
  return (
    <>
      <Section>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map(([value, label], i) => (
            <motion.li key={label} {...rise(i)} className="in-card card px-2 py-5 text-center sm:p-6">
              <p className="text-gradient font-display text-2xl font-extrabold sm:text-3xl">{value}</p>
              <p className="mt-1 text-xs font-semibold text-muted sm:text-sm">{label}</p>
            </motion.li>
          ))}
        </ul>
      </Section>
      <Section title="Work Where You Belong"><p className="-mt-5 mb-8 text-center text-muted">We believe in clarity, growth, ownership, and meaningful work.</p><Cards items={culture} /></Section>
      <Section title="Why You'll Love It Here"><p className="-mt-5 mb-8 text-center text-muted">We care about long-term careers, not short-term output.</p><Cards items={perks} /></Section>
      <Section title="Find Your Next Role">
        <p className="-mt-5 mb-8 text-center text-muted">Join us at any stage — internship, full-time, or growth roles.</p>
        <ul className="grid gap-5 lg:grid-cols-3">
          {roles.map((role, i) => (
            <motion.li key={role.title} {...rise(i)} className="in-card card flex flex-col p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-brand">{role.type} • {role.place}</p>
              <h3 className="mt-2 text-xl font-bold text-ink">{role.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{role.text}</p>
              <p className="mt-3 text-sm font-semibold text-ink">{role.years}</p>
              <a href={apply(role.title)} className="in-button fx-shine self-start">Apply Now</a>
            </motion.li>
          ))}
        </ul>
      </Section>
      <Section>
        <div className="in-card card mx-auto max-w-2xl p-8 text-center">
          <h2 className="text-xl font-extrabold text-ink sm:text-2xl">Ready to Build Something Meaningful?</h2>
          <p className="mt-2 text-muted">Send us your resume and portfolio — let's start the conversation.</p>
          <a href={apply("Resume")} className="in-button fx-shine">Send Resume</a>
        </div>
      </Section>
    </>
  );
}

function Testimonials() {
  return (
    <>
      <Section>
        <ul className="grid gap-5 lg:grid-cols-3">
          {testimonials.map(({ quote, name, role }, i) => (
            <motion.li key={name} {...rise(i)} className="in-card card p-6">
              <Quote className="mb-3 size-8 text-brand" aria-hidden />
              <p className="leading-relaxed text-muted">{quote}</p>
              <p className="mt-4 font-bold text-ink">{name}</p>
              <p className="text-xs text-muted">{role}</p>
            </motion.li>
          ))}
        </ul>
      </Section>
      <Closing title="Video Testimonials" text="No video testimonials yet." />
    </>
  );
}

function Legal({ page }) {
  return (
    <>
      {page.updated && <p className="pt-10 text-center text-xs font-bold uppercase tracking-wider text-brand">{page.updated}</p>}
      {page.groups.map((group) => (
        <Section key={group.title} title={group.title}>
          {group.ticks ? <Ticks items={group.ticks} note={group.note} /> : <Cards items={group.items} />}
        </Section>
      ))}
      <Closing title={page.close[0]} text={page.close[1]} />
    </>
  );
}

function Sitemap() {
  // Built from the menu, so it always lists the pages this site really has.
  const groups = [
    ["Main", menu.filter((entry) => entry.path).map((entry) => [entry.name, entry.path])],
    ...menu.filter((entry) => !entry.path).map((entry) => [entry.name, links(entry)]),
    ["Resources", [["Careers", "/about/careers"], ["Testimonials", "/testimonials"], ["FAQ", "/faq"], ["Knowledge Base", "/knowledge-base"]]],
    ["Legal", [["Privacy Policy", "/privacy"], ["Terms of Service", "/terms"]]],
  ];
  return (
    <>
      <Section title="Browse Our Website"><LinkList groups={groups} /></Section>
      <Closing title="Can't Find What You're Looking For?" text="We're here to help. Reach out and we'll point you in the right direction." />
    </>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <Section title="Frequently Asked Questions">
        <p className="-mt-5 mb-8 text-center text-muted">Everything you need to know about working with Axsem Softwares</p>
        <ul className="mx-auto max-w-3xl space-y-3">
          {faqs.map(({ question, answer }, i) => (
            <motion.li key={question} {...rise(i % 4)} className="card overflow-hidden">
              <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-bold text-ink">
                {question}<ChevronDown className={`size-5 shrink-0 text-brand transition-transform ${open === i ? "rotate-180" : ""}`} aria-hidden />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.li>
          ))}
        </ul>
      </Section>
      <Closing title="Still have questions?" text="Can't find what you're looking for? Our support team is here to help you with any questions." label="Contact Support" path="/support/ticket" />
    </>
  );
}

function Knowledge() {
  return (
    <>
      <Section title="No articles published yet">
        <LinkList groups={[["Common questions", [["Read the FAQ", "/faq"]]], ["Need help?", [["Raise a support ticket", "/support/ticket"], ["Contact Us", "/contact"]]], ["Reading", [["Our Blogs", "/blogs"]]]]} />
      </Section>
    </>
  );
}

function Packages() {
  const groups = menu.find((entry) => entry.name === "Packages").groups.map((group) => [group.title, links(group)]);
  return (
    <>
      <Section title="Browse all packages"><LinkList groups={groups} /></Section>
      <Closing title="Not sure which package fits you?" text="Tell us about your project and we'll suggest one." />
    </>
  );
}

function Print() {
  const plan = pricing.flatMap((group) => group.plans ?? []).find((item) => item.path === "/packages/graphic-print");
  return (
    <Section>
      <motion.div {...rise(0)} className="in-card card mx-auto max-w-xl p-8">
        <h2 className="text-2xl font-extrabold text-ink">{plan.name}</h2>
        <p className="mt-2 text-muted">{plan.desc}</p>
        <p className="mt-5 font-display text-4xl font-extrabold text-ink">{plan.price} <span className="text-sm font-semibold text-muted">{plan.per}</span></p>
        <ul className="my-6 space-y-2.5">
          {plan.features.filter((f) => f.yes).map((f) => (
            <li key={f.text} className="flex items-center gap-3 text-sm font-semibold text-ink"><Check className="size-4 shrink-0 text-brand" aria-hidden />{f.text}</li>
          ))}
        </ul>
        <SiteLink path="/contact" className="in-button fx-shine">{plan.cta}</SiteLink>
      </motion.div>
    </Section>
  );
}

const PAGES = {
  "/about/careers": [info.careers.hero, Careers],
  "/testimonials": [info.testimonialsHero, Testimonials],
  "/privacy": [info.privacy.hero, () => <Legal page={info.privacy} />],
  "/terms": [info.terms.hero, () => <Legal page={info.terms} />],
  "/sitemap": [info.sitemapHero, Sitemap],
  "/faq": [info.faqHero, Faq],
  "/knowledge-base": [info.knowledgeHero, Knowledge],
  "/packages": [info.packagesHero, Packages],
  "/packages/graphic-print": [info.printHero, Print],
};

export default function Info() {
  const { pathname } = useLocation();
  // Kept from the first render, so this page does not change while it fades out to the next one.
  const [path] = useState(() => pathname.replace(/\/+$/, ""));
  const [hero, Body] = PAGES[path];
  return (
    <GrowthShell key={path} hero={hero}>
      <Body />
    </GrowthShell>
  );
}
