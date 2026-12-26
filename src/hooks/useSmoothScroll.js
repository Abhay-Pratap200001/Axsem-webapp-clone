import { useCallback, useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../lib/prefersReducedMotion.js";

gsap.registerPlugin(ScrollTrigger);
// Stop the browser restoring the old position by itself after a refresh; this hook handles it.
// It must be set through ScrollTrigger, which otherwise puts the browser default back.
ScrollTrigger.clearScrollMemory("manual");

const KEY = "scroll-before-refresh";
// Starts slowly, speeds up, then settles softly at the top.
const glide = { duration: 1.6, easing: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2) };

/** Where this same page was scrolled to when it was refreshed, otherwise 0. */
function positionBeforeRefresh() {
  if (performance.getEntriesByType("navigation")[0]?.type !== "reload") return 0;
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY));
    return saved?.path === window.location.pathname ? saved.y : 0;
  } catch {
    return 0;
  }
}
// Read once, before anything can overwrite it.
let refreshedFrom = positionBeforeRefresh();

function rememberPosition() {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ path: window.location.pathname, y: Math.round(window.scrollY) }));
  } catch {
    // Storage can be blocked; a refresh then simply opens at the top.
  }
}

/** After a refresh: return to the old spot, then glide up to the top. Returns a cancel function. */
function glideUpAfterRefresh(lenis) {
  if (!refreshedFrom) return () => {};
  let frame = 0;
  let timer = 0;
  const startedAt = performance.now();
  const stop = () => {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
  };
  // If the visitor starts scrolling first, leave them in control.
  const cancel = () => {
    refreshedFrom = 0;
    stop();
  };
  const events = ["wheel", "touchstart", "keydown", "pointerdown"];
  events.forEach((name) => window.addEventListener(name, cancel, { once: true, passive: true }));

  // The page loads lazily. Wait for its content too: the footer alone can make the page tall
  // enough, and content arriving above would then push the scroll position further down.
  const waitForHeight = () => {
    const tall = document.documentElement.scrollHeight - window.innerHeight >= refreshedFrom;
    // Sections below only exist once scrolled to, so after a moment go as far down as there is.
    const ready = document.querySelector("main section") && (tall || performance.now() - startedAt > 1500);
    if (!ready) {
      // On a very slow load, give up and stay at the top rather than jump to the wrong place.
      if (performance.now() - startedAt < 8000) frame = requestAnimationFrame(waitForHeight);
      return;
    }
    lenis.resize();
    lenis.scrollTo(refreshedFrom, { immediate: true, force: true });
    timer = setTimeout(() => {
      refreshedFrom = 0;
      lenis.scrollTo(0, glide);
    }, 350);
  };
  frame = requestAnimationFrame(waitForHeight);

  return () => {
    stop();
    events.forEach((name) => window.removeEventListener(name, cancel));
  };
}

/** Runs Lenis on GSAP's ticker and returns a "go to top" function. */
export function useSmoothScroll() {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.1 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    // Keep Lenis on real time: a slow frame must not stretch the glide out.
    gsap.ticker.lagSmoothing(0);
    // Page height changes when lazy pages and images arrive.
    const observer = new ResizeObserver(() => lenis.resize());
    observer.observe(document.body);
    window.addEventListener("pagehide", rememberPosition);
    const cancelRefreshGlide = glideUpAfterRefresh(lenis);
    return () => {
      cancelRefreshGlide();
      window.removeEventListener("pagehide", rememberPosition);
      observer.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Jumps by default; pass { smooth: true } to glide. Without Lenis (reduced motion) it always jumps.
  return useCallback((options) => {
    if (!lenisRef.current) window.scrollTo(0, 0);
    else if (options?.smooth === true) lenisRef.current.scrollTo(0, { ...glide, force: true });
    else lenisRef.current.scrollTo(0, { immediate: true, force: true });
  }, []);
}
