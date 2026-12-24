import ServiceHero from "../components/sections/service/ServiceHero.jsx";
import ContactInfo from "../components/sections/contact/ContactInfo.jsx";
import ContactForm from "../components/sections/contact/ContactForm.jsx";
import { orbitIcons } from "../data/orbitIcons.js";
import { FancyContext } from "../lib/fancy.js";
import "../components/sections/service/service.css";
import "../components/sections/product/product.css";
import "../components/sections/contact/contact.css";

const style = { card: "swing", text: "blur" };
const hero = {
  section: "Home",
  pattern: "contact",
  crumb: "Contact",
  pill: "Get In Touch",
  title: "Let’s",
  highlight: "Build Something",
  after: "Together",
  text: "Have a project, idea, or collaboration in mind? Reach out — our team usually responds within 24 hours.",
  tag: "Contact · Axsem Softwares",
};

export default function Contact() {
  return (
    <FancyContext.Provider value={style}>
      <div className="sv-page pd-page">
        <ServiceHero hero={hero} orbit={orbitIcons} />
        <div className="sv-body">
          <div className="ct-grid">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </div>
    </FancyContext.Provider>
  );
}
