import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import SplitType from "split-type";
import { prefersReducedMotion } from "../../../lib/prefersReducedMotion.js";
import "./hero-title.css";

const { random } = gsap.utils;

/** The banner heading: its letters fly together from all around, then a light runs across the coloured words. */
export default function HeroTitle({ lines, highlight, className }) {
  const ref = useRef(null);
  const label = `${lines.join(" ")} ${highlight}`;

  useLayoutEffect(() => {
    const block = ref.current;
    if (prefersReducedMotion()) return;
    const colour = () => block.querySelector(".text-gradient");
    const split = new SplitType(block, { types: "words,chars" });
    const tween = gsap.fromTo(
      split.chars,
      { opacity: 0, x: () => random(-160, 160), y: () => random(-110, 110), rotationX: () => random(-180, 180), rotationY: () => random(-180, 180), rotationZ: () => random(-60, 60), scale: () => random(0.3, 2), transformPerspective: 700 },
      {
        opacity: 1, x: 0, y: 0, rotationX: 0, rotationY: 0, rotationZ: 0, scale: 1,
        duration: 1.4, delay: 0.15, ease: "expo.out", stagger: { amount: 0.6, from: "random" }, paused: true,
        // Plain text again afterwards, so the colours run smoothly across the whole line.
        onComplete: () => {
          split.revert();
          colour()?.classList.add("ht-shine");
        },
      },
    );
    // Wait until the heading is on screen, so a refresh further down does not waste it.
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      tween.play();
      seen.disconnect();
    });
    seen.observe(block);
    return () => {
      seen.disconnect();
      tween.kill();
      split.revert();
    };
  }, [label]);

  return (
    <h1 className={className} aria-label={label}>
      <span ref={ref} aria-hidden="true" className="block">
        {/* Fixed lines, so the heading breaks the same way while split and after. */}
        {lines.map((line) => <span key={line} className="block whitespace-nowrap">{line}</span>)}
        <span className="text-gradient block w-fit">{highlight}</span>
      </span>
    </h1>
  );
}
