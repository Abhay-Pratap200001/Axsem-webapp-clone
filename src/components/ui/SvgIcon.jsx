import { createElement } from "react";

/** Draws an icon stored as data: { viewBox, stroke, strokeWidth, shapes: [[tag, attributes]] }. */
export default function SvgIcon({ icon, className }) {
  const paint = icon.stroke
    ? { fill: "none", stroke: "currentColor", strokeWidth: icon.strokeWidth ?? 2, strokeLinecap: "round", strokeLinejoin: "round" }
    : { fill: "currentColor" };
  return (
    <svg viewBox={icon.viewBox} className={className} aria-hidden {...paint}>
      {icon.shapes.map(([tag, attributes], i) => createElement(tag, { key: i, ...attributes }))}
    </svg>
  );
}
