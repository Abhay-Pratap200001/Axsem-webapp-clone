import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import { prefersReducedMotion } from "../lib/prefersReducedMotion.js";

const UPPER = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const OTHER = "0123456789<>/\\#%&*+=?";
const random = (set) => set[Math.floor(Math.random() * set.length)];

/** A stand-in for a letter that has not been decoded yet. Punctuation stays put. */
export const code = (char, i) => (/[\p{L}\p{N}]/u.test(char) ? random(i % 3 ? UPPER : OTHER) : char);

/**
 * Drives a left-to-right decode that starts only once the element is on screen.
 * `done` is null while it waits, then the number of letters settled so far.
 */
export function useDecode(length, options) {
  const [done, setDone] = useState(() => (prefersReducedMotion() ? length : null));
  const timer = useRef(0);

  const run = () => {
    if (prefersReducedMotion()) return;
    window.clearTimeout(timer.current);
    const stride = Math.max(0.5, length / 22); // about a second, however long the text
    let settled = 0;
    const step = () => {
      // Not while the logo intro or the page transition is still covering the screen.
      if (!document.querySelector("[data-transition], .li")) {
        setDone(settled);
        if (settled >= length) return;
        settled += stride;
      }
      timer.current = window.setTimeout(step, 45);
    };
    step();
  };

  const { ref } = useInView({ ...options, triggerOnce: true, onChange: (seen) => seen && run() });
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return { ref, done };
}
