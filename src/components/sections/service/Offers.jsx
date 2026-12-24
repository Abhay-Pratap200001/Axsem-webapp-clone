import SvgIcon from "../../ui/SvgIcon.jsx";
import Heading from "./Heading.jsx";
import Flip from "../../ui/Flip.jsx";
import TiltCard from "../../ui/TiltCard.jsx";
import Words from "../../ui/Words.jsx";

// The product pages light each card where the mouse is.
const follow = (e) => {
  const card = e.target.closest(".sv-card");
  if (!card) return;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${e.clientX - box.left}px`);
  card.style.setProperty("--my", `${e.clientY - box.top}px`);
};

export default function Offers({ cards, compact, ...heading }) {
  return (
    <section>
      <Heading {...heading} />
      <div className={compact ? "sv-cards sv-cards-four" : "sv-cards"} onPointerMove={follow}>
        {cards.map(({ icon, tag, tags, title, text }, i) => (
          <Flip key={title} index={i} className="h-full">
            <TiltCard max={5}>
              <article className="sv-card fx-edge">
                <span aria-hidden className="sv-card-number">{String(i + 1).padStart(2, "0")}</span>
                <span className="sv-card-icon"><SvgIcon icon={icon} className="size-[22px]" /></span>
                <p className="sv-card-tag">{tag}</p>
                <h3 className="sv-card-title"><Words text={title} letters /></h3>
                <p className="sv-card-desc"><Words text={text} /></p>
                {tags?.length > 0 && <ul className="mt-3 flex flex-wrap gap-1.5">{tags.map((chip) => <li key={chip} className="sv-chip">{chip}</li>)}</ul>}
              </article>
            </TiltCard>
          </Flip>
        ))}
      </div>
    </section>
  );
}
