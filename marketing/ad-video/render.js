// Renders composition.html to an mp4: one screenshot per frame, then ffmpeg.
//   node marketing/ad-video/render.js [out.mp4] [--from s] [--to s] [--still s]
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? parseFloat(args[i + 1]) : d; };
const out = path.resolve(args.find((a) => a.endsWith(".mp4") || a.endsWith(".png")) || path.join(__dirname, "ojo-ad.mp4"));

(async () => {
  const siteFrames = fs.readdirSync(path.join(__dirname, "site")).filter((f) => f.endsWith(".jpg")).length;
  const browser = await chromium.launch({ args: ["--allow-file-access-from-files"] });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto("file://" + path.join(__dirname, "composition.html"));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  const { FPS, DURATION } = await page.evaluate(() => ({ FPS: window.FPS, DURATION: window.DURATION }));

  const still = opt("--still", null);
  if (still !== null) {
    // Warm up the camera-speed blur with the previous frame.
    await page.evaluate(([n, s]) => window.renderFrame(n, s), [Math.round(still * FPS) - 1, siteFrames]);
    await page.evaluate(([n, s]) => window.renderFrame(n, s), [Math.round(still * FPS), siteFrames]);
    await page.screenshot({ path: out });
    await browser.close();
    return;
  }

  const tmp = fs.mkdtempSync(path.join(require("os").tmpdir(), "ojo-ad-"));
  const from = Math.round(opt("--from", 0) * FPS), to = Math.round(opt("--to", DURATION) * FPS);
  for (let n = from; n < to; n++) {
    await page.evaluate(([n, s]) => window.renderFrame(n, s), [n, siteFrames]);
    await page.screenshot({ path: path.join(tmp, `${String(n - from).padStart(5, "0")}.jpg`), type: "jpeg", quality: 92 });
    if (n % 60 === 0) process.stdout.write(`${(n / FPS).toFixed(0)}s `);
  }
  await browser.close();
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", path.join(tmp, "%05d.jpg"),
    "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out]);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`\nwrote ${out}`);
})();
