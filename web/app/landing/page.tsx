import type { Metadata } from "next";
import Link from "next/link";
import { APP_STORE_URL, LAUNCH_WINDOW, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";
import { CourtLab } from "./CourtLab";
import { MATCH_TOTALS, PEOPLE } from "./demoData";
import { FAQ } from "./faq";
import { LandingJsonLd } from "./jsonld";
import { Breakdown, Reveal } from "./Motion";

export const metadata: Metadata = {
  // `absolute` so the root layout's "· Ojo Tennis" suffix isn't appended to a
  // title that already carries the brand.
  title: { absolute: `${SITE_NAME} — match stats, heat maps and match reports from your iPhone` },
  description: SITE_DESCRIPTION,
  // Self-canonical. `/` 307s here for anyone signed out, and pointing the
  // canonical back at a redirecting URL just makes both ends ambiguous.
  alternates: { canonical: "/landing" },
  // No `openGraph` override here on purpose: a page-level openGraph object
  // replaces the layout's wholesale, which drops og:site_name, og:locale and —
  // worst of all — the auto-injected og:image from app/opengraph-image.tsx.
};

const TICKER = ["Serve speed", "Shot placement", "Heat maps", "% in", "1st serves in", "Distance run", "Best rallies", "Every point indexed", "Slow motion", "Head to head"];

const STEPS = [
  { n: "01", h: "Hang it.", p: "Your iPhone on the back fence." },
  { n: "02", h: "Play.", p: "One tap records the whole match." },
  { n: "03", h: "Get the report.", p: "Every shot tracked. Every stat counted." },
];

function AppButtons({ center = false }: { center?: boolean }) {
  return (
    <div className={`lp-ctas ${center ? "center" : ""}`}>
      <a href={APP_STORE_URL} className="lp-btn">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.6 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-4M14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4" />
        </svg>
        Get the iPhone app
      </a>
      <Link href="/sign-up" className="lp-btn ghost">
        Create a free account
      </Link>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="lp">
      <LandingJsonLd />

      <nav className="lp-nav">
        <div className="lp-wrap lp-nav-in">
          <Link href="/landing" className="lp-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" width={30} height={30} />
            Ojo Tennis
          </Link>
          <div className="lp-nav-links">
            <a href="#stats">Stats</a>
            <a href="#court">Heat maps</a>
            <a href="#share">Share</a>
            <a href="#faq">FAQ</a>
            <Link href="/sign-in">Sign in</Link>
            <a href={APP_STORE_URL} className="lp-btn sm">
              Get the app
            </a>
          </div>
        </div>
      </nav>

      {/* ---- Hero ---- */}
      <header className="lp-hero">
        <div className="lp-glow" aria-hidden="true" />
        <div className="lp-wrap">
          <span className="lp-badge">
            <i /> Launching in Toronto &amp; Copenhagen · {LAUNCH_WINDOW}
          </span>
          <h1 className="lp-h1">
            Every shot.
            <br />
            <span className="lp-grad">Every stat.</span>
          </h1>
          {/* The definitional sentence: what a crawler or answer engine quotes. */}
          <p className="lp-sub">
            <strong>Ojo Tennis</strong> turns your iPhone into a pro-level match tracker. Hang it on
            the fence, play, and get the full report.
          </p>
          <AppButtons />
        </div>
      </header>

      {/* ---- Ticker ---- */}
      <div className="lp-ticker" aria-hidden="true">
        <div className="lp-ticker-in">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i}>
              {t} <i>●</i>
            </span>
          ))}
        </div>
      </div>

      {/* ---- Steps ---- */}
      <section className="lp-sec">
        <div className="lp-wrap">
          <Reveal>
            <p className="lp-kicker">No hardware. No one filming.</p>
            <h2 className="lp-h2">One phone is the whole setup.</h2>
          </Reveal>
          <div className="lp-steps">
            {STEPS.map((s) => (
              <Reveal key={s.n} className="lp-step">
                <span className="lp-step-n">{s.n}</span>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Breakdown ---- */}
      <section className="lp-sec" id="stats">
        <div className="lp-wrap lp-split">
          <Reveal>
            <p className="lp-kicker">The full breakdown</p>
            <h2 className="lp-h2">
              TV stats.
              <br />
              Tuesday-night match.
            </h2>
            <p className="lp-p">Serve speed, % in, first serves, errors, distance run — head to head, for both of you.</p>
            <div className="lp-totals">
              {MATCH_TOTALS.map(([v, l]) => (
                <div key={l}>
                  <b>{v}</b>
                  <span>{l}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <Breakdown />
          </Reveal>
        </div>
      </section>

      {/* ---- Court lab ---- */}
      <section className="lp-sec" id="court">
        <div className="lp-wrap">
          <Reveal className="lp-center">
            <p className="lp-kicker">Shot placement · Heat maps · Zones</p>
            <h2 className="lp-h2">See your game from above.</h2>
            <p className="lp-p">Where you hit from. Where it landed. Where you really stand. Try it.</p>
          </Reveal>
          <Reveal>
            <CourtLab />
          </Reveal>
        </div>
      </section>

      {/* ---- Big claims ---- */}
      <section className="lp-sec">
        <div className="lp-wrap lp-bigs">
          {[
            ["Every point.", "Found for you. Jump rally to rally — no scrubbing."],
            ["Your best rallies.", "Ranked by pace, length and running. One tap to relive."],
            ["Slow it down.", "Frame by frame. See the toss drift and the late split step."],
          ].map(([h, p]) => (
            <Reveal key={h} className="lp-big">
              <h3>{h}</h3>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---- Share ---- */}
      <section className="lp-sec" id="share">
        <div className="lp-wrap lp-split rev">
          <Reveal>
            <p className="lp-kicker">Built to be shared</p>
            <h2 className="lp-h2">
              Send it to
              <br />
              who you played.
            </h2>
            <p className="lp-p">One link. They get the match and the full report — and it lands in their library too. Your coach as well.</p>
            <ul className="lp-ticks">
              <li>Private until you share</li>
              <li>Comments at the exact moment</li>
              <li>Revoke any link, any time</li>
            </ul>
          </Reveal>
          <Reveal className="lp-phone-wrap">
            <div className="lp-phone" aria-label="Example: sharing a match report in a chat" role="img">
              <div className="lp-phone-top">
                <b>Jonas</b>
                <span>tennis Tuesdays 🎾</span>
              </div>
              <div className="lp-msgs">
                <div className="lp-msg me">Good match! Here&rsquo;s the report 👀</div>
                <div className="lp-msg me card">
                  <div className="lp-card-k">Ojo Tennis · Match report</div>
                  <div className="lp-card-h">
                    <span style={{ color: PEOPLE.A.colour }}>Maya</span> vs <span style={{ color: PEOPLE.B.colour }}>Jonas</span>
                  </div>
                  <div className="lp-card-stats">
                    <span><b>163</b> km/h top serve</span>
                    <span><b>412</b> shots</span>
                    <span><b>58</b> points</span>
                  </div>
                  <div className="lp-card-url">ojotennis.com</div>
                </div>
                <div className="lp-msg them">163?! I knew my serve was a weapon</div>
                <div className="lp-msg them">ok but why am I standing 3 m behind the baseline 😅</div>
                <div className="lp-msg me">Rematch Thursday. Recording it.</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- Cities ---- */}
      <section className="lp-sec">
        <div className="lp-wrap">
          <Reveal className="lp-center">
            <p className="lp-kicker">{LAUNCH_WINDOW}</p>
            <h2 className="lp-h2">First up.</h2>
          </Reveal>
          <div className="lp-cities">
            <Reveal className="lp-city">
              <span>Canada</span>
              <h3>Toronto</h3>
              <p>From the bubbles to the city courts.</p>
            </Reveal>
            <Reveal className="lp-city dk">
              <span>Danmark</span>
              <h3>København</h3>
              <p lang="da">Din kamp i tal.</p>
            </Reveal>
          </div>
          <p className="lp-p lp-center lp-clubs">
            Club, coach or league organiser? <a href="mailto:support@ojotennis.com">Let&rsquo;s talk.</a>
          </p>
        </div>
      </section>

      {/* ---- FAQ ---- */}
      <section className="lp-sec" id="faq">
        <div className="lp-wrap lp-narrow">
          <h2 className="lp-h2 lp-center">Questions</h2>
          <div className="faq">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="faq-item">
                <summary>
                  <h3>{q}</h3>
                </summary>
                <p className="muted">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Final CTA ---- */}
      <section className="lp-final">
        <div className="lp-glow" aria-hidden="true" />
        <div className="lp-wrap lp-center">
          <h2 className="lp-h1 sm">
            See what your
            <br />
            <span className="lp-grad">game really looks like.</span>
          </h2>
          <p className="lp-sub">Free during early access.</p>
          <AppButtons center />
        </div>
      </section>

      <footer className="lp-foot">
        <div className="lp-wrap lp-foot-in">
          <span>© {new Date().getFullYear()} Ojo Tennis · Toronto · København</span>
          <span className="lp-foot-links">
            <a href={APP_STORE_URL}>App Store</a>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/sign-in">Sign in</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
