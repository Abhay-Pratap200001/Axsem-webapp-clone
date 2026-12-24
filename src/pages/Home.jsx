import Hero from "../components/sections/home/Hero.jsx";
import Intro from "../components/sections/home/Intro.jsx";
import Services from "../components/sections/home/Services.jsx";
import Expertise from "../components/sections/home/Expertise.jsx";
import Products from "../components/sections/home/Products.jsx";
import Pricing from "../components/sections/home/Pricing.jsx";
import TeamPreview from "../components/sections/home/TeamPreview.jsx";
import Projects from "../components/sections/home/Projects.jsx";
import Clients from "../components/sections/home/Clients.jsx";
import Faq from "../components/sections/home/Faq.jsx";
import WhyUs from "../components/sections/home/WhyUs.jsx";
import Journal from "../components/sections/home/Journal.jsx";
import Values from "../components/sections/shared/Values.jsx";
import CtaSection from "../components/sections/shared/CtaSection.jsx";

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
