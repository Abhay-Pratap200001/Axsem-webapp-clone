import CountUpModule from "react-countup";
import { useInView } from "react-intersection-observer";

// react-countup is CommonJS: depending on the bundler the component arrives wrapped in `default`.
const CountUp = CountUpModule.default ?? CountUpModule;

/** A price that counts up the first time it is on screen. */
export default function Rupees({ amount }) {
  const { ref, inView } = useInView({ triggerOnce: true });
  return <span ref={ref}>₹{inView ? <CountUp end={amount} separator="," duration={1.6} /> : "0"}</span>;
}
