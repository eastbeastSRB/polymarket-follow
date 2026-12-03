# TRENDH-FINAL — the Final review of TREND-H's two looks (2026-12-03, 00:42–00:59Z, Opus 5.5)

## Verdict: the run stands

TREND-H's look 2 verdict is **TOO FEW TO TELL**, and look 1's CONTINUE before it is right.

- **Three programs agree on every trade.** The build, the checker and my own code (written from `rules.md` alone, before I opened `trendh.mjs`, `check.mjs` or `lib.mjs`) give the same D and V1 trades, bit for bit, at both looks.
- **The margins are wide.** m − 3·SE = −0.0549 misses KEEP by 0.055 R. m + 3·SE = +0.3913 misses DROP by 0.091 R.
- **The verdict holds under every check:**
  - any clustering of a week or wider;
  - any cost from 0 to 117 bps;
  - the jumps, the gaps, the µs stamps and XMR's end.

I found two small points. Neither changes a printed number or a decision, so I list them as notes, not corrections.

## Task 1: the freeze

**Holds at both looks.**
- **The tag and HEAD:**
  - Tag `trendh-freeze-1` (annotated, 00:40:26Z) points at `d18d1a6`, which is HEAD now.
  - The reflog shows HEAD last moved at 00:40:26Z. That is before the jumps check (00:40:33Z), look 1 (00:40:43–45Z) and look 2 (00:41:06–11Z).
  - Both `run.json` files record commit `d18d1a6` and node `v24.13.0`.
- **The freeze list:**
  - All 10 hash lines of `FROZEN.sha256` match now: the 9 files of `apps/poller/trendh` and `manifest-h1.tsv`. It also has the `node v24.13.0` line.
  - The folder holds exactly those 10 tracked files. There is no untracked or ignored file, no diff since the tag, and the working tree is clean.
  - Every frozen file was last modified by 00:40:03Z.
- **Look 2 followed look 1:**
  - `runs.log` has look 1 CONTINUE at `d18d1a6`, then look 2 at `d18d1a6`.
  - The SHA-256s of both looks' `run.json` and `trades.json` equal the log's: `d6a26abf…`, `f96daa41…`, `0a74cb24…`, `951fff72…`.
  - Look 2's `run.json` names look 1's folder.
  - Your look 1 comparison was written at 00:41:01Z, before look 2 started at 00:41:06Z.
  - The checker's output hashes equal your logs.
- **The gate code** (`freezeProblems`, `look2Problems`, `timeProblems`, read after my code was written) refuses on each R14 condition. Both looks exited 0.

## Task 2: both programs equal

- **Trades, build vs checker, every field exact** (max difference 0, stricter than 1e−9). R8's null value and candidate count are included.
  - Look 1: D 881, V1 782.
  - Look 2: D 1,969, V1 1,840.
  - Mine equal both.
- **The entry-hour lines** (build vs mine), all equal:
  - Look 1: 898 / 865 / 859 trades at 00:00 / 06:00 / 12:00.
  - Look 2: 2,009 / 1,943 / 1,925.
- **Totals:** n, m, G, R8's excess (n, mean, SE, G, null mean, trades without a candidate) and the decisions are equal.
- **The opened file lists** (873 and 1,623) are in the same order as mine.
- **The signal counts** are equal three ways (signals / ignored / past the end / before the start / entry hour missing):

  | Look | D | V1 |
  |---|---|---|
  | 1 | 3,747 / 2,787 / 79 / 1,527 / 0 | 3,747 / 2,965 / 0 / 1,527 / 0 |
  | 2 | 8,692 / 6,600 / 123 / 1,527 / 0 | 8,692 / 6,852 / 0 / 1,527 / 0 |

- **SE:** look 1's D SE (0.09496435199473191) is bit-equal in all three. Look 2's differs in the last digits: build 0.07435633229848462, checker and mine 0.07435633229848458 (4.2e−17). Note N1 explains it.

## Task 3: the verdict's arithmetic, from the run's own trade lists (in R5's order)

| | n | m | SE by month (G) | m − 3·SE | m + 3·SE | Decision |
|---|---|---|---|---|---|---|
| Look 1 | 881 | +0.26234 | 0.094964 (36) | −0.0226 | +0.5472 | CONTINUE (R7) |
| Look 2 | 1,969 | +0.168183 | 0.074356 (81) | −0.0549 | +0.3913 | TOO FEW TO TELL (R6) |

- At look 2's m, KEEP would need SE < 0.0561 and DROP would need SE < 0.0439.
- **R7's prefix:** look 2's 881 trades with t0 before 2022-12-02 equal look 1's 881 in all 13 fields, in the build's, the checker's and my lists. Look 1's last t0 is 2022-12-01 01:00Z.
- **Against the plan:** the projected SE was 0.072 and the actual is 0.0744. n is 1,969, above the plan's 5–95% range of 1,793–1,870, because holds were shorter (median 12.6 days against the screen's 13.6). That is an outcome, not a fault.

## Task 4: trades re-priced from the raw files

- **My own reader:** zip, CRC-32, the manifest and `.CHECKSUM`, the R2 rows and units. My full re-simulation re-priced every trade, and all are equal.
- **The sample:** 64 D trades of look 2, seeded (xorshift32, seed 20261203).
  - 3 for each year 2020–26 and each exit kind: 21 stops, 21 targets, 22 time exits.
  - All 17 coins; 18 trades from the µs files of 2025–26; XMR's last trade.
- **Each trade rebuilt** from the hourly rows:
  - the daily bars, the 20-close window and the side;
  - the ATR, the entry at the 01:00 open, the stop and the target;
  - the hour-by-hour walk, the exit kind, instant and price, gross and net(20).

  Each was also checked flat at its signal close, with no earlier tradable signal since the coin's previous exit. **64 of 64 equal in every number.**
- **XMR's last D trade:** short, entered 2023-12-30 01:00Z at 167.5, stop 180.22, target 129.34. It left on time at 2024-01-29 01:00Z at 160.1, net(20) +0.555.
- **R8 rebuilt for 13 trades, all equal:**
  - 11 from the sample;
  - XMR's last trade: 22 candidates, because E cuts its window at 2024-01-21;
  - look 1's only trade without a candidate, DASH 2022-12-01.

## Task 5: page 1 of look 2's report.md

- I rebuilt page 1's 10 numeric lines, the 38-row table and the 2 lines below it from my own numbers. **All 50 appear word for word in `report.md`.** That covers m, SE, G, the bounds, R8, long and short, the years, the entry hours, V1, the path, Finotive's arithmetic, trades a month and look 1's line.
- **The path:**
  - closed-trade drawdown 75.6 R; marked drawdown 80.4 R;
  - worst day −26.5 R; worst 30 days −32.6 R;
  - longest losing run 22; most open 17 (17 on one side);
  - 9 ÷ 80.4 = 0.11%; 4.5 ÷ 26.5 = 0.17%;
  - 24.3 trades a month (most 45); most entries on one day 13; total +331.2 R.
- **R13's sentences:** none applies, and none is printed. The verdict is not KEEP, and V1's m − 3·SE is −0.077.
- **The words say only what the numbers show,** apart from one date label (note N2).

## Task 6: what could make the verdict wrong

- **A leak of the future: none found.**
  - The signal uses closes of bars i−20 … i, all ended by the close C. The ATR uses bars i−19 … i.
  - All 1,969 entries are at exactly C + 1h; no entry hour was missing.
  - The one-position rule uses exits at or before C. R8's days start the day after entry. V1 acts on its exit signal only from one hour after that day's close.
  - My code holds to these rules and gives the same trades, bit for bit.
  - Off-hour rows, which could carry a later price into an hour: 172, all in 2018 (BTC, ETH, BNB, LTC). None is in the decide range or in any trade's window or walk.
  - Outside the run: the 17 coins are today's survivors on Finotive's list. Which way that moves m is unknown, and it does not touch the run's arithmetic.
- **The µs stamps of 2025–26:**
  - 352 files from 2025-01 hold only 16-digit stamps (256,896 rows, all whole ms). The 1,271 earlier files hold only 13-digit stamps.
  - The 2024-12-31 23:00 → 2025-01-01 00:00 seam is continuous on all 16 coins.
  - The 458 D trades of 2025–26 (13 cross the seam) are equal in all three programs.
- **XMR's end:**
  - XMR's last hour opens at 2024-02-20 02:00Z, as R3 requires; E is 03:00Z.
  - Its last D trade exits on 2024-01-29, so the end cuts no D trade. It only shortens R8's window for that trade.
  - XMR's last V1 trade was stopped on 2024-02-07; XMR has no cut.
  - V1's 14 cuts are all trades entered in October 2026 and closed at the run's last hour.
- **Gaps:**
  - Every coin lacks the same 31 hours in the decide range (527 in all); no day is missing.
  - 170 D walks cross a missing hour, but no exit falls in the first hour after one. The gap-fill rule never set a price: 0 gap stops in D and V1.
  - There are 0 late time exits and 0 twenty-bar windows wider than 20 days.
- **The jump list:** 2 of the 7 jumps fall inside D trades.
  - A DASH long hit its target in the +41.6% hour (+2.98 R).
  - An IOST short was stopped in the +44.1% hour (−1.01 R).
  - Without both, m is +0.1674 and m ± 3·SE is −0.0548 / +0.3895: still TOO FEW TO TELL.
- **Costs:** TOO FEW TO TELL from 0 to 117 bps; DROP first holds at 118 bps. KEEP holds at no cost: at 0 bps, m − 3·SE is −0.037.
- **The SE's clustering** (look 2, m +0.1682). KEEP needs SE below 0.0561:

  | Clusters | SE | G | Result |
  |---|---|---|---|
  | calendar month (frozen) | 0.0744 | 81 | TOO FEW TO TELL |
  | entry day | 0.0485 | 1,005 | **KEEP** (m − 3·SE = +0.023) |
  | Monday-based week | 0.0643 | 319 | TOO FEW TO TELL |
  | two months | 0.0692 | 41 | TOO FEW TO TELL |
  | quarter | 0.0605 | 27 | TOO FEW TO TELL (m − 3·SE = −0.013) |
  | year | 0.0716 | 7 | TOO FEW TO TELL |
  | none | 0.0350 | — | KEEP (DROP also holds) |
  | Newey-West on month sums, lags 1/2/3 | 0.068 / 0.064 / 0.063 | — | TOO FEW TO TELL |

  - **So clustering by entry day, or no clustering, would have said KEEP.** Both treat trades entered on different days as independent. Here up to 17 are open at once, for a median of 12.6 days.
  - The SE rises from day (0.048) to week (0.064) to month (0.074), then stops rising: quarter 0.060, Newey-West 0.063–0.068, with month sums' lag-1 autocorrelation −0.16. That is the overlap the month clusters were chosen for before any look (plan §1.2).
  - No clustering gives DROP alone. Look 1's CONTINUE holds under every clustering; its smallest m + 3·SE is +0.424, with no clustering.

## Notes (no correction to any printed number or decision)

- **N1 (record): the build's SEs follow the library's summing order, not R5's wording.**
  - R5 spells each month's sum as Σ(x − m). `lib.clusterSE` computes (s + x) − m.
  - That form reproduces every one of the build's SEs bit for bit. R5's wording gives the checker's and mine.
  - 37 SEs differ by at most 1.1e−16 (look 2's D SE by 4.2e−17).
- **N2 (wording): the worst day's date is the mark, not the day of the fall.** Page 1's "worst day −26.5 (2021-09-08)" is the mark at 2021-09-08 00:00Z. The fall happened during 2021-09-07 UTC, which is also the worst exit day.

## Questions

1. **Does N1 count as a "disagreement" under R14** (fix, new freeze, both programs again)? **I recommend no.**
   - R5 names `lib.clusterSE`, and the build runs it byte for byte. The gap is rounding at 1e−16, far below the 1e−9 tolerance used for prices.
   - A re-run could change no printed number and no decision.
   - Changing the library would break check 2's bit-equality with SCREEN-3.
   - Record it. For the next frozen test, write the SE's summing order as the library has it, or give check 3 a tolerance for statistics (1e−12).
2. **N2: how should the date reach the owner?** **I recommend** naming the worst day as 2021-09-07 (marked at 2021-09-08 00:00Z) in your summary, and leaving the frozen report unchanged.

## Files

My scratch folder is `C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\TRENDH-FINAL\`.
- **Reader and simulation:** `data.mjs`, `sim.mjs`, `run.mjs`.
- **My results:** `final-look1.json`, `final-look2.json`.
- **Comparisons:** `compare.mjs` (output `compare.out`), `lines.mjs`, `verdict.mjs`, `page1.mjs`, `opened.mjs`, `seassoc.mjs`, `jumpm.mjs`.
- **The sample:** `sample.mjs`, output `sample.out`.
- **Task 6 checks:** `analysis.mjs`, output `analysis.out`.

The raw files were read three times (00:49Z, 00:53Z, 00:55Z), one at a time, at idle priority with a 4 GB heap flag, a few seconds each.

Progress is in `E:\coding\Claude\supervisor\polymarket-follow\workers\TRENDH-FINAL\progress.md`. Nothing in the repository was changed, and no look was run.
