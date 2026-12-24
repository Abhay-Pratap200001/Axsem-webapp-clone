import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

// Both values must stay referentially stable.
const init = async (engine) => loadSlim(engine);
const options = {
  fullScreen: { enable: false },
  fpsLimit: 40,
  particles: {
    number: { value: 45 },
    color: { value: ["#ff7a45", "#9b5de5", "#ffffff"] },
    links: { enable: true, color: "#8f86d8", distance: 130, opacity: 0.22 },
    move: { enable: true, speed: 0.5 },
    opacity: { value: 0.5 },
    size: { value: { min: 1, max: 2.5 } },
  },
  // Listen on the window: the canvas sits behind the header content.
  interactivity: {
    detectsOn: "window",
    events: { onHover: { enable: true, mode: "grab" } },
    modes: { grab: { distance: 190, links: { opacity: 0.7 } } },
  },
  detectRetina: false,
};

export default function ParticleField() {
  return (
    <ParticlesProvider init={init}>
      <Particles id="hero-particles" options={options} className="pointer-events-none absolute inset-0" />
    </ParticlesProvider>
  );
}
