import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import StatGrid from "../../ui/StatGrid.jsx";
import SocialIcon from "../../ui/SocialIcon.jsx";
import TiltCard from "../../ui/TiltCard.jsx";
import TeamRing from "./TeamRing.jsx";
import { departments, members, teamStats } from "../../../data/team.js";
import { company, socials } from "../../../data/site.js";
import { cn } from "../../../lib/cn.js";
import TapPill from "../../ui/TapPill.jsx";
import FollowText from "../../effects/FollowText.jsx";

// Cards link to the company's accounts, never to guessed personal ones.
const links = [...socials.filter((s) => s.name === "LinkedIn" || s.name === "Instagram"), { name: "Mail", href: `mailto:${company.email}` }];

export default function TeamGrid() {
  const [filter, setFilter] = useState("All");
  const visible = members.filter((m) => filter === "All" || m.department === filter);

  return (
    <section className="bg-mist py-20">
      <div className="container-x max-w-6xl">
        <FollowText as="h2" text="Meet Our Team" className="text-center text-4xl font-extrabold sm:text-5xl" />
        <p className="mx-auto mt-4 max-w-2xl text-center leading-relaxed text-muted">The brilliant minds behind Axsem&apos;s success. We&apos;re a diverse group of innovators, problem-solvers, and tech enthusiasts dedicated to transforming ideas into powerful digital solutions.</p>
        <TeamRing />
        <StatGrid stats={teamStats} className="mt-10" itemClassName="border-ink/8 bg-white" />
        <div className="mx-auto my-10 flex w-fit flex-wrap justify-center gap-2 rounded-3xl bg-white p-2 shadow-sm" role="group" aria-label="Filter by department">
          {departments.map((d) => (
            <button key={d} type="button" onClick={() => setFilter(d)} aria-pressed={d === filter} className={cn("relative cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-colors", d === filter ? "text-white" : "text-muted hover:text-brand")}>
              {d === filter && <TapPill id="team-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-brand to-ember shadow-lg shadow-brand/40" />}
              <span className="relative">{d}</span>
            </button>
          ))}
        </div>
        <ul className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: 1300 }}>
          <AnimatePresence mode="popLayout">
          {visible.map(({ id, name, role, department, quote, image }, i) => (
            <motion.li key={id} layout initial={{ opacity: 0, rotateY: -180, scale: 0.6, y: 60 }} whileInView={{ opacity: 1, rotateY: 0, scale: 1, y: 0, transition: { type: "spring", stiffness: 60, damping: 14, delay: (i % 3) * 0.14 } }} viewport={{ once: true, amount: 0.15 }} exit={{ opacity: 0, rotateY: 120, scale: 0.4, transition: { duration: 0.35 } }}>
              <TiltCard>
              <article className={cn("card fx-product group h-full overflow-hidden", department === "Leadership" && "fx-plan-popular")}>
              <div className="fx-holo relative aspect-[5/4] overflow-hidden">
                <img src={image} alt={name} loading="lazy" className="size-full object-cover object-[50%_22%] transition duration-700 group-hover:scale-125 group-hover:-rotate-3" />
                <div className="absolute inset-x-0 bottom-0 flex justify-center gap-3 bg-gradient-to-t from-ink/80 to-transparent p-4 flex-wrap items-center text-white transition duration-300 lg:translate-y-full lg:group-focus-within:translate-y-0 lg:group-hover:translate-y-0">
                  <span className="w-full text-center text-xs font-bold">View Profile</span>
                  {links.map((l) => <SocialIcon key={l.name} {...l} label={`${l.name} (company account)`} />)}
                </div>
              </div>
              <div className="p-6 text-center">
                <p className="inline-block rounded-full bg-brand px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">{department}</p>
                <h3 className="mt-3 text-lg font-bold">{name}</h3>
                <p className="text-sm font-semibold text-brand">{role}</p>
                <p className="mt-3 text-sm italic text-muted">{quote}</p>
              </div>
              </article>
              </TiltCard>
            </motion.li>
          ))}
          </AnimatePresence>
        </ul>
        {!visible.length && <p className="py-8 text-center text-muted">No team members listed in this department yet.</p>}
      </div>
    </section>
  );
}
