import { LottieLight } from "lottie-react";
import orbit from "../../assets/images/orbit.json";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.js";

export default function OrbitPlayer() {
  const still = prefersReducedMotion();
  return <LottieLight src={orbit} autoplay={!still} loop={!still} className="size-full" />;
}
