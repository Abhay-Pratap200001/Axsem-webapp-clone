import "./hero-pattern.css";

const O = "#f05a28";
const V = "#8e5cdc";
const I = "#5a5ab5";
const COLOURS = [O, V, I];
const colour = (i) => COLOURS[i % 3];
const list = (n) => Array.from({ length: n }, (_, i) => i);
// Staggers the shared animations so neighbours do not move together.
const late = (i, step = 0.6) => ({ animationDelay: `${-i * step}s` });
const hexagon = (x, y, r) => list(6).map((k) => `${x + r * Math.cos((Math.PI / 3) * k)},${y + r * Math.sin((Math.PI / 3) * k)}`).join(" ");

/* One drawing per page, on a 1440 x 600 board. Busier parts sit to the right, away from the text. */
const art = {
  // Founder: ripples spreading out, like a message being sent.
  company: () => (
    <>
      {list(6).map((i) => <circle key={i} cx="1080" cy="300" r="90" stroke={colour(i)} strokeWidth="2" className="hp-ripple" style={late(i, 1.5)} />)}
      {list(4).map((i) => <circle key={i} cx="120" cy="520" r="60" stroke={colour(i + 1)} className="hp-ripple" style={late(i, 2.2)} />)}
    </>
  ),
  // Journey: a climbing road with milestones.
  journey: () => (
    <>
      <path d="M-20 560 C 220 540 260 390 480 420 S 760 520 900 350 S 1150 250 1220 160 S 1380 90 1460 40" stroke={V} strokeWidth="26" opacity="0.18" />
      <path d="M-20 560 C 220 540 260 390 480 420 S 760 520 900 350 S 1150 250 1220 160 S 1380 90 1460 40" stroke={O} strokeWidth="3" className="hp-dash" />
      {[[220, 497], [480, 420], [900, 350], [1220, 160]].map(([x, y], i) => (
        <g key={x} className="hp-bob" style={late(i)}>
          <path d={`M${x} ${y} c -22 -28 -22 -52 0 -52 s 22 24 0 52`} fill={colour(i)} opacity="0.55" />
          <circle cx={x} cy={y - 36} r="6" fill="#fff" />
        </g>
      ))}
    </>
  ),
  // Team: people linked to one another.
  team: () => {
    const nodes = [[820, 120], [990, 220], [1150, 90], [1320, 200], [1230, 400], [1050, 470], [870, 370], [1390, 500], [90, 480], [240, 560]];
    const links = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [1, 6], [1, 4], [4, 7], [8, 9]];
    return (
      <>
        {links.map(([a, b]) => <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={V} strokeWidth="1.5" className="hp-dash" />)}
        {nodes.map(([x, y], i) => (
          <g key={x} className="hp-bob" style={late(i)} stroke={colour(i)} strokeWidth="2">
            <circle cx={x} cy={y} r="30" fill={colour(i)} fillOpacity="0.12" />
            <circle cx={x} cy={y - 7} r="8" />
            <path d={`M${x - 14} ${y + 16} a 14 12 0 0 1 28 0`} />
          </g>
        ))}
      </>
    );
  },
  // Web: browser windows and code tags.
  "web-development": () => (
    <>
      {[[780, 90, 260], [1110, 260, 290], [880, 420, 210]].map(([x, y, w], i) => (
        <g key={x} className="hp-bob" style={late(i, 1.4)} stroke={colour(i)} strokeWidth="2">
          <rect x={x} y={y} width={w} height={w * 0.62} rx="14" fill={colour(i)} fillOpacity="0.07" />
          <line x1={x} y1={y + 28} x2={x + w} y2={y + 28} />
          {list(3).map((d) => <circle key={d} cx={x + 18 + d * 16} cy={y + 14} r="4" fill={colour(d)} stroke="none" />)}
          {list(3).map((r) => <line key={r} x1={x + 22} y1={y + 52 + r * 22} x2={x + w * (0.45 + ((r + i) % 3) * 0.17)} y2={y + 52 + r * 22} className="hp-dash" />)}
        </g>
      ))}
      <g fill={V} opacity="0.4" fontFamily="ui-monospace, monospace" fontSize="44" fontWeight="700">
        <text x="640" y="180" className="hp-bob">&lt;/&gt;</text>
        <text x="1330" y="120" className="hp-bob" style={late(2)}>{"{ }"}</text>
      </g>
    </>
  ),
  // Mobile: phones floating up.
  "mobile-apps": () => (
    <>
      {[[760, 150, 1], [930, 330, 0.7], [1130, 60, 0.8], [1290, 250, 1.1], [560, 470, 0.55]].map(([x, y, s], i) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s}) rotate(${i % 2 ? 12 : -12})`}>
          <g className="hp-rise" style={late(i, 1.7)} stroke={colour(i)} strokeWidth="3">
            <rect width="96" height="190" rx="18" fill={colour(i)} fillOpacity="0.08" />
            <line x1="34" y1="14" x2="62" y2="14" strokeLinecap="round" />
            {list(6).map((a) => <rect key={a} x={16 + (a % 3) * 23} y={46 + Math.floor(a / 3) * 26} width="17" height="17" rx="5" fill={colour(a)} stroke="none" opacity="0.55" />)}
          </g>
        </g>
      ))}
    </>
  ),
  // UI/UX: pen-tool curves with their handles, and a cursor.
  "ui-ux": () => (
    <>
      {[[620, 380, 800, 40, 1100, 560, 1380, 180], [700, 520, 900, 240, 1150, 160, 1420, 420], [-30, 500, 120, 360, 260, 640, 470, 500]].map(([x0, y0, x1, y1, x2, y2, x3, y3], i) => (
        <g key={x0 + y0} stroke={colour(i)} strokeWidth="2">
          <path d={`M${x0} ${y0} C ${x1} ${y1} ${x2} ${y2} ${x3} ${y3}`} strokeWidth="3" className="hp-draw" style={late(i, 2)} />
          <g className="hp-bob" style={late(i)}>
            <path d={`M${x0} ${y0} L ${x1} ${y1} M${x3} ${y3} L ${x2} ${y2}`} strokeDasharray="5 6" />
            {[[x1, y1], [x2, y2]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="9" />)}
            {[[x0, y0], [x3, y3]].map(([x, y]) => <rect key={x} x={x - 8} y={y - 8} width="16" height="16" fill={colour(i)} />)}
          </g>
        </g>
      ))}
      <path d="M1180 90 l 0 62 16 -15 12 27 13 -6 -12 -26 22 -2 z" fill={O} className="hp-wander" />
    </>
  ),
  // Marketing: rising bars, a growth arrow and a target.
  "digital-marketing": () => (
    <>
      {list(9).map((i) => <rect key={i} x={740 + i * 78} y={560 - (90 + i * 38)} width="42" height={90 + i * 38} rx="10" fill={colour(i)} opacity="0.2" className="hp-grow" style={late(i, 0.35)} />)}
      <path d="M720 440 L 850 390 L 940 420 L 1080 290 L 1180 320 L 1360 110 m -60 6 l 60 -6 l -6 60" stroke={O} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="hp-draw" />
      {[26, 52, 78].map((r, i) => <circle key={r} cx="180" cy="500" r={r} stroke={colour(i)} strokeWidth="6" opacity="0.5" className="hp-beat" style={late(i)} />)}
    </>
  ),
  // Maintenance: a heartbeat line and turning gears.
  "it-maintenance": () => (
    <>
      {[[470, O, 3], [530, V, 1.5]].map(([y, c, w], i) => (
        <path key={y} d={`M-20 ${y} H 240 l 24 -46 l 30 96 l 26 -50 H 620 l 20 -30 l 26 60 l 18 -30 H 900 l 28 -110 l 40 210 l 34 -100 H 1180 l 22 -40 l 28 70 l 18 -30 H 1460`} stroke={c} strokeWidth={w} strokeLinejoin="round" className="hp-pulse" style={late(i, 1.8)} />
      ))}
      {[[1250, 120, 62], [1345, 196, 40], [840, 480, 50]].map(([x, y, r], i) => (
        <g key={x} className={i % 2 ? "hp-spin-back" : "hp-spin"} stroke={colour(i + 1)}>
          <circle cx={x} cy={y} r={r} strokeWidth="14" strokeDasharray={`${(Math.PI * r) / 8} ${(Math.PI * r) / 8}`} />
          <circle cx={x} cy={y} r={r - 15} strokeWidth="3" />
        </g>
      ))}
    </>
  ),
  // Software: a honeycomb of modules lighting up in turn.
  "software-development": () => (
    <>
      {list(6).map((col) => list(5).map((row) => {
        const x = 860 + col * 108;
        const y = 40 + row * 125 + (col % 2) * 62;
        const i = col * 2 + row;
        return <polygon key={`${col}-${row}`} points={hexagon(x, y, 66)} stroke={colour(i)} strokeWidth="2" fill={colour(i)} className="hp-glow" style={late(i, 0.55)} />;
      }))}
      {[[70, 520], [178, 458], [178, 582]].map(([x, y], i) => <polygon key={`${x}-${y}`} points={hexagon(x, y, 66)} stroke={colour(i)} strokeWidth="2" fill={colour(i)} className="hp-glow" style={late(i)} />)}
    </>
  ),
  // Graphic design: paint blobs and bold shapes.
  "graphic-design": () => (
    <>
      <path d="M1090 70 C 1240 20 1420 130 1370 270 S 1200 340 1100 440 S 840 420 900 290 S 940 120 1090 70 Z" fill={V} opacity="0.14" className="hp-wander" />
      <path d="M110 420 C 220 370 330 470 270 550 S 90 620 40 540 S 40 450 110 420 Z" fill={O} opacity="0.16" className="hp-wander" style={late(3)} />
      <g strokeWidth="4" strokeLinejoin="round">
        <path d="M760 140 l 50 86 h -100 z" stroke={O} className="hp-spin" />
        <circle cx="1310" cy="450" r="54" stroke={I} strokeDasharray="14 12" className="hp-spin" />
        <rect x="830" y="450" width="74" height="74" rx="8" stroke={V} className="hp-spin-back" />
        <path d="M1190 110 q 28 -34 56 0 t 56 0 t 56 0" stroke={O} className="hp-bob" />
        <path d="M640 90 v 44 M618 112 h 44 M1010 540 v 36 M992 558 h 36" stroke={I} className="hp-bob" style={late(2)} />
      </g>
      {list(30).map((i) => <circle key={i} cx={1200 + (i % 6) * 22} cy={290 + Math.floor(i / 6) * 22} r="4" fill={colour(Math.floor(i / 6))} opacity="0.45" />)}
    </>
  ),
  // SEO: a search radar, and a ranking line climbing to it.
  seo: () => (
    <>
      {[80, 150, 220, 290].map((r, i) => <circle key={r} cx="1090" cy="300" r={r} stroke={colour(i)} strokeWidth="1.5" opacity="0.6" />)}
      <g className="hp-sweep">
        <path d="M1090 300 L 1380 300 A 290 290 0 0 0 1295 95 Z" fill={O} opacity="0.16" />
      </g>
      {[[960, 210], [1210, 190], [1180, 420], [930, 390]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r="7" fill={colour(i)} className="hp-beat" style={late(i)} />)}
      <path d="M-20 570 L 130 530 L 230 548 L 380 480 L 480 500 L 640 420 L 760 440 L 1090 300" stroke={V} strokeWidth="3" className="hp-dash" />
    </>
  ),
  // CRM: a sales funnel with leads dropping into it.
  crm: () => (
    <>
      {list(4).map((i) => <path key={i} d={`M${820 + i * 62} ${110 + i * 92} H ${1360 - i * 62} L ${1312 - i * 62} ${180 + i * 92} H ${868 + i * 62} Z`} stroke={colour(i)} strokeWidth="2" fill={colour(i)} className="hp-glow" style={late(i, 0.7)} />)}
      {list(7).map((i) => <circle key={i} cx={900 + i * 62} cy={60 + (i % 3) * 24} r="9" fill={colour(i)} className="hp-rise" style={late(i, 0.8)} />)}
    </>
  ),
  // LMS: lesson cards with play buttons, and a graduation cap.
  lms: () => (
    <>
      {[[760, 120], [1130, 330], [900, 420]].map(([x, y], i) => (
        <g key={x} className="hp-bob" style={late(i, 1.3)} stroke={colour(i)} strokeWidth="2">
          <rect x={x} y={y} width="210" height="130" rx="16" fill={colour(i)} fillOpacity="0.08" />
          <path d={`M${x + 88} ${y + 42} l 42 24 -42 24 z`} fill={colour(i)} fillOpacity="0.5" />
          <line x1={x + 20} y1={y + 110} x2={x + 190} y2={y + 110} strokeWidth="5" className="hp-dash" />
        </g>
      ))}
      <path d="M1140 130 l 110 -46 110 46 -110 46 z m 46 22 v 50 q 64 36 128 0 v -50 M1360 130 v 74" stroke={O} strokeWidth="4" strokeLinejoin="round" className="hp-wander" />
    </>
  ),
  // E-commerce: parcels rising and a shopping cart.
  ecommerce: () => (
    <>
      {[[760, 380, 70], [930, 200, 52], [1150, 420, 90], [1300, 180, 64], [100, 480, 48]].map(([x, y, s], i) => (
        <g key={x} className="hp-rise" style={late(i, 1.6)} stroke={colour(i)} strokeWidth="2">
          <rect x={x} y={y} width={s} height={s} rx="8" fill={colour(i)} fillOpacity="0.1" />
          <path d={`M${x} ${y + s * 0.3} h ${s} M${x + s / 2} ${y} v ${s * 0.3}`} />
        </g>
      ))}
      <g className="hp-wander" stroke={O} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1000 90 h 40 l 30 130 h 140 l 30 -90 h -180" />
        <circle cx="1085" cy="254" r="14" />
        <circle cx="1195" cy="254" r="14" />
      </g>
    </>
  ),
  // Real estate: a city skyline with lights in the windows.
  "real-estate": () => (
    <>
      {[[700, 260], [790, 340], [870, 180], [980, 300], [1070, 110], [1180, 270], [1270, 200], [1370, 330]].map(([x, top], i) => (
        <g key={x} stroke={colour(i)} strokeWidth="2">
          <rect x={x} y={top} width="72" height={600 - top} rx="6" fill={colour(i)} fillOpacity="0.08" />
          {list(6).map((k) => <rect key={k} x={x + 14 + (k % 2) * 30} y={top + 22 + Math.floor(k / 2) * 34} width="14" height="18" fill={colour(i + 1)} stroke="none" className="hp-glow" style={late(i + k, 0.5)} />)}
        </g>
      ))}
      <path d="M40 560 v -70 l 70 -55 70 55 v 70 z" stroke={O} strokeWidth="3" className="hp-bob" />
    </>
  ),
  // HR and payroll: a calendar and falling coins.
  "hr-payroll": () => (
    <>
      <g className="hp-bob" stroke={V} strokeWidth="2">
        <rect x="830" y="120" width="300" height="250" rx="18" fill={V} fillOpacity="0.07" />
        <line x1="830" y1="175" x2="1130" y2="175" />
        {list(20).map((k) => <rect key={k} x={852 + (k % 5) * 54} y={192 + Math.floor(k / 5) * 42} width="34" height="28" rx="6" fill={colour(k)} stroke="none" className="hp-glow" style={late(k, 0.3)} />)}
      </g>
      {[[1220, 130, 46], [1340, 300, 34], [1210, 440, 56], [720, 470, 30]].map(([x, y, r], i) => (
        <g key={x} className="hp-rise" style={late(i, 1.5)} stroke={O}>
          <circle cx={x} cy={y} r={r} strokeWidth="3" fill={O} fillOpacity="0.1" />
          <text x={x} y={y + r * 0.35} textAnchor="middle" fontSize={r} fontWeight="700" fill={O} stroke="none">₹</text>
        </g>
      ))}
    </>
  ),
  // School: a school building and paper planes.
  "school-management": () => (
    <>
      <path d="M930 520 V 330 L 1100 230 L 1270 330 V 520 M890 520 H 1310 M1100 230 V 150 l 70 24 -70 24 M1070 520 v -80 a 30 30 0 0 1 60 0 v 80" stroke={V} strokeWidth="4" strokeLinejoin="round" className="hp-draw" />
      {[975, 1180].map((x) => <rect key={x} x={x} y="370" width="46" height="46" rx="6" stroke={O} strokeWidth="3" />)}
      {[[720, 160], [1300, 110], [820, 420]].map(([x, y], i) => <path key={x} d={`M${x} ${y} l 90 -34 -34 84 -16 -32 z M${x + 40} ${y + 18} l 50 -52`} stroke={colour(i)} strokeWidth="3" strokeLinejoin="round" className="hp-wander" style={late(i, 2)} />)}
    </>
  ),
  // Tour booking: a globe with a plane's route round it.
  "tour-booking": () => (
    <>
      <g stroke={V} strokeWidth="1.5">
        <circle cx="1110" cy="310" r="200" />
        {[70, 140].map((rx) => <ellipse key={rx} cx="1110" cy="310" rx={rx} ry="200" />)}
        {[-100, 0, 100].map((dy) => <line key={dy} x1={dy ? 937 : 910} y1={310 + dy} x2={dy ? 1283 : 1310} y2={310 + dy} />)}
      </g>
      <path d="M-20 520 C 300 420 700 620 900 420 S 1180 40 1420 120" stroke={O} strokeWidth="3" className="hp-dash" />
      <text x="1330" y="130" fontSize="62" fill={O} className="hp-wander">✈</text>
      {[[980, 230], [1190, 380], [1090, 160]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r="8" fill={colour(i)} className="hp-beat" style={late(i)} />)}
    </>
  ),
  // AI: a neural network with signals passing through.
  "ai-solutions": () => {
    const layers = [[780, 4], [940, 5], [1100, 5], [1260, 3]].map(([x, n]) => list(n).map((i) => [x, 300 - (n - 1) * 48 + i * 96]));
    return (
      <>
        {layers.slice(1).map((layer, l) => layer.map(([x, y], i) => layers[l].map(([a, b], j) => <line key={`${x}-${y}-${b}`} x1={a} y1={b} x2={x} y2={y} stroke={colour(l)} opacity="0.45" className={(i + j) % 3 ? undefined : "hp-dash"} />)))}
        {layers.flat().map(([x, y], i) => <circle key={`${x}-${y}`} cx={x} cy={y} r="13" fill={colour(i)} className="hp-beat" style={late(i, 0.3)} />)}
      </>
    );
  },
  // NGO: hearts rising from open circles of support.
  "ngo-management": () => (
    <>
      {[[760, 420, 1.2], [920, 180, 0.8], [1090, 380, 1.7], [1260, 160, 1.1], [1350, 430, 0.9], [110, 500, 0.8]].map(([x, y, s], i) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0 20 C -40 -6 -34 -44 -12 -40 C -3 -38 0 -30 0 -26 C 0 -30 3 -38 12 -40 C 34 -44 40 -6 0 20 Z" stroke={colour(i)} strokeWidth="2.5" fill={colour(i)} fillOpacity="0.2" className="hp-rise" style={late(i, 1.3)} />
        </g>
      ))}
      {list(3).map((i) => <circle key={i} cx="1090" cy="330" r="110" stroke={colour(i)} strokeWidth="2" className="hp-ripple" style={late(i, 1.8)} />)}
    </>
  ),
  // Offline: devices syncing with a cloud.
  offline: () => (
    <>
      <path d="M1010 210 a 62 62 0 0 1 14 -122 a 90 90 0 0 1 170 10 a 56 56 0 0 1 2 112 z" stroke={V} strokeWidth="4" fill={V} fillOpacity="0.1" className="hp-bob" />
      {[[780, 420], [1060, 440], [1320, 400]].map(([x, y], i) => (
        <g key={x} stroke={colour(i)} strokeWidth="3">
          <path d={`M${x + 45} ${y} C ${x + 45} ${y - 100} 1100 320 1100 215`} className="hp-dash" />
          <rect x={x} y={y} width="90" height="62" rx="8" fill={colour(i)} fillOpacity="0.1" />
          <line x1={x + 22} y1={y + 78} x2={x + 68} y2={y + 78} />
        </g>
      ))}
      {list(3).map((i) => <path key={i} d={`M${90 - i * 24} ${520 - i * 26} q ${60 + i * 24} -${50 + i * 14} ${120 + i * 48} 0`} stroke={colour(i)} strokeWidth="6" strokeLinecap="round" className="hp-glow" style={late(i, 0.6)} />)}
    </>
  ),
  // Attendance: face-scan frames locking on.
  attendance: () => (
    <>
      {[[760, 120, 1], [1150, 300, 1.25], [930, 390, 0.75], [1280, 80, 0.7]].map(([x, y, s], i) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <g stroke={colour(i)} strokeWidth="4" strokeLinecap="round" className="hp-beat" style={late(i, 1.1)}>
            <path d="M0 34 V 0 H 34 M106 0 h 34 v 34 M140 116 v 34 h -34 M34 150 H 0 v -34" />
            <circle cx="70" cy="62" r="26" />
            <path d="M28 130 a 42 34 0 0 1 84 0" />
          </g>
        </g>
      ))}
    </>
  ),
  // Projects: screens of finished work, stacked and drifting.
  portfolio: () => (
    <>
      {[[760, 90, -10], [990, 210, 6], [1180, 60, 12], [1130, 390, -6], [840, 410, 8], [40, 470, -8]].map(([x, y, turn], i) => (
        <g key={x} transform={`rotate(${turn} ${x + 100} ${y + 65})`}>
          <g className="hp-bob" style={late(i, 1.2)} stroke={colour(i)} strokeWidth="2">
            <rect x={x} y={y} width="200" height="130" rx="14" fill={colour(i)} fillOpacity="0.08" />
            <path d={`M${x} ${y + 100} l 55 -48 40 30 35 -26 70 54`} />
            <circle cx={x + 160} cy={y + 34} r="12" />
          </g>
        </g>
      ))}
    </>
  ),
  // Clients: partners joined in a ring around a star.
  clients: () => {
    const seats = list(8).map((i) => [1090 + 230 * Math.cos((i * Math.PI) / 4), 300 + 210 * Math.sin((i * Math.PI) / 4)]);
    return (
      <>
        {seats.map(([x, y], i) => (
          <g key={i} stroke={colour(i)} strokeWidth="2">
            <path d={`M1090 300 L ${x} ${y}`} className="hp-dash" />
            <circle cx={x} cy={y} r="34" fill={colour(i)} fillOpacity="0.14" className="hp-beat" style={late(i, 0.4)} />
          </g>
        ))}
        <path d="M1090 232 l 20 42 46 6 -34 32 9 45 -41 -23 -41 23 9 -45 -34 -32 46 -6 z" stroke={O} strokeWidth="4" strokeLinejoin="round" className="hp-wander" />
        {list(3).map((i) => <circle key={i} cx="1090" cy="300" r="120" stroke={colour(i)} className="hp-ripple" style={late(i, 1.8)} />)}
      </>
    );
  },
  // Blog: loose pages of writing and a pen drawing a line.
  blog: () => (
    <>
      {[[780, 100, -12], [1000, 300, 8], [1220, 80, 14], [1260, 390, -8], [720, 420, 6]].map(([x, y, turn], i) => (
        <g key={x} transform={`rotate(${turn} ${x + 70} ${y + 90})`}>
          <g className="hp-bob" style={late(i, 1.3)} stroke={colour(i)} strokeWidth="2">
            <rect x={x} y={y} width="140" height="180" rx="12" fill={colour(i)} fillOpacity="0.07" />
            <line x1={x + 20} y1={y + 34} x2={x + 90} y2={y + 34} strokeWidth="6" />
            {list(5).map((r) => <line key={r} x1={x + 20} y1={y + 64 + r * 22} x2={x + 120 - ((r + i) % 3) * 18} y2={y + 64 + r * 22} className="hp-dash" />)}
          </g>
        </g>
      ))}
      <path d="M-20 560 C 80 500 120 600 210 540 S 340 500 420 560 S 560 560 640 520" stroke={O} strokeWidth="3" className="hp-draw" />
      <path d="M1120 250 l 80 -80 22 22 -80 80 -30 8 z M1184 186 l 22 22" stroke={O} strokeWidth="4" strokeLinejoin="round" className="hp-wander" />
    </>
  ),
  // Contact: paper planes crossing and a map pin sending out signal.
  contact: () => (
    <>
      {[[760, 150, -8], [980, 70, 10], [1240, 180, -16], [860, 430, 6], [1200, 430, 14]].map(([x, y, turn], i) => (
        <g key={x} transform={`rotate(${turn} ${x} ${y})`}>
          <path d={`M${x} ${y} l 96 -34 -30 92 -22 -36 z M${x + 44} ${y + 22} l 52 -56`} className="hp-bob" style={late(i, 1.1)} stroke={colour(i)} strokeWidth="2.5" strokeLinejoin="round" fill={colour(i)} fillOpacity="0.1" />
          <path d={`M${x - 220} ${y + 70} Q ${x - 110} ${y - 30} ${x - 8} ${y + 4}`} className="hp-dash" stroke={colour(i)} strokeWidth="2" />
        </g>
      ))}
      <path d="M1080 250 c -40 0 -66 30 -66 64 c 0 48 66 100 66 100 s 66 -52 66 -100 c 0 -34 -26 -64 -66 -64 z" stroke={O} strokeWidth="3" className="hp-wander" />
      {list(3).map((i) => <circle key={i} cx="1080" cy="316" r="80" stroke={colour(i)} strokeWidth="2" className="hp-ripple" style={late(i, 1.6)} />)}
    </>
  ),
};

export default function HeroPattern({ variant }) {
  const Art = art[variant];
  if (!Art) return null;
  return (
    <svg aria-hidden viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" fill="none" className="hp">
      <Art />
    </svg>
  );
}
