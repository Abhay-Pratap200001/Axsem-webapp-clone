import { later } from "../components/ui/later.jsx";
import { Navigate, useParams } from "react-router-dom";
import ServiceHero from "../components/sections/service/ServiceHero.jsx";
import ModuleWindow from "../components/sections/product/ModuleWindow.jsx";
import DashMock from "../components/sections/product/DashMock.jsx";
import { products } from "../data/products.js";
import { FancyContext } from "../lib/fancy.js";
import "../components/sections/service/service.css";
import "../components/sections/product/product.css";

// Each of these is loaded and animated only when you scroll to it.
const StatStrip = later(() => import("../components/sections/service/StatStrip.jsx"), 200);
const Overview = later(() => import("../components/sections/service/Overview.jsx"), 700);
const Compare = later(() => import("../components/sections/product/Compare.jsx"), 600);
const Marquee = later(() => import("../components/ui/Marquee.jsx"), 90);
const Offers = later(() => import("../components/sections/service/Offers.jsx"), 900);
const Process = later(() => import("../components/sections/service/Process.jsx"), 700);
const TechStack = later(() => import("../components/sections/service/TechStack.jsx"), 500);
const ServiceFaq = later(() => import("../components/sections/service/ServiceFaq.jsx"), 700);
const Pricing = later(() => import("../components/sections/product/Pricing.jsx"), 900);

// How cards enter and text arrives, different from page to page.
const styles = {
  crm: { card: "swing", text: "blur" },
  lms: { card: "turn", text: "rise" },
  ecommerce: { card: "drop", text: "pop" },
  "real-estate": { card: "stand", text: "rise" },
  "hr-payroll": { card: "zoom", text: "drop" },
  "school-management": { card: "spin", text: "pop" },
  "tour-booking": { card: "fly", text: "blur" },
  "ai-solutions": { card: "focus", text: "blur" },
  "ngo-management": { card: "iris", text: "rise" },
  offline: { card: "unfold", text: "drop" },
  attendance: { card: "scan", text: "pop" },
};

export default function Product() {
  const { slug } = useParams();
  const product = products[slug];
  if (!product) return <Navigate to="/" replace />;

  const { mock, ...overview } = product.overview;
  const visual = mock ? <DashMock {...mock} /> : <ModuleWindow title={product.hero.crumb} items={product.offers.cards} />;

  // Same section order as the live product pages.
  return (
    <FancyContext.Provider value={styles[slug]}>
      <div className="sv-page pd-page" key={slug}>
        <ServiceHero hero={product.hero} orbit={product.orbit} />
        <div className="sv-body">
          <StatStrip stats={product.stats} />
          <Overview {...overview} visual={visual} />
          {product.highlights && <Offers {...product.highlights} compact />}
          {product.compare && <Compare {...product.compare} />}
          {product.scenarios && <Offers {...product.scenarios} compact />}
          <div aria-hidden className="-my-4">
            <Marquee items={product.offers.cards.map((card) => card.title)} itemClassName="border-transparent bg-gradient-to-r from-brand to-[#5a5ab5] px-6 py-3 font-display !text-white" />
          </div>
          <Offers {...product.offers} />
          <Process {...product.process} />
          <TechStack {...product.tech} />
          <ServiceFaq {...product.faq} />
          {product.pricing && <Pricing {...product.pricing} />}
        </div>
      </div>
    </FancyContext.Provider>
  );
}
