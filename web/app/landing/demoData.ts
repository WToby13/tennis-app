/**
 * The example match the landing page shows off: Maya vs Jonas. Illustrative
 * only — generated deterministically so the server render and every visit
 * draw the same picture. Shapes follow the real analysis (lib/matchStats.ts):
 * court metres, the hitter's end on the left in top-down views.
 */

export const HALF = 11.885, SERVICE = 6.4, SINGLES = 4.115, DOUBLES = 5.485;

export type Who = "A" | "B";
export const PEOPLE: Record<Who, { name: string; colour: string; kit: [string, string] }> = {
  A: { name: "Maya", colour: "#f0954e", kit: ["#f0954e", "#2b2f3a"] },
  B: { name: "Jonas", colour: "#64a2ec", kit: ["#64a2ec", "#f4eee4"] },
};

/** Head-to-head numbers, [label, Maya, Jonas, unit]. */
export const HEAD_TO_HEAD: [string, number, number, string][] = [
  ["Serve, avg", 128, 136, "km/h"],
  ["Serve, max", 151, 163, "km/h"],
  ["Rally shot, avg", 84, 88, "km/h"],
  ["1st serves in", 58, 51, "%"],
  ["Landed in", 71, 64, "%"],
  ["Into the net", 12, 17, "%"],
  ["Ran in rallies", 1840, 2210, "m"],
];

export const MATCH_TOTALS: [string, string][] = [
  ["58", "points"],
  ["412", "shots tracked"],
  ["23", "shots, longest rally"],
  ["4.1 km", "run between them"],
];

const r2 = (v: number) => Math.round(v * 100) / 100;

export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}
export const gauss = (r: () => number) => {
  const u = Math.max(1e-9, r()), v = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};

export interface DemoShot {
  serve: boolean;
  /** Struck from, hitter's half (y < 0). */
  from: [number, number];
  /** Bounced, far half (y > 0). */
  at: [number, number];
  speed: number;
  call: "in" | "out";
}

/** A player's shots, seen from their own end. */
export function shotsFor(who: Who): DemoShot[] {
  const r = rng(who === "A" ? 11 : 29);
  const out: DemoShot[] = [];
  const lean = who === "A" ? -1 : 1; // Maya favours cross-court to the left, Jonas the right
  for (let i = 0; i < 64; i++) {
    const serve = i % 6 === 0;
    let from: [number, number], at: [number, number];
    if (serve) {
      const side = i % 12 === 0 ? 1 : -1;
      from = [side * (0.6 + r() * 0.6), -HALF - 0.3];
      at = [-side * (0.6 + r() * 3.2), 3.6 + r() * 3.2];
    } else {
      from = [gauss(r) * 2.1, -HALF + 0.2 - Math.abs(gauss(r)) * 1.4 + (r() < 0.15 ? 5 : 0)];
      at = [lean * 1.6 + gauss(r) * 2.2, 8.0 + gauss(r) * 2.0];
    }
    const call = Math.abs(at[0]) > SINGLES || at[1] > HALF || (serve && at[1] > SERVICE) ? "out" : "in";
    const speed = serve ? (who === "A" ? 118 : 124) + r() * 40 : 62 + r() * 46;
    // Rounded so the server and the browser agree to the last digit (their
    // Math.log/cos can differ in the final bit, which breaks hydration).
    from = [r2(from[0]), r2(from[1])];
    at = [r2(at[0]), r2(at[1])];
    out.push({ serve, from, at, speed: Math.round(speed), call });
  }
  return out;
}

/** Where each player stood during points: a blurred grid over their own half. */
export function heatFor(who: Who) {
  const blobs =
    who === "A"
      ? [
          { x: 0.4, y: -12.6, sx: 1.6, sy: 0.9, w: 1 },
          { x: -2.6, y: -12.2, sx: 1.0, sy: 0.8, w: 0.65 },
          { x: 2.9, y: -12.0, sx: 0.9, sy: 0.8, w: 0.45 },
          { x: 0.8, y: -7.5, sx: 1.4, sy: 1.0, w: 0.22 },
        ]
      : [
          { x: -0.6, y: -13.4, sx: 1.9, sy: 1.1, w: 1 },
          { x: 2.4, y: -13.0, sx: 1.1, sy: 0.9, w: 0.7 },
          { x: -3.2, y: -12.4, sx: 0.8, sy: 0.7, w: 0.35 },
        ];
  const cell = 0.5;
  const cells: { x: number; y: number; v: number }[] = [];
  for (let y = -HALF - 3.5; y < -2; y += cell) {
    for (let x = -DOUBLES - 1; x < DOUBLES + 1; x += cell) {
      let v = 0;
      for (const b of blobs) v += b.w * Math.exp(-(((x - b.x) / b.sx) ** 2 + ((y - b.y) / b.sy) ** 2) / 2);
      if (v > 0.04) cells.push({ x: r2(x), y: r2(y), v: Math.round(v * 1000) / 1000 });
    }
  }
  const max = Math.max(...cells.map((c) => c.v));
  return { cells, cell, max };
}

/** Nine zones of the hitter's half by where shots were hit from, with how many went in. */
export function zonesFor(shots: DemoShot[]) {
  const zones = Array.from({ length: 9 }, () => ({ inn: 0, n: 0 }));
  for (const s of shots) {
    if (s.serve) continue;
    const [x, y] = s.from;
    const deep = y < -HALF + 1 ? 0 : y < -SERVICE ? 1 : 2;
    const across = x < -SINGLES / 3 ? 0 : x > SINGLES / 3 ? 2 : 1;
    const z = zones[deep * 3 + across];
    z.n++;
    if (s.call === "in") z.inn++;
  }
  return zones;
}
