import { Eye, Rocket } from "lucide-react";
import SectionHeading from "../../ui/SectionHeading.jsx";
import RevealImage from "../../ui/RevealImage.jsx";
import Reveal from "../../ui/Reveal.jsx";
import StatGrid from "../../ui/StatGrid.jsx";
import HighlightList from "./HighlightList.jsx";
import LineReveal from "../../ui/LineReveal.jsx";
import ScrollHighlight from "../../ui/ScrollHighlight.jsx";
import collab from "../../../assets/images/team-collab.svg";
import { story } from "../../../data/home.js";
import { aboutStats } from "../../../data/site.js";

const goals = [
  { icon: Rocket, label: "Our Mission", title: "Empower Businesses Through Technology", text: "To deliver innovative, reliable, and scalable software solutions that help businesses of all sizes compete in the digital world — reducing complexity and increasing efficiency at every step.", tone: "from-brand to-ember" },
  { icon: Eye, label: "Our Vision", title: "India's Most Trusted Software Partner", text: "To be the go-to technology partner for growing businesses — known for our integrity, craftsmanship, and ability to turn ambitious ideas into products that create real-world impact.", tone: "from-indigo-brand to-violet" },
];

export default function Intro() {
  return (
    <section className="container-x py-24">
      <SectionHeading eyebrow="About Axsem" title="More Than a Software Company —" highlight="We're Your Growth Partner" />
      <ScrollHighlight text="Since 28 Feb 2025, we've been engineering digital products that don't just work — they scale, adapt, and drive measurable business results." className="mx-auto mb-16 max-w-4xl text-center font-display text-2xl font-bold leading-snug sm:text-3xl" />
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute -inset-3 -rotate-2 rounded-[2rem] bg-gradient-to-br from-brand/20 to-violet/20" />
          <RevealImage src={collab} alt="Illustration of a software team collaborating" className="relative aspect-[4/3]" curtain />
          <p className="card absolute -bottom-5 right-2 px-5 py-3 text-sm font-bold">3+ Years Experience · <span className="text-brand">99% Satisfaction</span></p>
        </div>
        <div>
          <Reveal>
            <h3 className="mb-4 text-2xl font-bold">Built on Passion, Driven by Purpose</h3>
          </Reveal>
          <div className="space-y-4 leading-relaxed text-muted">{story.map((p, i) => <LineReveal key={p} text={p} delay={i * 0.3} />)}</div>
          <HighlightList />
        </div>
      </div>
      <StatGrid stats={aboutStats} className="mt-16" itemClassName="border-ink/8 bg-mist" />
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {goals.map(({ icon: Icon, label, title, text, tone }, i) => (
          <Reveal key={label} delay={i * 0.1}>
            <article className={`relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-br ${tone} p-8 text-white transition duration-500 hover:-translate-y-2`}>
              <Icon className="absolute -bottom-8 -right-8 size-48 opacity-15" aria-hidden />
              <p className="text-xs font-bold uppercase tracking-[0.22em]">{label}</p>
              <h3 className="mt-3 text-2xl font-extrabold">{title}</h3>
              <p className="relative mt-3 leading-relaxed text-white/90">{text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
