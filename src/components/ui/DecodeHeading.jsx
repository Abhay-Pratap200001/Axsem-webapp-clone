import { code, useDecode } from "../../hooks/useDecode.js";

const words = (text) => (text ? text.split(" ") : []);

/** Heading that decodes itself from scrambled code once you reach it. */
function Decoding({ parts, label, className }) {
  const length = [...label].length;
  const { ref, done } = useDecode(length, { threshold: 0.6, rootMargin: "0px 0px -8% 0px" });
  const finished = done !== null && done >= length;
  // Where each part starts, counted in letters from the start of the heading.
  const starts = parts.map((_, p) => parts.slice(0, p).reduce((sum, part) => sum + [...part.text].length + 1, 0));

  // Every letter keeps its own space, so nothing moves or re-wraps while it decodes.
  const letters = (word, key, start) => {
    const chars = [...word].map((char, n) => {
      const i = start + n;
      const settled = done !== null && i < done;
      return (
        <span key={i} className="relative inline-block">
          <span className="char" style={settled ? undefined : { visibility: "hidden" }}>{char}</span>
          {!settled && <span className="char absolute -inset-x-2 top-0 text-center">{code(char, i)}</span>}
        </span>
      );
    });
    return <span key={key}><span className="inline-block whitespace-nowrap">{chars}</span> </span>;
  };

  return (
    <h2 className={className} aria-label={label}>
      {/* Invisible until reached, so nothing plays or flashes before then. */}
      <span ref={ref} aria-hidden="true" className="block" style={done === null ? { opacity: 0 } : undefined}>
        {parts.map(({ text, gradient }, p) => (
          <span key={p} className={gradient ? "text-gradient" : undefined}>
            {finished ? `${text} ` : words(text).map((word, w, all) => letters(word, w, starts[p] + all.slice(0, w).join(" ").length + (w ? 1 : 0)))}
          </span>
        ))}
      </span>
    </h2>
  );
}

/** A section heading that decodes itself. Used in a few places only. */
export default function DecodeHeading({ text, highlight, className }) {
  const parts = [{ text }, { text: highlight, gradient: true }].filter((part) => part.text);
  const label = parts.map((part) => part.text).join(" ");
  return <Decoding key={label} parts={parts} label={label} className={className} />;
}
