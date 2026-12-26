import { useEffect } from "react";
import { prefersReducedMotion } from "../lib/prefersReducedMotion.js";
import "./soft-text.css";

const LONG = 90; // characters: shorter lines are left alone
// Text that already moves in its own way, or must never be hidden.
const OWN_ANIMATION = ".word, .char, .line, .rw-text";
const LEAVE_ALONE = "[data-transition], [data-own-reveal], .chat, .pg, [aria-live]"; // .pg is the water card

/**
 * Gives every long paragraph on the site one soft reveal as it comes into view.
 * It uses only a CSS mask and a small lift, so it can sit under the other animations.
 */
export function useSoftText() {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const seen = new WeakSet();
    const waiting = new Set();

    const reveal = (p) => {
      observer.unobserve(p);
      waiting.delete(p);
      p.classList.remove("soft-wait");
      p.classList.add("soft-in");
      // Afterwards it is ordinary text again.
      p.addEventListener("animationend", () => p.classList.remove("soft-in"), { once: true });
    };
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && reveal(entry.target)), { rootMargin: "0px 0px -6% 0px" });

    const take = (p) => {
      if (seen.has(p) || p.textContent.trim().length < LONG || p.querySelector(OWN_ANIMATION) || p.closest(LEAVE_ALONE)) return;
      seen.add(p);
      waiting.add(p);
      p.classList.add("soft-wait");
      observer.observe(p);
    };
    const scan = (node) => {
      if (node.nodeType !== 1) return;
      if (node.matches("p")) take(node);
      node.querySelectorAll("p").forEach(take);
    };

    scan(document.body);
    // Pages and sections arrive later, so new paragraphs are picked up as they appear.
    const added = new MutationObserver((changes) => changes.forEach((change) => change.addedNodes.forEach(scan)));
    added.observe(document.body, { childList: true, subtree: true });

    return () => {
      added.disconnect();
      observer.disconnect();
      waiting.forEach((p) => p.classList.remove("soft-wait"));
    };
  }, []);
}
