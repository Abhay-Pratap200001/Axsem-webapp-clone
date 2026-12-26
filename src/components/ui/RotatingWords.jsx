import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useInView } from "react-intersection-observer";

const TYPE = 75; // per letter typed
const ERASE = 35; // per letter removed
const HOLD = 1600; // a finished phrase stays this long

/** Types each phrase letter by letter, erases it, and moves to the next, for ever. */
export default function RotatingWords({ words, className }) {
  const reduced = useReducedMotion();
  const { ref, inView } = useInView();
  const [{ index, count, erasing }, setTyping] = useState({ index: 0, count: 0, erasing: false });
  const word = words[index];
  const full = !erasing && count >= word.length;

  useEffect(() => {
    if (reduced || !inView) return undefined;
    const timer = setTimeout(() => {
      setTyping((t) => {
        if (full) return { ...t, erasing: true };
        if (!t.erasing) return { ...t, count: t.count + 1 };
        if (t.count > 0) return { ...t, count: t.count - 1 };
        return { index: (t.index + 1) % words.length, count: 0, erasing: false };
      });
    }, full ? HOLD : erasing ? ERASE : TYPE);
    return () => clearTimeout(timer);
  }, [reduced, inView, count, erasing, full, words.length]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{words.join(", ")}</span>
      {/* A block of fixed height: as an inline one, its height changed when the text was empty. */}
      <span aria-hidden className="flex h-[1.5em] items-center whitespace-pre">
        <span className="rw-text">{reduced ? word : word.slice(0, count)}</span>
        {!reduced && <span className="ml-0.5 h-[1em] w-[3px] animate-pulse rounded-full bg-current" />}
      </span>
    </span>
  );
}
