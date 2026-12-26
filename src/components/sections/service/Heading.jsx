import SvgIcon from "../../ui/SvgIcon.jsx";
import SplitHeading from "../../ui/SplitHeading.jsx";
import Reveal from "../../ui/Reveal.jsx";
import { cn } from "../../../lib/cn.js";
import Words from "../../ui/Words.jsx";
import FollowText from "../../effects/FollowText.jsx";

export default function Heading({ icon, pill, title, highlight, text, center, follow = false }) {
  const Title = follow ? FollowText : SplitHeading;
  return (
    <div className={cn("sv-head", center && "sv-head-center")}>
      <Reveal y={12}><span className="sv-pill">{icon && <SvgIcon icon={icon} className="size-3.5" />}{pill}</span></Reveal>
      <Title as="h2" text={title} highlight={highlight} className="sv-h2" />
      {text && <Reveal delay={0.15} y={14}><p className="sv-sub"><Words text={text} /></p></Reveal>}
    </div>
  );
}
