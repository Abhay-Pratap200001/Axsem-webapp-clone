import { useState } from "react";
import TapPill from "../ui/TapPill.jsx";
import { cn } from "../../lib/cn.js";
import { Mail, MapPin, Phone } from "lucide-react";
import SiteLink from "./SiteLink.jsx";
import SocialIcon from "../ui/SocialIcon.jsx";
import Certificates from "./Certificates.jsx";
import Reveal from "../ui/Reveal.jsx";
import DotWaves from "../effects/DotWaves.jsx";
import { company, emails, phones, socials } from "../../data/site.js";
import { footerColumns } from "../../data/nav.js";
import Magnetic from "../ui/Magnetic.jsx";
import "./chrome-light.css";

const year = new Date().getFullYear();
const cta = "inline-block rounded-xl px-6 py-3 text-sm font-bold transition hover:-translate-y-0.5";

function ContactCard({ icon: Icon, title, className = "", children }) {
  return (
    <div className={`footer-card group ${className}`}>
      <h2 className="mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-wide"><span className="grid size-10 place-items-center rounded-xl bg-brand/15 text-brand transition group-hover:rotate-6 group-hover:bg-brand group-hover:text-white"><Icon className="size-5" /></span>{title}</h2>
      {children}
    </div>
  );
}

function ContactList({ rows }) {
  return (
    <ul className="space-y-2">
      {rows.map(([role, text, href]) => (
        <li key={role}>
          <a href={href} className="block rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 transition hover:translate-x-1 hover:border-brand hover:bg-brand/10">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-white/45">{role}</span>
            <span className="break-all text-sm font-semibold">{text}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  const [pointed, setPointed] = useState(null);
  return (
    <footer className="site-foot relative isolate overflow-hidden bg-[#100e1c] pt-12 text-white">
      <DotWaves className="-z-10" />
      <span aria-hidden className="fx-blob -left-40 top-24 -z-10 size-[28rem] bg-brand/15" />
      <span aria-hidden className="fx-blob -right-40 bottom-40 -z-10 size-[30rem] bg-violet/20 [animation-delay:-8s]" />
      <div className="container-x">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-5 border-b border-white/10 pb-8">
            <div className="flex items-center gap-4">
              <img src="/brand/logo-192.png" alt="Axsem Softwares logo" width="72" height="72" loading="lazy" className="size-[4.5rem] rounded-full shadow-[0_0_30px_rgb(240_90_40/0.45)]" />
              <p className="font-display text-lg font-extrabold sm:text-xl">{company.name}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Magnetic><SiteLink path="/contact" className={`${cta} fx-shine bg-gradient-to-r from-brand to-[#ff7a45]`}>Contact Us</SiteLink></Magnetic>
              <Magnetic><SiteLink path="/partner/register" className={`${cta} border border-white/20 bg-white/5 hover:border-brand`}>Partner With Us</SiteLink></Magnetic>
            </div>
          </div>
        </Reveal>

        {/* About beside the link columns, then the three contact cards. */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[20rem_1fr] xl:grid-cols-[27rem_1fr]">
          <Reveal className="flex flex-col">
            <h2 className="mb-4 border-l-4 border-brand pl-2 text-base font-extrabold uppercase">About Axsem</h2>
            <p className="text-sm leading-6 text-white/65">{company.about}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {socials.map((s) => <SocialIcon key={s.name} {...s} className="!rounded-lg hover:shadow-lg hover:shadow-brand/50" />)}
            </div>
          </Reveal>

          <div>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4" onMouseLeave={() => setPointed(null)}>
              {footerColumns.map(({ title, links }, i) => (
                <Reveal key={title} delay={i * 0.08}>
                  <h2 className="footer-title">{title}</h2>
                  <ul className="space-y-3 text-sm font-semibold text-white/80">
                    {links.map((l) => (
                      <li key={l.name}>
                        <SiteLink path={l.path} onMouseEnter={() => setPointed(l.name + title)} onFocus={() => setPointed(l.name + title)} className={cn("footer-link relative isolate", pointed === l.name + title && "!translate-x-0 !text-white")}>
                          {pointed === l.name + title && <TapPill id="footer-pill" className="absolute -inset-x-2.5 -inset-y-1 -z-10 rounded-full bg-gradient-to-r from-brand to-ember shadow-lg shadow-brand/30" />}
                          {l.name}
                        </SiteLink>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
        <Reveal className="mt-6 grid gap-4 md:grid-cols-3">
          <ContactCard icon={MapPin} title="Address & Location">
            <p className="text-sm leading-6 text-white/85">D-1312, Old Picnic Spot Rd,<br />Ishwar Puri, Indira Nagar,<br />Lucknow, Uttar Pradesh 226016</p>
            <iframe src={company.mapEmbed} title="Axsem Softwares on the map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-4 h-44 w-full rounded-xl border-0" />
            <a href={company.mapUrl} target="_blank" rel="noreferrer" className="fx-shine mt-4 block rounded-xl bg-gradient-to-r from-brand to-[#ff7a45] py-3 text-center text-sm font-bold">Get Directions</a>
          </ContactCard>
          <ContactCard icon={Phone} title="Call Us">
            <ContactList rows={phones.map(([role, text, number]) => [role, text, `tel:${number}`])} />
          </ContactCard>
          <ContactCard icon={Mail} title="Email Us">
            <ContactList rows={emails.map(([role, mail]) => [role, mail, `mailto:${mail}`])} />
          </ContactCard>
        </Reveal>
      </div>
      <div className="container-x"><Certificates /></div>
      <p className="border-t border-white/10 py-6 text-center text-xs text-white/50">All rights reserved © {company.since} - {year} <strong className="text-white">{company.name}</strong></p>
    </footer>
  );
}
