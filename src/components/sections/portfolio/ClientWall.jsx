import Heading from "../service/Heading.jsx";
import SvgIcon from "../../ui/SvgIcon.jsx";
import Flip from "../../ui/Flip.jsx";
import TiltCard from "../../ui/TiltCard.jsx";
import Words from "../../ui/Words.jsx";

export default function ClientWall({ cards, ...heading }) {
  return (
    <section>
      <Heading follow {...heading} />
      <div className="pf-clients">
        {cards.map(({ name, industry, work, icon }, i) => (
          <Flip key={name} index={i} columns={4} className="h-full">
            <TiltCard max={10}>
              <article className="sv-card pf-client fx-edge">
                <span className="sv-card-icon"><SvgIcon icon={icon} className="size-[22px]" /></span>
                <h3 className="sv-card-title"><Words text={name} letters /></h3>
                <p className="sv-card-tag">{industry}</p>
                <p className="sv-card-desc"><Words text={work} /></p>
              </article>
            </TiltCard>
          </Flip>
        ))}
      </div>
    </section>
  );
}
