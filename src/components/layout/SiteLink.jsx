import { Link } from "react-router-dom";
import { linkProps } from "../../data/nav.js";

/** Router link for pages built here; a link to any other page stays put. */
export default function SiteLink({ path, children, onClick, ...props }) {
  const target = linkProps(path);
  if (target.to) return <Link to={target.to} onClick={onClick} {...props}>{children}</Link>;
  return <a {...target} {...props} onClick={(event) => { target.onClick(event); onClick?.(event); }}>{children}</a>;
}
