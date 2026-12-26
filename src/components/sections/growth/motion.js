// One entrance for the Growth Hub cards: they tip up into place, one after another.
export const rise = (i = 0) => ({
  initial: { opacity: 0, y: 36, rotateX: -35, scale: 0.94 },
  whileInView: { opacity: 1, y: 0, rotateX: 0, scale: 1 },
  viewport: { once: true, amount: 0.2 },
  transition: { type: "spring", stiffness: 90, damping: 15, delay: i * 0.08 },
  style: { transformPerspective: 900 },
});
