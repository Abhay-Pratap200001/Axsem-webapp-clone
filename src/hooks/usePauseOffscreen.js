import { useEffect } from "react";

/**
 * Pauses looping CSS animations while they are off screen.
 * The box around each animated element is watched, not the element itself: an
 * animation can carry an element out of its box, and it would then never restart.
 */
export function usePauseOffscreen() {
  useEffect(() => {
    const boxes = new Map(); // watched box -> { visible, elements }
    const seen = new WeakSet();
    const mark = (element, visible) => element.toggleAttribute("data-anim-off", !visible);

    const observer = new IntersectionObserver(
      (entries) => entries.forEach(({ target, isIntersecting }) => {
        const box = boxes.get(target);
        if (!box) return;
        box.visible = isIntersecting;
        box.elements.forEach((element) => mark(element, isIntersecting));
      }),
      { rootMargin: "120px" },
    );

    const scan = () => {
      for (const [node, box] of boxes) {
        box.elements.forEach((element) => !element.isConnected && box.elements.delete(element));
        if (!node.isConnected || !box.elements.size) {
          observer.unobserve(node);
          box.elements.forEach((element) => seen.delete(element));
          boxes.delete(node);
        }
      }
      for (const animation of document.getAnimations()) {
        const element = animation.animationName && animation.effect?.target;
        if (!element || seen.has(element)) continue;
        seen.add(element);
        // Shapes inside a drawing follow the whole drawing.
        let node = element.ownerSVGElement ?? element.parentElement;
        while (node?.parentElement && !node.getBoundingClientRect().height) node = node.parentElement;
        if (!node) continue;
        let box = boxes.get(node);
        if (!box) {
          box = { visible: true, elements: new Set() };
          boxes.set(node, box);
          observer.observe(node);
        }
        box.elements.add(element);
        mark(element, box.visible);
      }
    };

    const timer = setInterval(scan, 1000);
    scan();
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, []);
}
