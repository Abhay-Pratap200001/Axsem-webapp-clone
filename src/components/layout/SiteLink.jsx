import { Link } from "react-router-dom";
import { linkProps } from "../../data/nav.js";

/** Router link for pages built here, plain anchor to the live site for the rest. */
export default function SiteLink({ path, children, ...props }) {
  const { to, href } = linkProps(path);
  return to ? <Link to={to} {...props}>{children}</Link> : <a href={href} {...props}>{children}</a>;
}
