# TOMH-FINAL: the Final review of TOM-H's look 1

*Filed verbatim by the supervisor (decisions 2026-12-04), extracted from the worker's transcript with `tools/handback.cjs`. Rule C15: TOM-H's look-1 verdict, DROP, stands with this review.*

---

TOMH-FINAL (Opus 5.5, max), 2026-12-04, 17:05Z–17:31Z (`date -u`). I wrote my own code from `rules.md` alone. I did not read `tomh.mjs`, `check.cjs`, `read.mjs` or the byte copies, because no disagreement came up.

## Verdict: the run stands

- **Recomputed from the raw files:** my own reader and code, built from rules.md, reproduce every judged TOMS row, every null, the statistic and the DROP, bit for bit.
- **The freeze held:** Check 1 PASSED at the frozen commit, and look 1 ran after it at the same commit. Nothing in `apps/poller/tomh/` changed after the tag.
- **Nothing I could find moves the result toward a different verdict:**
  - A WAIT needs the excess to rise by +0.052 R. The largest shift any reading or data flaw produced was +0.0035 R.
  - A KEEP is impossible while m is below 0.
- **The run needs no correction.** Five small corrections to the surrounding record follow below; none touches a number.

## Task 1: the freeze

- **The tag:** `tomh-freeze-1` is a lightweight tag on 3a39cfb.
  - Its ref file was written at 17:03:36.999Z, right after the commit at 17:03:36Z.
  - The HEAD reflog shows 3a39cfb from 17:03:36Z until 17:05:31Z. The next commit (61421ce, amended to 2b50e01 at 17:05:37Z) changes only `docs/claude-decisions.md` (+33 lines).
- **Both runs at that commit:**
  - Check 1 (17:03:46.538Z) and look 1 (17:04:00.916Z) both record commit 3a39cfb, node v24.13.0, and xz/liblzma 5.8.2. The checker (17:04:10Z) records 3a39cfb too.
  - `runs.log` has exactly two lines: Check 1 PASSED, then look 1 DROP.
  - The SHA-256s it records match the files on disk now: Check 1's run.json 3dd3eaf6…, look 1's run.json 06b851f6… and trades.json 7deeb607….
  - There is one `check1-*` folder and one `look1-*` folder, so look 1 ran once.
- **FROZEN.sha256:**
  - All 12 file lines match the files now and the tag's blobs.
  - The xz.exe (725c898e…) and liblzma-5.dll (45d592ee…) hashes match, and `xz --version` reports 5.8.2 for both.
  - The list names all 12 files of the folder.
- **No change after the tag:**
  - `git diff tomh-freeze-1 -- apps/poller/tomh` is empty and `git status` is clean.
  - Every file in the folder was last modified at or before 17:03:29Z (FROZEN.sha256 itself).
- **Files opened:** both runs' lists of 283 files equal my reader's list in order, bytes and SHA-256, and each equals its manifest line.
- **What the record cannot show:** whether the folder had untracked files at the run instants. The R13 gate checked that, and nothing now suggests otherwise.

## Task 2: the engine and the checker are equal

- **Trade rows:** every field is bit-identical, with a largest difference of 0, so prices and R agree far inside 1e−9.
  - TOMS: 840 rows, 12,600 fields.
  - TOM: 840 rows.
  - The 7: 970 rows.
  - Placebo: 840 rows.
  - The two trade files hold the same JSON.
- **The statistic:** both give n 840, m −0.03548392848006847, SE 0.04967722452626396, G 168 and DROP.
  - m at 1 bp and at 5 bps are equal too.
  - The 283-file lists are equal.
  - check-trades.json matches the SHA-256 the checker recorded.
  - The checker's pooled-7 figure is −0.0177 (n 970), and I get the same.

## Task 3: the verdict's arithmetic, from trades.json alone

- The 840 rows are in R4's order, and every one has a null.
- **The statistic:**
  - m = −0.03548392848006847.
  - SE clustered by entry month = 0.04967722452626396 (G 168, 5 trades in every month). R4's running form and the textbook form give the same SE to the last bit.
  - t = −0.714.
- **The decision:**
  - KEEP test: m − 2.79·SE = −0.1741, not above 0.
  - DROP test: m + 2.69·SE = +0.0981, below 0.15, so **DROP**.
  - A WAIT would need SE ≥ 0.0690.

## Task 4: trades re-priced from the raw files with my own reader

**The reader** (`lib.cjs`) runs at idle priority (19) with a 4 GB heap and reads each of the 283 files once, one at a time. For each file it:
- checks the bytes and SHA-256 against the manifest;
- decodes with Git's xz, as R1 sets;
- parses the 24-byte big-endian records and checks the day numbers and that the days run on without a gap.

The fold, cleaning, runTom, clean null and statistic are all written from rules.md.

**The whole run:**
- Every TOMS row and null is equal bit for bit, and so are TOM's 840 rows, the 7's 970 and the placebo's 840.
- Check 1's lists come out the same: 0 drops, 246 holiday rows, 10 long spans, and 0 "no" in 147 first-open checks.
- All 280 numbers in run.json are bit-equal to mine, including the Finotive and swap arithmetic.

**On the explore years** the same code gives SCREEN-6's 1,504 TOMS and 1,504 TOM rows exactly, and +0.1413 (SE 0.0352) and +0.1374 (SE 0.0371) with n 1,503.

**The sample:** 64 trades drawn with seed 20261204, priced step by step: raw rows → fold → bars → the month's last bar → the 20 true ranges → ATR → R → entry → stop → walk → exit → net(5) and net(1). All 64 are equal to the run.
- **By exit:** 23 stopped at the stop price, all 4 gap stops, 37 time exits.
- **By index:** 12–13 from each of the 5.
- **By period of the last bar:**
  - 2012: 14 trades, including the five December-2011 turns and the 4 cash indices;
  - 2013: 10, including trades after each index's switch;
  - 2014–15: 12;
  - 2016–17: 11;
  - 2018 on: 17.
- 20 trades have a folded Sunday row inside their window.
- 2 have a holiday-evening row: US500's 2018-12-31 turn (the 2019-01-01 evening bar) and UK100's 2023-12-29 turn (the 2024-01-01 evening bar).

**15 nulls, candidate by candidate** (203 kept candidates valued). For each day from t0+1 to t0+30 I recorded:
- whether it has a bar, whether bar k+3 exists, and the hole test;
- the window bars that leave it out;
- each kept candidate's entry, risk, exit and net(5).

All 15 match the run's kept count, total count, kept days and null value.

## Task 5: page 1 and the lines beside

- **The numbers:** 40 strings rendered from my own values appear verbatim in report.md. They cover:
  - page 1: the verdict, m, SE, n, G, t and both bar tests;
  - all 30 table rows: TOM without the stop −0.0763 (its m −0.0174), TOMS m at 1 bp +0.0219 (SE 0.0454), at 5 bps +0.0061, the 5 indices from −0.0127 to −0.0994, by year 2012–19 −0.0626 and 2020–25 +0.0007, the 7, the 12 pooled −0.0260, the format periods, P3 Friday − other +0.0824 (SE 0.0999), the placebo +0.0460 (n 839, 0 skipped), and the swap lines;
  - the stops: 148 of 840 trades stopped (4 through a gap); 1,914 of 12,068 candidates stopped (90 through a gap);
  - Finotive's arithmetic: drawdown 39.9969 R (printed 40.00), worst day −5.00 R on 2014-10-02, sizes up to 0.90%;
  - inactivity (29 days from 2014-10-02; 81 of 177), the counts and the holes.
- **The words:**
  - They say only what the numbers show, and no beside line carries a verdict.
  - Neither fixed sentence applies, because neither m at 1 bp nor the excess clears its bar, and none is printed.
  - One typographic slip: "t -0.71" uses a hyphen where the page otherwise uses "−".

## Task 6: what could make the DROP wrong

**Leak: none found.**
- All 840 trades are unchanged when every row after the trade's last bar is deleted.
- All 840 risks are unchanged when every row from the entry day on is deleted, and the bar count then equals k0.

**Reading of the CFD bars:**
- **The day boundary is right.**
  - Known crash days fall on their own dates on all 5 indices: 2015-08-24, 2016-06-24, 2018-02-05, 2020-03-12, 2020-03-16, 2025-04-04. The small offsets come from the CFD's evening session, for example JPN225 around 2024-08-02/05.
  - 2012 closes equal known cash closes: US500 1362.16 on 06-29 and 1426.19 on 12-31; FRA40 3196.65.
  - Each year, the same-day return correlation with US500 is 0.46–0.97, against about 0 for the next day. JPN225's 2012 cash bars show the expected next-day correlation of 0.54.
- **The 2013 switch:** the gap at each index's first Sunday row is 0 ATR for US500, US100 and FRA40, −0.51 for UK100 and −1.51 for JPN225 (2013-05-27, in the Nikkei's crash week). There is no level break.
- **Sensitivity, deciding nothing:**

| Reading | Excess |
|---|---|
| As frozen | −0.0355 |
| Holiday-evening rows folded into the next bar | −0.032 |
| Sunday rows dropped | −0.040 |
| Without December turns | −0.041 |
| Without 2013 | −0.038 |
| The 48 cash-bar trades of 2012 | −0.027 (SE 0.147) |

- **Data flaws found, as recorded (they change nothing):**
  - US500 and US100 rows for 2013-02-25 to 02-28 are shifted or nearly flat: the 26th holds the 25th's session, and the 27th and 28th sit at the previous close. The February 2013 turn therefore enters on a near-flat bar at about the real open; it gained +0.99 R and +1.07 R.
  - Near-flat bars fall on ordinary trading days 2013-10-25 (US100, JPN225), 2017-07-12 (US500) and 2024-12-12 (US500, US100, UK100).
  - JPN225 has missing days in 2013 (Sep 30 and Oct 1, 3, 4 are flat), so its September 2013 window spans 11 days.
  - Without the 6 trades whose window holds a near-flat bar, the excess is −0.038 (n 834).

**Is the null too high?**
- The sealed null is +0.042 R a trade, against −0.024 on the explore years.
  - Ordinary 4-bar holds earned about +0.020 R a bar in 2012–2025.
  - Every 4-bar hold within 30 days, windows included, earned +0.034.
- **The turn itself earned little:** TOMS m at 5 bps is +0.006, against +0.118 on the explore years.
- **The pre-turn days did not lift the sealed null:** a null that also leaves out the 3 bars before each window gives −0.042 (explore +0.155).
- Candidate counts match the explore years: 14.4 kept of 20.6 a trade, against 13.9 of 20.2.

**Stops:**
- The stop raised the excess: TOMS −0.0355 against TOM, without the stop, −0.0763.
- 17.6% of trades stopped against 15.9% of candidates (explore: 15.3% against 18.1%).
- Stops fell on 93 days, 12 of them with 3 or more indices.
- I looked at the 6 stop bars that closed above the entry or fell more than 1 R past the stop. All are known market days: 2014-10-02, 2015-04-01, 2018-02-05, 2019-10-02 and 2024-08-05 (twice).

**Cost:** the excess at 1 bp minus the excess at 5 bps is −6.9·10⁻¹⁸, so the cost cancels. The 5 bps cost 0.0197 R a trade and enter only m.

**The SE's clustering:**

| Clusters | G | SE | Verdict |
|---|---|---|---|
| Entry month (R4) | 168 | 0.0497 | DROP |
| Entry day | 178 | 0.0493 | DROP |
| Week | 174 | 0.0495 | DROP |
| Quarter | 57 | 0.0471 | DROP |
| Year | 15 | 0.0436 | DROP |
| Trades, no clusters | — | 0.0264 | DROP |

- None can give WAIT, which needs SE ≥ 0.0690, or KEEP.
- The monthly means have a lag-1 autocorrelation of −0.16 and an sd of 0.644, inside the plan's assumed 0.6355–0.72.

**Timing: where the window's gain sits** (TOM's path without the stop, in R; the excess is over the null's same bar):

| Bar | Explore raw | Explore excess | Sealed raw | Sealed excess |
|---|---|---|---|---|
| The month's last bar (open → close) | +0.012 | +0.018 | −0.029 | −0.049 (SE 0.020) |
| First new-month bar (last close → its close) | +0.075 (t 4.2) | +0.074 | +0.065 (t 2.5) | +0.045 (SE 0.027) |
| Bar +2 | +0.039 | +0.036 | −0.016 | −0.035 |
| Bar +3 | +0.014 | +0.009 | −0.018 | −0.037 |

- The quoted +0.084 R (t 4.2) is the figure for 1990-12 → 2011-11, when all 5 indices traded; my code gives +0.0836 there.
- **The gain sits on the same bar in both periods, so the bars are read in the right place.** On the sealed years it is smaller, and the month's last bar and bars +2 and +3 gave it back.
- All 5 indices show the same shape: the last bar is negative on each, the first new-month bar positive on each. That includes JPN225, whose CFD bar starts at Tokyo's open, so the UTC day boundary does not explain it.

## Corrections: none to the run; five to the record

- **C1 (decisions, the top 2026-12-04 entry):** it says "0 'no' in 147 first-open checks, so no price-level break at the 2013 switch". The first-open checks sit at year boundaries and cannot see the mid-2013 switch days. The conclusion still holds, on the direct switch-day gaps above and on 0 "far" drops.
- **C2 (the same entry):** "10 long spans listed (holidays)". 9 are holidays. JPN225 2013-09-27 → 10-08 is missing data: Tokyo traded on the flat days.
- **C3 (the brief and plan §6):** "+0.084 R (t 4.2)" is the 1990-12 → 2011-11 figure. The full explore years 1980–2011 give +0.075 (t 4.2).
- **C4 (cosmetic, frozen output):** "t -0.71" on report.md's page 1 uses a hyphen.
- **C5 (process):** the brief's stamp says 17:07Z, but the file was written at 17:05:37Z.

## Questions

1. **Should the Dukascopy data flaws be recorded in external-apis?** These are the US500/US100 rows of 2013-02-25 to 02-28, the near-flat trading days, and JPN225's 2013 missing days. Recommendation: yes, dated, as facts for any later line on these files. No rerun: under R13 a flaw found after the look changes nothing, and these move the excess by 0.003 R at most.
2. **Should C1 and C2 get a one-line note in the next decisions entry?** Recommendation: yes; the log is append-only, so a note is the only way to correct them.

## For the owner, in plain words

In 2012–2025 the turn's 4-day window earned about nothing (+0.006 R after costs), while ordinary 4-day holds in the same months earned +0.042 R. The month's first new day still rose, but the last day of the month and days 2 and 3 gave that back, on every one of the 5 indices.

## Files

My scripts and outputs are in `C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\TOMH-FINAL\`:
- `lib.cjs`: the reader and the rules;
- `recompute.cjs` → `recompute.out`, `mine-run.json`, `mine-trades.json`;
- `task23.cjs` → `task23.out`;
- `audit.cjs` → `audit-lines.txt`, `audit-detail.txt`;
- `task5.cjs`;
- `task6.cjs` → `task6.json`;
- `p1.cjs`, `timing2.cjs`, `sliver.cjs`, `switch.cjs`, `anchors.cjs`.

`rows.json` is the decoded cache from my one read of the 283 files.

Progress: `E:\coding\Claude\supervisor\polymarket-follow\workers\TOMH-FINAL\progress.md`.

All runs took seconds and ran between 17:15Z and 17:30Z, at idle priority with the heap flag. The repository is unchanged (git status empty, HEAD 2b50e01). No look was run, no agent was started, and polymarket-lab was not touched.
