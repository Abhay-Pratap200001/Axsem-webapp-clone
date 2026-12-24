import { MeshGradient } from "@paper-design/shaders-react";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.js";

const colors = ["#3d3d9e", "#6b3fa0", "#f05a28", "#e63b2a", "#9b5de5"];

export default function MeshBackdrop() {
  return <MeshGradient colors={colors} distortion={0.9} swirl={0.6} speed={prefersReducedMotion() ? 0 : 0.6} className="absolute inset-0 size-full" />;
}
