import SectionHeading from "../../ui/SectionHeading.jsx";
import Flip from "../../ui/Flip.jsx";
import RevealImage from "../../ui/RevealImage.jsx";
import SiteLink from "../../layout/SiteLink.jsx";
import { posts } from "../../../data/home.js";

export default function Journal() {
  return (
    <section className="py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Insights" title="From Our" highlight="Engineering Journal" text="Deep technical insights, architectural decisions, and product thinking from the Axsem engineering team." />
        <ul className="grid gap-5 md:grid-cols-3">
          {posts.map(({ title, meta, excerpt, image, path }, i) => (
            <li key={title}>
              <Flip index={i} className="h-full">
                <SiteLink path={path} className="card group flex h-full flex-col overflow-hidden">
                  <RevealImage src={image} alt="" curtain className="h-44 !rounded-none" imgClassName="group-hover:scale-110" />
                  <div className="flex grow flex-col p-6">
                    <p className="text-xs font-semibold text-muted">{meta}</p>
                    <h3 className="mt-2 grow font-bold">{title}</h3>
                    {excerpt && <p className="mt-2 text-sm text-muted">{excerpt}</p>}
                    <p className="mt-4 text-sm font-bold text-brand">{excerpt ? "Read Full Article" : "Read More"} →</p>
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
