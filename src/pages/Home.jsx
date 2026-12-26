import { later } from "../components/ui/later.jsx";
import Hero from "../components/sections/home/Hero.jsx";

// Each of these is loaded and animated only when you scroll to it.
const Intro = later(() => import("../components/sections/home/Intro.jsx"), 1700);
const Values = later(() => import("../components/sections/shared/Values.jsx"), 600);
const CtaSection = later(() => import("../components/sections/shared/CtaSection.jsx"), 900);
const Services = later(() => import("../components/sections/home/Services.jsx"), 1100);
const Expertise = later(() => import("../components/sections/home/Expertise.jsx"), 1200);
const Products = later(() => import("../components/sections/home/Products.jsx"), 1100);
const Pricing = later(() => import("../components/sections/home/Pricing.jsx"), 1100);
const TeamPreview = later(() => import("../components/sections/home/TeamPreview.jsx"), 500);
const Projects = later(() => import("../components/sections/home/Projects.jsx"), 900);
const Clients = later(() => import("../components/sections/home/Clients.jsx"), 700);
const Faq = later(() => import("../components/sections/home/Faq.jsx"), 800);
const WhyUs = later(() => import("../components/sections/home/WhyUs.jsx"), 700);
const Journal = later(() => import("../components/sections/home/Journal.jsx"), 700);

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Values />
      <CtaSection title="Let's Turn Your Vision Into Reality" text="Whether you have a rough idea or a detailed spec — we're ready to build something extraordinary together." />
      <Services />
      <Expertise />
      <Products />
      <Pricing />
      <TeamPreview />
      <Projects />
      <Clients />
      <Faq />
      <WhyUs />
      <Journal />
    </>
  );
}
