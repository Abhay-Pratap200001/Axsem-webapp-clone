import { useInView } from "react-intersection-observer";
import { cn } from "../../lib/cn.js";

export default function RevealImage({ src, alt, className, imgClassName, eager = false, curtain = false }) {
  // The wrapper is observed, not the clipped child, so it can always intersect.
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <div ref={ref} className={cn("relative overflow-hidden rounded-3xl", className)}>
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={cn(
          "size-full object-cover ease-out",
          curtain ? "transition-[clip-path,scale,filter] delay-300 duration-[1400ms]" : "transition-[clip-path,scale] duration-1000",
          curtain && (inView ? "scale-100 blur-0 [clip-path:circle(150%_at_50%_50%)]" : "scale-150 blur-md [clip-path:circle(0%_at_50%_50%)]"),
          !curtain && (inView ? "scale-100 [clip-path:inset(0)]" : "scale-110 [clip-path:inset(0_0_100%_0)]"),
          imgClassName,
        )}
      />
      {curtain && ["from-brand to-ember", "from-violet to-indigo-brand"].map((tone, i) => (
        <span key={tone} aria-hidden className={cn("pointer-events-none absolute inset-0 bg-gradient-to-br transition-transform duration-[900ms] ease-in-out", tone, inView && (i ? "translate-x-[101%]" : "-translate-x-[101%]"), i ? "[clip-path:polygon(50%_0,100%_0,100%_100%,50%_100%)]" : "[clip-path:polygon(0_0,50%_0,50%_100%,0_100%)]")} />
      ))}
      {curtain && inView && <span aria-hidden className="fx-glint" />}
    </div>
  );
}
