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
const ProjectGrid = later(() => import("../components/sections/portfolio/ProjectGrid.jsx"), 1500);
const HeartBanner = later(() => import("../components/ui/HeartBanner.jsx"), 300);

const style = { card: "stand", text: "rise" };

export default function Portfolio() {
  const { hero, stats, ...grid } = data.projects;
  delete grid.cta; // the closing card is on Home only
  return (
    <FancyContext.Provider value={style}>
      <div className="sv-page pd-page">
        <ServiceHero hero={hero} orbit={orbitIcons} />
        <div className="sv-body">
          <StatStrip stats={stats} />
          <ProjectGrid {...grid} />
          <HeartBanner id="page:portfolio" title="Love our work?" text="Tap the heart to fill it up." />
        </div>
      </div>
    </FancyContext.Provider>
  );
}
