# Ojo Tennis — Marketing & communication strategy, 2027 launch

Written 2026-12-20. Launch: **Toronto and Copenhagen, early 2027.**
Supersedes [`GTM.md`](GTM.md) §1 (positioning) and §3 (launch sequence). GTM.md's
growth loop (§2), measurement (§6) and naming rules (§7) still stand and are built
on here.

**In scope:** easy recording, analysis and statistics, heat maps and shot
placement, sharing, match reports. **Out of scope for launch:** the 3D view.
Don't show it, mention it, or put it in screenshots, posts or press material.

---

## 1. The one-page version

| | |
|---|---|
| **What changed** | Since October, Ojo produces a **match report**: head-to-head stats, shot placement, a court heat map, nine-zone accuracy, best rallies and every point indexed. In August the product was "watch your match back". Now it's "your match, in numbers". |
| **Positioning** | *Ojo Tennis turns a match filmed on your iPhone into a match report you can share with the person you played.* |
| **Who for** | Competitive adult club and league singles players (roughly NTRP 3.5–5.0 / DTF ranked players), plus their coaches as the distribution channel. |
| **The growth engine** | The shared match report. Every singles match has exactly one other person who wants that report. Everything else is secondary. |
| **City plan** | Soft launch indoors in February (bubbles and indoor halls in both cities), main launch at the opening of the outdoor season (late April / May). |
| **Channels, in order** | 1. The share loop. 2. Founding clubs and coaches. 3. Leagues. 4. Stats-led social content. 5. Search, AI answers and the App Store. 6. Local press. Paid ads only once the loop converts. |
| **Must be true before launch** | Shared report links open **without an account**; analysis tested on **indoor** courts; `ANALYSIS_ENGINE=own` live; App Store listing updated. See §9. |

---

## 2. Positioning and messaging

### 2.1 Why the position changes

GTM.md said "do not lead with stats", because in August there weren't any.
There are now, and they change what Ojo is for:

- *"Watch your match back"* is a nice-to-have. Most people watch once.
- *"See where you stood, where your shots landed and why you lost the second
  set"* is a reason to record **every** league match, and a reason for the
  opponent to want the link.

The stats also make the share more valuable. A video link says "here's some
footage". A report link says "here's how you played against me", and nobody
ignores that one.

### 2.2 Positioning statement

> For club and league players who want to know how they actually play, **Ojo
> Tennis** turns a match filmed on one iPhone into a match report with serve
> speeds, shots in, shot placement and a court heat map for both players,
> ready to share with the person you played. Unlike court-camera systems it
> needs no hardware, and unlike other phone apps the report goes to **both**
> players.

### 2.3 Message hierarchy

The tagline is **Record · Analyse · Share**. Each of the four pillars has one
claim and its proof:

| Pillar | Claim | Proof (only what the product does today) |
|---|---|---|
| **Easy recording** | One phone on the back fence. No hardware, no one filming. | One tap records the whole match. The app shows recording time left from battery and storage. "Upload & Analyse" is one button. Background chunked upload survives club Wi-Fi. |
| **Analysis & stats** | Your match, in numbers. | Per player: serve speed (avg, max), rally-shot speed (avg, max), 1st serves in, % landed in, % into the net, metres run. Points and service games found automatically. |
| **Heat maps & placement** | See where you really play from. | Position heat map. Hit-from → bounce placement with filters (player, serve/rally, serving/receiving). Nine-zone % in. Tap a shot to watch it. |
| **Match reports & sharing** | Send the report to who you played. | Private link. The recipient adds the match to their own library. Coach comments with timestamps and @mentions. Private by default, revocable. |

**Headline lines to reuse:**
- *Your match, in numbers.* (main)
- *Play today. Read the report tonight.*
- *One phone. No hardware. No one filming.*
- *Send the report to who you played.*
- *You're further back than you think.* (heat-map hook for social posts)

### 2.4 Honesty rules (non-negotiable)

The analysis is in **Beta**. Points found: 94–97%. Hits found: 43–61%
(`OWN_ANALYSIS_LAUNCH.md` §5). A stats product that overclaims gets found out on
the first match a player knows well, and then it gets discussed in the club
WhatsApp group. So:

1. Always say **"Beta"** next to shot analysis until the accuracy bar is met.
2. Call speeds **estimates**, *"a consistent yardstick, not a radar gun"*.
3. Never claim **forehand/backhand**, **line calling**, **doubles stats** or
   **live scoring**.
4. Lean on the thing that is robust: **every point found, every shot one tap
   from the video**. People forgive a wrong number they can check. They don't
   forgive one they can't.
5. Screenshots and demo videos come from **real matches with good analysis
   runs**, with the players' consent (§8.4). The landing page's example report
   is labelled as an example.

### 2.5 Tone of voice

The tone is plain, specific and a bit dry, like a good club coach. Concrete
numbers beat adjectives ("you ran 2.2 km", not "deep insights"). No "AI-powered"
in headlines: say what it finds instead. English everywhere. In Copenhagen,
social posts, club messages and the most-shared surfaces are in **Danish** (§5.2).

---

## 3. Audiences

| Segment | Why they care | How we reach them | Priority |
|---|---|---|---|
| **League and club singles players**, adults 25–55, competitive, iPhone | They play a named opponent weekly, care about results, and have never seen their own numbers | Opponents' share links, club WhatsApp groups, league organisers | **Primary** |
| **Club coaches / teaching pros** | "Send me your match before the lesson" makes their lessons better, and each coach has 20–60 players | Direct outreach, founding-club deals, free coach use | **Primary channel** |
| **League and box-league organisers** | A reason for players to keep coming back, and content for their group | Partnership: "record your league match" | Secondary channel |
| **Club managers / boards** | A member benefit that costs nothing and needs no installation | Founding Club programme (§6.2) | Secondary channel |
| **Junior players and parents** | Strong demand, but minors on video adds consent and privacy load (especially under GDPR) | **Not targeted at launch.** Revisit after a consent flow exists | Later |
| **Doubles-first social players** | Big group, but the analysis is singles-only | Don't target. Recording and sharing still work for them | Later |

---

## 4. Competitive frame

Don't name competitors in public copy. Internally, here's how Ojo compares:

| | Ojo Tennis | Phone-based AI apps (e.g. SwingVision) | Court-camera systems (e.g. PlaySight, Wingfield) |
|---|---|---|---|
| Hardware | One iPhone | One iPhone/iPad | Installed at the club |
| Who gets the stats | **Both players**, via one link | Mostly the recorder | Players at equipped courts |
| Where you review | iPhone **and any browser** | Mostly the app | Club system / app |
| Price at launch | Free (early access) | Subscription | Club pays, often per-use too |
| Weak spots to avoid | Shot detection in Beta; no FH/BH; singles only | — | — |

**Ojo's line:** *the match report you share with your opponent*. Fight on the
two-player, shareable, browser-viewable report, not on stat depth.

---

## 5. City playbooks

The calendar does the planning for both cities. **January to April is indoor
season** (bubbles, halls, booked courts, winter leagues). **Late April to May
is when outdoor courts open**, and that's the moment people are thinking about
their game. Soft-launch indoors, launch properly outdoors.

> Before relying on any organisation or club named below, verify it's current.
> They're starting points for outreach, not confirmed partners.

### 5.1 Toronto

**Context.** Winter tennis runs on bubbles and indoor clubs, with fixed weekly
court bookings (good: the same two people every week). Clubs open outdoors from
around May. Tennis Canada is headquartered here and the **National Bank Open**
holds a draw in Toronto every August, which is the city's biggest tennis news
moment. Pickleball competes for court time and attention. Don't go near it.

**Ecosystem to work with.**
- Private and member clubs with indoor courts and strong league cultures. Start
  with two that have active **house leagues / interclub teams**.
- City of Toronto public courts and community tennis clubs for the outdoor season.
- Ontario Tennis Association (OTA) for tournaments and rankings.
- Adult social and league organisers (Meetup, Facebook and WhatsApp groups,
  ladder and box-league apps).

**Language.** English. Units: km/h and metres are fine (Canada is metric).

**Toronto angles.**
- *"Indoor court booked at 7 a.m.? You've got the same opponent every week.
  Start keeping score on how you actually play."*
- Around the August NBO: *"Pros get Hawk-Eye. You get Ojo."* (content and PR
  only; no use of the tournament's marks).

### 5.2 Copenhagen

**Context.** Indoor halls October–April, outdoor (mostly clay) from late April.
Club culture is strong and organised through the **Danish Tennis Federation
(DTF)**, with team competitions (*holdturnering*) that give every player a fixed
opponent and a reason to analyse. Danish interest in tennis is high thanks to
Danish players on the tours. **Padel** is booming and competes for members. Ojo
is tennis-only, and that's fine to say.

**Ecosystem to work with.**
- Large clubs in Copenhagen and the northern suburbs with indoor halls and
  team-league squads (e.g. KB, HIK, B93, Skovshoved: verify and pick two).
- DTF and the regional union for team-league players and coach networks.
- Club trainers (*trænere*), who are often the gatekeepers to members.

**Language.** Danes read English fine, but **club messages, social posts and
outreach should be in Danish.** The landing page has a Danish city card already.
Next step: a Danish landing page (`/da`) once launch is confirmed. The app
itself can stay English at launch.

**GDPR.** Video of identifiable people is personal data. Clubs will ask about
it. Have a one-page answer ready (§8.4): private by default, the owner controls
sharing, deletion on request, data stored in the EU (S3 `eu-west-1`).

**Copenhagen angles (Danish copy in §8.2).**
- *"Din kamp i tal."* (Your match, in numbers.)
- *"Send kamprapporten til ham/hende, du spillede mod."*
- Team leagues: *"Holdkamp i weekenden? Optag den og gennemgå den med holdet."*

---

## 6. Channels and tactics

Ranked by expected payoff per hour.

### 6.1 The share loop (the engine)
1. **Report-first share link.** The unfurl and the first screen a recipient sees
   should be the **report**: two names, the head-to-head numbers, the heat map,
   then "watch the match". (Needs the §9 product changes.)
2. **Prompt the share** when analysis finishes: *"Send Jonas his report?"*
3. **Recipient call to action:** *"Add this match to your library. Free."*,
   then *"Record your next one."*

### 6.2 Founding Clubs (2 per city)
The offer: free for all members through 2027, a 20-minute demo evening, a
printed **QR fence sign** ("Record this match with Ojo"), and a club leaderboard
or monthly "match of the month" in the club newsletter.
The ask: a post in the members' WhatsApp group or newsletter, a coach
introduction, and a logo for the website.

### 6.3 Coaches (10 per city)
- Free, always. Coaches are distribution, not revenue.
- Pitch: *"Have your players send you their league match before the lesson.
  You'll see the heat map and the errors before you're on court."*
- Give each a personal invite link (track with `?ref=` / UTM) so it's clear
  which coaches bring players.

### 6.4 Leagues and ladders
Partner with one league or box-league organiser per city: *"Record your league
match on Ojo, and both players get the report."* Recurring, competitive, always
a named opponent. It's the best loop fuel there is.

### 6.5 Social content (Instagram + TikTok, short video)
Content is **stats-led**, built from real (consented) matches:
- *"I tracked where I stood for a whole match"* (heat-map reveal).
- *"My serve is 128 km/h. I thought it was 160."* (expectation vs reality).
- *"Where my errors come from"* (nine zones).
- *"The best rally of the week"* (from best-rallies, with the shot map overlay).
- *"How to film your match with one phone"* (setup tutorial; also an SEO page).

Cadence: 3 posts a week from February, with local hashtags and city-specific
captions (Danish for Copenhagen).

### 6.6 Search, AI answers and the App Store
- Already shipped with this update: new landing page, FAQ (also FAQPage
  JSON-LD), `llms.txt` describing the analysis accurately, social card "Your
  match, in numbers".
- Still to do (GTM.md §5 checklist): Search Console + Bing Webmaster (ChatGPT
  and Copilot are Bing-backed), validate rich results.
- Content pages, one at a time: `/how-to-film-your-tennis-match`, then
  `/tennis-heat-map`, then `/tennis-match-stats-app`; Danish versions once `/da`
  exists.
- **App Store listing** (needs a version submission for subtitle/keywords):

```
Subtitle (23/30):  Match stats & heat maps
Keywords (100/100): video,record,serve,speed,analysis,report,coach,rally,court,club,league,tracker,placement,slow,motion
Promotional text (156/170, no review needed):
  Turn a match filmed on your iPhone into a match report: serve speeds, shots in,
  shot placement and heat maps for both players. Share it with who you played.
```

Update the description to lead with the match report (the same four pillars as
§2.3) and remove any mention of 3D. New screenshots, in order: match report
cards, shot placement, heat map + zones, best rallies, recording screen,
sharing.

### 6.7 PR (local, not national)
One story per city at the outdoor launch: *"Local founder builds app that gives
club players pro-style match stats from one phone"*. Pitch local sports, tech
and startup outlets in Toronto, and Danish sports/tech media plus club
magazines in Copenhagen. Make it local and personal, with a real club player's
before/after.

### 6.8 Paid (later, small)
Not before the share loop converts (§7). Then a small, geo-fenced Meta/Instagram
test around founding clubs, using the best-performing organic video as the ad.

### 6.9 What to skip
Product Hunt, influencers with national reach, App Store search ads at launch,
anything aimed at juniors, anything that shows 3D.

---

## 7. Timeline

| When | Toronto | Copenhagen | Both |
|---|---|---|---|
| **Now → mid-Jan** (pre-launch) | Shortlist clubs and coaches | Shortlist clubs and coaches; Danish copy | §9 blockers; record and analyse 5+ **indoor** matches per city-like setting; App Store update; Search Console |
| **Late Jan** (seed) | 2 founding clubs signed; 10 coaches | Same | 30 seed players per city, recruited in person |
| **Feb** (indoor soft launch) | Demo evenings; first league partner | Demo evenings; team-league partner | Social content starts (3/wk); weekly metrics review |
| **Mar–Apr** (grow indoors) | Expand to 4–5 clubs if loop converts | Same | Content pages; first case studies; prep outdoor launch |
| **Late Apr–May** (outdoor launch) | Public courts, QR fence signs, PR | Outdoor clay opening, PR | Main launch moment; consider paid test |
| **Jun–Aug** | NBO-timed content | Summer club tournaments | Decide pricing (§10) |

---

## 8. Communication toolkit

### 8.1 Club WhatsApp post (Toronto, English)
> Hi all, I've built an app that turns a match filmed on your iPhone into a
> match report: serve speeds, shots in, a heat map of where you stood, and where
> every shot landed, for both players. You hang your phone on the back fence;
> that's it. Free while we launch in Toronto. If you play a league match this
> week, try it and send me what's wrong with it: ojotennis.com

### 8.2 Club post (Copenhagen, Danish)
> Hej alle, jeg har lavet en app, der laver en kamprapport ud fra en kamp filmet
> på din iPhone: servehastighed, bolde inde, et heatmap over hvor du stod, og
> hvor hvert slag landede, for begge spillere. Du hænger telefonen på hegnet bag
> banen, og det er det. Gratis, mens vi lancerer i København. Har du holdkamp i
> denne uge, så prøv den og fortæl mig, hvad der ikke virker: ojotennis.com

(Have a native speaker polish both Danish texts before use.)

### 8.3 Coach outreach (email / DM)
> Subject: Your players' matches, before the lesson
>
> Hi [name], I'm launching Ojo Tennis in [city]. Players film their match on an
> iPhone and Ojo produces a report: serve speeds, % in, a court heat map, and
> where every shot landed, each one tap from the video. Players can send it to
> you before a lesson, and you can comment at the exact moment. It's free for
> coaches, permanently. Could I show you a real report in 15 minutes this week?

### 8.4 Privacy and consent one-pager (for clubs)
Cover: private by default; only the uploader shares; the opponent should know
they're being filmed (suggest asking before the match; the fence sign does
this); revocable links; account and video deletion; EU storage; analysis runs on
Ojo's own systems; no selling of data. Link `/privacy`.

### 8.5 Press release skeleton
Headline · city dateline · the problem (club players never see their own
numbers) · what Ojo does (four pillars) · a quote from a founding-club coach ·
availability (free, App Store + web) · contact. One version per city.

---

## 9. Pre-launch product requirements for marketing

Marketing will push traffic into these, so they're launch-gating:

| # | Requirement | Why | Status |
|---|---|---|---|
| 1 | **Shared links open the match and report without an account** (GTM blocker #2) | The report link is the growth engine. Today `/watch` 307s to `/sign-in` for anyone signed out | **Open: highest priority** |
| 2 | **Report-first share page and per-match unfurl** (names + key numbers in the OG card) | The unfurl in WhatsApp *is* the ad | Open |
| 3 | `ANALYSIS_ENGINE=own` live in production, GPU worker up | No report, no product | Verify |
| 4 | **Indoor accuracy check**: analyse matches from bubbles and halls | Launch is in indoor season. Lighting, low ceilings and backdrops differ from outdoor footage | Open |
| 5 | Share prompt when analysis finishes | Turns analyses into shares | Open |
| 6 | App Store 1.x: subtitle, keywords, description, screenshots (§6.6) | Listing still sells "watch it back" | Open |
| 7 | YOLO11 (AGPL) licence or model swap | Required **before charging** | Open (before pricing) |
| 8 | `?ref=` / UTM capture at sign-up | Attribute coaches, clubs and cities | Open |

---

## 10. Pricing (decide by summer, not now)

Launch free (early access, analysis included). It removes friction for both
players in every share. Analysis costs ~$0.20–0.50 per match-hour on spot GPU, so
free launch traffic is affordable. Plan a **Pro** tier for after the outdoor
season starts: free = recording, sharing and a limited number of analysed
matches per month; Pro = unlimited reports and history trends. Recipients of
shared reports always see the report free. Coaches are always free. Settle the
AGPL licence (§9 #7) first.

---

## 11. What to measure

Keep GTM.md's four numbers (share rate, share conversion, second-watch,
week-4 retention) and add:

| Metric | Target by end of May (hypothesis) |
|---|---|
| Matches analysed / matches uploaded | ≥ 80% |
| Reports shared / reports generated | ≥ 40% |
| Share-link recipients who sign up | ≥ 25% (after §9 #1) |
| Weekly active recorders, per city | 150 |
| Coaches with ≥ 3 players sending matches, per city | 5 |
| Analysis-quality complaints / matches | falling month on month |

Split every number **by city** and **by referral source**: club, coach, league,
social, search.

---

## 12. Risks

| Risk | Mitigation |
|---|---|
| Stats wrong on a match the player knows well → bad word of mouth | Beta label, "estimate" wording, every shot linked to video, a "report a wrong call" button, indoor testing |
| Share recipients hit the sign-in wall | §9 #1 before any outreach |
| Clubs uneasy about filming (GDPR in DK) | Privacy one-pager, fence signs, opponent consent norm |
| Two cities spread one founder thin | Same playbook in both; depth over breadth (2 clubs each); Copenhagen in person, Toronto via a local ambassador coach if needed |
| Padel/pickleball pull players away | Stay tennis-only. It's a clear story |
| Analysis cost spikes with growth | Already ~10× cheaper than TwelveLabs; Pro tier by summer |
