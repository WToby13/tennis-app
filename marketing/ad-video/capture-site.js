// Captures the real landing page, scrolled and clicked like a person would,
// one JPEG per video frame (30 fps) into site/. Needs the site running:
//   cd web && npm run dev:local        (http://localhost:3100)
//   node marketing/ad-video/capture-site.js [url]
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const URL = process.argv[2] || "http://localhost:3100/landing";
const OUT = path.join(__dirname, "site");
const FPS = 30, SECONDS = 7.6;

const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * u * (u * (u * 6 - 15) + 10));
const lin = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "html{scroll-behavior:auto!important} nextjs-portal{display:none!important}" });
  await page.waitForTimeout(800);

  const top = (sel, off) => page.evaluate(([s, o]) => document.querySelector(s).getBoundingClientRect().top + scrollY + o, [sel, off]);
  // Scroll keyframes: [time, y]
  const stats = await top("#stats", -40);
  const court = await top("#court", 210);
  const K = [[0, 0], [0.6, 0], [2.2, 140], [2.65, stats], [3.9, stats + 90], [4.3, court], [7.6, court + 30]];
  const yAt = (t) => {
    let i = 0;
    while (i < K.length - 2 && K[i + 1][0] <= t) i++;
    const [t0, y0] = K[i], [t1, y1] = K[i + 1];
    return y0 + (y1 - y0) * ease(lin(t, t0, t1));
  };
  const clicks = [[5.5, "Heat map"], [6.7, "Zones"]];

  const n = Math.round(SECONDS * FPS);
  for (let f = 0; f < n; f++) {
    const t = f / FPS;
    for (const c of clicks) {
      if (!c.done && t >= c[0]) { await page.getByRole("tab", { name: c[1], exact: true }).first().click(); c.done = true; await page.waitForTimeout(60); }
    }
    await page.evaluate((y) => window.scrollTo(0, y), yAt(t));
    await page.waitForTimeout(16);
    await page.screenshot({ path: path.join(OUT, `${String(f).padStart(5, "0")}.jpg`), type: "jpeg", quality: 88 });
  }
  await browser.close();
  console.log(`captured ${n} frames of ${URL}`);
})();
