import { lazy, Suspense, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let timer = 0;

/** Once new sections have settled, lets the scroll animations measure the page again. */
// oxlint-disable-next-line react/only-export-components
function Settled() {
  useEffect(() => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
  }, []);
  return null;
}

/**
 * A section that does not exist until the visitor is about to see it: its code is
 * fetched and its animations are created only then. `height` holds its place.
 */
export function later(load, height = 600) {
  const Section = lazy(load);
  const space = <div aria-hidden style={{ minHeight: height }} />;

  return function Later(props) {
    const { ref, inView } = useInView({ triggerOnce: true, rootMargin: "120px 0px" });
    if (!inView) return <div ref={ref} aria-hidden style={{ minHeight: height }} />;
    return (
      <Suspense fallback={space}>
        <Section {...props} />
        <Settled />
      </Suspense>
    );
  };
}
