import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import SplitType from "split-type";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.js";
import { cn } from "../../lib/cn.js";

/** Heading whose words (or letters) rise in when it scrolls into view. */
export default function SplitHeading({ as: Tag = "h2", text, highlight, after, by = "words", className }) {
  const ref = useRef(null);
  const label = [text, highlight, after].filter(Boolean).join(" ");

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const split = new SplitType(ref.current, { types: "words,chars" });
    const flip = by === "flip";
    const tween = gsap.from(by === "words" ? split.words : split.chars, {
      yPercent: flip ? 110 : 60,
      opacity: 0,
      ...(flip && { rotationX: -110, scale: 0.5, transformPerspective: 600, transformOrigin: "50% 100%", clearProps: "transform,opacity,transformOrigin" }),
      duration: flip ? 1.1 : 0.7,
      ease: flip ? "back.out(2)" : "power3.out",
      stagger: flip ? { amount: 0.7 } : by === "chars" ? 0.018 : 0.06,
      scrollTrigger: { trigger: ref.current, start: "top 92%", once: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      split.revert();
    };
  }, [label, by]);

  return (
    <Tag className={className} aria-label={label}>
      <span ref={ref} key={label} aria-hidden="true" className="block">
        {text} {highlight && <span className={cn("text-gradient")}>{highlight}</span>} {after}
      </span>
    </Tag>
  );
}
