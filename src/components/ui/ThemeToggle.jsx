import { useState } from "react";
import { flushSync } from "react-dom";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.js";
import pourTheme from "../../lib/liquidReveal.js";
import "./theme-toggle.css";

const root = document.documentElement;

// The starting theme is set by the script in index.html, before the page is drawn.
export default function ThemeToggle() {
  const [dark, setDark] = useState(() => root.classList.contains("dark"));

  const toggle = (event) => {
    const next = !dark;
    const apply = () => {
      flushSync(() => setDark(next));
      root.classList.toggle("dark", next);
      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch {
        // Private browsing can block storage; the switch still works for this visit.
      }
    };
    if (!document.startViewTransition || prefersReducedMotion()) return apply();

    // The new theme pours out of the button like water.
    const box = event.currentTarget.getBoundingClientRect();
    pourTheme(apply, box.left + box.width / 2, box.top + box.height / 2);
  };

  return (
    <button type="button" onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} title={dark ? "Light mode" : "Dark mode"} className={`theme-toggle ${dark ? "tt-sun" : "tt-moon"} grid size-11 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full border border-brand/40 text-brand transition hover:scale-110 hover:bg-brand hover:text-white`}>
      <svg aria-hidden viewBox="0 0 24 24" className="size-5 overflow-visible" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <g className="tt-icon">
          <mask id="tt-crescent" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" stroke="none">
            <rect x="-12" y="-12" width="48" height="48" fill="white" />
            <circle className="tt-bite" cx="17" cy="7" r="7" fill="black" />
          </mask>
          {/* The mask sits on a wrapper so the bite is not enlarged along with the core. */}
          <g mask="url(#tt-crescent)">
            <circle className="tt-core" cx="12" cy="12" r="5" fill="currentColor" stroke="none" />
          </g>
          <path className="tt-rays" d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </g>
      </svg>
    </button>
  );
}
