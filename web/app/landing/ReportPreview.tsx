/**
 * An example match report for the landing page: two players' numbers and a
 * court drawn the way the real Shot analysis draws it (app/MatchStats.tsx) —
 * where one player stood during points on the left, where their shots bounced
 * on the right.
 *
 * Static and server-rendered: no data is fetched, and the numbers are
 * illustrative. It is labelled as an example on the page, because a visitor
 * should never mistake it for someone's real match.
 */

// Same court geometry and scale as MatchStats, so the two look like one product.
const HALF = 11.885, SERVICE = 6.4, SINGLES = 4.115, DOUBLES = 5.485;
const PAD_L = 4.8, PAD_W = 2.2, S = 22;
const W = (2 * HALF + 2 * PAD_L) * S, H = (2 * DOUBLES + 2 * PAD_W) * S;
const U = (y: number) => (y + HALF + PAD_L) * S;
const V = (x: number) => (x + DOUBLES + PAD_W) * S;
const LINES: [number, number, number, number][] = [
  [-DOUBLES, -HALF, DOUBLES, -HALF], [-DOUBLES, HALF, DOUBLES, HALF],
  [-DOUBLES, -HALF, -DOUBLES, HALF], [DOUBLES, -HALF, DOUBLES, HALF],
  [-SINGLES, -HALF, -SINGLES, HALF], [SINGLES, -HALF, SINGLES, HALF],
  [-SINGLES, SERVICE, SINGLES, SERVICE], [-SINGLES, -SERVICE, SINGLES, -SERVICE],
  [0, -SERVICE, 0, SERVICE],
];

// A small deterministic generator, so the server and every visit draw the same picture.
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}
const gauss = (r: () => number) => {
  const u = Math.max(1e-9, r()), v = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};

/** Where the player stood: mostly a metre behind the baseline, drifting to the ad side. */
function heatCells() {
  const cell = 0.5;
  const blobs = [
    { x: 0.4, y: -12.6, sx: 1.6, sy: 0.9, w: 1 },
    { x: -2.6, y: -12.2, sx: 1.0, sy: 0.8, w: 0.65 },
    { x: 2.9, y: -12.0, sx: 0.9, sy: 0.8, w: 0.45 },
    { x: 0.8, y: -7.5, sx: 1.4, sy: 1.0, w: 0.22 },
  ];
  const cells: { x: number; y: number; v: number }[] = [];
  for (let y = -HALF - 3.5; y < -2; y += cell) {
    for (let x = -DOUBLES - 1; x < DOUBLES + 1; x += cell) {
      let v = 0;
      for (const b of blobs) v += b.w * Math.exp(-(((x - b.x) / b.sx) ** 2 + ((y - b.y) / b.sy) ** 2) / 2);
      if (v > 0.04) cells.push({ x, y, v });
    }
  }
  return { cells, cell };
}

/** Where shots bounced: deep cross-court, some down the line, a few out. */
function bounces() {
  const r = rng(7);
  const out: { x: number; y: number; out: boolean }[] = [];
  const groups = [
    { x: -2.4, y: 8.6, sx: 1.1, sy: 1.6, n: 16 },
    { x: 2.6, y: 9.0, sx: 0.9, sy: 1.5, n: 9 },
    { x: 0.2, y: 4.2, sx: 1.6, sy: 1.2, n: 5 },
  ];
  for (const g of groups) {
    for (let i = 0; i < g.n; i++) {
      const x = g.x + gauss(r) * g.sx, y = g.y + gauss(r) * g.sy;
      out.push({ x, y, out: Math.abs(x) > SINGLES || y > HALF });
    }
  }
  // Two that went long, one wide: a believable error pattern.
  out.push({ x: -1.6, y: 12.6, out: true }, { x: 1.0, y: 12.3, out: true }, { x: -4.7, y: 7.4, out: true });
  return out;
}

const PLAYERS = [
  {
    name: "Maya",
    colour: "var(--player-a)",
    rows: [
      ["Serve, avg", "128", "km/h"],
      ["Serve, max", "151", "km/h"],
      ["1st serves in", "58", "%"],
      ["Landed in", "71", "%"],
      ["Into the net", "12", "%"],
      ["Ran in rallies", "1,840", "m"],
    ],
  },
  {
    name: "Jonas",
    colour: "var(--player-b)",
    rows: [
      ["Serve, avg", "136", "km/h"],
      ["Serve, max", "163", "km/h"],
      ["1st serves in", "51", "%"],
      ["Landed in", "64", "%"],
      ["Into the net", "17", "%"],
      ["Ran in rallies", "2,210", "m"],
    ],
  },
] as const;

export function ReportPreview() {
  const heat = heatCells();
  const max = Math.max(...heat.cells.map((c) => c.v));
  const dots = bounces();

  return (
    <figure className="mstats report-preview" aria-labelledby="report-preview-cap">
      <div className="report-head">
        <div>
          <span className="report-kicker">Match report</span>
          <strong>Maya vs Jonas · Tuesday Morning</strong>
        </div>
        <span className="report-meta">58 points · 412 shots · 1h 24m</span>
      </div>

      <div className="report-cards">
        {PLAYERS.map((p) => (
          <div key={p.name} className="mstats-card" style={{ borderTopColor: p.colour }}>
            <h4>{p.name}</h4>
            <dl>
              {p.rows.map(([dt, dd, unit]) => (
                <div key={dt}>
                  <dt>{dt}</dt>
                  <dd>
                    {dd}
                    <small> {unit}</small>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      <svg
        className="mstats-court report-court"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Example court view: on the left, a heat map of where Maya stood during points, mostly just behind the baseline; on the right, where her shots bounced, mostly deep and cross-court, with a few long or wide."
      >
        <defs>
          <filter id="rp-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation={heat.cell * S * 0.45} />
          </filter>
        </defs>
        <rect x={0} y={0} width={W} height={H} rx={12} fill="var(--court)" />
        <rect x={U(-HALF)} y={V(-DOUBLES)} width={2 * HALF * S} height={2 * DOUBLES * S} fill="var(--court-in)" />
        <g filter="url(#rp-blur)">
          {heat.cells.map(({ x, y, v }, k) => (
            <rect
              key={k}
              x={U(y)}
              y={V(x)}
              width={heat.cell * S + 0.5}
              height={heat.cell * S + 0.5}
              fill="var(--heat)"
              opacity={Math.min(1, Math.pow(v / max, 0.45) * 1.15)}
            />
          ))}
        </g>
        <g>
          {LINES.map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={U(y1)} y1={V(x1)} x2={U(y2)} y2={V(x2)} stroke="var(--court-line)" strokeWidth={2} />
          ))}
          <line x1={U(0)} y1={V(-DOUBLES - 0.9)} x2={U(0)} y2={V(DOUBLES + 0.9)} stroke="var(--court-line)" strokeOpacity={0.7} strokeWidth={4} />
        </g>
        {dots.map((d, i) =>
          d.out ? (
            <g key={i} stroke="var(--player-a)" strokeWidth={3} strokeLinecap="round">
              <line x1={U(d.y) - 6.5} y1={V(d.x) - 6.5} x2={U(d.y) + 6.5} y2={V(d.x) + 6.5} />
              <line x1={U(d.y) - 6.5} y1={V(d.x) + 6.5} x2={U(d.y) + 6.5} y2={V(d.x) - 6.5} />
            </g>
          ) : (
            <circle key={i} cx={U(d.y)} cy={V(d.x)} r={7} fill="var(--player-a)" stroke="var(--court-ink)" strokeWidth={1.5} />
          ),
        )}
        <text x={U(-HALF / 2)} y={24} textAnchor="middle" className="mstats-courtlabel">POSITION IN POINTS</text>
        <text x={U(HALF / 2)} y={24} textAnchor="middle" className="mstats-courtlabel">WHERE SHOTS BOUNCED</text>
      </svg>

      <figcaption id="report-preview-cap" className="report-caption">
        An example report. Left: where Maya stood while the ball was in play, brighter for more time. Right: where her
        shots bounced — <span className="mstats-key">●</span> in, <span className="mstats-key">×</span> out. In the app,
        every dot plays that shot.
      </figcaption>
    </figure>
  );
}
