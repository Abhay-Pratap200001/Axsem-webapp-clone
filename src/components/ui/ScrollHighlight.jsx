import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import SplitType from "split-type";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.js";

/** A sentence whose words light up one by one as the page scrolls. */
export default function ScrollHighlight({ text, className }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const split = new SplitType(ref.current, { types: "words" });
    const tween = gsap.fromTo(split.words, { opacity: 0.18 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: ref.current, start: "top 88%", end: "top 45%", scrub: true } });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      split.revert();
    };
  }, [text]);

  return (
    <p className={className} aria-label={text}>
      <span ref={ref} aria-hidden="true" className="block">{text}</span>
    </p>
  );
}
