// Product pages. The text and icons in products.json are copied from axsemsoftwares.com/products/*.
import pages from "./products.json";
import { orbitIcons } from "./orbitIcons.js";

export const products = Object.fromEntries(Object.entries(pages).map(([slug, page]) => [slug, { ...page, orbit: orbitIcons }]));
