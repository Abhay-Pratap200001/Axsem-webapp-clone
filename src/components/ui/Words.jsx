import { useContext } from "react";
import { useInView } from "react-intersection-observer";
import { FancyContext } from "../../lib/fancy.js";
import { cn } from "../../lib/cn.js";

/** Text that arrives word by word (or letter by letter) on pages that ask for it. */
export default function Words({ text, letters }) {
  const fancy = useContext(FancyContext);
  const { ref, inView } = useInView({ triggerOnce: true, skip: !fancy });
  if (!fancy) return text;

  const all = text.split(" ");
  // Letters are numbered across the whole text, so they arrive in one wave.
  const before = (w) => all.slice(0, w).join("").length;
  const words = all.map((word, w) => (
    <span key={w}>
      {w > 0 && " "}
      <span className="wd-word">
        {letters ? Array.from(word, (letter, i) => <span key={i} className="wd wd-letter" style={{ "--i": before(w) + i }}>{letter}</span>) : <span className="wd" style={{ "--i": w }}>{word}</span>}
      </span>
    </span>
  ));

  return (
    <span ref={ref} className={cn("wds", `wds-${fancy.text}`, inView && "wds-in")}>
      {letters ? <><span className="sr-only">{text}</span><span aria-hidden>{words}</span></> : words}
    </span>
  );
}
