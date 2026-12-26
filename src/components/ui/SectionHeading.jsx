import DecodeHeading from "./DecodeHeading.jsx";
import SplitHeading from "./SplitHeading.jsx";
import Reveal from "./Reveal.jsx";
import { cn } from "../../lib/cn.js";
import FollowText from "../effects/FollowText.jsx";

export default function SectionHeading({ eyebrow, title, highlight, text, align = "center", dark = false, follow = false, decode = false }) {
  const Title = decode ? DecodeHeading : follow ? FollowText : SplitHeading;
  const centered = align === "center";
  return (
    <div className={cn("mb-12 max-w-3xl", centered && "mx-auto text-center")}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-brand">{eyebrow}</p>
      <Title as="h2" text={title} highlight={highlight} className={cn("text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl", dark && "text-white")} />
      {text && (
        <Reveal delay={0.1}>
          <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", dark ? "text-white/70" : "text-muted")}>{text}</p>
        </Reveal>
      )}
    </div>
  );
}
