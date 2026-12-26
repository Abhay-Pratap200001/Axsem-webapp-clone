import SectionHeading from "../../ui/SectionHeading.jsx";
import RevealImage from "../../ui/RevealImage.jsx";
import Reveal from "../../ui/Reveal.jsx";
import Button from "../../ui/Button.jsx";
import TiltCard from "../../ui/TiltCard.jsx";
import AvatarFan from "../../ui/AvatarFan.jsx";
import founder from "../../../assets/images/founder-suraj-kumar.webp";
import { members } from "../../../data/team.js";
import { company } from "../../../data/site.js";

export default function TeamPreview() {
  return (
    <section className="bg-mist py-24">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div className="relative mx-auto w-full max-w-md">
          <span aria-hidden className="fx-halo" />
          <TiltCard max={8}>
            <RevealImage src={founder} alt={`${company.founder}, Founder and CEO of Axsem Softwares`} curtain className="aspect-[4/5] w-full shadow-2xl" imgClassName="object-[50%_30%]" />
          </TiltCard>
        </div>
        <div>
          <SectionHeading align="left" eyebrow="Our team" title="Meet the People" highlight="Behind Axsem" text="A team of senior engineers and designers building scalable, secure, enterprise-grade software products." />
          <Reveal>
            <AvatarFan people={members} label="Team" />
            <Button to="/about/team">Know More About Our Team</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
