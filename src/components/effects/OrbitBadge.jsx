import { lazy, Suspense } from "react";
import { useInView } from "react-intersection-observer";
import { isLite } from "../../lib/lite.js";

const OrbitPlayer = lazy(() => import("./OrbitPlayer.jsx"));

/** Decorative rings. Downloaded and played only while on screen, and not on phones. */
export default function OrbitBadge({ className }) {
  const { ref, inView } = useInView({ rootMargin: "100px" });
  if (isLite()) return null;
  return (
    <div ref={ref} className={className} aria-hidden>
      {inView && <Suspense fallback={null}><OrbitPlayer /></Suspense>}
    </div>
  );
}
