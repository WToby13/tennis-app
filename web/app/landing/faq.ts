/**
 * The FAQ, kept as data so the visible list and the FAQPage JSON-LD are
 * generated from one source. If they drift, Google drops the rich result and an
 * answer engine quoting the markup would be quoting something the page doesn't
 * say — so there is deliberately no way to edit one without the other.
 *
 * Answers are written to stand alone: each one repeats enough context ("Ojo
 * Tennis records...") to make sense when lifted out of the page, which is how
 * AI Overviews, ChatGPT and Perplexity actually use them.
 */
export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ: FaqItem[] = [
  {
    q: "What is Ojo Tennis?",
    a: "Ojo Tennis is an iPhone and web app that turns a recorded tennis match into a match report. You hang a phone on the back fence and record the whole match; Ojo analyses it and shows both players' serve speeds, shots landed in, shots into the net, first serves in, distance run, shot placement and a court heat map, with every point indexed so you can replay it in slow motion. You can share the report with the person you played or your coach.",
  },
  {
    q: "What stats does Ojo Tennis give you?",
    a: "For each player, Ojo Tennis shows average and fastest serve speed, average and fastest rally-shot speed, first serves in, the share of shots that landed in, the share that went into the net, and how far they ran during rallies. It also draws where every shot was hit from and where it bounced, a heat map of where each player stood during points, the shots that went in from nine zones of the court, the most intense rallies, and the service games. Shot analysis is in beta.",
  },
  {
    q: "What is a tennis heat map?",
    a: "A tennis heat map shows where a player stood on court while the ball was in play — brighter where they spent more time. In Ojo Tennis it is drawn for each player from the recorded match, and can be filtered to points where they were serving or receiving. It is the quickest way to see whether you are camping too far behind the baseline or leaving one side of the court open.",
  },
  {
    q: "What camera do I need to film my tennis match?",
    a: "Just an iPhone. Ojo Tennis is built around a normal iPhone recording in landscape from behind the baseline, roughly at fence height — no court-mounted camera, tripod rig or subscription hardware, and no one needs to film. A cheap fence mount or phone clamp helps keep the frame steady. The Ojo app shows how much recording time your battery and storage have left before you start.",
  },
  {
    q: "How do I share a match report with my opponent or coach?",
    a: "Every match in Ojo Tennis has a share button that creates a private link. Send it by WhatsApp, iMessage or email; the person you played or your coach opens it, sees the same video and match report you do, and can add the match to their own Ojo library in a tap without re-uploading it. They can also comment at a specific moment in the match. Links can be revoked at any time.",
  },
  {
    q: "How accurate are Ojo's stats?",
    a: "Ojo Tennis finds the points in a match reliably, and its shot-by-shot numbers — speeds, bounces, in and out — are in beta and improving as more matches are analysed. Speeds are estimated from a single phone camera, so treat them as a consistent yardstick for your own matches rather than a radar gun. Forehand and backhand are not told apart yet. Every shot on the court views links to the moment in the video, so you can always check a call.",
  },
  {
    q: "Does Ojo work for doubles, or indoors?",
    a: "Ojo Tennis's shot analysis is built for singles today: it tracks the two players and reports stats for each. Doubles matches can still be recorded, reviewed and shared. Indoor matches are recorded the same way; for the analysis, keep the whole court in frame — it works best on evenly lit courts.",
  },
  {
    q: "Who can see my tennis videos?",
    a: "Nobody unless you say so. Every match you upload to Ojo Tennis is private to you by default. You can send a private link to the person you played or a coach, share a match with the players who follow you, or keep it to yourself — and a share link can be revoked at any time.",
  },
  {
    q: "Where is Ojo Tennis available?",
    a: "Ojo Tennis is launching in Toronto and Copenhagen in early 2027. The iPhone app is on the App Store and the website works in any modern browser, so players elsewhere can use it too; the launch cities are where Ojo is working with clubs, coaches and leagues first.",
  },
  {
    q: "Is Ojo Tennis free?",
    a: "Ojo Tennis is free during early access, including the match analysis.",
  },
];
