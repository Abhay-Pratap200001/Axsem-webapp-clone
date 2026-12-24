import ServiceHero from "../components/sections/service/ServiceHero.jsx";
import BlogList from "../components/sections/blog/BlogList.jsx";
import Newsletter from "../components/sections/blog/Newsletter.jsx";
import { orbitIcons } from "../data/orbitIcons.js";
import { FancyContext } from "../lib/fancy.js";
import "../components/sections/service/service.css";
import "../components/sections/product/product.css";
import "../components/sections/blog/blog.css";

const style = { card: "spin", text: "rise" };
const hero = {
  section: "Home",
  pattern: "blog",
  crumb: "Blog",
  pill: "Insights",
  title: "Ideas That",
  highlight: "Shape Technology",
  text: "Insights, lessons, and perspectives from building modern software products.",
  tag: "Axsem Blog",
};

export default function Blogs() {
  return (
    <FancyContext.Provider value={style}>
      <div className="sv-page pd-page">
        <ServiceHero hero={hero} orbit={orbitIcons} />
        <div className="sv-body">
          <BlogList />
          <Newsletter />
        </div>
      </div>
    </FancyContext.Provider>
  );
}
