# BOND-SIBLINGS: report (2026-12-04, 20:34Z to 21:12Z by `date -u`)

*Filed verbatim by the supervisor (decisions 2026-12-04), extracted from the worker's transcript with `tools/handback.cjs`. The supervisor recomputed the Bund line from the raw files on its own path (`verify\BOND-SIBLINGS\check-bund.cjs`): 116 months, +6.40 bps net of 3, t 1.20, S 0.111, equal. Beside, deciding nothing (the worker's Q3): TREASURY-EOM's 10-year over the same 116 months, from CAUSE-TEST's months.json, earned +20.18 bps net of 2 (t 3.21, S 0.298), part of it in the paper's years; so the gap is the market, not the window.*

---

## Page 1, for the owner

**No, not at the screen's bar.** In German and UK bonds the month-end hold made money on average, but too little to pass.
- **The deciding line** is the Euro Bund and the UK Gilt pooled by month, over 116 months (2016-05 → 2025-12). It earned **+7.75 bps a month after the 3 bps cost, with t 1.32 against the bar of 2.0. So it FAILS.**
- It was still positive at the 6 bps cost (+4.75 bps). It beat the month's other 3-day holds by +13.7 bps (t 1.99).
- **It ran at about half the US size.** In Sharpe terms (S) it earned 0.122 a month, against TREASURY-EOM's 0.230. Before the look, the chance to pass was 63.0% at the US size and 14.5% at half (0.7% with nothing).
- **Each market alone was positive, and none came close to t 2:**
  - Bund: +6.4 bps (t 1.20, 116 months);
  - Gilt: +12.1 bps (t 1.13, 64 months);
  - US T-Bond: +15.5 bps (t 1.19, 56 months).
- **These months move with the US months:** r +0.71 against TREASURY-EOM's 10-year (the T-Bond +0.93). They are largely the same global rate moves, so they could neither confirm the US result independently nor refute it.
- **By year:** the pool was positive in 7 of 10 years. The weak years were 2016 (8 months), 2021 and 2023.
- **Friday month-ends:** no difference in the pool. In the T-Bond, Fridays were weaker (Welch t −2.06), the same direction CAUSE-TEST found in the 10-year.
- **The futures rolls were handled before the look:**
  - The Bund's rolls fall early in Mar/Jun/Sep/Dec and never touch a month-end hold.
  - The Gilt's and the T-Bond's rolls land at the end of Feb/May/Aug/Nov, so those months were left out for them.

**What it means:** the effect points the same way outside the US but is not shown to be broad. TREASURY-EOM's strength looks mostly American. The month-end-cycle register: 2 lines tried, 1 passed.

## The tables

**The run:** once, at 21:11:34Z, outside 10:25–11:15Z, Node v24.13.0.
- All 27 files were hashed and equal the manifest (96105c476ab181a0).
- The approved rolls.json is fc3a54a95c039efd. TREASURY-EOM's months.json is e565557208fda29e.
- Units are bps of price a month. The cost is a round trip. Prices are Dukascopy's BID daily candles (CFDs on the futures); there is no carry.

| line | months | first → last | gross | mean 3 bps | mean 6 bps | share > 0 | sd | t | S | worst month | null (holds) | excess (t) | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Bund + Gilt, pooled by month** | 116 | 2016-05 → 2025-12 | +10.75 | **+7.75** | +4.75 | 53.4% | 63.3 | **+1.32** | +0.122 | −145.9 (2023-02) | −5.97 (2504) | **+13.72** (+1.99) | **FAIL** |
| Bund | 116 | 2016-05 → 2025-12 | +9.40 | **+6.40** | +3.40 | 53.4% | 57.7 | **+1.20** | +0.111 | −145.9 (2023-02) | −6.39 (1530) | **+12.79** (+2.18) | beside |
| Gilt | 64 | 2018-01 → 2025-12 | +15.05 | **+12.05** | +9.05 | 51.6% | 85.2 | **+1.13** | +0.141 | −182.8 (2024-10) | −6.52 (974) | **+18.56** (+1.31) | beside |
| T-Bond | 56 | 2019-01 → 2025-12 | +18.47 | **+15.47** | +12.47 | 55.4% | 97.2 | **+1.19** | +0.159 | −217.1 (2022-04) | −14.61 (883) | **+30.08** (+2.17) | beside |

**The bar on the pool:** it fails on t, so **FAIL**.
- t +1.32 against ≥ 2.0: not met.
- The mean at 6 bps, +4.75, against > 0: met.
- The excess, +13.72, against > 0: met.
- 116 months against ≥ 80: met.

The pooled null over all its holds is −5.90.

**The pass chance, stated before the look** (M2 at n 116, with the US printed size of +18.54 bps gross, sd 71.8, net of 3 bps): 63.0% at the printed size, 14.5% at half, 0.7% with nothing.

**Beside, deciding nothing: the Bund's null as the fixed rule had it**, before your amendment:
- the pool's null −7.86 (2,740 holds), excess +15.61 (t 2.22);
- the Bund's null −9.24 (1,766), excess +15.64 (t 2.55).

**Months per instrument:**

| instrument | first full month | with a hold | short | hole | roll | roll month by date | null holds kept | null holds left out (roll, hole, the Bund's dates) |
|---|---|---|---|---|---|---|---|---|
| Bund | 2016-05 | 116 | 0 | 0 | 0 | 0 | 1530 | 0, 0, 236 |
| Gilt | 2018-01 | 64 | 0 | 0 | 0 | 32 | 974 | 0, 0, 0 |
| T-Bond | 2019-01 | 56 | 0 | 0 | 0 | 28 | 883 | 0, 0, 0 |

The pool holds both instruments in 64 months and the Bund alone in 52: its first 20 months, then Feb/May/Aug/Nov.

**The roll scan (21:01:33Z), using dates and unsigned gap sizes in ATR only, approved before the look:**
- **The rule's outcome:** none of the three is "visible":
  - Bund: 15 of 39 quarters clear;
  - Gilt: 5 of 32;
  - T-Bond: 6 of 28.
- **The Bund's rolls** fall on the 3rd–10th of Mar/Jun/Sep/Dec, with gaps up to 5.46 ATR (2021-09-07). None falls in a month-end hold. The amendment you approved left out the 236 Bund null holds that span those dates.
- **The Gilt's and the T-Bond's** large gaps cluster at the end of Feb/May/Aug/Nov, some at T itself (T-Bond 2020-08-31 1.11, 2022-02-28 1.19; Gilt 2022-11-30 1.04, 2025-11-26 3.51). Those months were left out by date.

**Friday month-ends** (the month's last weekday a Friday), net at 3 bps:

| line | Friday n / mean | rest n / mean | difference (Welch t) | excess Friday / rest | excess difference (Welch t) |
|---|---|---|---|---|---|
| Pool | 49 / +8.20 | 67 / +7.42 | +0.78 (+0.07) | +10.83 / +15.83 | −5.00 (−0.35) |
| Bund | 49 / +6.97 | 67 / +5.99 | +0.99 (+0.09) | +10.01 / +14.83 | −4.82 (−0.41) |
| Gilt | 26 / +7.31 | 38 / +15.29 | −7.98 (−0.34) | +10.47 / +24.10 | −13.63 (−0.42) |
| T-Bond | 23 / −16.34 | 33 / +37.64 | −53.99 (−2.06) | −14.94 / +61.46 | −76.40 (−2.89) |

The Friday definition differs from "T is a Friday" in 4 Bund months, 4 Gilt months and 1 T-Bond month (holiday months).

**The correlation with TREASURY-EOM's months** (CAUSE-TEST's 10-year gross against each line at 3 bps):

| line | r | months | 1/√(n−3) |
|---|---|---|---|
| Pool | +0.713 | 116 (2016-05 → 2025-12) | 0.094 |
| Bund | +0.738 | 116 | 0.094 |
| Gilt | +0.568 | 64 | 0.128 |
| T-Bond | +0.928 | 56 | 0.137 |
| the Bund against the Gilt | +0.721 | 64 | 0.128 |

**By year**, net at 3 bps, as the mean (n, share > 0, t):

| line | 2016 | 2017 | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|---|---|---|---|---|---|
| Pool | −12.1 (8, 38%, −0.74) | +8.2 (12, 67%, +0.58) | +10.7 (12, 50%, +0.83) | +8.1 (12, 58%, +0.65) | +20.7 (12, 58%, +1.72) | −13.6 (12, 25%, −1.20) | +21.2 (12, 58%, +0.60) | −1.1 (12, 42%, −0.04) | +5.9 (12, 58%, +0.26) | +22.9 (12, 75%, +2.82) |
| Bund | −12.1 (8, 38%, −0.74) | +8.2 (12, 67%, +0.58) | +7.0 (12, 58%, +0.62) | +7.4 (12, 58%, +0.64) | +29.1 (12, 67%, +2.14) | −11.1 (12, 25%, −1.02) | +8.8 (12, 50%, +0.30) | −0.1 (12, 42%, −0.01) | +3.5 (12, 58%, +0.18) | +17.1 (12, 67%, +2.02) |
| Gilt | — | — | +17.0 (8, 50%, +0.73) | +18.3 (8, 63%, +1.05) | +11.4 (8, 50%, +0.81) | −24.9 (8, 25%, −1.67) | +56.5 (8, 63%, +0.89) | −27.5 (8, 25%, −1.36) | +11.1 (8, 63%, +0.28) | +34.4 (8, 75%, +3.10) |
| T-Bond | — | — | — | +38.4 (8, 63%, +1.31) | +26.3 (8, 75%, +0.76) | −4.5 (8, 25%, −0.20) | +27.8 (8, 63%, +0.58) | −31.8 (8, 25%, −1.18) | +40.7 (8, 75%, +0.85) | +11.4 (8, 63%, +0.40) |

**Format facts:**
- **Divisor:** 1e3 for all three. It is the power of ten that puts each median close in [50, 500). The levels match the futures: Bund 2019 163.6–179.6, Gilt 2022 92.3–126.4, T-Bond 2020 155.5–183.4.
- **First bars:** Bund 2016-05-02, Gilt 2017-12-26 (so 2018-01, not 2017), T-Bond 2018-12-18.
- **Cleaning:** nothing widened, nothing dropped. The 20-bar reading gives the same bars.
- **The fold:** 354 non-flat Sunday rows folded on the T-Bond, none on the Bund or the Gilt. No Saturday bars. No holes, and no short months.
- **T before the month's last weekday:** 8 Bund months (year-ends on 12-28 or 12-30, and Good Fridays), 5 Gilt months, 1 T-Bond month.

## Examples (the deciding months at positions 0, 13, 26, 38, 51, 64, 77, 89, 102, 115; closes in price units; bps)

These positions are spread evenly; the plan's 0…117 no longer fit at n 116, as said at the checkpoint.

| month | line | T−3 | T | close T−3 | close T | gross | net 3 | null | excess | status |
|---|---|---|---|---|---|---|---|---|---|---|
| 2016-05 | Bund (pool alone) | 05-26 | 05-31 Tue | 164.040 | 164.110 | +4.27 | +1.27 | +13.58 | −9.31 | ok |
| 2017-06 | Bund (pool alone) | 06-27 | 06-30 Fri | 163.260 | 161.750 | −92.49 | −95.49 | −10.03 | −82.46 | ok |
| 2018-07 | Bund | 07-26 | 07-31 Tue | 162.007 | 161.588 | −25.86 | −28.86 | −4.90 | −20.96 | ok |
| 2018-07 | Gilt | 07-26 | 07-31 Tue | 123.170 | 122.714 | −37.02 | −40.02 | +0.17 | −37.19 | ok |
| 2018-07 | **pool** | | | | | −31.44 | −34.44 | −2.36 | −29.08 | |
| 2019-07 | Bund | 07-26 | 07-31 Wed | 174.278 | 175.118 | +48.20 | +45.20 | +7.91 | +40.29 | ok |
| 2019-07 | Gilt | 07-26 | 07-31 Wed | 132.029 | 132.980 | +72.03 | +69.03 | +9.43 | +62.60 | ok |
| 2019-07 | **pool** | | | | | +60.11 | +57.11 | +8.67 | +51.44 | |
| 2020-08 | Bund (pool alone) | 08-26 | 08-31 Mon | 175.871 | 175.464 | −23.14 | −26.14 | −13.41 | −9.73 | ok; Gilt roll month |
| 2021-09 | Bund | 09-27 | 09-30 Thu | 170.225 | 169.975 | −14.69 | −17.69 | −28.14 | +13.45 | ok |
| 2021-09 | Gilt | 09-27 | 09-30 Thu | 125.987 | 125.389 | −47.47 | −50.47 | −33.57 | −13.89 | ok |
| 2021-09 | **pool** | | | | | −31.08 | −34.08 | −30.86 | −0.22 | |
| 2022-10 | Bund | 10-26 | 10-31 Mon | 138.752 | 138.440 | −22.49 | −25.49 | −40.95 | +18.46 | ok |
| 2022-10 | Gilt | 10-26 | 10-31 Mon | 101.933 | 102.382 | +44.05 | +41.05 | +66.89 | −22.84 | ok |
| 2022-10 | **pool** | | | | | +10.78 | +7.78 | +12.97 | −2.19 | |
| 2023-10 | Bund | 10-26 | 10-31 Tue | 128.737 | 128.486 | −19.50 | −22.50 | +14.98 | −34.48 | ok |
| 2023-10 | Gilt | 10-26 | 10-31 Tue | 92.441 | 93.085 | +69.67 | +66.67 | +1.37 | +68.30 | ok |
| 2023-10 | **pool** | | | | | +25.08 | +22.08 | +8.17 | +16.91 | |
| 2024-11 | Bund (pool alone) | 11-26 | 11-29 Fri | 133.888 | 134.884 | +74.39 | +71.39 | +28.17 | +46.22 | ok; Gilt roll month |
| 2025-12 | Bund | 12-22 | 12-30 Tue | 127.017 | 127.583 | +44.56 | +41.56 | −12.73 | +57.29 | ok |
| 2025-12 | Gilt | 12-24 | 12-31 Wed | 90.917 | 91.358 | +48.51 | +45.51 | −11.38 | +59.88 | ok |
| 2025-12 | **pool** | | | | | +46.53 | +43.53 | −12.05 | +58.58 | |

A hand check of 2019-07 for the Bund: 175.118 / 174.278 − 1 = +48.2 bps. The run printed +48.20.

## Checks and self-review

- **Tests:** 15 of 15 pass (`node --test tests.mjs`), all on made-up data. They cover:
  - the manifest, the records, sizes, hashes, consecutive years, 31 December and the MADE-UP guard;
  - the fold;
  - the cleaning (out, far, the 21st bar, the true range);
  - ATR and the gaps;
  - the roll rule (clear at 0.5, the 2× rule, exactly 2/3, ties, the date fallback);
  - holds (s < k ≤ e, the 7-day hole);
  - the first full month, T, T−3, the null's starts and short months;
  - the Bund's date amendment, the 10th included;
  - the pool, the stats by hand and the bar's edges;
  - Friday, by year, Pearson, M2 and the example positions;
  - the divisor, the guards and the wiring: the scan uses no return code, the look refuses a changed roll list, the scan finds the made-up roll days, and the pool is the Bund and the Gilt only.
- **Deliberate breaks:** 86 of 86 killed. The first round left five survivors, all added as tests before any run.
- **The made-up rehearsal:** scan → look → check.mjs ALL OK on 78 numbers. A second final run was refused (exit 2), and a changed roll list was refused.
- **check.mjs on the real look: ALL OK, 78 numbers.** It was written apart from the engine:
  - its own manifest reading and hashing;
  - xz on the file's path, not stdin, with a DataView decode;
  - Date-based calendars;
  - its own fold, cleaning, ATR, roll rule, months, pool and statistics;
  - Simpson's rule for Φ.

  It recomputed every number of the deciding line and its verdict, each instrument's stats, the roll lists, M2, the pool's r with TREASURY-EOM, the pool's Friday split, and both null readings.
- **Process:**
  - The scan computed no hold and no signed change.
  - One final run. No bug was found after it, and nothing was rerun. No line was added after the results.
  - The repository is unchanged (git status clean). I wrote only to scratch and progress.md. No web, no agents.
- **Caveats, once:**
  - These are CFDs on front futures, BID prices: a price return without carry.
  - Rolls hidden inside a bar mid-month (likely on the T-Bond) may still sit in some null holds. They never touch a deciding month-end hold.
  - The Gilt is missing 2018-05-30 and 31 (a roll month, left out).
  - The Bund's year-end holds span the Eurex holidays (T on 12-28 or 12-30).
  - The 2016-05 → 2018-12 months fall in the US paper's years.
- **Facts verified on the files**, for external-apis: the first bars, divisors, Sunday rows and roll patterns above, and the 2018-05 Gilt gap.
- **Files**, in `C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\BOND-SIBLINGS\`:
  - Code: read.mjs, lib.mjs, scan.mjs, run.mjs, check.mjs, fake.mjs, tests.mjs, breaks.cjs. Their outputs: test.out, breaks.out, rehearse.out, scan.out, run.out, check.out.
  - The scan is in `out\2026-12-04T21-01-33-906Z-scan\`: scan.md 49b3da39c1445c22, rolls.json fc3a54a95c039efd.
  - The look is in `out\2026-12-04T21-11-34-888Z-final\`: report.md ee849742c7fcc1f7, result.json fc717f7517e94bce, months.json fe2d95baaf341c2b.

## Questions, each with my recommendation

1. **How do we record it?** **My recommendation:**
   - Record BOND-SIBLINGS as FAIL on the fixed bar (t 1.32), and the register as 2 lines tried, 1 passed.
   - Change nothing after the look: no other window, no Friday filter, and no dropping of 2016–2018 or of the roll months.
2. **What does it say about TREASURY-EOM?** The sign is the same and the size is about half (S 0.122 against 0.230). The months correlate +0.71 with the US, so this is neither independent support nor a refutation. **My recommendation:** keep TREASURY-EOM as an unconfirmed US lead, whose next proof is forward months (the recorded paper-record option).
3. **TREASURY-EOM over the same 116 months.** It would show whether the window or the market explains the gap. I did not print it, since no line may be added after the results. **My recommendation:** if wanted, let the supervisor compute it in one line from CAUSE-TEST's months.json, deciding nothing.
4. **The external-apis facts.** **My recommendation:** append the bond CFDs':
   - first bars (Bund 2016-05-02, Gilt 2017-12-26, T-Bond 2018-12-18) and the 1e3 divisor;
   - Sunday rows on the T-Bond only;
   - the Bund's rolls on the 3rd–10th of Mar/Jun/Sep/Dec (gaps up to 5.5 ATR);
   - the Gilt's and the T-Bond's rolls at the end of Feb/May/Aug/Nov (the T-Bond's as Monday gaps);
   - the Gilt's missing 2018-05-30 and 31.
5. **The made-up rehearsal files** in `scratchpad\BOND-SIBLINGS\rehearse-MADE-UP\` and `out-MADE-UP\`. **My recommendation:** delete them once this report is filed.
