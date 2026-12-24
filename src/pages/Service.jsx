import { Navigate, useParams } from "react-router-dom";
import ServiceHero from "../components/sections/service/ServiceHero.jsx";
import Overview from "../components/sections/service/Overview.jsx";
import StatStrip from "../components/sections/service/StatStrip.jsx";
import Offers from "../components/sections/service/Offers.jsx";
import Plans from "../components/sections/service/Plans.jsx";
import Process from "../components/sections/service/Process.jsx";
import TechStack from "../components/sections/service/TechStack.jsx";
import ServiceFaq from "../components/sections/service/ServiceFaq.jsx";
import ServiceCta from "../components/sections/service/ServiceCta.jsx";
import { services } from "../data/services.js";
import "../components/sections/service/service.css";
import Marquee from "../components/ui/Marquee.jsx";

export default function Service() {
  // The URL is read from the route that was matched, so it stays stable during the exit animation.
  const { slug } = useParams();
  const service = services[slug];
  if (!service) return <Navigate to="/" replace />;

  return (
    <div className="sv-page" key={slug}>
      <ServiceHero hero={service.hero} orbit={service.orbit} />
      <div className="sv-body">
        <Overview {...service.overview} />
        <StatStrip stats={service.stats} />
        <div aria-hidden className="-my-4">
          <Marquee items={service.tech.groups.flatMap(([, items]) => items)} className="-rotate-1" itemClassName="border-transparent bg-gradient-to-r from-brand to-[#5a5ab5] px-6 py-3 font-display !text-white" />
        </div>
        <Offers {...service.offers} />
        {service.plans && <Plans {...service.plans} />}
        <Process {...service.process} />
        <TechStack {...service.tech} />
        <ServiceFaq {...service.faq} />
        <ServiceCta {...service.cta} />
      </div>
    </div>
  );
}
