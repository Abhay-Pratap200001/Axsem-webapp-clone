import SectionHeading from "../../ui/SectionHeading.jsx";
import Flip from "../../ui/Flip.jsx";
import RevealImage from "../../ui/RevealImage.jsx";
import SiteLink from "../../layout/SiteLink.jsx";
import { posts } from "../../../data/home.js";
import "./services-cards.css";

export default function Journal() {
  return (
    <section className="py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Insights" title="From Our" highlight="Engineering Journal" text="Deep technical insights, architectural decisions, and product thinking from the Axsem engineering team." />
        <ul className="grid gap-5 md:grid-cols-3">
          {posts.map(({ title, meta, excerpt, image, path }, i) => (
            <li key={title}>
              <Flip index={i} className="h-full">
                <SiteLink path={path} className="card svc group">
                  <div className="svc-media">
                    <RevealImage src={image} alt="" curtain className="h-56 !rounded-none" imgClassName="group-hover:scale-110" />
                    <span aria-hidden className="svc-shade" />
                    <span aria-hidden className="svc-number">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="flex grow flex-col px-6 pb-5 pt-3">
                    <p className="text-xs font-semibold text-muted">{meta}</p>
                    <h3 className="mt-2 grow font-bold transition-colors group-hover:text-brand">{title}</h3>
                    {excerpt && <p className="mt-2 text-sm text-muted">{excerpt}</p>}
                    <p className="mt-4 flex justify-end border-t border-ink/8 pt-3 text-sm font-bold"><span className="svc-more">{excerpt ? "Read Full Article" : "Read More"} →</span></p>
                  </div>
                </SiteLink>
              </Flip>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
