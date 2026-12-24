import CountUpModule from "react-countup";
import { useInView } from "react-intersection-observer";
import { cn } from "../../lib/cn.js";

// react-countup is CommonJS: depending on the bundler the component arrives wrapped in `default`.
const CountUp = CountUpModule.default ?? CountUpModule;

export default function StatGrid({ stats, className, itemClassName }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  return (
    <dl ref={ref} className={cn("grid grid-cols-2 gap-4 lg:grid-cols-4", className)}>
      {stats.map(({ value, suffix, label }) => (
        <div key={label} className={cn("flex flex-col-reverse rounded-3xl p-6 text-center glass", itemClassName)}>
          <dt className="mt-1 text-sm opacity-75">{label}</dt>
          <dd className="font-display text-3xl font-extrabold sm:text-5xl">
            {inView ? <CountUp end={value} duration={2} /> : 0}
            <span className="text-brand">{suffix}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
