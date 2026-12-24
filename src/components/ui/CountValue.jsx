import CountUpModule from "react-countup";

const CountUp = CountUpModule.default ?? CountUpModule;

// "₹2Cr+" counts the 2 and keeps what is around it; a value with no number is shown as it is.
export default function CountValue({ value, run }) {
  const [, prefix, number, suffix] = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/) ?? [];
  if (!number) return value;
  return <>{prefix}{run ? <CountUp end={Number(number)} decimals={number.split(".")[1]?.length ?? 0} duration={2} /> : 0}{suffix}</>;
}
