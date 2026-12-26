import { useEffect, useLayoutEffect, useRef } from "react";
import confetti from "canvas-confetti";
import NumberFlow from "@number-flow/react";
import { useInView } from "react-intersection-observer";
import { gsap } from "gsap";
import { Trophy } from "lucide-react";
import { milestones } from "../../../data/journey.js";
import { cn } from "../../../lib/cn.js";
import LiquidHeart from "../../ui/LiquidHeart.jsx";

// The year counts up to its value when it comes into view.
function Year({ year }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.8 });
  return (
    <p ref={ref} className="font-display text-5xl font-extrabold text-brand">
      <NumberFlow value={inView ? Number(year) : 2000} format={{ useGrouping: false }} transformTiming={{ duration: 1600, easing: "ease-out" }} />
    </p>
  );
}

export default function Timeline() {
  const root = useRef(null);
  const { ref: endRef, inView: finished } = useInView({ triggerOnce: true, threshold: 1 });
  const burst = useRef(false);

  // A small celebration when the reader reaches the end of the story.
  useEffect(() => {
    if (!finished || burst.current) return;
    burst.current = true;
    for (const x of [0.15, 0.85]) confetti({ particleCount: 70, spread: 70, startVelocity: 45, origin: { x, y: 0.85 }, colors: ["#f05a28", "#6b3fa0", "#3d3d9e", "#ffd166"], disableForReducedMotion: true });
  }, [finished]);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo("[data-line]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-track]", start: "top 65%", end: "bottom 65%", scrub: true } });
      gsap.fromTo("[data-comet]", { top: "0%" }, { top: "100%", ease: "none", scrollTrigger: { trigger: "[data-track]", start: "top 65%", end: "bottom 65%", scrub: true } });
      gsap.utils.toArray("[data-item]").forEach((item) => {
        // The big year behind and the picture inside its frame move at their own speeds.
        const drift = { trigger: item, start: "top bottom", end: "bottom top", scrub: true };
        gsap.fromTo(item.querySelector("[data-mark]"), { yPercent: 70 }, { yPercent: -70, ease: "none", scrollTrigger: drift });
        gsap.fromTo(item.querySelector("[data-media] img"), { yPercent: -8, scale: 1.2 }, { yPercent: 8, scale: 1.2, ease: "none", scrollTrigger: { ...drift } });
        const trigger = { trigger: item, start: "top 82%", once: true };
        const fromLeft = item.dataset.side === "left";
        gsap.from(item.querySelector("[data-card]"), { x: fromLeft ? -90 : 90, rotationY: fromLeft ? 75 : -75, scale: 0.75, opacity: 0, transformPerspective: 1100, duration: 1.3, ease: "power3.out", scrollTrigger: trigger });
        gsap.from(item.querySelector("[data-dot]"), { scale: 0, duration: 0.5, ease: "back.out(2)", scrollTrigger: trigger });
        gsap.from(item.querySelector("[data-media]"), { rotationY: fromLeft ? -180 : 180, scale: 0.5, opacity: 0, transformPerspective: 1100, duration: 1.4, ease: "power3.out", scrollTrigger: trigger });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="container-x py-24">
      <ol data-track className="relative space-y-16 lg:space-y-24">
        <span data-comet aria-hidden className="fx-dot !left-[1.375rem] z-10 lg:!left-1/2" />
        <span aria-hidden className="absolute inset-y-0 left-5 w-1 rounded bg-mist lg:left-1/2 lg:-translate-x-1/2" />
        <span aria-hidden data-line className="absolute inset-y-0 left-5 w-1 origin-top rounded bg-gradient-to-b from-brand to-violet lg:left-1/2 lg:-translate-x-1/2" />
        {milestones.map(({ year, date, badge, era, title, text, metric, metricLabel, tags, image }, i) => {
          const left = i % 2 === 0;
          return (
            <li key={year} data-item data-side={left ? "left" : "right"} className="relative grid gap-6 pl-16 lg:grid-cols-2 lg:items-center lg:gap-24 lg:pl-0">
              <span data-mark aria-hidden className={cn("fx-year-mark -top-10 right-0 lg:right-auto", left ? "lg:left-[52%]" : "lg:left-0")}>{year}</span>
              <span data-dot aria-hidden className="fx-node absolute z-20 left-0 top-6 grid size-11 place-items-center rounded-full border-4 border-white bg-ink text-xs font-bold text-white shadow-lg lg:left-[calc(50%-1.375rem)] lg:top-[calc(50%-1.375rem)]">{i + 1}</span>
              <article data-card className={cn("card fx-product relative p-7", !left && "lg:order-2")}>
                <Year year={year} />
                <p className="mt-1 text-xs font-bold uppercase tracking-widest text-muted">{date}</p>
                <p className="mt-5 text-xs font-bold uppercase tracking-widest text-brand">{era}</p>
                <h2 className="mt-1 text-2xl font-bold">{title}</h2>
                <p className="mt-3 leading-relaxed text-muted">{text}</p>
                <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#fff1eb] px-4 py-2 text-sm font-bold text-brand"><Trophy className="size-4" />{metric} {metricLabel}</p>
                <ul className="mt-4 flex flex-wrap gap-2">{tags.map((t) => <li key={t} className="text-xs font-semibold text-violet">#{t}</li>)}</ul>
              </article>
              <figure data-media className="relative">
                <div className="overflow-hidden rounded-3xl shadow-xl">
                  <img src={image} alt={`Illustration: ${title}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </div>
                <figcaption className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-ink">{badge}</figcaption>
              </figure>
            </li>
          );
        })}
      </ol>
      <p ref={endRef} className="mt-16 animate-float text-center text-lg italic text-muted">The story continues…</p>
      <div className="mt-4 text-center"><LiquidHeart id="page:journey" label="our journey" className="lh-inline mx-auto" /></div>
    </section>
  );
}
