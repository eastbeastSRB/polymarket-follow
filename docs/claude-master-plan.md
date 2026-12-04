# polymarket-follow — the plan

The owner's plan page: what is planned, waiting, parked or closed, and why.
What the project is: CLAUDE.md. What is built: architecture. Why a choice
was made: decisions.

## How to read and keep this file

Every work item carries one status marker:

| Marker | Meaning |
|---|---|
| ✅ | done — in "Done lately" for two weeks, then out (its decisions entry stays) |
| 🔵 | running now |
| 🟢 | ready — its trigger has fired; next when there is room |
| ⏳ | waiting on a named trigger |
| 🅿️ | parked — kept with its trigger, not planned |
| 🧹 | a tidy-up waiting for the next touch of its file |
| ⬜ | not started, in the plan's order |
| 🟡 | partly done — what is left is named |
| ❌ | dropped or closed — the reason in decisions |

No heading carries a date: "Where it stands" carries one "Brought in step on"
line instead. After every finished task the supervisor brings this file in
step with the record; only the supervisor sets a marker.

**Two "v1"s — words used here:**
- **v1 (the app):** the first working version of the tool the owner uses —
  leaderboards with style labels, favourites, Windows alerts, trader
  statistics, the paper-follow log. It is planned after the research is
  complete ("The v1 plan" below), then built in parts on a skeleton.
- **"Research complete":** the owner's word that closes the research, after
  which the v1 plan starts (decisions 2026-11-06, three more of the owner's
  requirements). The first phase (R1–R8, R7) is finished; **research round 2**
  (the owner's "search v2") and a small data collector come first, then the
  word (decisions 2026-11-09, the road to v1). "The road to v1" below lists
  every point.
- **The style classifier v1 / v2:** versions of the rule that labels each
  account directional, algorithm, market maker, churner or unclassified (R2).
  Classifier v1 was scored blind and is used for the research; classifier v2
  fixes its two weak spots and must pass a forward blind test after
  2026-11-21 before the app ships with it (decisions 2026-11-07, the
  classifier's ruling).

## Where it stands

*Brought in step on 2026-12-04, through decisions 2026-12-04 (COPY-H closed
NO; COMP-H: DROP; TREND-H: TOO FEW TO TELL; SCREEN-5: TREND-D fails on 43
currencies, metals and indices; SCREEN-6: IDX-TOM passes; SCREEN-7 and SCREEN-8: no partner; SCREEN-9: no crypto flow line; the Fable reviews; CAUSE-TEST: TREASURY-EOM passes on 2019–2026; TOM-H: look 1 DROP, closed; BOND-SIBLINGS fails; **the research ended by the owner's ruling**).*

**The research ended on 2026-12-04 (the owner's ruling; decisions 2026-12-04, "THE RESEARCH ENDS HERE").** About 30 ideas were tested with rules fixed before every look; no proven, tradeable edge was found. Two unproven leads remain: TREASURY-EOM (US bonds at month-end; mainly American) and the long side of crypto trend net of funding. Their rules for a later check on new months are fixed in that entry (the come-back note). The owner stops the paper experiment and MARKET-1; their 2026-12-19 looks are not planned.

- **Two forward paper tests are frozen, judged at the same three looks
  (2026-12-19, 2027-02-06, 2027-05-08):**
  - **the paper experiment** (copying slow traders): frozen and running daily
    since 2026-11-12;
  - **MARKET-1** (the liquidation wave in small coins, the one lead round 2's
    data gave; decisions 2026-11-13): frozen and deployed 2026-11-13; it runs daily
    at 10:30Z.
- **WAVE-H tests MARKET-1's wave once on Hyperliquid's history**, a new
  sample of 2025-08-01 → 2026-05-28 ("The plan — the next steps", its row).
  **Its one look (2026-11-17) is NOT SETTLED:** +82.6 ± 40.9 bps a position
  over 1,289 positions, positive but short of the 99% bar, with clear leads.
  Its independent recomputation confirmed it exactly (2026-11-17). Then: the
  fresh months downloaded (2026-11-19) and the polishing. Its exam's look 1
  on FRESH (2026-11-25) is **WITHHELD**: 11.6% of positions were left out,
  and the priced ones average +4.5 ± 91.7 bps. Look 2 is not built (the owner, 2026-11-25): it could hardly answer, so FRESH-2 stays unseen
  (in the same table).
- **COPY-H asks the paper experiment's question on Hyperliquid's
  history:** does copying the traders a frozen filter picks pay a follower,
  after the delay, costs and a matched null? It was built, rehearsed on E
  and passed every pre-freeze check (decisions 2026-11-28 and 2026-11-30).
  It was frozen on 2026-11-30 (tag `copyh-freeze-1`). **Its look 1 on E
  (2026-12-02) is DROP:**
  - copying MAIN's traders loses −39.1 ± 5.1 bps a copy after costs;
  - it is −11.8 ± 2.7 against the market's own move;
  - this holds over 1,748,569 copies of 120,027 traders, and at no delay
    too;
  - every line beside it loses;
  - its Final review with independent code says the verdict stands
    (decisions 2026-12-02).

  So copying MAIN's way is closed on both venues. **COPY-H is closed: NO**
  (the owner, 2026-12-02): the rounds, step 2 and FRESH-2 are not run, as
  no group of its copies beat the market. The stop rule binds from now;
  the owner rules on it and on the next ideas after MARKET-1's and the
  paper experiment's look of 2026-12-19.
- **After COPY-H the research turned to the owner's own trading**
  (decisions 2026-12-01/02):
  - new coins were closed and the hedged carry (CARRY-H) shelved; the stop
    rule is retired;
  - EDGE-RESEARCH ranked directional ideas for a hand trader, each with a
    cheap screen first;
  - two screens on E passed one line: D, the owner's compression breakout
    (+0.12 R).
  - **Its frozen test, COMP-H, ran once on 1,469 unopened trades
    (2017–26): DROP** (−0.022 ± 0.038 R a trade; 2020 onward −0.071).
    Its Final review with independent code says the verdict stands
    (decisions 2026-12-02, "COMP-H's ONE RUN").
  - **TREND-D, the daily 20-day breakout on 17 coins:**
    - its screen on Binance 2017–19 gave +0.29 R a trade;
    - **its frozen test, TREND-H, on 2020–26: TOO FEW TO TELL**
      (+0.168 ± 0.074 R over 1,969 trades; long +0.31, short −0.02);
    - its Final review says the verdict stands (decisions 2026-12-03,
      "TREND-H's VERDICT");
    - SCREEN-4: a cap of 5 open positions (F3) is the best filter;
    - TREND-N, on 13 new coins, was not run, because coins share months
      and it could not answer.
  - **TREND-D on other markets** (decisions 2026-12-03/04):
    - Dukascopy's free daily candles cover 44 instruments the owner trades
      (approved); USDHKD is out, a peg.
    - **SCREEN-5, on 43 currencies, metals and indices, 1980–2011: FAIL**,
      +0.016 R a trade over 9,881 trades, against +0.10. It faded from
      +0.22 R in the 1980s to −0.07 in 2010–11.
    - **TREND-D is closed there**; its decide years stay unopened.
  - **SCREEN-6** (the owner's yes, 2026-12-03; decisions 2026-12-04):
    **IDX-TOM, the turn of the month on the 5 stock indices, PASSES:**
    - +0.121 R a trade over 1,504 trades, t 3.48, +0.107 over its null;
    - every index and decade positive; a 20.6 R drawdown;
    - the supervisor re-simulated it from the raw files;
    - TREND-50, TREND-100 and IDX-DIP fail.

    **Its frozen test, TOM-H, said DROP** on 2012–2025 (TOMS, the stopped
    version: clean excess −0.035 R over 840 trades, every index negative;
    the checker equal, the Final review standing). **IDX-TOM is closed.**
    Before it, the partner hunt found none: **SCREEN-7:**
    - REBAL-ME, month-end rebalancing, +0.023 R;
    - FOMC-WK, the Fed cycle's even weeks, +0.094, with its gain on TOM's
      days.

    **Nor did SCREEN-8:** FX-SESSION, the euro and pound's session
    hand-off on hourly bars 2003–11, is real before costs (about +2 bps a
    trade) but +0.004 R after 1.5 bps (t 0.98 against 2.0), flat in
    2008–11; independent of TOM (r −0.05) but too weak.

  - **CAUSE-TEST: TREASURY-EOM passes its screen on unseen years**
    (2019–2026): the same month-end cash cycle in US 10-year Treasuries,
    +16.5 bps a month after cost, t 2.25, independent of TOM. Not on
    Finotive; BOND-VENUES lists where it trades.
  - **Crypto flows, SCREEN-9:** EXPIRY-REV (−0.047 R) and FUND-SQUEEZE
    (−0.021 R) fail; each moved about 12 bps against a 40–50 bps bar. The
    crypto register is closed at 2 tried.

**What runs now** (each program a Windows task; the tests decide only at
their looks):

```mermaid
flowchart TD
  API["Polymarket Perps public API<br/>keyless reads · 250 tokens a minute, all callers"] --> C["The collector<br/>around the clock · 50 a minute"]
  API --> PE["The paper experiment<br/>daily 04:00Z · 120 a minute"]
  C --> REC[("Recordings on F:<br/>every market's books and trades")]
  PE --> SF[("Stored fills on F:<br/>1,602 pool accounts' trades")]
  PE --> PP["Paper page<br/>copying slow traders"]
  REC --> M1["MARKET-1<br/>daily 10:30Z · no API reads"]
  SF --> M1
  M1 --> MP["MARKET-1 page<br/>the liquidation wave"]
  PP --> L{"The three looks<br/>2026-12-19 · 2027-02-06 · 2027-05-08"}
  MP --> L
```

- Founded: its own repository, database and supervisor; watch-only; perps
  first (decisions 2026-11-06).
- **The collector records** since 2026-11-10 20:59:54Z (books and trades of
  every market, the minute reads; Phase 1 below). The perps API is researched in full (R1, external-apis):
  everything v1 needs is public and keyless, with history back to launch.
- **The operating budget is 250 weighted tokens a minute, all callers
  together, evenly spaced** (decisions 2026-11-07, wave 1 closed).
- **The first research phase is finished:** all four waves are closed — 1
  (R1, R4, R5), 2 (R2 with its blind labels, R3), 3 (R6, the weekday price
  measurement, R8), 4 (R7, the pages) (decisions 2026-11-07 to 2026-11-09).
  The owner's word "research complete" opens the v1 plan. **R8: copying
  the top directional traders about 80 s late lost money and was no better
  than random trades, so v1 is planned as a watching and analysis tool**
  (decisions 2026-11-09, R8 accepted); the owner continues with a second
  research round afterwards (decisions 2026-11-09, the owner's direction after
  R8). **The
  boards' tops are mostly algorithms, market makers and inactive accounts**
  (R2). Before v1 is planned, R8 asks once, on the past, whether
  following pays and whether the leaderboard is skill or luck, by rules the
  owner amended with R3 (decisions 2026-11-06, the pre-test and waves 2–4
  approved; 2026-11-07, R3 accepted).
- **The road (the owner, 2026-11-09):** research round 2 and a small data
  collector come before v1, so v1 is built once with what round 2 finds
  (decisions 2026-11-09, the road to v1); every point is listed in "The road
  to v1" below, so that none is forgotten.
- **How a trader is judged** (decisions 2026-11-07, R3 accepted): over a fixed
  horizon against random trades, never by the trader's own exits; a verdict
  only at E ≥ 400 for one of 20 followed traders, the pooled board of all
  favourites first.

## The plan — the next steps

| | When | What | Who |
|---|---|---|---|
| ✅ | 2026-11-10 | **Phase 0 — preparation:** P0-1 the record, P0-2 the second copies, P0-3 DOCS-SWEEP, P0-4 IDEAS-REVIEW, all done ("The road to v1") | the supervisor; two subagents |
| 🔵 | since 2026-11-10 14:42Z; RECORDING since 20:59:54Z | **Phase 1 — the collector (C1):** parts 0–7 built, verified and live (part 4, the database and the nightly passes, since 2026-11-11 15:47Z after the owner's switch to a task that runs node itself; parts 5–6, health, status and backups, since 16:25Z); the backup task registered by the owner (2026-11-11); the whole collector's Final review done (COLLECTOR-REVIEW, 15 findings, 14 fixed and live since 20:22Z; decisions 2026-11-11); the poller task runs node itself at normal priority; the plan approved (`docs/reviews/collector-plan-2026-11-10.md`; decisions 2026-11-10, round 2's rules and the collector approved); the build in eight parts, recording from part 3 | a build subagent |
| ✅ | 2026-11-11 | **Phase 2 — research round 2, FIND: NOTHING PASSES.** The kit and the first measurements accepted; seven studies (entries 1, 2, 3, 4, 5, 7, 9, 10), rules frozen and reviewed before one look each, three fresh Final reviews: every result stands; no entry registered; the gate (entry 1) fails (decisions 2026-11-11, round 2's FIND results); entry 6 then ran once with the owner's filter on the owner's lift and fails too (decisions 2026-11-12, FIND-6's result); copying the traders' exits as well, an exploring check, leaves every group losing (decisions 2026-11-12, FIND-6-EXITS's result) | research subagents |
| 🔵 | since 2026-11-12 | **The way forward: a forward paper experiment** (decisions 2026-11-12, the way forward). Its design is accepted (decisions 2026-11-12, APPROACH-REVIEW accepted): slow traders (usual hold 6 h or more, at least 3 closed cycles) from the frozen pool by a rule, not a ranking; two readings of every copy (the money with the exits copied; the judgement at 24 h against random trades); data from 2026-11-07; looks 2026-12-19, 2027-02-06, 2027-05-08; keep / drop at +10 bps / too few to tell; every directional trader and the owner's favourites beside; a script once a day with a simple page showing its log (decisions 2026-11-12, the paper experiment runs daily and gets a page). Its plan is approved with its review's fixes (decisions 2026-11-12, the paper experiment's plan approved); built, reviewed three times and **frozen 2026-11-12 20:19:52Z** (decisions 2026-11-12, the freeze; tag `paper-freeze-1`); deployed by the owner 2026-11-12 20:25Z with its daily task (04:00Z); the first run, catching up from 2026-11-07, started 20:26:43Z. The exams of 11-30 and 12-19 are closed (12-19 is the first look); D1 and D2 run after the freeze | the owner deploys and registers the task |
| 🔵 | since 2026-11-13 | **MARKET-1 — a forward paper test of the liquidation wave** (decisions 2026-11-13, from "the market lead" to "MARKET-1 — the freeze").<br>• **The line:** when two or more pool accounts are liquidated on one side of one of 38 small coins within 60 minutes, $1,000 against the forced side 2 minutes later, at the recorded book as a taker, held 24 h. From 2026-11-11, zero API reads.<br>• **The verdict:** keep, or drop at +50 bps, or too few to tell, at the paper experiment's three looks.<br>• **Done:** planned and reviewed; built; two fresh reviews; the fixes and a fresh fix-check; **frozen 2026-11-13 14:29:11Z** (`market1/FROZEN.sha256`, `b9e17505…2f1d`, tag `market1-freeze-1`).<br>• **Deployed** by the owner 2026-11-13 14:33:39Z; its daily task at 10:30Z; the first run 14:33:59–14:39:02Z ended 0 (12,095,293 recorded lines read, 0 failed; the page at `F:polymarket-followmarket1pageindex.html`) | the supervisor checks each run |
| ✅ | 2026-11-17 | **WAVE-H — the liquidation wave on Hyperliquid's history** (decisions 2026-11-13, the two outside researches — the owner's ruling).<br>• **What:** MARKET-1's wave, by its own definition, on Hyperliquid (Polymarket Perps shares its design and names the account on every liquidation), on days before Polymarket Perps existed (2025-08-01 → 2026-05-28), so the sample is new.<br>• **Data:** free (AWS's public bucket: fills and books; WAVE-CHECKS).<br>• **Done:** the plan, its fresh review and the owner's approval (decisions 2026-11-14, WAVE-H's plan approved); the download tool (`tools/waveh-fetch.cjs`); the build (`dist/waveh.js`, `rehearse` and `look`), whose reproduction through WAVE-H's own mapping equals MARKET-1 fill for fill (727 = 695 + 32 counted fills, 153 entries); every file downloaded and checked (9,975 files, 222.48 GB, 2026-11-16), the test months stored unopened; the rehearsal (M = 147, `sizing.json`); two fresh reviews, the fix round and a fix-check; the freeze (2026-11-16, 74 files, tag `waveh-freeze-1`); **the one look (2026-11-17): NOT SETTLED**, +82.6 ± 40.9 bps net a position over 1,289 positions on 212 days in 35 coins, its excess over each coin's drift +103.7; beside it, the leads: forced sells +122, a fast entry, bigger waves (decisions 2026-11-17, the one look's result); **the Final review: the look stands**, independent code reproducing every position, price and verdict exactly (decisions 2026-11-17, WAVE-H's Final review accepted).<br>• **Closed.** It decides nothing for the frozen MARKET-1 | the supervisor; plan, build and review subagents |
| ✅ | 2026-11-19 | **FRESH — Hyperliquid's months after WAVE-H's data** (2026-05-29 → 2026-11-15, about 161 GB) downloaded into their own store and kept unopened, so that a sharpened rule gets one real test on data no rule has seen (decisions 2026-11-17, the fresh months).<br>• **Done:** the download tool extended and verified (FRESH-FETCH): the FRESH range in its own store, with three fixes (the books cap, a fresh reading at a pause's end, an automatic step back to full rate) and two guards (a store named for its range, one download at a time).<br>• **Done, 2026-11-19 09:03Z: the download.** All 4,614 files (4,102 fill files, 170 day files, 342 funding reads), 161.27 GB, checked against its manifest by count and size: none missing, none wrong, without opening the data. It stays sealed until the exam's freeze | the supervisor; a build subagent |
| ✅ | 2026-11-17 → 11-25; look 2 not built (the owner, 2026-11-25) | **The polishing** (the owner, 2026-11-17; the backlog's "After WAVE-H's answer"; decisions 2026-11-17, the polishing plan approved).<br>• **Done:** the plan (38 named tries, 11 fixed features, a two-stage choice rule, one exam on FRESH's days outside MARKET-FIND's discovery window), its fresh review (F1–F19 adopted: a placebo gate sets z, floors for the nominee, named memory ceilings, K slices by a count), and the owner's approval.<br>• **Done, 2026-11-18: the extraction**, the analyzer's first piece: `dist/polish.js` with `extract`, `gates` (G0–G6, which check the store against WAVE-H's known numbers) and the frame of `explore`. Built by EXTRACT-BUILD and EXTRACT-BUILD-2. Reviewed fresh by EXTRACT-REVIEW ("after these fixes", not a rework; its own parse of the crash day matched the store with 0 differences). Fixed by EXTRACT-FIX (every finding fixed, 49 of 49 deliberate breaks caught) and EXTRACT-FIX-2 (the program's heap ceiling 20 GB; G5's rule at the range's edges, ruled in advance). One real day timed: the whole run is about 70 minutes, at most about 8 GB. Beside it, TEST-TEMP: each test run's temporary folders are now removed at its end (before, they filled the owner's C: drive by about 13.6 GB in a week). A fresh check of the fix round (EXTRACT-FIX-CHECK): **ready to run**; its own parse of the crash day matched the rebuilt store with 0 differences. **The exploration's plan approved** (2026-11-18, with the owner's yes to the tape-against-book correction) **and its five steps built** (features, e, choice, c, beside; POLISH-EXPLORE and POLISH-EXPLORE-2): the 35 tries are written in the repository before any runs. Then POLISH-EXPLORE-3: 234 deliberate breaks, every one killed or shown equivalent; the two book prints (the tape against the book; the cost of $10,000 and $50,000 walks); the docs. **The exploration is built.**<br>• **Done, 2026-11-19: the run.** The store of the 10 months was built and trusted: every gate passed, after two fixes for real quirks of the archive (a trade id shared by two trades; three fills the archive left unpaired). The exploration's five steps ran, after one fix (its positions files written as streams). **N = B0 + W4** (enter only when at least 336 accounts were liquidated venue-wide on the forced side in the hour) won on the explore months (+94.7 bps a position, t 3.03) and passed the check months (+211.3 ± 122.1, t 2.22, every floor). Its report, then its Final review with independent code (POLISH-EXPLORE-REVIEW): **the choice stands**, every number equal; z 2.81; the gain rests on a few market-wide cascade days. **The owner's rulings for the exam:** HOLDS stays at 99%, with a named 95% reading, LIKELY, which never ends the exam; the deciding line pools 20 slices of accounts; **the recipe that decides is the stricter crash cut: enter only when at least 715 accounts were liquidated venue-wide in the hour** (on the explore months it kept 89% of N's gain with half its trades). A safety net hands the decision back to N if FRESH's counts, before any price, give the 715 rule under 20 days or 10 coins. N and a 1,391-account cut are printed beside, deciding nothing.<br>• **Done, 2026-11-20: the exam is built to "rules ready"** (POLISH-RULES and four successors): the rules (P0–P17), the program's four steps, the freeze tool, FRESH's file list (4,614 files), a breaks round of 314. The luck test set the bars: z 2.847 at look 1 (LIKELY 2.360), 2.81 at look 2. The reproduction on the ten months matched N's numbers and WAVE-H's prices exactly, and one file once misread by a fault in memory, so FRESH is now built twice and must match itself. **The fresh rules review: "may freeze after these fixes"**, every decision in the rules as decided; its fixes are in. **Two looks** (look 1 on FRESH now, look 2 about 2027-02-08), from the owner's "FRESH now".<br>• **Done, 2026-11-20: the exam frozen.** The fresh code review, its fixes and their fresh check ("ready to freeze"); the archive's book listing refreshed (books found for 2026-11-13 → 15); the owner's two choices (the ~9 days without order books cut; BASE); `polish/FROZEN.sha256`, 125 files, tag `polish-freeze-1`.<br>• **Done, 2026-11-25: look 1 on FRESH. Its verdict: WITHHELD.** 11.6% of the 715 line's 3,078 deciding positions were not priced cleanly (278 depth short at the tape, where they fell because the archive's book snapshots had thinned through 2026 (external-apis); 78 unpriced), above the 10% limit. The 3,000 priced average **+4.5 ± 91.7 bps** (25 days, 38 coins), so FRESH did not repeat the explore and check months' gain. The run itself was clean: the reproduction exact, FRESH built twice and equal, the integrity exact (decisions 2026-11-24 and 2026-11-25). The look's Final review with independent code (POLISH-EXAM-REVIEW): the verdict stands. **Look 2 is not built** (the owner, 2026-11-25, on FABLE-REVIEW's arithmetic: the new days would need about +300 to +500 for HOLDS). The exam is recorded as unresolved at look 1; FRESH-2's months stay unseen, for confirming a later "yes". | the supervisor; plan, build, study and review subagents |
| ✅ | 2026-11-25 → 12-02; closed NO (the owner, 2026-12-02) | **COPY-H (was PAPER-H): copying traders, tested on Hyperliquid's history** (the owner, 2026-11-17 and 2026-11-25; decisions 2026-11-25, the owner's talk after look 1). The paper experiment's question on about 18 months of Hyperliquid's fills (2025-05-25 → 2026-11-15, all unseen for it): traders chosen by fixed rules on earlier months, copies measured only on later ones, with the delay, costs and a matched null. No outcome is computed on a stage before its step.<br>• **Done, 2026-11-25: the plan and the rules.** COPY-H-PLAN's plan, its fresh review and the owner's yes; the rules (`apps/poller/copyh/rules.md`), their fresh review and fix-check ("ready").<br>• **Done, 2026-11-25 → 27: the build.** The store (parts 1–2: the store, its readers, seals and gate), its burn-in and breaks; the copy engine (part 3, to commit 16), reviewed twice.<br>• **Done, 2026-11-26 → 28: E's store and the rehearsal.** E's store built twice and equal (the twin's silent memory fault caught and that part recomputed); its integrity passed; the world's record run passed; **the rehearsal on E passed** (`c291032`). No outcome of E has been seen.<br>• **Done, 2026-11-29 → 30: ready to freeze.** 271 deliberate breaks, every survivor read, no bug, the gaps tested; the values set (`2e6d9fb`: the settlement mark 60 minutes, the worker heap 20 GB, the caps 13,000,000 and 8,500,000); every phase measured at S's and FRESH-2's real size and fitting with the owner's 2× margin, after two memory fixes that leave every output byte-identical (RESULT's prints `b679e62`, REMOVAL's keys `7968993`), each re-checked fresh; a later step's heap may rise to 28 GB (`1409e1a`).<br>• **Done, 2026-11-30: the freeze.** `copyh/FROZEN.sha256`, 128 files, `68e8cd9d…a313`, commit `b7f4617`, tag `copyh-freeze-1` (the owner's go, 2026-11-30).<br>• **Done, 2026-12-02: step 1, look 1 on E: DROP** (decisions 2026-12-01 and 2026-12-02; `docs/reviews/copyh-look1-2026-12-02.md`). E's store was built once more, equal to the rehearsal's record, and its integrity passed. Every engine part ran twice and equal. MAIN: 1,748,569 copies of 120,027 traders; −39.1 ± 5.1 bps a copy on the money and −11.8 ± 2.7 on the edge over the market, both bounds below +10. Not the delay (DELAY0 −38.5), not a few days or traders; every line beside it loses, the best past performers (RANK) too. **Its Final review with independent code: the verdict stands** (0 differences in 498 numbers; 200 copies re-priced from the raw files, 200 equal). Copying MAIN's way is closed on both venues.<br>• **Closed NO (the owner, 2026-12-02; decisions 2026-12-02, "COPY-H CLOSED: NO").** The rounds, step 2 and FRESH-2 are not run: the supervisor's explore of E's copies found no group of 30 (coin, hold, cycles, entries, long share, size, prior copies and record) with a positive edge over the market, so the choice's bar was out of reach. S's and FRESH-2's months stay unopened. | the supervisor; plan, review and build subagents |
| ✅ | 2026-12-02; DROP | **The owner's own trading: cheap screens, then COMP-H** (decisions 2026-12-02, from "CARRY-H SHELVED" to "COMP-H's ONE RUN"). Directional, hand-traded, stop-and-target ideas for a prop-firm account (Finotive), BTC and ETH.<br>• **Done: EDGE-RESEARCH** (eight ideas ranked, a cheap screen each). **SCREEN-1 on E:** SWEEP and FLUSH fail; COMPRESSION's D passes narrowly (+0.121 R net at 20 bps, 178 trades). **SCREEN-2** (the owner's own guides): no rule improves D; the whole checklists give 1 and 0 trades.<br>• **Done: Binance's BTCUSDT/ETHUSDT one-minute klines, 2017-08 → 2023-05** (140 zips, every SHA-256 equal; the owner's yes, Iron Rule 1).<br>• **Done: COMP-H**, D's frozen test. Its plan with an addendum, the rules, the build and an independent checker that agree on E row by row; frozen `ec3420e`, tag `comph-freeze-1`. **The one run: DROP**, n 1,469, m −0.022 ± 0.038 R (2020 onward −0.071; 2017–19 +0.097), equal trade by trade in both programs. **Its Final review with independent code: the verdict stands** (all 1,469 trades rebuilt from the raw files). | the supervisor; research, screen, plan, build, check and review subagents |
| ✅ | 2026-12-02 → 12-04; ended | **TREND-D and classic daily lines on the owner's markets** (decisions 2026-12-02 → 12-04).<br>• **Done, crypto:** SCREEN-3 (Binance 2017–19); TREND-H, the frozen test on 2020–26: **TOO FEW TO TELL** (+0.168 ± 0.074 R, 1,969 trades; the Final review stands); SCREEN-4 (F3, a cap of 5, best); TREND-N not run (shared months).<br>• **Done, other markets:** MKT-DATA (Dukascopy, the one free long daily OHLC source); the owner's approval; 1,478 yearly files of 44 instruments downloading, the 818 explore files (before 2012) complete and checked; a cleaning rule fixed before any outcome (the corrupt USDZAR block of 2003 dropped; USDHKD out). **SCREEN-5: TREND-D FAILS** on 43 instruments, 1980–2011 (+0.016 R, 9,881 trades; recomputed by the supervisor). Its decide years stay unopened.<br>• **Done: SCREEN-6**, the four classic lines fixed before any look: **IDX-TOM, the turn of the month on the 5 indices, PASSES** (+0.121 R, 1,504 trades, t 3.48; re-simulated by the supervisor); TREND-50, TREND-100 and IDX-DIP fail.<br>• **Done: TOM-H-PLAN** (the gate says no, about 1 in 3; a combined test with partners would answer), **FLOW-IDEAS**, **FED-CAL** (the Fed's calendar) and **SCREEN-7: no partner** (REBAL-ME +0.023 R, FOMC-WK +0.094 on TOM's days). TOM-H held; the decide years unopened.<br>• **Done: INTRADAY-IDEAS and SCREEN-8: FX-SESSION FAILS** (+0.004 R after 1.5 bps, t 0.98; real before costs, flat 2008–11; independent of TOM but too weak; recomputed by the supervisor). The Dukascopy explore register stands at 8; IDX-LASTHOUR held.<br>• **Done: CRYPTO-FLOW-IDEAS and SCREEN-9: both crypto flow lines FAIL** (EXPIRY-REV −0.047 R, FUND-SQUEEZE −0.021 R); the crypto register closed at 2 tried.<br>• **Done: FABLE-AUDIT and FABLE-HORIZON** (Fable 5.2): no verdict taken back; TOM measured too harshly (clean excess +0.137 R, t 3.70, recomputed by the supervisor; about even odds alone at the budget's z); Finotive's swap-free clause (terms 7.12) and the goal worked backwards (TOM alone ≈ +0.26% a month).<br>• **Done:** SYSTEM-MATH (the 4.5% daily limit decides plain TOM), FOMC-DAY-READ (disputed, too small), IDEA-HUNT, **CAUSE-TEST: TREASURY-EOM passes on 2019–2026** (+16.5 bps a month, t 2.25; independent of TOM), BOND-VENUES; TOM-H-PLAN-2, TOM-H-REDTEAM, TOMH-BUILD and TOMH-CHECK; **TOM-H frozen and run: look 1 DROP** (TOMS clean excess −0.035 R, n 840; checker equal; Final review stands). IDX-TOM closed.<br>• **Done after it:** TREND-FUNDING (crypto trend +0.122 R net of real funding, t 1.7; faded since 2022; no coin-against-coin plan) and BOND-SIBLINGS (FAIL: the Bund and the Gilt at about half the US size).<br>• **Ended** with the research (the owner, 2026-12-04). | the supervisor; research and screen subagents |
| ⏸ | 2026-12-04 | **The research ended** (the owner's ruling). The come-back note (decisions 2026-12-04, "THE RESEARCH ENDS HERE") fixes the rules for TREASURY-EOM and TREND-D-LONG on months not yet lived: re-fetch, run once with a check, compare with the bar (t ≥ 2.0 over at least 24 new months). The benches are durable in `F:\polymarket-follow-research\BENCH-COPIES\2026-12-04\`. | the owner, when wanted |
| ✅ | 2026-11-25 | **A cold review of the whole project by Fable 5.2** (FABLE-REVIEW; the owner, 2026-11-20 and 2026-11-25): the findings, methods, record, the data's protection and the road ahead, read fresh, before the next big decision. Its findings were ruled by the owner (decisions 2026-11-25, the owner's rulings on FABLE-REVIEW): the plan gate, the stop rule, and the paper experiment's refused market-days (H1) | a review subagent |
| ⬜ | when the owner says | **The on-chain project**, founded in its own repository with its own supervisor. It was due after WAVE-H's first answer, which is in (decisions 2026-11-13, the two outside researches — the owner's ruling (4)) | the owner; the supervisor |
| ⏳ | when a test finds something a follower can use (the owner, 2026-11-25) | The v1 plan: R7's pages, the owner's rulings, V1–V7 and what round 2 has earned; the final exams run beside it on more weeks, whatever passes later is added (decisions 2026-11-09, the fast track) | a plan subagent |
| ⬜ | after the plan | The skeleton: Turborepo, the docs-size report and the decisions guard in the test run, CI | a build subagent |
| ⬜ | after the skeleton | v1, in parts, each planned first and Final-reviewed | build subagents |

## The research phase (R1–R8)

Each topic is one subagent with a written report in `docs/reviews/`, every
number from a saved script output, every fact about an API added to
external-apis, dated and sourced. **Every report states the variations it
weighed, the possibilities it found, the potential problems and how each
would be handled, and what stays unknown;** the supervisor walks the owner
through each, and nothing is planned or built until the owner says the
research is complete (decisions 2026-11-06, three more of the owner's
requirements). **Every report also has a "Beyond the brief" section and ends
with its questions for the owner, each with a recommendation** (decisions
2026-11-06, the research phase approved). **The waves** (decisions
2026-11-06, the pre-test and waves 2–4 approved): 1 — R1, R4, R5 in
parallel; 2 — R2 (with R2-LABELS, a blind re-check of its labels) and R3,
after R1; 3 — R8 and R6, after R2 and R3; 4 — R7, after R8. Every subagent
that calls the API shares one IP budget, so the waves are also its schedule;
bulk research data goes gzip-compressed to `F:\polymarket-follow-research\`.

- ✅ **R1 — The perps API in full:** every endpoint we would use — the
  leaderboard (how often it refreshes), fills and position-fills by address
  (history depth, paging, the 30-day default window), the portfolio, the PnL
  history (its parameters: a first call answered 400), instruments, funding,
  fees; each read's real weight; freshness; what a 429 looks like; the
  public WebSocket channels.
- ✅ **R2 — Trader analytics:** what to measure per trader (win rate, average
  hold, leverage, drawdown, PnL by market, trades per day), and which
  statistics stay honest at small samples. **A v1 requirement:** a style
  label on every account — algorithm or market maker versus directional
  trader — from its own fills (trades per day, holding time, both sides at
  once, positions held), proven on labelled examples (the all-time #1: 100
  fills in 64 minutes, 11 positions at once); alerts and the scoreboard
  cover directional traders by default (decisions 2026-11-06, three more of
  the owner's requirements). Also: an "underwater" flag (realized profit
  against account value — the board counts closed trades only), profit per
  volume by instrument category, competition players and reward farmers,
  and the pool's fill histories that R8 reuses (decisions 2026-11-06, the
  pre-test and waves 2–4 approved).
- ✅ **R3 — The paper-follow method:** the entry price after the alert's
  delay, fees, funding, slippage by instrument and hour, the exit; the
  after-following scoreboard and its null (polymarket-lab's F9 design:
  decisions 2026-11-06); the scoreboard's statistics valid however often the
  owner looks — an e-process, a verdict only at E ≥ 20, rules fixed before
  the data, a correction for many traders (decisions 2026-11-06, the
  pre-test and waves 2–4 approved).
- ✅ **R4 — Notifications:** Windows notifications from a background process
  (how, and how reliable — including under Task Scheduler, where a task run
  "whether the user is logged on or not" cannot show one), what an alert says;
  later phone and email.
- ✅ **R5 — Existing tools:** trackers that already follow perps or similar
  exchanges' traders, what they show, and what this project does differently.
- ✅ **R6 — Storage, retention and backup:** bytes per fill and per day at 5,
  50 and 100 followed traders (fill rates from R2); what to keep; the backup
  in its own folder on E: and F: (E: 92% full, 16 GB free, on 2026-11-06).
- ⏳ **The classifier v2's forward blind test:** the 100 holdout accounts'
  fills for 2026-11-07 to 2026-11-21, labelled blind by a fresh labeller, v2
  (frozen beforehand on non-holdout accounts) scored by the same rules; the app
  ships only with a v2 that passes (decisions 2026-11-07, the classifier's
  ruling). Trigger: 2026-11-21.

## The road to v1 — every point, so none is forgotten

*Recorded 2026-11-09 with the owner (decisions 2026-11-09, the road to v1):
the five leads after R8, the owner's thirteen points of that evening, the
supervisor's additions. Each item keeps its ID; when one is done it moves to
"Done lately" with its decisions entry.*

**From the API to the screen** (what v1 will be; the poller is the one API
client):

```mermaid
flowchart TD
  API["Polymarket Perps public API<br/>keyless reads · 250 tokens a minute, all callers"] --> P["The poller (its first part: the collector)<br/>a Windows task at start-up · the one API client"]
  P --> DB[("Our data<br/>boards every day · the universe · fills · prices · books")]
  DB --> L["The style label<br/>directional · algorithm · market maker · unclassified"]
  L --> Q["Trader statistics<br/>quality score · style · risk profile · evidence"]
  Q --> PL["Paper log<br/>profiles with frozen rules · e-process verdicts"]
  Q --> UI["Pages and alerts<br/>favourites · boards · trader · alerts<br/>data, never advice"]
  PL --> UI
```

**How an idea earns a place in the app** (the road as it is run; brought in
step 2026-11-18):

```mermaid
flowchart LR
  I["An idea"] --> F{"FIND<br/>its test written first"}
  F -->|"nothing"| X["Recorded and dropped"]
  F -->|"a lead (the wave)"| FW["Forward paper test, frozen<br/>MARKET-1 · looks 12-19, 02-06, 05-08"]
  F -->|"a lead (the wave)"| H["History on another venue, frozen<br/>WAVE-H · one look"]
  H --> PO["Polishing: one search<br/>explore months → check months"]
  PO --> EX{"The exam, frozen<br/>FRESH: months no rule has seen"}
  EX -->|"fails"| X
  EX -->|"not settled"| L2["Look 2<br/>more unseen months"]
  EX -->|"holds"| S["Account-level check<br/>drawdowns · sizing"]
  FW --> V{"Forward verdict"}
  S --> A["May join the app<br/>as measured evidence, never advice"]
  V -->|"yes"| A
```

**Method — for every item** (R1–R8's way of working, kept): **M1** a
hypothesis register — every idea and its test written and recorded before it
runs; **M2** the data after 2026-11-07 stays untouched by any search, kept to
confirm; **M3** each study a fresh subagent with its own report and Final
review, the supervisor re-computing on its own path what decides.

**Phase 0 — preparation**
- **P0-1** Record every point (this section; done 2026-11-09).
- **P0-2** ✅ A second copy, with hashes, of R3-WEEKDAY's live books on E:
  (they cannot be re-read; R3's are already copied) — done 2026-11-09 with
  R8's capture too, in `E:\backups\polymarket-follow\research-capture-2026-11-10\`.
- **P0-3 DOCS-SWEEP** ✅ (the owner's points 10 and 11; `docs/reviews/docs-sweep-2026-11-10.md`): every page of
  Polymarket's perps documentation and the specs, against what we know — the
  public routes R1's table lacks (assets, index, limit tiers, invite,
  competition widget; the POST share-card route stays off-limits), order
  types and TP/SL (another account's are private), liquidation rules,
  rewards, fee tiers, sessions, which blockchain deposits and withdrawals use.
- **P0-4 IDEAS-REVIEW** ✅ (point 12; `docs/reviews/ideas-review-2026-11-10.md`): a fresh subagent (Fable 5.1, max) reads
  every doc and report and proposes ideas ranked by impact and testability,
  first blind, then merged with this list and DOCS-SWEEP's findings.

**Phase 1 — the collector** — 🔵 **built and recording around the clock since
2026-11-10** (the table above, its row).
- **C1** ✅ built (points 1 and 2, the "tiny collector"): a Windows task, not a
  subagent (a restart of the Claude app stops subagents), that keeps what can
  never be re-read — every board's top 1,000 each day (16 boards), best
  prices and books on a schedule — and **the universe**: every account ever
  seen on a board, kept and refreshed after it drops off; backups on E: and
  F: (decisions 2026-11-08, R6 accepted).

**Phase 2 — research round 2** (each through the register, M1–M3) — ✅
**FIND done 2026-11-11: nothing passed** (the table above, its row).
- **What came of it:** H9's liquidation waves gave the one lead, which
  became MARKET-1 (forward), WAVE-H (history on Hyperliquid) and the
  polishing.
- **H2–H8 and H10:** tested as FIND's entries, or set aside by its results;
  copying traders did not pay. The paper experiment tests slow traders
  forward.
- **Still dated:** D1 (after 2026-11-21) and D2 (after 2026-11-30).
- **Not done:** H11 and H13 (on-chain, now its own project, when the owner
  says).
- **H1** Weak persistence: B2's confirm pair, weeks 9–12, rebuilt after
  2026-11-30 (lead 1; decisions 2026-11-09, R8 accepted, (3)) — the dated
  check **D2**.
- **H2** Long track records: traders judged on months of the universe, not
  one month's top (lead 2, point 2).
- **H3** An honest quality score (point 6): shrinkage, the probabilistic and
  deflated Sharpe ratio, the minimum track-record length, profit factor,
  expectancy, consistency (share of positive weeks), drawdown measures;
  tested on whether it predicts the next weeks.
- **H4** Trading style as a filter (point 4): scalp, intraday, swing,
  position — does following slower traders survive the delay and costs?
- **H5** A risk-discipline profile (point 3): win against loss size, how far
  price went against a position before its close (and in its favour),
  stop-like habits, liquidations — from fills and the 1 s marks (another
  trader's TP/SL orders are private).
- **H6** Which trades: size unusual for the trader, adding to a winner
  (lead 3).
- **H7** Consensus: several directional traders entering one instrument in
  one direction within a short window (lead 3, point 8).
- **H8** Why #47's entries could not be copied at a profit while it made
  $109,386 — exits, sizing, patience (lead 4).
- **H9** Market context: multi-day horizons, funding, open interest,
  liquidation waves, sessions, order books (lead 5, an addition).
- **H10** Big players (point 7): algorithms, market makers and whales —
  their net positioning over hours as a signal; how the liquidity rewards
  shape them; an "algorithm" label is not "no skill".
- **H11** AI, honestly (point 9): an AI's rating of entries, made without
  outcomes, tested in its own paper profile; a confidence figure from an AI
  is never shown as fact (Iron Rule 6 — changing it is the owner's call).
- **H12** The account-level check for anything that passes: drawdowns,
  losing streaks, sizing (an addition; prop platforms set drawdown limits).
- **H13** On-chain (point 11): deposits and withdrawals, the same address
  elsewhere (a longer record) — after DOCS-SWEEP names the chain; public,
  pseudonymous data only, no identities.
- **D1** The style classifier v2's forward blind test, after 2026-11-21
  (decisions 2026-11-07, the classifier's ruling).

**For the v1 plan** (recorded now, planned after "research complete")
- **V1** Favourites from zero, added over time; a per-trader alert switch on
  the trader's page — a favourite without alerts is watched only (point 1).
- **V2** The universe on its own page beside the boards (point 2).
- **V3** Paper-log profiles chosen in the header, each with rules frozen at
  creation; their number counts in the statistics (point 13).
- **V4** Charts to compare traders — profit, win rate, style (point 5; the
  library is the plan's choice, d3 or one built on it).
- **V5** The pages designed with the owner's "Claude design" skill, from
  R7's wireframes (point 14).
- **V6** An AI's plain-words description of a trader from our measured
  statistics, cheap per trader (point 9; optional).
- **V7** R7's pages and the owner's twelve rulings (decisions 2026-11-09, R7
  accepted).
- **V8** Before more coding (the v1 skeleton), align `docs/claude-code-rules.md`
  with the important parts of polymarket-lab's code-rules
  (`E:\coding\polymarket-lab\docs\claude-code-rules.md`, read only): controllers,
  models, DTOs, the API client, components, comments — the same rules for the
  same things in both projects, not a copy of everything (the owner,
  2026-11-10).

## Later — the backlog

- ⏳ **After COPY-H: the next ideas** (the supervisor's five, 2026-12-01;
  the owner: "i like every of them"; decisions 2026-12-01). Nothing is
  built until COPY-H is complete (the owner). Each would explore on months
  already seen and be confirmed once on unseen ones, under the plan gate
  and the stop rule (WORKFLOW). They reuse COPY-H's store of every
  Hyperliquid fill (the owner's idea 3 of 2026-11-17, now built). **The
  independent ranking is in** (NEXT-IDEAS,
  `docs/reviews/next-ideas-2026-12-01.md`):
  - new coins rank first;
  - one coin taken apart is second, as understanding, not a verdict;
  - by its placeholder counts, none passes the plan gate on seen months;
  - so a counting step comes first;
  - the archive holds 24 months no test has opened (prices, funding and
    open interest, 2023-05 → 2025-05);
  - consensus collides with COPY-H's C14.

  **Agreed with the owner** (decisions 2026-12-01, the owner's agreement):
  - nothing new is downloaded or built until COPY-H's December work is
    complete (look 1 with its Final review, the rounds, step 2);
  - then the counting step;
  - then new coins as the first frozen test, if the counts allow;
  - the archive's unopened months are downloaded when an idea needs them
    (the owner's yes in principle);
  - consensus waits for months after 2027-05-17, unless COPY-H says yes.

  **COPY-H closed NO on 2026-12-02** (decisions 2026-12-02): consensus,
  a copying rule, is closed with it. S's months stay unopened, so they
  join the unseen samples. Trigger: the stop rule binds; the owner rules
  on it and on these ideas after the looks of 2026-12-19.

  **The counting step** (the owner's yes, 2026-12-02; NEXT-COUNT;
  `docs/reviews/next-count-2026-12-02.md`; decisions 2026-12-02):
  - **new coins are closed:** a frozen test would answer about 2% of the
    time, since listings swing about 3,700 bps a day;
  - **"get paid to wait", the hedged funding carry** (idea 5 turned
    around), **can be tested:** 2,789 episodes on 2023–25 give a clear
    answer 88–99% of the time;
  - planning it is the owner's call (the stop rule).
  1. **New coins:** a pattern in a newly listed coin's first days or
     weeks (a pump then a dump, a drift) that a follower could catch after
     a delay and costs.
  2. **One coin taken apart:** who moves a few lively coins (market
     makers, whales, liquidations, funding); descriptive first, a test only
     if a clear pattern shows.
  3. **Market makers as a signal:** when market makers are forced heavily
     long or short by the crowd's flow, does the price revert? (H10.)
  4. **Several good traders at once:** directional, slow-holding traders
     entering one coin in one direction within a short window. Is that
     stronger than one alone? (H7.)
  5. **The crowd at an extreme:** extreme funding with one-sided
     positioning, followed by a snap back. (H9.)
- ⏳ **AI in the tool** (the owner, 2026-11-20: "can somehow AI help us now?", with about $100 a month of Claude API): AI-RESEARCH's report (`docs/reviews/ai-assist-research-2026-11-20.md`): Claude can help, but not decide. No study shows a language model predicting short crypto moves after costs. A back-test on our months is contaminated, because the models were trained up to June 2026. A filter's value cannot show at ~30 trades a month. Ranked:
  1. keep Claude as a research and review partner;
  2. an optional plain-language "what happened" note on alerts (~$3 a month);
  3. an optional 8-week pilot measuring whether news can be found in time, not P&L;
  4. never an AI verdict before an entry.

  Its outside-the-box alternative: a dated public calendar (token unlocks, delistings, macro events) as a plain flag. Each API use needs the owner's ruling under Iron Rule 1. Trigger: the owner's talk after FRESH.
- ⏳ **A cold review of the whole project by Fable 5.2** (the owner, 2026-11-20): everything so far (the findings, the methods, the record, the data's protection and backups, the machine's memory faults, the road to v1) read fresh, with what to improve and protect. Trigger: after the exam's look 1, before the v1 plan.
- ⏳ **Variations for later, from the polishing** (the owner, 2026-11-19: "all other possible variations record for later, we will discuss"; decisions 2026-11-19, the 715 cut decides). Each would be its own frozen test on months after FRESH, never a second verdict on FRESH:
  - **N, the rule the check months confirmed** (at least 336 accounts): printed beside the exam on FRESH; it decides only if the safety net fires.
  - **Stricter crash cuts** (1,391 accounts printed beside on FRESH; 2,164 and 4,612 seen on the explore months only: 8 and 3 days, the strictest being 2025-10-10's crash alone).
  - **Bigger trades on bigger crashes**, instead of fewer trades: every wave kept, the size growing with the crash, so the proof keeps its days while the money leans to the crash days (the supervisor's idea, 2026-11-19).
  - **A market-adjusted reading** (the review's Q4): most of the gain is the small coins' common bounce after a market-wide crash; whether HOLDS should need more than that. The owner kept BASE for the exam (2026-11-20); this reading stays for later.
  - **The right balance** (the owner, 2026-11-19: "not to much trades but also not to less, avoid big losses, many positions at the time"): how many trades a crash may open, how many positions may be open at once (on a crash day the rule opens many at the same moment, all the same way), and loss limits. A way of trading the proven rule, studied after its proof and itself tested on months it has not seen.
  - **The rule on other venues' prices** (the owner, 2026-11-19, asking whether the trades could be used on a funded trading platform): the frozen rule's trades priced on another venue's public data, to see whether the crash bounce and enough of the average survive there: which of the coins are listed, the costs, the spreads during crashes. Lighter is WAVE-L below; other venues with public read-only data could join. Research only; the app never trades.
  - **Shorter holds** (the plan's strongest lever on paper: the error falls with the hold) and the other tries the exploration printed.
  - **For any later test priced from the archive's books** (POLISH-EXAM-REVIEW, 2026-11-25): a book-coverage tripwire at step 1, and WITHHELD projected from the tested months' own book cadence. On FRESH the archive's `l2Book` snapshots thinned from one every 0.5 s to one every ~11 s by November (external-apis), so 28% of legs fell to the tape. **Before FRESH-2 is read for look 2:** list its `l2Book` file sizes (metadata only) and decide, in a dated decisions entry on that alone, whether look 2 runs as frozen. Trigger: the owner's talk.
  - **The crash side only** (the owner, 2026-11-25: "record this, we can do it at some point, depends on what we decide"). On FRESH at look 1 the 715 line's two sides split: buying after forced selling +83.4 bps over 2,715 positions (21 days), and selling after forced buying −747.5 over 285. That is a print seen after the look, so it decides nothing. As a rule it would be its own frozen test on months no one has seen. **Frozen 2026-11-25 as one page,** `apps/poller/crashside/rules.md` (`a2495d0`, SHA-256 `b8295eb6…afd6`): the forced-sell side of the 715 line on FRESH-2 (2026-11-16 → 2027-11-16), priced at the tape. **Not built:** its gate gives a clear answer about 52% of the time in a year only if the true gain is the full +83, and 16% at +50. Looked at again on 2027-05-08.
  - **Trigger:** after the exam's look 1, at the owner's talk.
- ⏳ **MARKET-1's second arm**: the variants parked for a later arm, as their
  own frozen arm with their own START. Zero API reads; MARKET-1's road
  (decisions 2026-11-13, the owner's rulings after MARKET-1's deploy (1)).
  **Moved:** it comes as one arm after the polishing's freeze, with the
  polished rule (its Polymarket form) deciding and the parked lines beside.
  It imports MARKET-1's frozen files unchanged (decisions 2026-11-17, the
  polishing plan's questions (7)). Trigger: the polishing's freeze.
- ⏳ **WAVE-L — the frozen recipe on Lighter** (decisions 2026-11-13, the two
  outside researches — the owner's ruling (1): "later at most").
  - **The data:** Lighter publishes free daily trade files from 2025-01-17,
    with `trade_type` "liquidation" and the accounts on both sides
    (external-apis).
  - **What it would test:** the polished recipe, frozen, on a third venue.
    Its months share calendar days with Hyperliquid's, so a pass there is
    the same market period seen on another venue, not a new period. It is
    a cross-venue check, worth less than FRESH.
  - **Trigger:** after the exam's look 1, when the recipe is frozen (the
    supervisor's recommendation, 2026-11-18).
- ⏳ **Waves live in v1, as information** (labelled "under test", never
  advice). Open: how to see liquidations soon enough inside the budget
  (decisions 2026-11-13, the owner's rulings after MARKET-1's deploy (2)).
  Trigger: the v1 plan.
- ⏳ **Reading MARKET-1's page more easily** (the owner, 2026-11-15): a
  legend that explains every number, column and status; colour in the
  cells for a position's state; a status column (pending, open at the
  mark, closed, mark-priced, depth short). MARKET-1's page is frozen code
  (its rules M14), so it cannot change during the test without breaking
  the freeze. M14 also bars colours for a result's sign (red or green), by
  design: a running number must not pull at a test before its looks.
  - **Proposed:** a separate, hand-written guide page beside it, which
    touches no frozen file;
  - the status column and status colours (never colours for a sign) in
    v1's own page, and in the page of any arm frozen later (the second arm
    above).

  **The guide page approved** (decisions 2026-11-15, MARKET-1's page
  guide). **The paper experiment's page joins it** (the owner,
  2026-11-16): the guide explains its five lines, the "m ± SE" reading,
  the band, "against random trades", the daily e-value, the traders' table
  and the positions' columns. Its page is frozen too (its rules R15, frozen
  2026-11-12), so two readability points also wait for v1's page and later
  arms: repeated exits shown compactly ("reduce ×6, close" instead of
  "reduce reduce … close", which widens the table), and prices rounded to
  a sensible number of digits. Trigger: the owner's usage reset.
- ⏳ **The recordings' second copy**: the owner provides the space within
  one to two months; the supervisor sets up the copy (same entry, (3)).
- ⏳ **The backup task's trigger from UTC**: it takes effect when the
  collector's tasks are next registered. Do it before summer time starts
  on 2027-03-28.
- ⏳ **A later batch, on new weeks** (decisions 2026-11-11, round 2's FIND
  results): the candidates "after a jump" (FIND-4), the counter-move before
  agreement (FIND-9) and the top accounts' long holds (FIND-2); the gate
  reopened after six more months; the kit's fixes from the Final reviews
  first. Trigger: the owner's word.
- ⏳ **After WAVE-H's answer: the owner's three ideas** (2026-11-17, while
  the look ran; nothing is decided). Trigger: the look's verdict; the
  supervisor brings a plan.
  1. **Using a confirmed wave:** where and how the owner acts, including
     the delay, the costs, sizing against the overlap (up to 19 positions
     open at once in the old weeks) and the worst days. This joins the
     venue item below. The tool shows; the owner decides.
  2. **Tuning on the test months, then confirming on fresh data:**
     candidates fixed in advance, explored on the test months, and
     confirmed on data no rule has seen. That data is Hyperliquid's months
     after 2026-05-28 and MARKET-1's looks. The lines beside (B3 LATE, B4
     COINS, B5 THREE …) are the first candidates.
  3. **An analytic engine:** Hyperliquid's fills turned into a queryable
     store (for example columnar files with an embedded SQL engine, so 10
     GB need not sit in memory), with every trader's trades reconstructed:
     entries and exits, size, profit, fees, funding, hold, instrument and
     session. It is possibly the separate on-chain project of decisions
     2026-11-13.
  4. **The paper experiment's rules on Hyperliquid's history** (the owner,
     2026-11-17), as WAVE-H did for MARKET-1: copying directional,
     slow-holding traders, tested once on the 10 months. The months have
     answered only the wave's question, so for this question they are
     still unseen, provided its rules are frozen before any copy is priced.
     **Since 2026-11-25 there are about 18 months** (2025-05-25 → 2026-11-15: WAVE-H's sizing and ten test months, and FRESH's
     5½; the owner, 2026-11-25: "filter traders which doing type of trades
     as we doing in our paper experiment"). Earlier months choose the
     accounts; later months measure them.
     It needs the paper kit's events, cycles and labels mapped onto
     Hyperliquid's fills. It builds on the engine's extraction (3).
     **The owner, 2026-11-17:** it gives ten months of results now, instead
     of waiting for the paper experiment's looks. It can also find the
     accounts worth following, honestly: they are chosen by rules on
     earlier months and measured only on later ones (LESSONS 5).
  5. **The app the owner pictures** (2026-11-17), for the v1 plan:
     - pages in a sidebar: **Wave Trade** (an ocean icon), **Copy Trade**,
       and **the Analyzer**;
     - charts, statuses and colours for a state;
     - perhaps the signals shown on an MT5 chart, read only. Iron Rule 1
       holds: no order is ever placed and no trading key is held.

     **The name:** the project has grown beyond following Polymarket's
     leaderboards, so a new name, with Polymarket as one section, is the
     owner's call at the v1 plan.
- ⏳ **The owner's own execution venue and costs** — where the owner acts on what the tool shows and what a round trip costs there (the owner will explain and show; decisions 2026-11-10, round 2's rules and the collector approved). Until then every table uses Polymarket Perps' measured taker costs. Trigger: the owner's word.
- 🅿️ **Prediction-market traders** (the Polymarket Data API; polymarket-lab's
  external-apis holds verified facts about it, readable as a template; its
  daily top-50 leaderboard since late August 2026 is worth a one-time
  read-only export, since no API can backfill it). Trigger: v1 running well,
  and the owner's word.
- ⏳ **R4's owner test sheet** (`workers/R4-NOTIFY/OWNER-TEST-SHEET.md` in the
  supervisor folder: banners, the click, lock screen, Do Not Disturb, the Task
  Scheduler test, the own app name). Trigger: the notifier's build; the
  supervisor guides the owner through it (decisions 2026-11-07, wave 1
  closed).
- 🅿️ **Alerts on other devices and by email** — first ntfy with a long random
  topic, plus a dead-man's switch that alarms from outside when the PC is
  silent (R4 §9). Trigger: Windows alerts working.
- 🅿️ **A manual "same person" note** for addresses the owner links (R5).
  Trigger: v1 running, and the owner's word.
- 🅿️ **Paid data** — a higher rate tier or a data vendor. Trigger: research
  shows the free API cannot do something v1 needs; the owner decides.
- 🅿️ **Thinning order books before price jumps, as an alert type**
  (polymarket-lab's `docs/reviews/data-hunt-2026-11-04.md`, Q3). Trigger: v1
  running well, and the owner's word.
- 🅿️ **How fast the leaderboard turns over** (polymarket-lab's master-plan,
  "What the leaderboard is actually for", use 3). Trigger: v1 storing
  leaderboard snapshots.

## Done lately

- ✅ 11-13 **MARKET-1 built, reviewed and frozen:**
  - planned (MARKET-PLAN) and the plan reviewed;
  - built to its rules; the old weeks reproduced (153 entries, +309.7 ±
    67.7 bps a day on marks) and the bridge rehearsal through the forward
    readers equal;
  - a fresh rules review and a fresh code review (both "after these
    fixes"), the owner's ruling, the fixes, a fresh fix-check, M0's wording;
  - frozen at 64 files, with 240 of 249 deliberate breaks caught (decisions
    2026-11-13, MARKET-1 — the freeze).
- ✅ 11-13 **MARKET-FIND — the market lead:** liquidation waves in small coins
  (two or more pool accounts forced out on one side within 60 minutes) were
  followed by about +300 bps in 24 h on the old weeks; nothing outside a
  wave; confirmed by the supervisor's own code (decisions 2026-11-13, the
  market lead).

- ✅ 11-12 **APPROACH-REVIEW — the paper experiment's design:** the outside
  evidence (copying has paid only with slow information and small costs);
  slow traders by a rule, two readings of every copy, three looks to May;
  the owner accepted all seven recommendations (decisions 2026-11-12,
  APPROACH-REVIEW accepted).
- ✅ 11-12 **FIND-6-EXITS — FIND-6's copies with the trader's exits copied
  (exploring, decides nothing):** every group still loses; copying every
  candidate lost 16 bps a copy against 13 held a day; the owner's filter's top
  fifth 24 against 53, its rest 14; the traders leave within about 47 minutes
  and a round trip's cost eats the move (decisions 2026-11-12, FIND-6-EXITS's
  result).
- ✅ 11-12 **FIND-6 — seven ways of ranking traders, the owner's filter
  among them:** none picks traders whose next weeks a follower could use; the
  filter's top fifth lost 53 bps a copy against the rest's 3, within chance;
  the trader's own exits were never copied (decisions 2026-11-12, FIND-6's
  result).
- ✅ 11-11 **Research round 2, FIND — nothing passes:** traders' results do
  not persist from week to week (the gate); slow traders, kinds of entries,
  algorithms' large orders, agreement, the first minute and R8's US-open
  cell show nothing a follower could use; R8's 50 other than #47 banked a
  loss together in the weeks R8 followed them (18 of the 49 above zero, 28
  below); three fresh Final reviews confirm every result
  (decisions 2026-11-11, round 2's FIND results).
- ✅ 11-11 **RESEARCH-KIT — the panel, the kit, the first measurements:**
  one-minute prices of 91 markets to the cut, equal to R8's capture; one kit
  every round-2 study imports, proven on R8 (−16.36 by the minute against
  −16.60; an independent pricer agrees); for a taker the 1- and 6-hour
  cells of the main markets cannot pay their costs, so the d-based entries
  are judged at 24 h; the owner ruled all six questions (decisions
  2026-11-11, RESEARCH-KIT accepted).
- ✅ 11-09 **R7 — the pages:** eight pages of a watching and analysis tool
  (Watch first, Boards, Trader, Alerts, Paper log, Status, Method, Settings);
  the pages read only the database; ports 3300 and 4300; the owner's twelve
  rulings (decisions 2026-11-09, R7 accepted).
- ✅ 11-09 **R8 — does following pay; skill or luck:** FAILS — following the
  top 50 directional traders about 80 s late lost 16.6 bps an entry and was
  no better than random trades; no confirmed skill (B2's confirmation needs
  weeks 9–12); v1 becomes a watching and analysis tool (decisions 2026-11-09,
  R8 accepted).
- ✅ 11-09 **R3-WEEKDAY — the follower's price on a weekday:** two hours in
  US trading hours beside R3's Saturday table; costs higher on the weekday
  morning for majors, commodities and indices; R8 prices with the weekday
  table in US hours and the Saturday table otherwise (decisions 2026-11-09,
  R8's price table chosen).
- ✅ 11-08 **R6 — storage and backup:** small data for real traders (~0.17 GB a year for 20), a ceiling of 79 GB a year at 50 machine-speed favourites; backups on E: and F:, never D: (decisions 2026-11-08, R6 accepted).
- ✅ 11-08 **R2 — the style label and trader statistics** (with R2-LABELS,
  the blind labels): v1 scored blind (trap 2 of 23, both anchors caught), v2
  frozen for the forward test, the population of the boards' tops, the
  display defaults (decisions 2026-11-07, 2026-11-08).
- ✅ 11-07 **R3 — the paper-follow method:** the mark-plus-cost price, the
  fixed-horizon vote, e-Bonferroni and the pooled board; Final-reviewed by a
  fresh subagent; seven proposals approved (decisions 2026-11-07, R3
  accepted).
- ✅ 11-07 **Wave 1 — R1 (the API), R4 (notifications), R5 (existing
  tools):** verified on the supervisor's path, Final-reviewed (34 marked
  corrections); the operating budget set at 250 tokens a minute; the v1
  defaults approved (decisions 2026-11-07, wave 1 closed).
- ✅ 11-06 **The supervisor's first session:** the founding docs checked
  against the saved spec, the research phase proposed and approved
  (decisions 2026-11-06, the research phase approved).
- ✅ 11-06 **Founded:** the repository, the supervisor folder and the founding
  docs (decisions 2026-11-06, polymarket-follow founded).
