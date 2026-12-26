import { later } from "../components/ui/later.jsx";
import ServiceHero from "../components/sections/service/ServiceHero.jsx";
import data from "../data/portfolio.json";
import { orbitIcons } from "../data/orbitIcons.js";
import { FancyContext } from "../lib/fancy.js";
import "../components/sections/service/service.css";
import "../components/sections/product/product.css";
import "../components/sections/portfolio/portfolio.css";

// Each of these is loaded and animated only when you scroll to it.
const StatStrip = later(() => import("../components/sections/service/StatStrip.jsx"), 200);
const ClientWall = later(() => import("../components/sections/portfolio/ClientWall.jsx"), 1100);
const Marquee = later(() => import("../components/ui/Marquee.jsx"), 90);
const Industries = later(() => import("../components/sections/portfolio/Industries.jsx"), 500);
const Testimonials = later(() => import("../components/sections/portfolio/Testimonials.jsx"), 700);

const style = { card: "turn", text: "pop" };

export default function OurClients() {
  const { hero, stats, portfolio, industries, testimonials } = data.clients;
  return (
    <FancyContext.Provider value={style}>
      <div className="sv-page pd-page">
        <ServiceHero hero={hero} orbit={orbitIcons} />
        <div className="sv-body">
          <StatStrip stats={stats} />
          <ClientWall {...portfolio} />
          <div aria-hidden className="-my-4">
            <Marquee items={portfolio.cards.map((card) => card.name)} itemClassName="border-transparent bg-gradient-to-r from-brand to-[#5a5ab5] px-6 py-3 font-display !text-white" />
          </div>
          <Industries {...industries} />
          <Testimonials {...testimonials} />
        </div>
      </div>
    </FancyContext.Provider>
  );
}
