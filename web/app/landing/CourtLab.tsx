"use client";

import { useMemo, useState } from "react";
import { DOUBLES, HALF, PEOPLE, SERVICE, SINGLES, heatFor, shotsFor, zonesFor, type DemoShot, type Who } from "./demoData";

/**
 * The match from above, the way the real Shot analysis draws it: hitter on the
 * left playing to the right. Three views of the example match — placement,
 * heat map, zones — switchable by player. Everything is hoverable.
 */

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

type View = "placement" | "heat" | "zones";
type Kind = "all" | "serve" | "rally";
const VIEWS: [View, string][] = [["placement", "Shot placement"], ["heat", "Heat map"], ["zones", "Zones"]];

export function CourtLab() {
  const [view, setView] = useState<View>("placement");
  const [who, setWho] = useState<Who>("A");
  const [kind, setKind] = useState<Kind>("all");
  const [hot, setHot] = useState<number | null>(null);

  const shots = useMemo(() => shotsFor(who), [who]);
  const heat = useMemo(() => heatFor(who), [who]);
  const zones = useMemo(() => zonesFor(shots), [shots]);
  const shown = shots.map((s, i) => ({ s, i })).filter(({ s }) => kind === "all" || (kind === "serve") === s.serve);
  const colour = PEOPLE[who].colour;
  const hotShot: DemoShot | null = hot === null ? null : shots[hot];
  const inPct = Math.round((100 * shown.filter(({ s }) => s.call === "in").length) / Math.max(1, shown.length));
  const avg = Math.round(shown.reduce((a, { s }) => a + s.speed, 0) / Math.max(1, shown.length));

  const caption =
    view === "placement"
      ? hotShot
        ? `${PEOPLE[who].name} · ${hotShot.serve ? "Serve" : "Rally shot"} · ${hotShot.speed} km/h · ${hotShot.call === "in" ? "In" : "Out"} — in the app, tap to watch it`
        : `${shown.length} shots · ${inPct}% in · ${avg} km/h average. Hover a shot.`
      : view === "heat"
        ? `Where ${PEOPLE[who].name} stood while the ball was in play. Brighter = more time.`
        : `${PEOPLE[who].name}'s half in nine zones by where each shot was hit from, and how many went in.`;

  return (
    <div className="lp-lab">
      <div className="lp-lab-bar">
        <div className="lp-tabs" role="tablist" aria-label="Court view">
          {VIEWS.map(([v, l]) => (
            <button key={v} role="tab" aria-selected={view === v} className={view === v ? "on" : ""} onClick={() => { setView(v); setHot(null); }}>
              {l}
            </button>
          ))}
        </div>
        <div className="lp-chips">
          {(["A", "B"] as Who[]).map((w) => (
            <button
              key={w}
              aria-pressed={who === w}
              className={`lp-chip ${who === w ? "on" : ""}`}
              style={who === w ? { background: PEOPLE[w].colour, borderColor: PEOPLE[w].colour } : { borderColor: PEOPLE[w].colour }}
              onClick={() => { setWho(w); setHot(null); }}
            >
              {PEOPLE[w].name}
            </button>
          ))}
          {view === "placement" &&
            ([["all", "All"], ["serve", "Serves"], ["rally", "Rally"]] as [Kind, string][]).map(([k, l]) => (
              <button key={k} aria-pressed={kind === k} className={`lp-chip ghost ${kind === k ? "on" : ""}`} onClick={() => { setKind(k); setHot(null); }}>
                {l}
              </button>
            ))}
        </div>
      </div>

      <svg className="lp-court" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Example ${VIEWS.find(([v]) => v === view)![1].toLowerCase()} for ${PEOPLE[who].name}`}>
        <defs>
          <filter id="lab-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation={heat.cell * S * 0.45} />
          </filter>
        </defs>
        <rect x={0} y={0} width={W} height={H} rx={14} fill="#8a4a30" />
        <rect x={U(-HALF)} y={V(-DOUBLES)} width={2 * HALF * S} height={2 * DOUBLES * S} fill="#a35a3a" />

        {view === "heat" && (
          <g filter="url(#lab-blur)" key={`heat-${who}`} className="lp-fade">
            {heat.cells.map(({ x, y, v }, k) => (
              <rect key={k} x={U(y)} y={V(x)} width={heat.cell * S + 0.5} height={heat.cell * S + 0.5} fill="#ffd84d" opacity={Math.round(Math.min(1, Math.pow(v / heat.max, 0.45) * 1.15) * 1000) / 1000} />
            ))}
          </g>
        )}

        {view === "zones" && (
          <g key={`zones-${who}`} className="lp-fade">
            {zones.map(({ inn, n }, z) => {
              const deep = Math.floor(z / 3), across = z % 3;
              const ys = [[-HALF - PAD_L + 0.4, -HALF + 1], [-HALF + 1, -SERVICE], [-SERVICE, 0]][deep];
              const xs = [[-DOUBLES - PAD_W + 0.4, -SINGLES / 3], [-SINGLES / 3, SINGLES / 3], [SINGLES / 3, DOUBLES + PAD_W - 0.4]][across];
              const pct = n ? Math.round((100 * inn) / n) : null;
              const hue = pct === null ? "#fff6e0" : pct >= 70 ? "#7fd18b" : pct >= 55 ? "#f2c14e" : "#ef6f62";
              const cx = U((ys[0] + ys[1]) / 2), cy = V((xs[0] + xs[1]) / 2);
              return (
                <g key={z}>
                  <rect x={U(ys[0]) + 2} y={V(xs[0]) + 2} width={(ys[1] - ys[0]) * S - 4} height={(xs[1] - xs[0]) * S - 4} rx={8} fill={hue} opacity={0.18 + (n / 30) * 0.4} />
                  <text x={cx} y={cy + 4} textAnchor="middle" className="lp-zone-pct">{pct === null ? "–" : `${pct}%`}</text>
                  <text x={cx} y={cy + 26} textAnchor="middle" className="lp-zone-n">{n} shots</text>
                </g>
              );
            })}
          </g>
        )}

        <g pointerEvents="none">
          {LINES.map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={U(y1)} y1={V(x1)} x2={U(y2)} y2={V(x2)} stroke="#f6efe4" strokeWidth={2} />
          ))}
          <line x1={U(0)} y1={V(-DOUBLES - 0.9)} x2={U(0)} y2={V(DOUBLES + 0.9)} stroke="#f6efe4" strokeOpacity={0.7} strokeWidth={4} />
        </g>

        {view === "placement" && hotShot && (
          <line x1={U(hotShot.from[1])} y1={V(hotShot.from[0])} x2={U(hotShot.at[1])} y2={V(hotShot.at[0])} stroke={colour} strokeWidth={3.5} pointerEvents="none" />
        )}
        {view === "placement" && (
          <g key={`${who}-${kind}`}>
            {shown.map(({ s, i }, n) => {
              const dim = hot !== null && hot !== i;
              const bx = U(s.at[1]), by = V(s.at[0]);
              return (
                <g
                  key={i}
                  className="lp-dot"
                  style={{ animationDelay: `${n * 14}ms` }}
                  opacity={dim ? 0.2 : 1}
                  tabIndex={0}
                  role="button"
                  aria-label={`${s.serve ? "Serve" : "Rally shot"}, ${s.speed} km/h, ${s.call}`}
                  onMouseEnter={() => setHot(i)}
                  onMouseLeave={() => setHot((h) => (h === i ? null : h))}
                  onFocus={() => setHot(i)}
                  onBlur={() => setHot((h) => (h === i ? null : h))}
                >
                  <circle cx={U(s.from[1])} cy={V(s.from[0])} r={6} fill="none" stroke={colour} strokeWidth={2.5} />
                  <circle cx={bx} cy={by} r={14} fill="transparent" />
                  {s.call === "out" ? (
                    <g stroke={colour} strokeWidth={3} strokeLinecap="round">
                      <line x1={bx - 6.5} y1={by - 6.5} x2={bx + 6.5} y2={by + 6.5} />
                      <line x1={bx - 6.5} y1={by + 6.5} x2={bx + 6.5} y2={by - 6.5} />
                    </g>
                  ) : (
                    <circle cx={bx} cy={by} r={7.5} fill={colour} stroke="#2a1a12" strokeWidth={1.5} />
                  )}
                </g>
              );
            })}
          </g>
        )}
        <text x={U(-HALF / 2)} y={26} textAnchor="middle" className="lp-courtlabel">
          {view === "heat" ? "POSITION IN POINTS" : view === "zones" ? "HIT FROM · % IN" : "HIT FROM"}
        </text>
        <text x={U(HALF / 2)} y={26} textAnchor="middle" className="lp-courtlabel">
          {view === "placement" ? "BOUNCED" : ""}
        </text>
      </svg>
      <p className="lp-lab-cap" aria-live="polite">{caption}</p>
    </div>
  );
}
