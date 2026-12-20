/**
 * The decorative background behind heroes and the closing call to action.
 *
 * The blurred colour field is the current look. The three drawings after it
 * are the colour options being previewed; the stylesheet shows one of them
 * according to the theme set on <html>.
 */

/* Deterministic pseudo-random numbers, so server and client draw the same. */
function series(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/* A · Signal: observations scattered around a fitted line. */
const rand = series(7);
const POINTS = Array.from({ length: 96 }, (_, i) => {
  const x = 30 + rand() * 950;
  const noise = (rand() + rand() + rand() - 1.5) * 120;
  const y = 648 - 0.56 * (x - 20) + noise;
  return { x: r1(x), y: r1(y), r: r1(3 + rand() * 3.4), hot: i % 5 === 0 };
});

/* B · Cobalt: an area chart drawn as a halftone. */
const STEP = 26;
const DOTS: Array<{ x: number; y: number; r: number }> = [];
for (let cx = STEP / 2; cx < 1000; cx += STEP) {
  const t = cx / 1000;
  const eased = t * t * (3 - 2 * t);
  const edge = 590 - 400 * eased + 26 * Math.sin(cx / 74);
  for (let cy = STEP / 2; cy < 720; cy += STEP) {
    const depth = cy - edge;
    const r = depth < 0 ? 1.1 : 2 + 8.6 * Math.max(0, 1 - depth / 330);
    DOTS.push({ x: cx, y: cy, r: r1(r) });
  }
}

/* C · Heritage: rings of measurement around one point. */
const RINGS = [56, 104, 162, 232, 314, 408, 514, 632, 762];
const READINGS = [
  { ring: 2, deg: -38 },
  { ring: 3, deg: 152 },
  { ring: 4, deg: -112 },
  { ring: 5, deg: 24 },
  { ring: 5, deg: 201 },
  { ring: 6, deg: -64 },
  { ring: 7, deg: 118 },
].map(({ ring, deg }) => {
  const a = (deg * Math.PI) / 180;
  return { x: r1(730 + RINGS[ring] * Math.cos(a)), y: r1(400 + RINGS[ring] * Math.sin(a)) };
});

export function Mesh() {
  return (
    <>
      <div className="mesh" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>

      <svg className="scene f-signal" viewBox="0 0 1000 720" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <path className="f-band" d="M20 578 Q505 369 990 30 L990 180 Q505 384 20 718 Z" />
        {POINTS.map((p, i) => (
          <circle key={i} className={p.hot ? 'f-hot' : 'f-pt'} cx={p.x} cy={p.y} r={p.r} />
        ))}
        <path className="f-fit" d="M20 648 L990 105" />
        <text className="f-note" x="978" y="78" textAnchor="end">
          ŷ = β₀ + β₁x
        </text>
      </svg>

      <svg className="scene f-cobalt" viewBox="0 0 1000 720" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        {DOTS.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.r} />
        ))}
      </svg>

      <svg className="scene f-heritage" viewBox="0 0 1000 720" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <path className="f-axis" d="M0 400 H1000 M730 0 V720" />
        {RINGS.map((r) => (
          <circle key={r} className="f-ring" cx="730" cy="400" r={r} />
        ))}
        {READINGS.map((p, i) => (
          <circle key={i} className="f-read" cx={p.x} cy={p.y} r="4.5" />
        ))}
        <circle className="f-core" cx="730" cy="400" r="7" />
      </svg>
    </>
  );
}
