# Personal Trainer

A private, single-user weekly logbook that replaces a paid personal trainer / coach.
It records what happened each week (body, food, training, sleep, reading, German) so the
owner can review it, or hand a period to an AI, when progress stalls.

**Status: requirements and design direction settled; only the throwaway
`design-spike/` exists. On 2026-12-10 the owner said "It looks ready to build to me" and
on 2026-12-11 asked to continue building in a cloud session, so build step 1 (the manual
logbook) may start. Still unanswered: the home time zone.**

## Working rules for this project

- **Do not build anything until the owner says so.** No product code, scaffolding or
  dependency installs before that.
- **Do not write design documents, specs, plans or artifacts unless the owner asks.**
  This file is the single home for project knowledge; keep it current instead.
  Automatic reviewers are fine; automatic design or spec writing is not.
- **Do not over-engineer. No tests are required.** Do not write automated tests or set
  up test tooling unless the owner asks. Prefer the simplest thing that works.
- **Component library: HeroUI** (v3, React, Tailwind CSS v4). Chosen by the owner on
  2026-12-10 after comparing it with shadcn/ui, Mantine and Material UI. The rest of
  the stack is Claude's call. HeroUI v3 has no chart components, so charts need a
  separate solution.
- `design-spike/` is a throwaway design comparison in all four libraries. **Keep all
  four versions until the owner says the design is finished.** It is not the start of
  the app and must not be built on. Run it with the `design-spike` entry in
  `.claude/launch.json`.
- **Real health data never goes through an AI chat session.** No real weights, photos,
  nutrition logs or WHOOP data in prompts, fixtures, tests, screenshots or commits.
  Develop against invented sample data only.
- Items below marked **(assumed)** were proposed by Claude and not explicitly confirmed.
  The owner can overrule them; check before building on one that matters.

## Goals

- One weekend check-in (Saturday or Sunday) that takes a few minutes.
- Week-to-week comparison for every tracked number.
- As little typing as possible: numbers arrive automatically where a source exists.
- Progress photos that are easy to compare across dates.
- A period of data can be exported in one action for outside review.

## Non-goals

- Coaching, recommendations, or AI analysis inside the app. It is a logbook.
- Goals, targets, streaks or scoring.
- Daily logging of any kind (habits, mood, journal).
- Replacing MacroFactor or WHOOP as the place where food, workouts or sleep are logged.
- Multiple users, sharing, or social features.
- A native iPhone app.
- Importing history. The app starts empty at the first check-in.

## Anti-goals (it has failed if)

- The check-in becomes a chore of copying numbers.
- Stale or missing synced data is shown as if it were complete.
- A photo is ever reachable without logging in.

## The owner's setup

- iPhone. Windows PC for development.
- Scale that records weight (expected to write to Apple Health).
- MacroFactor for calories and macros; MacroFactor Workouts for gym sessions.
- WHOOP strap, worn to bed.
- Kindle for reading.
- GitHub CLI installed and logged in. The repo must be **private**.
- Hosting will be Railway: the app, its database, and photo/file storage.

## What gets tracked

### Health

| Item | Weekly figure shown | Source |
|---|---|---|
| Weight | Average, change vs last week | Apple Health push |
| Calories | Average per day | Apple Health push (from MacroFactor) |
| Macros | Average protein / carbs / fat | Apple Health push (from MacroFactor) |
| Steps | Average per day, change vs last week | Apple Health push |
| Running | Distance for the week and change vs last week; number of runs, total time, longest run. **No pace** (owner: an average pace means little when runs differ in length) | WHOOP, see "Running source" |
| Sleep | Average per night | WHOOP |
| Recovery, strain **(assumed)** | Average | WHOOP |
| Activity | What was done on which day, counts per type | WHOOP, plus manual entry |
| Muscles trained | Weekly breakdown by muscle group | MacroFactor Workouts file upload |
| Progress photos | Front, back, side | Taken or picked in the app at check-in |

Activity types include at least gym, volleyball and running. The owner wants to see how many days
they did what, and when. WHOOP does not say which muscles were trained, so that detail
comes from the MacroFactor Workouts export, which the owner uploads by hand.

Activity calendar rules **(all assumed)**:

- Activity types are a list the owner can add to; it starts with gym and volleyball.
- A day can hold more than one activity. **Confirmed by the owner** (2026-12-10): they
  often train twice a day, for example volleyball and gym. Each one counts in the
  weekly totals, and the day shows one chip per activity, stacked.
- Every workout WHOOP records appears under its sport; the owner can remove any entry.
- The same type on the same day counts once: a WHOOP entry and a hand-typed entry for
  the same thing are merged, not counted twice.
- The MacroFactor Workouts upload adds muscle detail only. It never adds calendar entries.

Muscles trained **(assumed)**: shown as sets per muscle group for the week, on the
check-in screen under the activity calendar. If the export has no set-level detail, fall
back to the number of sessions that trained each group.

### Lifestyle

Lifestyle items are **trackers the owner creates themselves**: a name plus a kind of value.

| Kind | Entered at check-in | Example |
|---|---|---|
| Hours | Estimated total for the week | German study |
| Percent complete | Current percentage per item; the app works out the change | Kindle books |
| Number with a unit | This week's value | Waist in cm, if the owner adds it |

- German study and Books are the first two trackers.
- A percent-complete tracker holds several items at once (several books in progress).
- An item that reaches 100% moves to a finished list (for example "finished in 2026").

### Per-week extras **(assumed)**

- A short free-text note per week ("sick Tuesday to Thursday", "holiday").

## Screens

### Navigation and layout (owner's direction, 2026-12-10)

- **A bottom navigation bar.** No single endlessly scrolling page; each view should fit
  one phone screen where it reasonably can.
- **(proposed in `design-spike/`, not yet confirmed)** Five slots: Week · Photos ·
  Check-in (raised centre button) · Trends · More.
  - **Week:** week switcher, how fresh the synced data is, then a Health | Lifestyle
    switch. Health shows the four number tiles, a full-width **Running** box in the
    same style (owner's idea), then the activity strip with the muscle sets line.
    Lifestyle shows trackers and the note. Read-only summary. **No check-in reminder
    card** (owner removed it); the centre button is the way in.
  - **No diagrams on the Week screen.** A "day by day" grid of small lines was tried
    and rejected by the owner as cluttered and uninformative. Plain numbers in boxes.
  - **No filler on the main page.** The owner would rather have empty space than a
    diagram that does not earn its place.
  - **Check-in:** a full-screen three-step flow (Photos → This week's entries → Review
    numbers and note), with Back / Next fixed at the bottom for the thumb.
  - **Photos:** angle switch, two photos side by side with date captions, a strip of
    weeks to pick from.
  - **Trends:** metric switch, one chart, range switch, start / now / change.
  - **More:** trackers, activity types, data sources, finished books, export.

The single-page sketch below predates this and shows content only, not layout.

### Colours (owner's direction, 2026-12-10)

Four colours only: **light pink, pure pink, white, black**. **White is the background.**
Light pink is optional: use it only where it fits, never force it. The owner pointed at a
screenshot of a language-tutoring site as the reference for the shades. Hex values were
read off that screenshot, so they are close rather than exact:

| Colour | Hex (approx.) | Used for |
|---|---|---|
| Light pink | `#FFE3EE` | Sparingly: soft fills (photo placeholders, progress tracks) |
| Pure pink | `#FF7AAC` | Primary buttons, selected states, progress, the check-in button |
| White | `#FFFFFF` | App background, cards, inputs, the bottom bar |
| Black | `#121117` | Text, outlines, chart line |

**(assumed)** Text on pink is always black, never white or pink (pink on white or on
light pink is too faint to read). Primary buttons are pink with a black outline.
Secondary text is black at reduced strength, not a fifth colour. Use the colours only;
do not copy that site's name, logo or other branding.

### Weekly check-in (the main screen)

Shows the current week, each number next to last week's, a line saying when each source
last synced, the three photo slots, the activity calendar, the trackers, and the note.

```
 Week 50 · 7–13 Dec                    Synced 2h ago ✓

 PHOTOS      [ this week ]  [ last week ]  [ start ]   + Add

 WEIGHT      avg 81.4 kg     ▼ 0.3 vs last week
 CALORIES    avg 2,450       P 180 · C 260 · F 75
 STEPS       avg 9,200       ▲ 600
 SLEEP       avg 7h 10m      ▼ 15m

 ACTIVITY    Mo  Tu  We  Th  Fr  Sa  Su
             Gym  –  VB  Gym  –  VB   –      Gym 2 · Volleyball 2

 BOOKS       Book A  34% → 51%      Book B  10% → 10%
 GERMAN      3h 20m                 ▲ 40m

 NOTE        ____________________________________
```

(All numbers invented. Layout is indicative only.)

### Photo compare

- Pick two or more photos and see them side by side, each captioned with its date.
- **(assumed)** Defaults to the same angle; the owner can switch angle or mix freely.
- **(assumed)** A comparison can be saved as one image with the dates on it.
- Lighting, location and pose are the owner's business; the app does not guide them.

### Trends **(assumed)**

Each tracked number charted over months.

### Export **(assumed)**

Pick a period and get one file containing everything the app holds for it: weight,
calories and macros, steps, running, sleep, recovery and strain, activity, muscle groups, tracker
values, notes and photo dates. Suitable for handing to an AI or reading directly.
Photos themselves are not included unless the owner asks for that.

### Tracker setup

Create, rename and retire trackers; add items to percent-complete trackers.

## Rules of behaviour

- **(assumed)** Weeks run Monday to Sunday.
- The check-in can be done Saturday or Sunday. If done Saturday, Sunday's automatic
  numbers fill in afterwards on their own.
- **Every automatic number can also be typed or corrected by hand.** The app must be
  fully usable with no source connected.
- **(assumed)** What is typed is always one weekly figure per number (the week's
  average), never seven daily values. Synced data arrives per day and the app works out
  the weekly figure from it.
- **(assumed)** A typed weekly figure wins over the worked-out one, is marked as typed,
  and is not overwritten by a later sync. Clearing it returns the number to automatic.
- **Sync often (owner, 2026-12-10).** Anything the app can fetch by itself is kept
  fresh, not updated once a day. **(assumed)** That means WHOOP is fetched whenever the
  app is opened, when the owner taps refresh, and at least hourly in the background.
  Apple Health cannot be fetched: it arrives only when the phone sends it. The Week
  screen shows how long ago the newest data arrived; More shows it per source.
- **(assumed)** Partial weeks: average the days that have data and say how many
  ("4 of 7 days"). Never hide the gap. A day still in progress is left out of averages.
- **(assumed)** Any past week can be opened and edited at any time; weeks never close.
  For percent-complete items, the change is measured from the last week that has a value.
- **(assumed)** A skipped check-in is fine: manual entries leave a gap, automatic numbers
  keep arriving.
- **(assumed)** Single login for the owner. Photos are stored privately and never served
  from a public link.

## How data gets in

Chosen approach: **two automatic sources plus manual entry.**

| Source | Brings | How |
|---|---|---|
| WHOOP | Sleep, recovery, strain, workouts with sport type | The app fetches from WHOOP's official API on a schedule |
| Apple Health | Weight, calories and macros, steps | An app on the phone pushes to our app on a schedule |
| Owner at check-in | Photos, tracker values, note, corrections | Typed or picked in the app |
| MacroFactor Workouts file | Muscle groups trained | Uploaded by hand when wanted |

Rejected alternatives: entering everything by hand (too much weekend effort), and a
single feed through Apple Health for everything (loses WHOOP recovery and strain, may
reduce sleep to total hours, and everything depends on one phone sync).

### Running source

The owner wants **per-run detail**, not only weekly totals (2026-12-10). So runs are
kept one row per run (date, distance, duration, and whatever else the source gives),
and the weekly Running box is worked out from them. **(proposed)** Tapping the Running
box lists that week's runs.

**Strava's API cannot be the source as this app is designed.** Read twice on
2026-12-10; this is Claude's reading of Strava's terms, not legal advice:

- API Policy and API Agreement, both effective 2026-06-01. Data fetched through the
  API may not be cached for more than seven days (6.2) or kept in a database for later
  retrieval (5.5). It may not be used to operate any AI application, including being
  put into a prompt (5.3), or given to an AI provider even with the user's consent
  (5.10). There is no exception for a developer's own data or a single-user app.
- This app stores everything permanently and its export exists to be handed to an AI,
  so it would break those terms. Do not build a Strava API integration unless the
  terms change or Strava confirms otherwise in writing (developers@strava.com).
- Creating a Strava API app also needs a paid Strava subscription.
  - https://www.strava.com/legal/api_policy
  - https://www.strava.com/legal/api
  - https://developers.strava.com/docs/getting-started/

Routes that stay within the terms, in order of preference **(owner to pick)**:

1. **WHOOP.** Runs are WHOOP workouts with the sport "running". Already being
   connected, refreshed often. Distance may need the run tracked with GPS in the WHOOP
   app. No splits, elevation or route.
2. **Apple Health.** The owner can keep recording in the Strava app; Strava writes each
   workout to Apple Health and the phone push carries it here. Arrives hours late.
   Whether splits or elevation survive that path is unverified.
3. Typed by hand per run (date, distance, time). Always available.

### Build order (agreed)

1. **Manual logbook first.** Check-in, photos, compare, trackers, activity calendar,
   all usable by hand. The app is useful from this step on.
2. **Connect WHOOP.** Fills sleep and the activity calendar.
3. **Apple Health push.** Fills weight, calories and macros, steps.

Each later step only removes typing. Where the muscle-group upload falls in this order
has not been discussed.

### Facts found during research (verify against official docs before building)

- **MacroFactor has no public API.** An unofficial client stopped working in May 2026.
  Official routes are in-app file export, and writing nutrition and weight to Apple Health.
  - https://help.macrofactorapp.com/en/articles/356-export-your-data
  - https://help.macrofactorapp.com/en/articles/356-export-your-data-workouts
  - https://help.macrofactorapp.com/en/articles/65-connect-health-connect-apple-health-or-fitbit
- **WHOOP has an official API**, free for personal use: register an app in the WHOOP
  developer dashboard, authorise once with the WHOOP login. Covers sleep, recovery,
  cycles (strain) and workouts. Does not cover weight or nutrition.
  - https://developer.whoop.com/api/
  - https://developer.whoop.com/docs/introduction
- **Health Auto Export** (iPhone app) can push Apple Health data to a web address on a
  schedule. The scheduled push is a paid feature. iOS only runs it while the phone is
  unlocked, so data can arrive some hours late.
  - https://apps.apple.com/app/id1115567069
- **Free fallback:** an Apple Shortcuts automation that reads Health data daily and
  sends it. Clunkier to set up.
- **A web app cannot read Apple Health directly**; that is why a phone-side push is needed.
- **Native iPhone app was ruled out:** needs a Mac with Xcode and a $99/year Apple
  developer account (or re-installing every 7 days), for little gain.

### Not yet verified

- Whether the MacroFactor Workouts export names muscle groups, or only exercises (in
  which case the app must map exercises to muscle groups).
- Whether the owner's scale and MacroFactor are already writing to Apple Health.
- Exactly which sleep detail WHOOP's API returns, and how often the WHOOP login needs
  re-authorising.
- Whether WHOOP reliably labels the owner's volleyball and gym sessions by sport.
- Health Auto Export's current price and payload format, and whether it sends workouts
  (runs with distance and duration), not only daily totals.
- Whether WHOOP gives distance for the owner's runs (it may need the run to be tracked
  with GPS in the WHOOP app rather than detected automatically).
- Whether WHOOP can notify the app of new data (webhooks) so it need not poll.

## Open decisions

- Technology stack. **Proposed by Claude, not yet confirmed:** one Next.js app (React,
  TypeScript, HeroUI v3, Tailwind v4) on Railway; Postgres on Railway; photos in a
  private Railway storage bucket, served only through the logged-in app; one password
  login; charts drawn as plain SVG as in the spike; installable to the iPhone home
  screen. Verify Railway's bucket offering before relying on it.
- Running source (see "Running source").
- Where the muscle-group upload sits in the build order.
- Units (kg and cm assumed) and the home time zone used for week boundaries.
