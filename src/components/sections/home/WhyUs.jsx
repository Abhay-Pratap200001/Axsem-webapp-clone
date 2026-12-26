import SectionHeading from "../../ui/SectionHeading.jsx";
import Flip from "../../ui/Flip.jsx";
import Button from "../../ui/Button.jsx";
import { reasonImages, reasons } from "../../../data/home.js";
import RevealImage from "../../ui/RevealImage.jsx";
import "./services-cards.css";
import { linkProps } from "../../../data/nav.js";
import LiquidHeart from "../../ui/LiquidHeart.jsx";

export default function WhyUs() {
  return (
    <section className="bg-gradient-to-b from-[#fff3ee] to-mist py-24">
      <div className="container-x">
        <SectionHeading follow eyebrow="Why choose us" title="The Axsem" highlight="Difference" text="A technology partner trusted for quality, performance, and long-term success." />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, sub, text, metric }, i) => (
            <li key={title}>
              <Flip index={i} className="h-full">
                <div className="card svc group">
                  <div className="svc-media">
                    <RevealImage src={reasonImages[i]} alt="" curtain className="h-44 !rounded-none" imgClassName="group-hover:scale-110" />
                    <span aria-hidden className="svc-shade" />
                  </div>
                  <div className="flex grow flex-col items-start px-6 pb-6">
                    <span className="svc-icon relative z-10 -mt-7"><Icon className="size-6" /></span>
                    <h3 className="mt-3 text-lg font-bold transition-colors group-hover:text-brand">{title}</h3>
                    <p className="text-sm font-semibold text-violet">{sub}</p>
                    <p className="mt-2 grow text-sm leading-relaxed text-muted">{text}</p>
                    <p className="mt-4 rounded-full bg-gradient-to-r from-brand to-violet px-4 py-1.5 text-xs font-bold text-white">{metric}</p>
                  </div>
                </div>
              </Flip>
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <LiquidHeart id="page:home" label="Axsem Softwares" className="lh-inline mx-auto mb-4" />
          <h3 className="text-xl font-bold">Get a free consultation with our experts</h3>
          <p className="mb-5 mt-2 text-sm text-muted">Discuss your idea, get a technical roadmap, and clear cost estimates — no obligation.</p>
          <Button {...linkProps("/contact")}>Get Free Consultation</Button>
        </div>
      </div>
    </section>
  );
}
