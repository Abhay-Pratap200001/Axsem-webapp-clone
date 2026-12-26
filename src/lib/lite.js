/** Phones and touch screens get fewer effects. */
export const isLite = () => window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
