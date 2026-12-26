import { useEffect, useRef } from "react";

const GAP = 34;
const ORANGE = [240, 90, 40];
const VIOLET = [142, 92, 220];

/** A still sea of dots on a 2D canvas. */
export default function DotWaves({ className }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const host = canvas.parentElement;
    const mouse = { x: -999, y: -999 };
    let width = 0;
    let height = 0;

    const draw = (time) => {
      const t = time / 1000;
      ctx.clearRect(0, 0, width, height);
      for (let x = 0; x <= width + GAP; x += GAP) {
        const mix = x / width;
        const rgb = ORANGE.map((c, i) => Math.round(c + (VIOLET[i] - c) * mix)).join(",");
        for (let y = 0; y <= height + GAP; y += GAP) {
          const wave = Math.sin(x * 0.008 + y * 0.004 - t * 1.1) + Math.sin(y * 0.011 + t * 0.7);
          const near = Math.max(0, 1 - Math.hypot(x - mouse.x, y - mouse.y) / 170);
          const lift = wave * 7 - near * 14;
          const crest = Math.max(0, wave / 2);
          ctx.fillStyle = `rgba(${rgb},${0.08 + crest * 0.34 + near * 0.6})`;
          ctx.beginPath();
          ctx.arc(x, y + lift, 1 + crest * 1.5 + near * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = host.clientWidth;
      height = host.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(0);
    };
    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(host);
    return () => sizeObserver.disconnect();
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 size-full ${className ?? ""}`} />;
}
