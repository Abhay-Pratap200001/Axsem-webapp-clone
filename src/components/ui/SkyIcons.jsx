// A clean sun and moon in the brand's orange-to-violet colours.

const Brand = ({ id }) => (
  <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="3" y1="3" x2="21" y2="21">
    <stop offset="0" stopColor="#ff7a45" />
    <stop offset="0.5" stopColor="#f0413a" />
    <stop offset="1" stopColor="#8e5cdc" />
  </linearGradient>
);

export function Sun() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="url(#tt-sun-ink)" strokeWidth="1.8" strokeLinecap="round">
      <defs><Brand id="tt-sun-ink" /></defs>
      <circle cx="12" cy="12" r="4.2" />
      <path className="tt-rays" d="M12 2.6v2M12 19.4v2M5.4 5.4l1.4 1.4M17.2 17.2l1.4 1.4M2.6 12h2M19.4 12h2M5.4 18.6l1.4-1.4M17.2 6.8l1.4-1.4" />
    </svg>
  );
}

export function Moon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="url(#tt-moon-ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <defs><Brand id="tt-moon-ink" /></defs>
      <path d="M20 14.6A8.4 8.4 0 0 1 9.400 4a8.4 8.400 0 1 0 10.6 10.600Z" />
    </svg>
  );
}
