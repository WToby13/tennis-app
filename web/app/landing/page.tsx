import type { Metadata } from "next";
import Link from "next/link";
import { APP_STORE_URL, LAUNCH_WINDOW, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";
import { FAQ } from "./faq";
import { LandingJsonLd } from "./jsonld";
import { ReportPreview } from "./ReportPreview";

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

const STEPS = [
  {
    n: "01",
    h: "Hang your phone on the back fence",
    p: "Landscape, behind the baseline, roughly at fence height. One tap records the whole match — both players, every point. The app tells you how much recording time your battery and storage have left.",
  },
  {
    n: "02",
    h: "Upload & Analyse",
    p: "One button. The match uploads in the background in chunks, so patchy club Wi-Fi doesn't cost you the file, and the analysis starts as soon as it lands.",
  },
  {
    n: "03",
    h: "Get your match report — and send it",
    p: "Stats for both players, shot placement, a court heat map and every point indexed. Send it to the person you played, your coach, or nobody at all.",
  },
];

/** What's in a match report. Each item is something the report actually shows today. */
const REPORT = [
  {
    h: "Head-to-head numbers",
    p: "Serve speed (average and fastest), rally-shot speed, first serves in, shots landed in, shots into the net and how far each player ran — side by side, under each player's name.",
  },
  {
    h: "Shot placement",
    p: "Where every shot was hit from and where it bounced, on a broadcast-style court. Filter by player, serve or rally shot, serving or receiving. Tap any shot to watch it.",
  },
  {
    h: "Court heat map",
    p: "Where you actually stood while the ball was in play. Most players are further back — or further to one side — than they think.",
  },
  {
    h: "Nine zones, % in",
    p: "Your half of the court split into nine zones by where you hit from, with how many of those shots went in. Find the spot your errors come from.",
  },
  {
    h: "Best rallies",
    p: "The most intense rallies of the match, ranked by length, pace and running — each drawn on a court, one tap from playing it.",
  },
  {
    h: "Every point, indexed",
    p: "Rallies and service games marked on the match timeline, so you jump point to point instead of scrubbing past changeovers and ball-collecting. Then slow it down, frame by frame.",
  },
];

const SHARING = [
  {
    h: "One link, both players",
    p: "Tennis is played in pairs, so every match has someone else who wants the report. They open your link and add the match to their own library — no re-upload, no second copy.",
  },
  {
    h: "Made for your coach",
    p: "Send a coach the actual match, with the numbers, before your next lesson. They see the same report you do and can comment at the exact moment, with @mentions and clickable timestamps.",
  },
  {
    h: "Private until you decide",
    p: "Every match is yours alone by default. Share a private link, post it to the players who follow you, or share nothing. Links can be revoked at any time.",
  },
];

export default function LandingPage() {
  return (
    <div className="landing">
      <LandingJsonLd />

      <div className="landing-nav">
        <span className="brand-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Ojo Tennis logo" width={34} height={34} />
          Ojo Tennis
        </span>
        <Link href="/sign-in" className="btn secondary">
          Sign in
        </Link>
      </div>

      <section className="landing-hero">
        <div className="eyebrow">Record · Analyse · Share</div>
        <h1 style={{ marginTop: 14 }}>
          Your match,
          <br />
          in numbers.
        </h1>
        {/* The definitional sentence. First thing a crawler or an answer engine
            reads after the H1, and the one most likely to be quoted whole. */}
        <p className="lead">
          <strong>Ojo Tennis</strong> turns a match filmed on your iPhone into a match report: serve
          speeds, shots in, shot placement and a court heat map for both players, with every point
          ready to replay — and a link to send it to the person you played.
        </p>
        <div className="cta-row">
          <a href={APP_STORE_URL} className="btn">
            Get the iPhone app
          </a>
          <Link href="/sign-up" className="btn secondary">
            Create a free account
          </Link>
        </div>
        <p className="landing-note">
          Launching in Toronto and Copenhagen in {LAUNCH_WINDOW}. Free during early access.
        </p>
      </section>

      <section className="landing-section" aria-label="An example match report">
        <ReportPreview />
      </section>

      <section className="landing-section" aria-labelledby="how">
        <h2 id="how" className="section-title">
          One phone. No hardware. No one filming.
        </h2>
        <ol className="steps">
          {STEPS.map((s) => (
            <li key={s.n} className="step">
              <span className="step-n">{s.n}</span>
              <h3>{s.h}</h3>
              <p className="muted">{s.p}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="landing-section" aria-labelledby="report">
        <h2 id="report" className="section-title">
          What&rsquo;s in a match report
        </h2>
        <div className="features">
          {REPORT.map((f) => (
            <div key={f.h} className="feature">
              <h3>{f.h}</h3>
              <p className="muted">{f.p}</p>
            </div>
          ))}
        </div>
        <p className="landing-small">
          Shot analysis is in beta: Ojo finds the points reliably, and the per-shot numbers are
          improving with every match analysed. Forehand and backhand aren&rsquo;t told apart yet.
        </p>
      </section>

      <section className="landing-section" aria-labelledby="share">
        <h2 id="share" className="section-title">
          Built to be shared
        </h2>
        <div className="features">
          {SHARING.map((f) => (
            <div key={f.h} className="feature">
              <h3>{f.h}</h3>
              <p className="muted">{f.p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="landing-section landing-cities" aria-labelledby="cities">
        <h2 id="cities" className="section-title">
          Launching in Toronto and Copenhagen
        </h2>
        <p className="landing-cities-lead muted">
          Ojo Tennis opens in two cities first, in {LAUNCH_WINDOW}: indoor season now, outdoor
          courts in the spring. Clubs, coaches and league organisers in either city — we&rsquo;d
          like to hear from you.
        </p>
        <div className="cities">
          <div className="city">
            <span className="city-tag">Canada</span>
            <h3>Toronto</h3>
            <p className="muted">
              Bubbles and indoor clubs through the winter, city courts from spring. Record your
              league match, send the report to your opponent before you&rsquo;ve left the car park.
            </p>
          </div>
          <div className="city" lang="da">
            <span className="city-tag">Danmark</span>
            <h3>København</h3>
            <p className="muted">
              Indendørs hele vinteren, grus og hard court fra foråret. Optag din kamp, og del
              kamprapporten med den, du spillede mod.
            </p>
          </div>
        </div>
      </section>

      <section className="landing-section" aria-labelledby="faq">
        <h2 id="faq" className="section-title">
          Questions
        </h2>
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
      </section>

      <section className="landing-cta">
        <h2>Play today. Read the report tonight.</h2>
        <p className="muted">
          Most players have never seen their own numbers. They&rsquo;re usually a surprise.
        </p>
        <div className="cta-row">
          <a href={APP_STORE_URL} className="btn">
            Get the iPhone app
          </a>
          <Link href="/sign-up" className="btn secondary">
            Create a free account
          </Link>
        </div>
      </section>

      <footer className="landing-footer">
        <span className="muted">© {new Date().getFullYear()} Ojo Tennis · Toronto · Copenhagen</span>
        <span className="landing-footer-links">
          <a href={APP_STORE_URL}>App Store</a>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/sign-in">Sign in</Link>
        </span>
      </footer>
    </div>
  );
}
