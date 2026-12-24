import { cn } from "../../lib/cn.js";

/** Infinite CSS slider. The second copy is decorative and only makes the loop seamless. */
export default function Marquee({ items, className, itemClassName, reverse = false }) {
  return (
    <div className={cn("overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]", className)}>
      <div className={cn("flex w-max animate-marquee hover:[animation-play-state:paused]", reverse && "[animation-direction:reverse]")}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
            {[...items, ...items].map((item, i) => (
              <li key={i} aria-hidden={i >= items.length} className={cn("mx-3 whitespace-nowrap rounded-full border border-ink/10 bg-white px-6 py-3 font-display text-sm font-semibold text-ink", itemClassName)}>
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
