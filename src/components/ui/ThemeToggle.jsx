import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.js";
import pourTheme from "../../lib/liquidReveal.js";
import { Moon, Sun } from "./SkyIcons.jsx";
import "./theme-toggle.css";

const root = document.documentElement;

// The starting theme is set by the script in index.html, before the page is drawn.
export default function ThemeToggle() {
  const [dark, setDark] = useState(() => root.classList.contains("dark"));
  // Counts half turns, so the sky always rolls the same way: one sets while the other rises.
  const [turns, setTurns] = useState(() => (root.classList.contains("dark") ? 1 : 0));

  const button = useRef(null);

  // While the colour pours, the browser hands every click to the page itself. Pass the ones on the button back to it.
  useEffect(() => {
    const passOn = (event) => {
      if (event.target !== root || !button.current) return;
      const box = button.current.getBoundingClientRect();
      if (event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom) button.current.click();
    };
    document.addEventListener("click", passOn);
    return () => document.removeEventListener("click", passOn);
  }, []);

  const toggle = (event) => {
    const next = !dark;
    const apply = () => {
      flushSync(() => {
        setDark(next);
        setTurns((n) => n + 1);
      });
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
    <button ref={button} type="button" onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} title={dark ? "Light mode" : "Dark mode"} className={`theme-toggle ${dark ? "tt-day" : "tt-night"} relative size-11 shrink-0 cursor-pointer overflow-hidden rounded-full`}>
      {/* The sun offers the light theme, the moon the dark one. */}
      <span aria-hidden className="tt-wheel" style={{ transform: `rotate(${turns * 180}deg)` }}>
        <span className="tt-body tt-moon"><Moon /></span>
        <span className="tt-body tt-sun"><Sun /></span>
      </span>
    </button>
  );
}
