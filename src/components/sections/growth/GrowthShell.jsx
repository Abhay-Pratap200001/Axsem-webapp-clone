import ServiceHero from "../service/ServiceHero.jsx";
import { orbitIcons } from "../../../data/orbitIcons.js";
import { FancyContext } from "../../../lib/fancy.js";
import "../service/service.css";
import "../product/product.css";
import "../contact/contact.css";
import "./growth.css";

const style = { card: "swing", text: "blur" };

/** The shared frame of the Growth Hub pages: the usual banner, then the page. */
export default function GrowthShell({ hero, children }) {
  return (
    <FancyContext.Provider value={style}>
      <div className="sv-page pd-page gh-page">
        {hero && <ServiceHero hero={{ section: "Home", ...hero }} orbit={orbitIcons} />}
        <div className="sv-body">{children}</div>
      </div>
    </FancyContext.Provider>
  );
}
