import { later } from "../components/ui/later.jsx";
import { lazy, Suspense, useState } from "react";
import { useInView } from "react-intersection-observer";
import SplitHeading from "../components/ui/SplitHeading.jsx";
import PageHero from "../components/sections/shared/PageHero.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import Button from "../components/ui/Button.jsx";
import { linkProps } from "../data/nav.js";

// Each of these is loaded and animated only when you scroll to it.
const TeamGrid = later(() => import("../components/sections/team/TeamGrid.jsx"), 1200);

const MeshBackdrop = lazy(() => import("../components/effects/MeshBackdrop.jsx"));

export default function Team() {
  const [webgl] = useState(() => Boolean(document.createElement("canvas").getContext("webgl2")));
  const { ref, inView } = useInView({ rootMargin: "150px" });

  return (
    <>
      <PageHero pattern="team" crumb="Team" eyebrow="Meet Our Team" title="The Minds Behind" highlight="Axsem Softwares" text="Engineers, designers, strategists, and problem-solvers building powerful digital experiences." chip="15+ Team Members" />
      <TeamGrid />
      <section className="bg-mist pb-20">
        <Reveal className="container-x max-w-6xl">
          <div ref={ref} className="fx-cta">
            {webgl && inView && <Suspense fallback={null}><MeshBackdrop /></Suspense>}
            {Array.from({ length: 12 }, (_, i) => <span key={i} aria-hidden className="fx-spark" style={{ left: `${(i * 37 + 5) % 100}%`, animationDelay: `${i * -0.7}s`, animationDuration: `${6 + (i % 5)}s` }} />)}
            <div className="relative">
            <SplitHeading text="Want to Join Our Team?" by="chars" className="text-3xl font-extrabold drop-shadow-lg" />
            <p className="mx-auto mt-3 max-w-xl text-white/85">We&apos;re always looking for talented individuals. Check out our open positions and become part of something great.</p>
            <Button {...linkProps("/about/careers")} className="fx-shine mt-7">View Careers</Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
