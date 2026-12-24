import { lazy, Suspense } from "react";
import confetti from "canvas-confetti";
import { toast } from "sonner";
import Button from "../../ui/Button.jsx";
import PourSection from "../../effects/PourSection.jsx";
import { company } from "../../../data/site.js";
import { linkProps } from "../../../data/nav.js";

const OrbitBadge = lazy(() => import("../../effects/OrbitBadge.jsx"));

function celebrate() {
  confetti({ particleCount: 110, spread: 75, origin: { y: 0.75 }, colors: ["#f05a28", "#6b3fa0", "#3d3d9e", "#ffd166"], disableForReducedMotion: true });
  toast.success("Great! Opening WhatsApp so we can talk about your project.");
}

export default function CtaSection({ title = "Let's turn your vision into reality", text = "Whether you have a rough idea or a detailed spec, we're ready to build something extraordinary together." }) {
  const rings = (
    <Suspense fallback={null}>
      <OrbitBadge className="pointer-events-none absolute -right-10 -top-10 size-52 opacity-60" />
      <OrbitBadge className="pointer-events-none absolute -bottom-12 -left-12 size-56 opacity-50" />
    </Suspense>
  );

  return (
    <section className="container-x py-10">
      <PourSection decor={rings}>
        <p className="pg-eyebrow">Ready to Build?</p>
        <h2 className="pg-title">{title}</h2>
        <p className="pg-text">{text}</p>
        <div className="pg-actions">
          <Button href={company.whatsapp} onClick={celebrate}>Start a Project</Button>
          <Button {...linkProps("/portfolio")} variant="outline">See Our Work</Button>
        </div>
      </PourSection>
    </section>
  );
}
