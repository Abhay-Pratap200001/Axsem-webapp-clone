import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import TiltCard from "../../ui/TiltCard.jsx";
import { SITE } from "../../../data/nav.js";
import LiquidHeart from "../../ui/LiquidHeart.jsx";

/** One article. Demo posts open here; the live site's own articles open there. */
export default function BlogCard({ post }) {
  const { title, excerpt, date, minutes, image, category, author, demo, slug, path } = post;
  const Tag = demo ? Link : "a";
  const target = demo ? { to: `/blogs/${slug}` } : { href: SITE + path, target: "_blank", rel: "noreferrer" };

  return (
    <TiltCard max={6}>
      <div className="relative h-full">
      <Tag {...target} className="bl-card fx-edge">
        <span className="bl-image">
          <img src={image} alt="" loading="lazy" />
          <span className="bl-category">{category}</span>
          {demo && <span className="bl-demo">Demo</span>}
        </span>
        <span className="bl-body">
          <span className="bl-meta"><span><Calendar className="size-3.5" aria-hidden />{date}</span><span><Clock className="size-3.5" aria-hidden />{minutes} min read</span></span>
          <span className="bl-title">{title}</span>
          <span className="bl-excerpt">{excerpt}</span>
          <span className="bl-footer">
            <span className="bl-author"><i>{author[0]}</i>{author}</span>
            <span className="bl-more">Read More<ArrowRight className="size-4" aria-hidden /></span>
          </span>
        </span>
      </Tag>
      <LiquidHeart id={`blog:${title}`} label={title} className="top-[128px] right-3" />
      </div>
    </TiltCard>
  );
}
