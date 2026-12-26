import { ArrowRight } from "lucide-react";
import SectionHeading from "../../ui/SectionHeading.jsx";
import Flip from "../../ui/Flip.jsx";
import RevealImage from "../../ui/RevealImage.jsx";
import TiltCard from "../../ui/TiltCard.jsx";
import SiteLink from "../../layout/SiteLink.jsx";
import { services } from "../../../data/home.js";
import "./services-cards.css";

export default function Services() {
  return (
    <section className="bg-mist py-24">
      <div className="container-x">
        <SectionHeading decode eyebrow="Our services" title="Everything You Need to" highlight="Build, Launch & Scale" text="From idea to production — we cover the full spectrum of digital product development under one roof." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, label, title, text, tags, metric, image, path }, i) => (
            <Flip key={title} index={i} className="h-full">
              <TiltCard>
              <article className="card svc group">
                <div className="svc-media">
                  <RevealImage src={image} alt="" curtain className="h-60 !rounded-none" imgClassName="group-hover:scale-110" />
                  <span aria-hidden className="svc-shade" />
                  <span aria-hidden className="svc-number">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="flex grow flex-col px-6 pb-5">
                  <p className="relative z-10 -mt-7 flex items-end gap-3 text-xs font-bold uppercase tracking-widest text-brand">
                    <span className="svc-icon"><Icon className="size-6" /></span><span className="pb-0.5">{label}</span>
                  </p>
                  <h3 className="mt-3 text-xl font-bold transition-colors group-hover:text-brand">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
                  <ul className="mt-3 flex grow flex-wrap content-start gap-1.5">{tags.map((t) => <li key={t} className="svc-tag">{t}</li>)}</ul>
                  <div className="mt-4 flex items-center justify-between border-t border-ink/8 pt-3 text-sm font-bold">
                    <span className="text-gradient">{metric}</span>
                    <SiteLink path={path} className="svc-more">Learn More<ArrowRight className="size-4" /></SiteLink>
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
