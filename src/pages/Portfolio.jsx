import ServiceHero from "../components/sections/service/ServiceHero.jsx";
import StatStrip from "../components/sections/service/StatStrip.jsx";
import ServiceCta from "../components/sections/service/ServiceCta.jsx";
import ProjectGrid from "../components/sections/portfolio/ProjectGrid.jsx";
import data from "../data/portfolio.json";
import { orbitIcons } from "../data/orbitIcons.js";
import { FancyContext } from "../lib/fancy.js";
import "../components/sections/service/service.css";
import "../components/sections/product/product.css";
import "../components/sections/portfolio/portfolio.css";

const style = { card: "stand", text: "rise" };

export default function Portfolio() {
  const { hero, stats, cta, ...grid } = data.projects;
  return (
    <FancyContext.Provider value={style}>
      <div className="sv-page pd-page">
        <ServiceHero hero={hero} orbit={orbitIcons} />
        <div className="sv-body">
          <StatStrip stats={stats} />
          <ProjectGrid {...grid} />
          <ServiceCta {...cta} />
        </div>
      </div>
    </FancyContext.Provider>
  );
}
