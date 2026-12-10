# Personal Trainer

A private, single-user weekly logbook that replaces a paid personal trainer / coach.
It records what happened each week (body, food, training, sleep, reading, German) so the
owner can review it, or hand a period to an AI, when progress stalls.

**Status: requirements settled, nothing built yet. Technology stack not chosen.**

## Working rules for this project

- **Do not build anything until the owner says so.** No product code, scaffolding or
  dependency installs before that.
- **Do not write design documents, specs, plans or artifacts unless the owner asks.**
  This file is the single home for project knowledge; keep it current instead.
  Automatic reviewers are fine; automatic design or spec writing is not.
- **Do not over-engineer. No tests are required.** Do not write automated tests or set
  up test tooling unless the owner asks. Prefer the simplest thing that works.
- **The technology stack is the owner's call.** They will give engineering direction
  later. Do not pick a framework, language or database on your own.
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
| Sleep | Average per night | WHOOP |
| Recovery, strain **(assumed)** | Average | WHOOP |
| Activity | What was done on which day, counts per type | WHOOP, plus manual entry |
| Muscles trained | Weekly breakdown by muscle group | MacroFactor Workouts file upload |
| Progress photos | Front, back, side | Taken or picked in the app at check-in |

Activity types include at least gym and volleyball. The owner wants to see how many days
they did what, and when. WHOOP does not say which muscles were trained, so that detail
comes from the MacroFactor Workouts export, which the owner uploads by hand.

Activity calendar rules **(all assumed)**:

- Activity types are a list the owner can add to; it starts with gym and volleyball.
- A day can hold more than one activity.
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
calories and macros, steps, sleep, recovery and strain, activity, muscle groups, tracker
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
- Health Auto Export's current price and payload format.

## Open decisions

- Technology stack (owner will direct).
- Where the muscle-group upload sits in the build order.
- Units (kg and cm assumed) and the home time zone used for week boundaries.
