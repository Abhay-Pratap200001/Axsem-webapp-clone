import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { cn } from "../../../lib/cn.js";

const Glyph = ({ viewBox, path, className }) => (
  <svg viewBox={viewBox} fill="currentColor" className={className} aria-hidden><path d={path} /></svg>
);

/** The logo with six technology dots on turning rings. A dot opens its list of skills. */
export default function ServiceOrbit({ icons }) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const rings = [icons.slice(0, 2), icons.slice(2, 4), icons.slice(4, 6)];

  return (
    <div className={cn("sv-orbit", active && "sv-orbit-paused")}>
      <img src="/brand/logo-192.png" alt="Axsem" className="sv-orbit-logo" />
      <span className="sv-ring-inner" aria-hidden />
      {rings.map((pair, r) => (
        <div key={r} className={`sv-ring sv-ring-${r + 1}`}>
          {pair.map((icon, side) => (
            <span key={icon.name} className={cn("sv-dot-slot", side ? "sv-dot-r" : "sv-dot-l")}>
              <button type="button" className="sv-dot" style={{ "--tech": icon.colour }} onClick={() => setActive(icon)} aria-label={`${icon.tech}, ${icon.name}`}>
                <Glyph {...icon} className="size-5" />
                <span className="sv-tip" aria-hidden>{icon.tech}</span>
              </button>
            </span>
          ))}
        </div>
      ))}
      <AnimatePresence>
        {active && (
          <motion.div className="sv-orbit-panel" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} role="dialog" aria-label={active.name}>
            <button type="button" autoFocus onClick={() => setActive(null)} aria-label="Close" className="sv-orbit-close"><X className="size-4" /></button>
            <span style={{ color: active.colour }}><Glyph {...active} className="size-8" /></span>
            <p className="sv-orbit-tech">{active.tech}</p>
            <p className="sv-orbit-title">{active.name}</p>
            <ul>{active.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
