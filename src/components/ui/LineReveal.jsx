import { useLayoutEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import { gsap } from "gsap";
import SplitType from "split-type";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.js";

/** A long paragraph that unfolds line by line once you reach it. */
export default function LineReveal({ text, className, delay = 0 }) {
  const body = useRef(null);
  const still = prefersReducedMotion();
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: "0px 0px -12% 0px" });

  useLayoutEffect(() => {
    if (still || !inView) return undefined;
    // Lines are measured only now, so they match the width the reader actually has.
    const split = new SplitType(body.current, { types: "lines,words" });
    body.current.style.opacity = 1;
    const tween = gsap.from(split.lines, {
      y: 28,
      opacity: 0,
      rotationX: -50,
      transformPerspective: 700,
      transformOrigin: "50% 0%",
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.12,
      delay,
      onComplete: () => split.revert(), // back to ordinary text that re-wraps freely
    });
    return () => {
      tween.kill();
      split.revert();
    };
  }, [inView, still, delay, text]);

  return (
    <p ref={ref} className={className} data-own-reveal>
      <span key={text} ref={body} className="block" style={still ? undefined : { opacity: 0 }}>{text}</span>
    </p>
  );
}
