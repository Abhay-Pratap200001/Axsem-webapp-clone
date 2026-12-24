// Service pages. The text and icons in services.json are copied from axsemsoftwares.com/services/*.
// Add a page by adding it there, giving it a picture here and listing its path in nav.js.
import pages from "./services.json";
import { orbitIcons } from "./orbitIcons.js";
import code from "../assets/images/code.svg";
import mobile from "../assets/images/mobile.svg";
import design from "../assets/images/design.svg";
import analytics from "../assets/images/analytics.svg";
import cloud from "../assets/images/cloud.svg";
import workspace from "../assets/images/workspace.svg";
import growth from "../assets/images/growth.svg";

// Placeholders until the live site's pictures are added.
const images = {
  "web-development": code,
  "mobile-apps": mobile,
  "ui-ux": design,
  "digital-marketing": analytics,
  "it-maintenance": cloud,
  "software-development": workspace,
  "graphic-design": design,
  seo: growth,
};

export const services = Object.fromEntries(
  Object.entries(pages).map(([slug, page]) => [slug, { ...page, orbit: orbitIcons, overview: { ...page.overview, image: images[slug] } }]),
);
