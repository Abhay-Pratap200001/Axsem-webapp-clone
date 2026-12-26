import { later } from "../components/ui/later.jsx";
import { Navigate, useParams } from "react-router-dom";
import ServiceHero from "../components/sections/service/ServiceHero.jsx";
import { services } from "../data/services.js";
import "../components/sections/service/service.css";

// Each of these is loaded and animated only when you scroll to it.
const Overview = later(() => import("../components/sections/service/Overview.jsx"), 700);
const StatStrip = later(() => import("../components/sections/service/StatStrip.jsx"), 200);
const Marquee = later(() => import("../components/ui/Marquee.jsx"), 90);
const Offers = later(() => import("../components/sections/service/Offers.jsx"), 900);
const Plans = later(() => import("../components/sections/service/Plans.jsx"), 800);
const Process = later(() => import("../components/sections/service/Process.jsx"), 700);
const TechStack = later(() => import("../components/sections/service/TechStack.jsx"), 500);
const ServiceFaq = later(() => import("../components/sections/service/ServiceFaq.jsx"), 700);

export default function Service({ page }) {
  // The URL is read from the route that was matched, so it stays stable during the exit animation.
  const params = useParams();
  const slug = page ?? params.slug;
  const service = services[slug];
  if (!service) return <Navigate to="/" replace />;

  return (
    <div className="sv-page" key={slug}>
      <ServiceHero hero={service.hero} orbit={service.orbit} />
      <div className="sv-body">
        <Overview {...service.overview} />
        <StatStrip stats={service.stats} />
        <div aria-hidden className="-my-4">
          <Marquee items={service.tech.groups.flatMap(([, items]) => items)} itemClassName="border-transparent bg-gradient-to-r from-brand to-[#5a5ab5] px-6 py-3 font-display !text-white" />
        </div>
        <Offers {...service.offers} />
        {service.plans && <Plans {...service.plans} />}
        <Process {...service.process} />
        <TechStack {...service.tech} />
        <ServiceFaq {...service.faq} />
      </div>
    </div>
  );
}
