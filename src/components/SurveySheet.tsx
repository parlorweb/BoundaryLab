import { azimuthToBearing, formatDms, inverse } from '../lib/math';

const W = 600;
const H = 320;
const FT_PER_UNIT = 2;
const ORIGIN = { n: 5600, e: 10000 };

/** Station coordinates in feet. Every label on the sheet is computed from these. */
const STATIONS = [
  { n: 5106, e: 10186 },
  { n: 5446, e: 10148 },
  { n: 5492, e: 10588 },
  { n: 5268, e: 10986 },
  { n: 5082, e: 10704 },
];

const px = (s: { n: number; e: number }) => ({
  x: (s.e - ORIGIN.e) / FT_PER_UNIT,
  y: (ORIGIN.n - s.n) / FT_PER_UNIT,
});

function courses() {
  return STATIONS.map((from, i) => {
    const to = STATIONS[(i + 1) % STATIONS.length];
    const { distance, azimuth } = inverse(from.n, from.e, to.n, to.e);
    const b = azimuthToBearing(azimuth);
    const a = px(from);
    const z = px(to);
    let angle = (Math.atan2(z.y - a.y, z.x - a.x) * 180) / Math.PI;
    if (angle > 90) angle -= 180;
    if (angle < -90) angle += 180;
    return {
      x: (a.x + z.x) / 2,
      y: (a.y + z.y) / 2,
      angle,
      bearing: `${b.ns} ${formatDms(b.angle)} ${b.ew}`,
      distance: `${distance.toFixed(2)}'`,
    };
  });
}

function acres() {
  const twice = STATIONS.reduce((sum, s, i) => {
    const t = STATIONS[(i + 1) % STATIONS.length];
    return sum + s.e * t.n - t.e * s.n;
  }, 0);
  return Math.abs(twice) / 2 / 43560;
}

function height(x: number, y: number) {
  const hill = (cx: number, cy: number, rx: number, ry: number, h: number) =>
    h * Math.exp(-(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2));
  return (
    hill(150, 70, 170, 110, 62) +
    hill(480, 230, 150, 120, 74) +
    hill(330, 330, 120, 70, -26) +
    hill(590, 30, 120, 90, 38) +
    hill(20, 290, 110, 90, 34) +
    5 * Math.sin(x / 47) * Math.cos(y / 39)
  );
}

/** Marching squares over the height field, one path string per contour weight. */
function contours() {
  const cell = 10;
  const paths = { minor: '', index: '' };
  for (let level = -20, i = 0; level <= 90; level += 5, i += 1) {
    let d = '';
    for (let y = 0; y < H; y += cell) {
      for (let x = 0; x < W; x += cell) {
        const v = [height(x, y), height(x + cell, y), height(x + cell, y + cell), height(x, y + cell)];
        const at = (a: number, b: number) => ((level - v[a]) / (v[b] - v[a])) * cell;
        const crossings: [number, number][] = [];
        if (v[0] < level !== v[1] < level) crossings.push([x + at(0, 1), y]);
        if (v[1] < level !== v[2] < level) crossings.push([x + cell, y + at(1, 2)]);
        if (v[3] < level !== v[2] < level) crossings.push([x + at(3, 2), y + cell]);
        if (v[0] < level !== v[3] < level) crossings.push([x, y + at(0, 3)]);
        for (let k = 0; k + 1 < crossings.length; k += 2) {
          const [p, q] = [crossings[k], crossings[k + 1]];
          d += `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
        }
      }
    }
    paths[i % 5 === 4 ? 'index' : 'minor'] += d;
  }
  return paths;
}

const CONTOURS = contours();
const COURSES = courses();
const ACRES = acres();

export function SurveySheet() {
  const points = STATIONS.map(px);
  return (
    <svg className="survey-sheet" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="sheet-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" className="sheet-grid" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#sheet-grid)" />
      <path d={CONTOURS.minor} className="sheet-contour" />
      <path d={CONTOURS.index} className="sheet-contour index" />
      <polygon points={points.map((p) => `${p.x},${p.y}`).join(' ')} className="sheet-line" />
      {COURSES.map((c) => (
        <g key={c.bearing} transform={`translate(${c.x} ${c.y}) rotate(${c.angle})`} className="sheet-label">
          <text y="-7">{c.bearing}</text>
          <text y="16">{c.distance}</text>
        </g>
      ))}
      {points.map((p, i) => (
        <g key={i} className="sheet-station">
          {i === 0 ? <path d={`M${p.x} ${p.y - 8}l7.5 12.5h-15z`} /> : <circle cx={p.x} cy={p.y} r="4.5" />}
          <circle cx={p.x} cy={p.y} r="1.2" className="dot" />
        </g>
      ))}
      <text x={(points[0].x + points[2].x + points[3].x) / 3} y="168" className="sheet-area">
        {ACRES.toFixed(3)} ac
      </text>
      <g transform="translate(562 40)" className="sheet-north">
        <path d="M0 -20V20M0 -20l-6 12M0 -20l6 12" />
        <text y="34">N</text>
      </g>
    </svg>
  );
}
