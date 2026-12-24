import { lazy, Suspense } from "react";
import confetti from "canvas-confetti";
import { toast } from "sonner";
import Button from "../../ui/Button.jsx";
import PourSection from "../../effects/PourSection.jsx";
import { linkProps } from "../../../data/nav.js";

const OrbitBadge = lazy(() => import("../../effects/OrbitBadge.jsx"));

function celebrate() {
  confetti({ particleCount: 100, spread: 75, origin: { y: 0.75 }, colors: ["#f05a28", "#6b3fa0", "#3d3d9e", "#ffd166"], disableForReducedMotion: true });
  toast.success("Great! Opening the contact page.");
}

export default function ServiceCta({ pill, title, text, button, href, actions = [{ label: button, href }] }) {
  const rings = (
    <Suspense fallback={null}>
      <OrbitBadge className="pointer-events-none absolute -right-10 -top-10 size-48 opacity-40" />
      <OrbitBadge className="pointer-events-none absolute -bottom-12 -left-12 size-52 opacity-30" />
    </Suspense>
  );

  return (
    <section>
      <PourSection decor={rings}>
        {pill && <p className="pg-eyebrow">{pill}</p>}
        <h2 className="pg-title">{title}</h2>
        <p className="pg-text">{text}</p>
        <div className="pg-actions">
          {actions.map((action, i) => <Button key={action.label} {...linkProps(action.href)} onClick={i ? undefined : celebrate} variant={i ? "outline" : "primary"}>{action.label}</Button>)}
        </div>
      </PourSection>
    </section>
  );
}
