import { useEffect, useId, useRef, useState } from "react";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.js";

const DURATION = 1800; // thick like wax, without keeping the visitor waiting
const SWAP = 0.46; // the old content has melted away here
const DROP = 260; // how far the longest drip runs, in pixels
const EDGE = 40;

// Where the wax hangs lowest across the width (0 to 1), with fat round drips.
function makeDrips() {
  const drips = Array.from({ length: 10 }, (_, i) => ({ at: (i + Math.random()) / 10, long: 0.45 + Math.random() * 0.55, wide: 0.045 + Math.random() * 0.035 }));
  return (u) => {
    let hang = 0.2 + 0.05 * Math.sin(u * 17);
    for (const d of drips) {
      const off = Math.abs(u - d.at) / d.wide;
      if (off < 1) hang = Math.max(hang, 0.2 + (d.long - 0.2) * (1 - off ** 4) ** 2); // full, rounded tip
    }
    return hang;
  };
}

// A picture telling the filter how far to pull each pixel down, more towards the bottom.
function dripMap(width, height, hangAt) {
  const canvas = document.createElement("canvas");
  canvas.width = 480;
  canvas.height = 120;
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(canvas.width, canvas.height);
  const full = height + DROP + EDGE * 2;

  for (let x = 0; x < canvas.width; x++) {
    const u = x / (canvas.width - 1);
    const hang = hangAt(u);
    for (let y = 0; y < canvas.height; y++) {
      const at = (y / (canvas.height - 1)) * full - EDGE;
      const pull = hang * (0.3 + 0.7 * Math.min(1, Math.max(0, at / height)));
      const i = (y * canvas.width + x) * 4;
      image.data[i] = 128; // no sideways movement
      image.data[i + 1] = Math.round(128 - pull * 127);
      image.data[i + 2] = 128;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

/**
 * Melts its content when `value` changes, then lets the new content form again.
 * `children` is a function of the value on screen.
 */
export default function MeltSwap({ value, children }) {
  const [shown, setShown] = useState(value);
  const current = useRef(value);
  const box = useRef(null);
  const filter = useRef(null);
  const map = useRef(null);
  const warp = useRef(null);
  const wax = useRef(null);
  const id = `melt-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    const el = box.current;
    const swap = () => {
      current.current = value;
      setShown(value);
    };
    if (prefersReducedMotion()) return swap();
    if (value === current.current) return;

    // Safari cannot draw this kind of filter on page content, so it only fades there.
    const safari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
    const width = el.offsetWidth;
    const height = el.offsetHeight;
    const area = { x: -EDGE, y: -EDGE, width: width + EDGE * 2, height: height + DROP + EDGE * 2 };
    for (const node of [filter.current, map.current]) {
      for (const [key, size] of Object.entries(area)) node.setAttribute(key, size);
    }
    const hangAt = makeDrips();
    map.current.setAttribute("href", dripMap(width, height, hangAt));
    const skin = wax.current;
    const cards = [...el.firstElementChild.children].map((card) => ({ left: card.offsetLeft, width: card.offsetWidth, top: card.offsetTop, height: card.offsetHeight }));
    // The bottom edge of the wax as it pours down; the longest drips lead.
    const front = (x, q) => q * (height + DROP) - DROP * (1 - hangAt(x / width));

    let frame = 0;
    let start = 0;
    const calm = () => {
      el.style.filter = el.style.transform = el.style.opacity = el.style.zIndex = el.style.clipPath = "";
      skin.setAttribute("d", "");
    };
    // New content shows above the wax front, with a thick lip of wax along it on each card.
    const pour = (q) => {
      let shape = `M ${-EDGE} ${-EDGE} H ${width + EDGE} V ${front(width, q)}`;
      for (let x = width; x >= 0; x -= 8) shape += ` L ${x} ${front(x, q).toFixed(1)}`;
      el.style.clipPath = `path("${shape} L ${-EDGE} ${front(0, q).toFixed(1)} Z")`;
      let lips = "";
      for (const card of cards) {
        const xs = Array.from({ length: 41 }, (_, i) => card.left + 6 + (i / 40) * (card.width - 12));
        const low = (x) => Math.max(card.top, front(x, q)); // drips run on past the card
        if (xs.every((x) => low(x) <= card.top + 1)) continue;
        const high = (x) => Math.max(card.top, low(x) - 16 - 18 * hangAt(x / width));
        lips += `M ${xs.map((x) => `${x.toFixed(1)} ${high(x).toFixed(1)}`).join(" L ")} L ${[...xs].reverse().map((x) => `${x.toFixed(1)} ${low(x).toFixed(1)}`).join(" L ")} Z `;
      }
      const card0 = cards[0];
      skin.setAttribute("d", lips);
      // The wax thins away as it reaches the bottom.
      skin.style.opacity = Math.min(1, Math.max(0, (card0.top + card0.height + 20 - q * (height + DROP) + DROP * 0.6) / 110));
    };
    const step = (time) => {
      start ||= time;
      const p = Math.min(1, (time - start) / DURATION);
      el.style.zIndex = 10;
      const melting = p < SWAP;
      // Old wax starts slowly and gives way; the new pours in and eases to rest.
      const melt = melting ? (p / SWAP) ** 1.7 : 0;
      const q = melting ? 0 : 1 - (1 - (p - SWAP) / (1 - SWAP)) ** 2;
      const bend = melting ? melt : 0.3 * (1 - q) ** 2;
      if (!safari) {
        warp.current.setAttribute("scale", (DROP * 2 * bend).toFixed(1));
        el.style.filter = `url(#${id})`;
      }
      el.style.transform = `translateY(${(30 * melt).toFixed(1)}px)`;
      el.style.opacity = 1 - 0.96 * melt ** 5;
      if (!melting && current.current === value) pour(q);
      if (!melting && current.current !== value) {
        swap();
        pour(0);
      }
      if (p < 1) frame = requestAnimationFrame(step);
      else calm(); // no filter at rest, so text stays sharp
    };
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      calm();
    };
  }, [value, id]);

  return (
    <>
      <svg aria-hidden="true" className="absolute size-0">
        <filter ref={filter} id={id} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feImage ref={map} preserveAspectRatio="none" result="drips" />
          <feDisplacementMap ref={warp} in="SourceGraphic" in2="drips" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className="relative">
        <div ref={box} className="relative">{children(shown)}</div>
        <svg aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-20 size-full overflow-visible">
          <defs>
            <linearGradient id={`${id}-wax`} x1="0" x2="1">
              <stop offset="0" stopColor="#f05a28" />
              <stop offset="0.5" stopColor="#e63b2a" />
              <stop offset="1" stopColor="#8e5cdc" />
            </linearGradient>
          </defs>
          <path ref={wax} fill={`url(#${id}-wax)`} stroke="rgba(255,255,255,0.55)" strokeWidth="2" strokeLinejoin="round" style={{ filter: "drop-shadow(0 8px 8px rgb(20 18 43 / 0.25))" }} />
        </svg>
      </div>
    </>
  );
}
