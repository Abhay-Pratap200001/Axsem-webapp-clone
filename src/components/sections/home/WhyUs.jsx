import SectionHeading from "../../ui/SectionHeading.jsx";
import Flip from "../../ui/Flip.jsx";
import Button from "../../ui/Button.jsx";
import { reasons } from "../../../data/home.js";
import { linkProps } from "../../../data/nav.js";

export default function WhyUs() {
  return (
    <section className="bg-gradient-to-b from-[#fff3ee] to-mist py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Why choose us" title="The Axsem" highlight="Difference" text="A technology partner trusted for quality, performance, and long-term success." />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, sub, text, metric }, i) => (
            <li key={title}>
              <Flip index={i} className="h-full">
                <div className="group h-full rounded-3xl border border-white bg-white/70 p-7 backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl">
                  <Icon className="size-9 text-brand transition group-hover:scale-110" />
                  <h3 className="mt-5 text-lg font-bold">{title}</h3>
                  <p className="text-sm font-semibold text-violet">{sub}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                  <p className="mt-4 inline-block rounded-full bg-ink px-4 py-1.5 text-xs font-bold text-white">{metric}</p>
                </div>
              </Flip>
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <h3 className="text-xl font-bold">Get a free consultation with our experts</h3>
          <p className="mb-5 mt-2 text-sm text-muted">Discuss your idea, get a technical roadmap, and clear cost estimates — no obligation.</p>
          <Button {...linkProps("/contact")}>Get Free Consultation</Button>
        </div>
      </div>
    </section>
  );
}
