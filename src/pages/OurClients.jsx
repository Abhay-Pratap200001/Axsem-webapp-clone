import ServiceHero from "../components/sections/service/ServiceHero.jsx";
import StatStrip from "../components/sections/service/StatStrip.jsx";
import ServiceCta from "../components/sections/service/ServiceCta.jsx";
import ClientWall from "../components/sections/portfolio/ClientWall.jsx";
import Industries from "../components/sections/portfolio/Industries.jsx";
import Testimonials from "../components/sections/portfolio/Testimonials.jsx";
import Marquee from "../components/ui/Marquee.jsx";
import data from "../data/portfolio.json";
import { orbitIcons } from "../data/orbitIcons.js";
import { FancyContext } from "../lib/fancy.js";
import "../components/sections/service/service.css";
import "../components/sections/product/product.css";
import "../components/sections/portfolio/portfolio.css";

const style = { card: "turn", text: "pop" };

export default function OurClients() {
  const { hero, stats, portfolio, industries, testimonials, cta } = data.clients;
  return (
    <FancyContext.Provider value={style}>
      <div className="sv-page pd-page">
        <ServiceHero hero={hero} orbit={orbitIcons} />
        <div className="sv-body">
          <StatStrip stats={stats} />
          <ClientWall {...portfolio} />
          <div aria-hidden className="-my-4">
            <Marquee items={portfolio.cards.map((card) => card.name)} className="-rotate-1" itemClassName="border-transparent bg-gradient-to-r from-brand to-[#5a5ab5] px-6 py-3 font-display !text-white" />
          </div>
          <Industries {...industries} />
          <Testimonials {...testimonials} />
          <ServiceCta {...cta} />
        </div>
      </div>
    </FancyContext.Provider>
  );
}
