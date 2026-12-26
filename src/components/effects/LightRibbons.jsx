import "./light-ribbons.css";

// One wave repeats every 720 units, so sliding by half the drawing (1440) loops without a jump.
const wave = (y, height) => `M0 ${y} q180 ${-height} 360 0` + " t360 0".repeat(7);

const RIBBONS = [
  { y: 560, height: 150, width: 2.5, colour: "#f05a28" },
  { y: 590, height: 120, width: 1.5, colour: "#f05a28" },
  { y: 660, height: -130, width: 2.5, colour: "#6b3fa0" },
  { y: 690, height: -100, width: 1.5, colour: "#6b3fa0" },
  { y: 760, height: 90, width: 2, colour: "#3d7be0" },
];

/** The light theme's background: slow colour ribbons and soft bubbles. Only transforms move, so it stays cheap. */
export default function LightRibbons() {
  return (
    <div aria-hidden className="lr">
      {[0, 1].map((layer) => (
        <svg key={layer} className={`lr-waves lr-waves-${layer}`} viewBox="0 0 2880 900" preserveAspectRatio="none" fill="none">
          {RIBBONS.filter((_, i) => i % 2 === layer).map(({ y, height, width, colour }) => (
            <g key={y}>
              <path d={`${wave(y, height)} V900 H0 Z`} fill={colour} fillOpacity="0.045" />
              <path d={wave(y, height)} stroke={colour} strokeOpacity="0.28" strokeWidth={width} vectorEffect="non-scaling-stroke" />
            </g>
          ))}
        </svg>
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className="lr-bubble" />)}
    </div>
  );
}
