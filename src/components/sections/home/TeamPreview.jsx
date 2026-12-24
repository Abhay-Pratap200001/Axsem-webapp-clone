import { motion } from "motion/react";
import SectionHeading from "../../ui/SectionHeading.jsx";
import RevealImage from "../../ui/RevealImage.jsx";
import Reveal from "../../ui/Reveal.jsx";
import Button from "../../ui/Button.jsx";
import TiltCard from "../../ui/TiltCard.jsx";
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
            <ul className="mb-8 flex -space-x-4" aria-label="Team">
              {members.map((m, i) => (
                <motion.li key={m.id} initial={{ opacity: 0, scale: 0, rotate: -180 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} whileHover={{ y: -10, scale: 1.15, zIndex: 10 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 220, damping: 14, delay: i * 0.1 }} className="relative">
                  <img src={m.image} alt="" loading="lazy" className="size-16 rounded-full border-4 border-white object-cover object-top" />
                </motion.li>
              ))}
            </ul>
            <Button to="/about/team">Know More About Our Team</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
