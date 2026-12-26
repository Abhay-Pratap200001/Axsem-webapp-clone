// Switching theme pours the new one out from a point, like thrown water. The page
// is clipped to the liquid's shape, and a canvas on top draws its wet edge.

const POINTS = 120;
const DURATION = 1600;
const rand = (n) => {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return v - Math.floor(v);
};
// Fingers of water running ahead; most head down and left, away from the top corner.
const TONGUES = [1.3, 1.75, 2.15, 2.5, 2.85, 3.2, 3.8, 0.9].map((angle, k) => ({ angle, length: 0.28 + 0.42 * rand(k), width: 0.07 + 0.08 * rand(k + 9) }));
const DROPS = Array.from({ length: 42 }, (_, i) => ({
  angle: 0.85 + (i / 41) * 2.95 + (rand(i) - 0.5) * 0.35,
  ahead: 1.1 + rand(i + 20) * 0.62,
  size: 2.5 + rand(i + 60) ** 2 * 21,
  delay: rand(i + 80) * 0.18,
}));

const fix = (n) => n.toFixed(1);

function shape(x, y, far, p) {
  const spread = far * p * p * (3 - 2 * p); // slow start, rush, gentle finish
  const loose = Math.min(1, p * 7) * (1 - p) ** 0.8; // turbulence dies, so the last frame covers everything
  const edge = Array.from({ length: POINTS }, (_, i) => {
    const a = (i / POINTS) * Math.PI * 2;
    const waves = 0.16 * Math.sin(3 * a + p * 11) + 0.1 * Math.sin(7 * a - p * 17) + 0.065 * Math.sin(12 * a + p * 25) + 0.03 * Math.sin(21 * a - p * 33);
    const tongues = TONGUES.reduce((sum, t) => sum + t.length * Math.exp(-(((a - t.angle) / t.width) ** 2)), 0);
    const r = spread * (1.04 + loose * (waves + tongues));
    const sag = loose * spread * 0.1 * Math.max(0, Math.sin(a)) ** 2; // gravity pulls the lower edge
    return [x + Math.cos(a) * r, y + Math.sin(a) * r + sag];
  });
  const mid = (i) => {
    const [ax, ay] = edge[i];
    const [bx, by] = edge[(i + 1) % POINTS];
    return `${fix((ax + bx) / 2)} ${fix((ay + by) / 2)}`;
  };
  // Curves through the midpoints keep the front round, like a liquid.
  let d = `M ${mid(POINTS - 1)}`;
  edge.forEach(([px, py], i) => {
    d += ` Q ${fix(px)} ${fix(py)} ${mid(i)}`;
  });
  d += " Z";

  const drops = DROPS.map((drop) => {
    const life = Math.min(1, Math.max(0, (p - drop.delay) / (0.92 - drop.delay)));
    const r = Math.max(0.1, drop.size * Math.sin(Math.PI * life) ** 0.6);
    const long = r * (1 + 1.3 * (1 - life)); // stretched while it is flying fastest
    const cos = Math.cos(drop.angle);
    const sin = Math.sin(drop.angle);
    const cx = x + cos * spread * drop.ahead;
    const cy = y + sin * spread * drop.ahead + life * life * 70;
    const turn = fix((drop.angle * 180) / Math.PI);
    d += ` M ${fix(cx - cos * long)} ${fix(cy - sin * long)} A ${fix(long)} ${fix(r)} ${turn} 0 1 ${fix(cx + cos * long)} ${fix(cy + sin * long)} A ${fix(long)} ${fix(r)} ${turn} 0 1 ${fix(cx - cos * long)} ${fix(cy - sin * long)} Z`;
    return { cx, cy, r };
  });
  return { d, drops, spread };
}

function paint(ctx, x, y, far, p, width, height) {
  const { d, drops, spread } = shape(x, y, far, p);
  const water = new Path2D(d);
  const stroke = (style, line, path = water) => {
    ctx.strokeStyle = style;
    ctx.lineWidth = line;
    ctx.stroke(path);
  };
  ctx.clearRect(0, 0, width, height);
  ctx.globalAlpha = Math.min(1, (1 - p) * 4);
  ctx.lineJoin = "round";
  // Soft depth outside the edge, like water standing a little above the page.
  [[34, 0.035], [22, 0.05], [12, 0.07], [5, 0.1]].forEach(([line, alpha]) => stroke(`rgba(20,18,43,${alpha})`, line));
  ctx.save();
  ctx.clip(water);
  // Inside the edge: a soft sheen, then light bending along the rim.
  [[64, 0.05], [40, 0.07], [22, 0.09], [10, 0.14]].forEach(([line, alpha]) => stroke(`rgba(255,255,255,${alpha})`, line));
  stroke("rgba(140,110,230,0.16)", 16);
  // The light comes from the top left, so the glint sits on one side only.
  ctx.translate(3, 4);
  stroke("rgba(255,255,255,0.75)", 2.5);
  ctx.translate(-3, -4);
  // Ripples following the front inwards.
  [0.82, 0.64, 0.46].forEach((size, ring) => {
    ctx.beginPath();
    for (let i = 0; i <= 90; i++) {
      const a = (i / 90) * Math.PI * 2;
      const r = spread * size * (1 + 0.035 * Math.sin(6 * a + p * 20 + ring * 2));
      ctx[i ? "lineTo" : "moveTo"](x + Math.cos(a) * r, y + Math.sin(a) * r);
    }
    [[30, 0.025], [16, 0.035], [5, 0.05]].forEach(([line, alpha]) => {
      ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
      ctx.lineWidth = line;
      ctx.stroke();
    });
  });
  ctx.restore();
  // A bright spot on each drop.
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  for (const { cx, cy, r } of drops) {
    if (r < 3) continue;
    ctx.beginPath();
    ctx.ellipse(cx - r * 0.3, cy - r * 0.35, r * 0.28, r * 0.18, -0.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Ends the pour that is running, so that another click can start a new one straight away.
let stopLast = () => {};

export default function pourTheme(apply, x, y) {
  stopLast();
  const width = window.innerWidth;
  const height = window.innerHeight;
  const far = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.setAttribute("aria-hidden", "true");
  // Its own transition name keeps the canvas live while the page is a snapshot.
  canvas.style.cssText = "position:fixed;left:0;top:0;pointer-events:none;z-index:2147483647;view-transition-name:pour-edge";
  let frame = 0;
  let run;

  const transition = document.startViewTransition(() => {
    apply();
    document.body.appendChild(canvas);
  });
  transition.ready.then(() => {
    const frames = Array.from({ length: 65 }, (_, i) => `path("${shape(x, y, far, i / 64).d}")`);
    run = document.documentElement.animate({ clipPath: frames }, { duration: DURATION, easing: "linear", fill: "forwards", pseudoElement: "::view-transition-new(root)" });
    const ctx = canvas.getContext("2d");
    const draw = () => {
      paint(ctx, x, y, far, Math.min(1, (run.currentTime ?? DURATION) / DURATION), width, height);
      frame = requestAnimationFrame(draw);
    };
    draw();
  }, () => {});
  const clear = () => {
    cancelAnimationFrame(frame);
    // The clip is held on the page itself, so it has to go or it would shape the next pour.
    run?.cancel();
    canvas.remove();
  };
  stopLast = () => {
    transition.skipTransition();
    clear();
  };
  transition.finished.finally(clear);
}
