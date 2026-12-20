# Ojo Tennis ad / header video

A 24-second, 1920×1080 cut built only from real material:

- **frames/f1–f6.jpg:** six screenshots of one real rally on ojotennis.com/watch with tracking on (Tobias vs Paddy, clay, Oct 2026), cropped to the video picture by `prep.py`.
- **site/:** the real landing page, scrolled and clicked by `capture-site.js` (generated, not committed).

`composition.html` draws any moment of the ad with `render(t)`:
- a virtual "drone" camera that pushes in, follows the ball and rolls slightly;
- the real frames cross-faded underneath;
- ball trails, bounce rings, big speed read-outs and the IN call, all taken from what Ojo measured (102 serve, 91 return, 70).

Ojo's own labels baked into the footage stay visible.

| Time | Beat |
|---|---|
| 0–1.4 s | HANG IT. / HIT RECORD. / PLAY. |
| 1.4–4 s | serve, tracking on |
| 4–6.5 s | camera follows the serve: 102 km/h, bounce IN |
| 6.5–8.6 s | Paddy's return: 91 km/h, bounce IN |
| 8.6–11 s | Tobias's forehand: 70 km/h |
| 11–13 s | "Every shot. Tracked." |
| 13–20.4 s | the site: report, head to head, shot placement, heat map, zones |
| 20.4–24 s | end card |

## Render

```sh
cd web && npm run dev:local                     # in another terminal
node marketing/ad-video/capture-site.js         # site/00000.jpg …
node marketing/ad-video/render.js out.mp4       # ~1.5 min
node marketing/ad-video/render.js --still 5.4 frame.png   # one frame, to check
```

The cut is silent. Add music in CapCut or DaVinci Resolve (see docs/MARKETING_2027.md).
