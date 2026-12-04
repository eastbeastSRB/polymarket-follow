# CAUSE-TEST: report (2026-12-04, 14:45Z to 15:07Z by `date -u`)

*Filed verbatim by the supervisor (decisions 2026-12-04), extracted from the worker's transcript with `tools/handback.cjs`. The supervisor recomputed TREASURY-EOM from FRED's raw CSVs on its own path (`verify\CAUSE-TEST\check-eom.cjs`): sample C 95 months, net +16.54 bps a month, t 2.25, S 0.230; sample B gross +21.09, t 4.55; all equal.*

---

## Page 1, for the owner

**Yes: the month-end cash cycle is still alive in Treasuries after the paper.** TREASURY-EOM passes its screen on the decisive years, 2019-01 to 2026-11, read once.
- Holding the 10-year Treasury over the month's last three trading days earned **+16.5 bps a month** over the 3-month bill, after the 2 bps cost. That is over 95 months, with **t 2.25 against the bar of 2.0**.
- At the 4 bps cost it still earned +14.5 bps.
- The same 3-day hold on the month's other days lost money in these years. The month-end hold beat it by **+26.2 bps a month (t 3.2)**.
- This is about the paper's size. C's S is 0.230 a month, against 0.234 if the paper's numbers held after cost. Before the look, the screen's chance to pass at that size was stated as 61%.
- 7 of the 8 years were positive. 2026 so far is the exception: 11 months at −14 bps a month, including the worst month, July 2026 (−112 bps).

**The code was proven first on the paper's own years (1990–2018). It matches the paper:**
- **Mean:** +21.1 bps a month before cost, against the paper's +25 bps. The paper uses a 10-year zero, whose price moves about 20% more than our par bond's.
- **Sharpe and share positive:** a Sharpe of 0.93 against the paper's 0.88, and 62% of months positive against its 65%.
- **The five-year blocks:** every one was positive.
- **The 5- and 2-year notes:** +14.4 and +6.1 bps, against the paper's 15 and 6.
- **Before 1990 (1962–1989): nothing** (+2 bps). That fits a cause that grew with index investing.

**PRETOM's read: the same pattern as before, too noisy to confirm on 93 months.** Big winners minus big losers earned +4.4 bps a day in the window T−9..T−4 from 2019 to September 2026, against +0.9 on the other kept days.
- That is close to 1990–2018 (+5.1 against +0.8).
- But the month-by-month t is only 0.5.
- It shows the pattern did not disappear. It decides nothing.

**Two other results:**
- TREASURY-EOM's months move independently of TOM's: r +0.02 over 1990–2011.
- Prediction P5 went the other way. Friday month-ends were weaker, not stronger, in 2019–2026 (and in 1990–2018).

**What it means:** this is independent evidence that TOM's cause is still working after 2018, and it never touched TOM's sealed years. It is a screen pass, not a tested line, and Finotive lists no bonds.

## The tables

**The run:** once, at 15:06:01Z, taking 151 ms; outside 10:25–11:15Z.
- Node v24.13.0.
- Every file was hashed and equals the manifest (SHA-256, first 16): DGS10 945091fd1dbe55dd, DGS5 71fe9d1d9dc3fe91, DGS2 0c7bc87cae879e0e, DTB3 d93bc8302ddf6adc, zip 4605ed486a1ddfba. TOM's trades.json is 3d28f03c9da4f2b1.
- Units are bps of price a month. The excess is over DTB3, and the cost is a round trip.

| line | sample | months | gross | mean 2 bps | mean 4 bps | share > 0 | sd | t | S | worst month | null (holds) | excess (t) | skipped | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 10-year | A 1962-01→1989-12 | 336 | +2.08 | +0.08 | −1.92 | 43.5% | 77.2 | +0.02 | +0.001 | −218.2 (1986-05) | −1.45 (4963) | +1.53 (+0.32) | 0 | beside |
| 10-year | B 1990-01→2018-12 | 348 | +21.09 | +19.09 | +17.09 | 61.8% | 78.3 | +4.55 | +0.244 | −242.6 (2009-01) | −0.18 (5167) | +19.27 (+4.24) | 0 | beside |
| **10-year** | **C 2019-01→2026-11** | **95** | +18.54 | **+16.54** | **+14.54** | 53.7% | 71.8 | **+2.25** | +0.230 | −111.9 (2026-07) | −9.66 (1408) | **+26.20 (+3.23)** | 0 | **PASS** |
| 5-year | A | 336 | +1.91 | −0.09 | −2.09 | 44.3% | 50.9 | −0.03 | −0.002 | −187.0 (1978-10) | −1.24 | +1.15 (+0.37) | 0 | beside |
| 5-year | B | 348 | +14.41 | +12.41 | +10.41 | 61.5% | 46.1 | +5.02 | +0.269 | −139.3 (2011-06) | −1.68 | +14.09 (+5.28) | 0 | beside |
| 5-year | C | 95 | +11.95 | +9.95 | +7.95 | 60.0% | 41.6 | +2.33 | +0.239 | −79.8 (2021-02) | −6.98 | +16.93 (+3.57) | 0 | beside |
| 2-year | A | 163 | +4.70 | +2.70 | +0.70 | 51.5% | 32.8 | +1.05 | +0.082 | −86.7 (1980-07) | −1.19 | +3.90 (+1.29) | 173 (before DGS2 starts in 1976-06) | beside |
| 2-year | B | 348 | +6.12 | +4.12 | +2.12 | 60.9% | 17.5 | +4.39 | +0.235 | −50.4 (1996-02) | −1.88 | +6.00 (+5.93) | 0 | beside |
| 2-year | C | 95 | +2.59 | +0.59 | −1.41 | 53.7% | 16.6 | +0.34 | +0.035 | −37.2 (2023-04) | −3.71 | +4.30 (+2.22) | 0 | beside |

**The fixed bar on C (10-year):** it passes on all four counts, so **PASS**.
- t +2.25 against ≥ 2.0.
- The 4 bps mean, +14.54, against > 0.
- The excess over the null, +26.20, against > 0.
- 95 months against ≥ 80.

Also in C: the pooled null is −9.83 bps, the gross t is 2.52, and the best month is +195 bps.

**B against Hartley and Schwarz:** B replicates.
- The fixed band: Table 1, 10-year, last 3 days, +25 bps; 12.5–37.5 bps with t ≥ 2.
- B gives a gross +21.09 bps (t 5.03), 61.8% of months positive (Table 2: 65%) and an annual Sharpe of 0.93 (Table 3: 0.88).

**Five-year blocks, 10-year, net at 2 bps:**
- B: 1990–94 +11.0 (t 1.32), 1995–99 +15.4 (1.36), 2000–04 +21.5 (2.04), 2005–09 +18.2 (1.42), 2010–14 +26.8 (3.08), 2015–18 +22.3 (2.56).
- A: 1962–64 −1.7, 1965–69 −8.5, 1970–74 −0.4, 1975–79 −9.1, 1980–84 −3.0, 1985–89 +22.6 (t 2.03).

**C by year, 10-year, net at 2 bps:**

| year | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 (11 mo) |
|---|---|---|---|---|---|---|---|---|
| mean | +30.31 | +37.98 | +8.87 | +31.08 | +3.23 | +14.17 | +18.39 | −14.29 |
| share > 0 | 50% | 75% | 42% | 50% | 42% | 58% | 75% | 36% |
| t | +1.73 | +1.73 | +0.40 | +1.02 | +0.17 | +0.77 | +1.18 | −0.73 |

**Friday month-ends against the rest (P5), 10-year, net at 2 bps:**

| sample | Friday n / mean | rest n / mean | difference (Welch t) | excess Friday / rest | excess difference (Welch t) |
|---|---|---|---|---|---|
| A | 146 / +7.95 | 190 / −5.96 | +13.91 (+1.59) | +8.33 / −3.70 | +12.03 (+1.21) |
| B | 149 / +15.74 | 199 / +21.60 | −5.86 (−0.67) | +17.76 / +20.40 | −2.64 (−0.28) |
| C | 41 / +5.15 | 54 / +25.18 | −20.03 (−1.37) | +3.81 / +43.20 | −39.39 (−2.55) |

**The correlation with TOM's months:** the 1990-12 → 2011-11 explore trades, TOM's mean net5 by entry month (entryDay = T) against this line at 2 bps.
- TOMS: r +0.023 over 252 months; 1/√(n−3) is 0.063.
- TOM: r +0.006.

**The screen's chance to pass (FABLE-AUDIT M2),** stated in the plan before the look, over 95 months:
- 60.9% at the printed size;
- 16.9% at half;
- 1.4% with nothing.

**PRETOM's cause:** French's value-weighted Big-High minus Big-Low. T−3..T+3 was dropped by dates before any value was parsed, and no leg was kept.

| period | months | window T−9..T−4, bps a day (days) | other kept days (days) | window − other by month (t) | months window > other | window's 6-day sum a month (t) |
|---|---|---|---|---|---|---|
| 1990–2018 | 348 | +5.12 (2088) | +0.83 (2783) | +4.45 (+1.44) | 52.6% | +30.7 (+2.14) |
| 2019-01 → 2026-09 | 93 | +4.35 (558) | +0.88 (738) | +4.12 (+0.48) | 51.6% | +26.1 (+0.73) |

**Counts:**
- 779 months on the 10-year's calendar (1962-01 → 2026-11), none short.
- 18 months have T before the month's last weekday: Memorial Days, Good Fridays and 1969-03-31. In C these are 2021-05 (T 05-28) and 2024-03 (T 03-28).
- No bill rate had to be carried from an earlier day.
- French: 8,393 days dropped as T−3..T+3 before any value was read, 0 missing, 17,844 kept.

## Examples from C (every 10th month from 2019-01, fixed in the plan; bps)

| month | T−3 | T | DGS10 at T−3, T−2, T−1, T (%) | DTB3 (%) | gross | net 2 bps | null | excess |
|---|---|---|---|---|---|---|---|---|
| 2019-01 | 01-28 | 01-31 Thu | 2.75, 2.72, 2.70, 2.63 | 2.37 | +105.00 | +103.00 | −21.28 | +124.28 |
| 2019-11 | 11-25 | 11-29 Fri | 1.76, 1.74, 1.77, 1.78 | 1.58 | −18.05 | −20.05 | +4.13 | −24.18 |
| 2020-09 | 09-25 | 09-30 Wed | 0.66, 0.67, 0.66, 0.69 | 0.10 | −28.17 | −30.17 | −3.82 | −26.35 |
| 2021-07 | 07-27 | 07-30 Fri | 1.25, 1.26, 1.28, 1.24 | 0.05 | +10.42 | +8.42 | +27.73 | −19.31 |
| 2022-05 | 05-25 | 05-31 Tue | 2.75, 2.75, 2.74, 2.85 | 1.05 | −83.69 | −85.69 | +30.58 | −116.27 |
| 2023-03 | 03-28 | 03-31 Fri | 3.55, 3.57, 3.55, 3.48 | 4.64 | +57.72 | +55.72 | +75.35 | −19.63 |
| 2024-01 | 01-26 | 01-31 Wed | 4.15, 4.08, 4.06, 3.99 | 5.21 | +128.97 | +126.97 | −37.08 | +164.05 |
| 2024-11 | 11-25 | 11-29 Fri | 4.27, 4.30, 4.25, 4.18 | 4.42 | +72.73 | +70.73 | −12.34 | +83.07 |
| 2025-09 | 09-25 | 09-30 Tue | 4.18, 4.20, 4.15, 4.16 | 3.89 | +16.63 | +14.63 | +9.56 | +5.07 |
| 2026-07 | 07-28 | 07-31 Fri | 4.61, 4.67, 4.68, 4.75 | 3.77 | −109.90 | −111.90 | −25.83 | −86.08 |

A hand check of 2019-01: the yield fell 12 bps with a duration of about 8.7, which gives about +104 bps, plus about 0.3 bps of carry over the bill. The run printed +105.00.

## Checks and self-review

- **Tests:** 19 of 19 pass (`node --test tests.mjs`), all on made-up data. They cover:
  - D and C against the price's finite differences and the closed forms;
  - the daily excess worked by hand: carry /365, the bill /360, a blank day spanned, a bill carried;
  - T on a blank Memorial Day, and the null's starts d1..T−6;
  - a note missing T−3, and a blank chained;
  - the stats by hand, and the bar's edges (t = 2.0 passes; 79 months fail);
  - the replication band;
  - the gate (poison rows after 2018 are never parsed without --final);
  - French's blinding (poison on every dropped day), the window T−9..T−4 and −99.99;
  - the manifest, the zip's CRC and size, the time and once guards, M2, TOM's pairing and the wiring.
- **Deliberate breaks:** 65 of 65 killed. The first round left one survivor: a half-month at the end of the file, which the short-month rule hid. I added a test before any run.
- **Rehearsal on made-up data:**
  - a proof run and a final run, with check.mjs ALL OK on both;
  - a second final run refused (exit 2).
- **The proof run** (15:04:30Z, no flag, the gate at 2019-01-01): B replicated, and check.mjs was ALL OK on 40 numbers.
- **The final run's** A, B, TOM's r and PRETOM 1990–2018 are identical to the proof run's.
- **check.mjs on the final run: ALL OK, 61 numbers.** It was written apart from the engine:
  - its own reader and hashing, with a check that it reads the run's files;
  - closed-form D and C;
  - a Date-based calendar;
  - direct loops instead of running sums;
  - a binary search for the bill;
  - the external `unzip` for French's file, with its own blinding.
- **What it recomputed:** A, B and C (n, means, share, sd, t, S, worst, null, excess, its t), C's verdict, B's replication, both TOM correlations, and the PRETOM figures for both periods.
- **Process:**
  - One final run. No bug was found after it, and nothing was rerun. No line was added after the results.
  - The repository is unchanged (git status clean). I wrote only to scratch and progress.md. No web, no agents.
  - No French leg and no raw row of 2012 or later was printed.
  - No equity-index return of 2012 or later was read. The code refuses any TOM trade dated 2012 or later.
- **Caveats, once:**
  - H.15 yields are quoted around 3:30 pm, not at the 4 pm index strike.
  - The constant-maturity par bond has no control for auctions. Etula excluded the 2- and 5-year notes because their auctions fall near month-end, so those beside lines carry auction effects.
  - The pass is narrow, at t 2.25. Part of the excess's size comes from a negative null while yields rose in 2021–23.
- **Facts verified on the files** (for external-apis):
  - FRED's CSVs mark a missing day with a blank, not ".", and use LF line ends.
  - French's file is CRLF, with a value-weighted block (dates 1926-11-03 → 2026-09-30) and then an equal-weighted block. Missing values are −99.99 or −999. The file was created from the 202609 CRSP database.
- **Files**, in `C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\CAUSE-TEST\`:
  - Code: read.mjs, lib.mjs, run.mjs, check.mjs, tests.mjs, breaks.cjs, fake.mjs, rehearse.mjs. Their outputs are test.out, breaks.out, rehearse.out, proof.out, check-proof.out, run.out and check.out.
  - The final run is in `out\2026-12-04T15-06-01-808Z-final\`: report.md 874df0aede55c68c, result.json 03c330ba9215c4db, months.json e565557208fda29e.
  - The proof run is in `out\2026-12-04T15-04-30-619Z-proof\`.

## Questions, each with my recommendation

1. **How do we record TREASURY-EOM?** It passed its screen on C. **My recommendation:**
   - Record PASS in the month-end-cycle register (1 line tried, 1 passed), as cause evidence for TOM.
   - Change nothing in the line: no Friday filter, no other window, no other maturity. Choosing any of those now would be choosing after the look.
2. **What follows from it?** Finotive lists no bonds. **My recommendation:**
   - Start a forward paper record by the month from FRED's daily file. It costs nothing to keep (12 entries a year), and it would be read beside TOM's yearly looks.
   - Whether a venue with Treasury futures is ever looked at is the owner's call.
3. **P5 went the other way.** Friday month-ends were weaker in C (excess difference t −2.55) and in B. **My recommendation:** record it as it stands; it decides nothing. Note it as a mark against the weekly-payday part of Etula's story, and let TOM-H-REDTEAM weigh it when judging P3 (TOMS's Friday effect).
4. **PRETOM:** French's file cannot decide on 93 months. **My recommendation:** leave the read as it is. Open nothing new now; IDEA-HUNT's forward log on Finotive's stock CFDs stays parked as carded.
5. **The made-up rehearsal files** in `scratchpad\CAUSE-TEST\rehearse-MADE-UP\`. **My recommendation:** delete them once this report is filed, so made-up bytes never sit near real data.
