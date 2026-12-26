import { Navigate, useParams } from "react-router-dom";
import ServiceHero from "../components/sections/service/ServiceHero.jsx";
import { later } from "../components/ui/later.jsx";
import { packages } from "../data/packages.js";
import { orbitIcons } from "../data/orbitIcons.js";
import Service from "./Service.jsx";
import "../components/sections/service/service.css";
import "../components/sections/package/packages.css";

// Each of these is loaded and animated only when you scroll to it.
const Included = later(() => import("../components/sections/package/Included.jsx"), 1200);
const PlanCards = later(() => import("../components/sections/package/PlanCards.jsx"), 700);
const Checklists = later(() => import("../components/sections/package/Checklists.jsx"), 500);

export default function Package() {
  const slug = useParams()["*"];
  // The live "Graphic Design" package page is the Graphic Designing service page.
  if (slug === "graphic-design") return <Service page="graphic-design" />;
  const pack = packages[slug];
  if (!pack) return <Navigate to="/" replace />;

  const { plans, features, checklists, excluded, upsell, price, listLabel } = pack;

  return (
    <div className="sv-page pk-page" key={slug}>
      <ServiceHero hero={{ ...pack.hero, section: "Packages" }} orbit={orbitIcons} />
      <div className="sv-body">
        {plans && <PlanCards {...plans} />}
        {/* With three plans and no recommended card, the lists sit side by side. */}
        {plans && !price ? (
          <><Included features={features} /><Checklists lists={checklists} /></>
        ) : (
          <Included features={features} checklists={checklists} excluded={excluded} upsell={upsell} price={price} listLabel={listLabel} />
        )}
      </div>
    </div>
  );
}
