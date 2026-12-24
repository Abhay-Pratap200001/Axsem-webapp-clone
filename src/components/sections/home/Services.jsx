import { ArrowRight } from "lucide-react";
import SectionHeading from "../../ui/SectionHeading.jsx";
import Flip from "../../ui/Flip.jsx";
import RevealImage from "../../ui/RevealImage.jsx";
import TiltCard from "../../ui/TiltCard.jsx";
import SiteLink from "../../layout/SiteLink.jsx";
import { services } from "../../../data/home.js";

export default function Services() {
  return (
    <section className="bg-mist py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Our services" title="Everything You Need to" highlight="Build, Launch & Scale" text="From idea to production — we cover the full spectrum of digital product development under one roof." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, label, title, text, tags, metric, image, path }, i) => (
            <Flip key={title} index={i} className="h-full">
              <TiltCard>
              <article className="card group flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-2xl">
                <RevealImage src={image} alt="" curtain className="h-44 !rounded-none" imgClassName="group-hover:scale-110" />
                <div className="flex grow flex-col p-7">
                  <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-brand">
                    <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-brand to-violet text-white transition group-hover:rotate-6"><Icon className="size-5" /></span>{label}
                  </p>
                  <h3 className="mt-4 text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                  <ul className="mt-4 flex grow flex-wrap content-start gap-2">{tags.map((t) => <li key={t} className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-violet">{t}</li>)}</ul>
                  <div className="mt-6 flex items-center justify-between border-t border-ink/8 pt-4 text-sm font-bold">
                    <span>{metric}</span>
                    <SiteLink path={path} className="flex items-center gap-1 text-brand">Learn More<ArrowRight className="size-4" /></SiteLink>
                  </div>
                </div>
              </article>
              </TiltCard>
            </Flip>
          ))}
        </div>
      </div>
    </section>
  );
}
