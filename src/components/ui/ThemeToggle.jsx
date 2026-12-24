import { useState } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.js";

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

    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() => {
      root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] }, { duration: 650, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" });
    }, () => {});
  };

  const Icon = dark ? Sun : Moon;
  return (
    <button type="button" onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} title={dark ? "Light mode" : "Dark mode"} className="grid size-11 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full border border-brand/40 text-brand transition hover:scale-110 hover:bg-brand hover:text-white">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={dark ? "sun" : "moon"} initial={{ rotate: -90, scale: 0, y: 16 }} animate={{ rotate: 0, scale: 1, y: 0 }} exit={{ rotate: 90, scale: 0, y: -16 }} transition={{ duration: 0.2 }}>
          <Icon className="size-5" />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
