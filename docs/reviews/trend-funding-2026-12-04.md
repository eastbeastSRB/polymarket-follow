# TREND-FUNDING report (2026-12-04, last run 20:13Z; the brief's checks are in section 3)

*Filed verbatim by the supervisor (decisions 2026-12-04), extracted from the worker's transcript with `tools/handback.cjs`. The supervisor recomputed the covered split from TREND-H's trades (`verify\TREND-FUNDING\check-covered.cjs`): by the first settlement's date, 1,915 covered (+0.1419 R, t 1.93) and 54 not; the worker's exact timestamps put one more trade (entered on a perp's first day before its first settlement) among the 55. Equal otherwise.*

---

## 1. Page 1, in plain words (for the owner)

**Is crypto trend still positive after real funding and after a swap? Yes in the numbers. It is no more provable than before.**

- **As run:** +0.168 R a trade over 1,969 trades. That was spot, 20 bps, no funding, no swap, and it was too few months to tell.
- **With the funding a Binance perpetual holder really pays:** priced on the 1,914 trades whose perp already existed, the edge goes from +0.142 to **+0.122 R** (SE 0.072, t 1.7).
  - Funding takes 0.021 R a trade, about **15%** of the profit.
  - E5 was right that funding runs high in up-trends. Longs paid **21% a year** in the months when most signals were long (828 trades). In the other months they paid about 0%. Shorts received 3% a year on average.
  - Since 2022 funding has cost almost nothing on these trades (0.002–0.015 R a year-group).
- **With a swap:** the mean hold is 15.4 days, not E5's 30. A swap costs 0.036, 0.073 and 0.109 R at 10%, 20% and 30% a year. It removes **22%, 43% and 65%** of the profit. The edge becomes +0.132, +0.095 and +0.059 R (t 1.8, 1.3, 0.8).
- **The long side holds up under every cost:**
  - net of funding it is +0.221 R (t 1.9, 1,078 trades);
  - net of a 10%, 20% or 30% swap it is +0.278, +0.245 and +0.211 R (t 2.4, 2.1, 1.8).
  - The short side was already about zero (−0.023) and every cost pushes it lower. A swap at 20% makes it −0.103.
- **Where the profit lives:** 2020–21 is +0.27 R net of funding (t 2.7). It is +0.34 at a 20% swap (t 3.1).
  - 2022–26 was already near zero (+0.067, t 0.7). It is +0.059 net of funding and **−0.016 at a 20% swap**.
  - So a swap of 20% or more would take the recent years to zero, even though costs do not change the earlier ones much.
- **One thing to know about the "as run" number:** the 55 trades entered before their coin's perp was listed are all from 2020. They carry **17.6% of the whole profit** (58.4 of 331.2 R, +1.06 R a trade). A perp holder could not have taken them, so +0.142 is the comparable spot number. The all-1,969 "bound" row (their funding set to 0) gives +0.148.
- **Is a coin-against-coin plan worth it? Not as a plan now.**
  - The one measurement I could make without a price read does not show the shared market move to be the main cause of the clustering. Balancing longs against shorts cuts the month design effect only from 4.52 to 4.22.
  - Even if hedging helped fully, the 13 clean coins give about 78 months. The chance of a clear answer is about 5–20% for the hedged trend line. It is about 15–27% for a weekly strongest-against-weakest book, even if a Sharpe-1 edge is real.
  - One cheap thing keeps it alive: a screen of hours on the 17 opened coins, with pass lines fixed now (section 2.4). I recommend it **only if** you would trade crypto away from Finotive. E5 set the same condition.

## 2. Tables (every figure is from `price.out`, `tables.md` or `gate.out`, saved in my scratch folder)

Scratch: `C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\TREND-FUNDING\`. SE is clustered by entry month (R5), G is the number of months, and t = m ÷ SE. All values are R a trade net of 20 bps.

### 2.1 The lines: all, long, short
| Line | set | all: n, m ± SE (t), G | long: n, m ± SE (t) | short: n, m ± SE (t) |
|---|---|---|---|---|
| spot as run | all 1,969 | 1969, +0.168 ± 0.074 (2.3), G 81 | 1122, +0.312 ± 0.118 (2.6) | 847, −0.023 ± 0.104 (−0.2) |
| spot as run | covered | 1914, +0.142 ± 0.074 (1.9), G 81 | 1078, +0.267 ± 0.119 (2.2) | 836, −0.018 ± 0.105 (−0.2) |
| **net of funding** | covered | 1914, **+0.122 ± 0.072 (1.7)**, G 81 | 1078, +0.221 ± 0.116 (1.9) | 836, −0.006 ± 0.104 (−0.1) |
| net of funding, 55 at 0 (bound, flatters) | all 1,969 | 1969, +0.148 ± 0.072 (2.0), G 81 | 1122, +0.268 ± 0.115 (2.3) | 847, −0.011 ± 0.103 (−0.1) |
| net of swap 10% | all 1,969 | 1969, +0.132 ± 0.074 (1.8), G 81 | 1122, +0.278 ± 0.117 (2.4) | 847, −0.063 ± 0.103 (−0.6) |
| net of swap 20% | all 1,969 | 1969, +0.095 ± 0.074 (1.3), G 81 | 1122, +0.245 ± 0.117 (2.1) | 847, −0.103 ± 0.102 (−1.0) |
| net of swap 30% | all 1,969 | 1969, +0.059 ± 0.074 (0.8), G 81 | 1122, +0.211 ± 0.117 (1.8) | 847, −0.143 ± 0.101 (−1.4) |

Long and short G are 81 and 79. For the covered set the short G is 78.

### 2.2 By year, and the two periods of FABLE-AUDIT: m (t)
Year n and G: 2020 303 (12), 2021 315 (12), 2022 282 (12), 2023 297 (12), 2024 314 (12), 2025 249 (12), 2026 209 (9). 2020–21 has n 618 and G 24. 2022–26 has n 1,351 and G 57. On the covered set 2020 has n 248 and 2020–21 has n 563.

| Line | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 | 2020–21 | 2022–26 |
|---|---|---|---|---|---|---|---|---|---|
| spot as run (all) | +0.446 (2.7) | +0.333 (2.4) | −0.061 (−0.4) | +0.118 (0.5) | +0.028 (0.1) | +0.061 (0.4) | +0.235 (1.4) | +0.389 (3.6) | +0.067 (0.7) |
| spot as run (covered) | +0.310 (1.8) | = | = | = | = | = | = | +0.323 (3.0) | = |
| net of funding (covered) | +0.262 (1.6) | +0.280 (2.1) | −0.070 (−0.5) | +0.108 (0.5) | +0.013 (0.0) | +0.059 (0.4) | +0.232 (1.4) | +0.272 (2.7) | +0.059 (0.6) |
| net of funding, 55 at 0 | +0.408 (2.5) | +0.280 (2.1) | −0.070 | +0.108 | +0.013 | +0.059 | +0.232 | +0.343 (3.3) | +0.059 (0.6) |
| swap 10% | +0.416 (2.5) | +0.313 (2.2) | −0.097 (−0.7) | +0.069 (0.3) | −0.009 (0.0) | +0.022 (0.1) | +0.187 (1.1) | +0.363 (3.4) | +0.026 (0.3) |
| swap 20% | +0.386 (2.3) | +0.293 (2.1) | −0.133 (−0.9) | +0.019 (0.1) | −0.045 (−0.2) | −0.017 (−0.1) | +0.138 (0.8) | +0.338 (3.1) | −0.016 (−0.2) |
| swap 30% | +0.355 (2.1) | +0.272 (1.9) | −0.168 (−1.1) | −0.030 (−0.1) | −0.082 (−0.3) | −0.057 (−0.3) | +0.089 (0.5) | +0.313 (2.9) | −0.057 (−0.6) |

"=" means the same as the row above (only 2020 differs between the covered and the all-trades sets). The SE of every cell is in `price.out`.

### 2.3 The share of profit each cost removes (mean cost R ÷ m of the same set)
| Set | spot m | funding cost R (share) | swap 10% | swap 20% | swap 30% |
|---|---|---|---|---|---|
| all | +0.168 | +0.0209 (15%, on covered m +0.142) | 0.036 (22%) | 0.073 (43%) | 0.109 (65%) |
| long | +0.312 | +0.0460 (17%, on covered +0.267) | 0.034 (11%) | 0.068 (22%) | 0.101 (32%) |
| short | −0.023 | −0.0115 (received) | 0.040 | 0.080 | 0.120 (its m is below 0, so a share means nothing) |
| 2020–21 | +0.389 | +0.0506 (16%, on covered +0.323) | 0.025 (6%) | 0.050 (13%) | 0.076 (19%) |
| 2022–26 | +0.067 | +0.0085 (13%) | 0.042 (62%) | 0.083 (123%) | 0.125 (185%) |

Funding cost by year: 2020 +0.047, 2021 +0.053, 2022 +0.009, 2023 +0.011, 2024 +0.015, 2025 +0.002, 2026 +0.003 R.

### 2.4 Funding by side and month type (covered trades)
"Up-trend month" is a **proxy from the saved trades only**: a month whose long entries are more than half of its D entries. That is 42 of 81 months. A positive cost means the trade pays.

| Group | n | mean hold | mean Σrate | rate a year | mean cost |
|---|---|---|---|---|---|
| longs, up-trend months | 828 | 12.5 d | 0.727% | **21.2%** | +0.0589 R |
| longs, other months | 250 | 11.4 d | −0.002% | −0.1% | +0.0034 R |
| shorts, up-trend months | 289 | 14.9 d | 0.453% | 11.1% | −0.0270 R |
| shorts, other months | 547 | 22.3 d | 0.038% | 0.6% | −0.0033 R |
| the rest (all but longs in up-trend months) | 1,086 | 17.8 d | 0.139% | 2.9% | −0.0081 R |
| all covered longs | 1,078 | 12.3 d | 0.558% | 16.6% | +0.0460 R |
| all covered shorts | 836 | 19.7 d | 0.181% | 3.4% | −0.0115 R |

### 2.5 The gate for a coin-against-coin plan (no price read; `gate.out`)

**What I measured on TREND-H's saved trades.**
- **How the error shrinks with each clustering.** Every figure below equals the run's. The SE with every trade independent is 0.0350, and sd is 1.55 R.

  | Clustering | SE | Design effect |
  |---|---|---|
  | month | 0.0744 | 4.52 |
  | two months | 0.0692 | 3.91 |
  | Monday week (G 319) | 0.0643 | 3.38 |
  | entry day (G 1,005) | 0.0485 | 1.92 |

  Four times as many week-units as month-units cut the SE by only 14%. E5's "81 months into several hundred weeks" does not hold for this book.
- **The hindsight-free ceiling.** The hindsight-free excess is +0.121 ± 0.069 (n 1,969, G 81; reproduced from `nullValue`). That is the most a hedged line's timing edge could be, before the cost of a second leg.
- **The proxy:** a half-long, half-short book (equal weight to each side, centred on each side's mean) on the same trades. It is a measure on old outcomes. **It is not a hedge test** and it decides nothing.

  | Book | m | SE by month (t) | design effect: month / week / day |
  |---|---|---|---|
  | all trades | +0.168 | 0.0744 (2.26) | 4.52 / 3.39 / 1.92 |
  | longs only | +0.312 | 0.1179 | 5.11 / 3.38 / 1.74 |
  | shorts only | −0.023 | 0.1037 | 6.12 / 3.86 / 2.33 |
  | **half long, half short** | **+0.145** | **0.0687 (2.11)** | **4.22 / 3.33 / 1.95** |

  - The two sides' monthly errors correlate **−0.24**. The proxy month ICC is 0.125, against 0.136 for the whole book.
  - So balancing the sides removes only about 8% of the month error. Most of the clustering is not the market's direction cancelling.
  - A BTC hedge removes more than this proxy does, because it works on every trade and not on side totals. I could not measure that without a price read.

**The 13 unopened coins, from file names only:**
- They have 7 coins with spot data at 2020-12. They have 10 at 2021-12 and all 13 from 2022-10. With perps the counts are 6, 9 and 13 from 2023-11 (CAKE's perp is the last).
- A cross-section of at least 8 coins exists from 2021-02 (spot) and 2021-09 (perps).
- Weeks with at least 8 coins: 300 (spot), 270 (perps). Of the 300, 200 fall in 2023-01 → 2026-10 and 100 in 2021-02 → 2022-12. The 17 opened coins have 439 weeks with at least 8 coins (from 2018-06).

**Independent units** (trades ÷ design effect, with design effect = 1 + ρ·(trades a month − 1) and uniform months; TREND-H's own months give 4.52 at ρ = 0.136):

| Sample | trades | months | units at ρ 0.136 / 0.07 / 0 |
|---|---|---|---|
| the 17, SCREEN-3's explore 2017-09 → 2019-12 | 331 | 28 | 134 / 188 / 331 |
| the 17, TREND-H 2020 → 2026 | 1,969 | 81 | 471 / 748 / 1,969 |
| the 13 unopened, 2020-02 → 2026-10 (TREND-N's ~1,280) | 1,280 | 78 | 413 / 616 / 1,280 |
| the 13, 2020-02 → 2022-12 (an explore half) | 574 | 35 | 185 / 276 / 574 |
| the 13, 2023-01 → 2026-10 (a decide half) | 754 | 46 | 243 / 363 / 754 |
| the 13, one more year forward | 197 | 12 | 63 / 95 / 197 |

**The chance of a clear answer: a hedged trend line on the 13 coins** (1,280 trades, 78 months, z = 3 for KEEP, DROP at +0.10 R). Cells are KEEP / DROP / too few to tell, in %:

| ρ (SE) | true edge 0 | +0.06 | +0.12 | +0.17 |
|---|---|---|---|---|
| 0.136 (0.077), as measured | 0 / 4 / 95 | 1 / 1 / 98 | 8 / 0 / 92 | 22 / 0 / 78 |
| 0.125 (0.075), the proxy | 0 / 5 / 95 | 1 / 1 / 98 | 8 / 0 / 92 | 24 / 0 / 76 |
| 0.07 (0.063) | 0 / 8 / 92 | 2 / 1 / 97 | 14 / 0 / 86 | 38 / 0 / 62 |
| 0.035 (0.054) | 0 / 12 / 87 | 3 / 1 / 96 | 22 / 0 / 78 | 56 / 0 / 44 |
| 0 (0.044) | 0 / 24 / 76 | 5 / 2 / 93 | 40 / 0 / 60 | 81 / 0 / 19 |

- For a 50% chance of KEEP the true net edge must be at least +0.13 R at ρ 0, +0.16 R at 0.035 and +0.19 R at 0.07.
- The saved trades' own ceiling is +0.12 R before the second leg's cost.
- With ρ near what I could measure (0.125–0.136) a clear answer comes up in about 5–8% of cases.

**A weekly long-the-strongest / short-the-weakest book,** best case (independent weeks). Cells are KEEP / DROP of SR 1 / too few, in %:

| Weeks | SR 0 | SR 0.5 | SR 1.0 | SR 1.5 | SR 2.0 |
|---|---|---|---|---|---|
| 100 (13 coins, 2021-02 → 2022-12) | 0 / 5 / 95 | 1 / 1 / 98 | 5 / 0 / 95 | 18 / 0 / 82 | 41 / 0 / 59 |
| 200 (13 coins, 2023+) | 0 / 15 / 85 | 2 / 2 / 96 | 15 / 0 / 85 | 48 / 0 / 52 | 82 / 0 / 18 |
| 300 (13 coins, all weeks of 8 or more coins) | 0 / 27 / 72 | 4 / 4 / 93 | 27 / 0 / 72 | 73 / 0 / 27 | 96 / 0 / 4 |
| 439 (the 17, opened) | 0 / 46 / 54 | 6 / 6 / 88 | 46 / 0 / 54 | 91 / 0 / 9 | 100 / 0 / 0 |

- A true Sharpe of 1.0 needs 468 independent weeks to clear 3 SE. A Sharpe of 1.5 needs 208 and a Sharpe of 2.0 needs 117.
- Weekly P&L autocorrelation would make every row worse. The 13-coin rows are the clean sample.

**The gate in six lines:**
1. **What it would be:** (a) each D signal on the 13 coins, with a BTC leg of equal notional in the other direction, held to the same exit; or (b) a weekly book, long the three strongest and short the three weakest of at least 8 coins, ranked on the past 20 days. The Fieberg et al. 2025 factor, which E5 cites, is (b)'s family. I read only E5's mention of its abstract and have not checked it.
2. **Units:** the 13 clean coins have 78 months and 300 weeks. After clustering that is **413 trades-equivalent** (or 616 at ρ 0.07) for (a), and at most **200–300 weeks** for (b), if nothing is autocorrelated.
3. **Chance of a clear answer:** (a) about 5–8% at the measured ρ and up to about 20% if the hedge cut ρ to 0.035 and the edge were +0.12 R. (b) about 15–27% for KEEP **if** a Sharpe-1 edge is real, about 2–4% if it is 0.5.
4. **Free data it needs:**
   - Held: the 13 coins' spot klines (`h1b`), all 30 coins' funding files, the 17 coins' klines (the hedge leg).
   - Not held: perp klines (the same host's futures path, a small download that needs your yes), and Binance's perp fee schedule (not checked here: no web).
   - Funding: CAKE's perp funding starts only in 2023-11, AR's in 2021-09 and LPT's in 2021-11.
5. **The part I cannot know without a price read:** how much a BTC hedge lowers ρ. That is exactly what a cheap screen would measure.
6. **Worth a plan?** **No, not a plan (a frozen test on the 13 coins).** A screen of hours on the 17 opened coins is worth running only if you would trade crypto away from Finotive. Its pass lines should be fixed first:
   - (a) hedged D at +0.16 R or more after two legs of cost, with a month ICC of 0.035 or lower (a month design effect of 1.8 or lower);
   - (b) an annual Sharpe of 1.5 or more net of cost, over the 439 weeks.

   Below those lines a 13-coin test would have under a 1-in-2 chance of KEEP even if the screen's number were true. I expect (a) to fall short, since its bar is above the whole +0.12 R timing edge the trades show. (b) is a different, unmeasured family, so its screen has real information value.

## 3. The checks

Hashes and files:
- **trades.json (look 2):** SHA-256 `951fff72edf18155a475a4cacee08d80bf13a41c1ae44b4e98f33f4c30abfd74`, equal to the Final review's. D holds 1,969 trades in R5's order.
- **`manifest-funding.tsv`:** `93eb7b04c84666af299d32876365f38782a2608c933d30e169a843bdad8f9f1e`, equal to external-apis'. 2,227 lines.
- **Funding zips read:** 1,387 (the 17 coins, 2020-01 → 2026-11). Each one held to its manifest bytes and SHA-256, to its `.CHECKSUM`, and to its CRC-32 and size. The entry name and header were checked too. The list's own SHA-256 is `ad62df34717b423a6ad3d361746c475063614943a7ddb98451157bbc1b282492`. No month holes in any coin.
- **Inputs:** R = 2·ATR equals |entry − stop| on all 1,969 trades. Every t0 is 01:00Z. No trade ends after the last settlement.
- **The 13 coins' klines were never opened.** Only the names in two manifests were read.

Checks of the arithmetic:
1. **The hand-worked trade.** BTC long, 2020-11-06 01:00Z → 2020-11-07 20:00Z.
   - Five settlements: 08:00 and 16:00 on the 6th, 00:00, 08:00 and 16:00 on the 7th.
   - Rates 0.00023315, 0.00034290, 0.00024948, 0.00037914, 0.00035890 sum to 0.00156357.
   - Funding in R is 0.00156357 × 15864.52 ÷ (2 × 613.2925) = **0.02022305**.
   - Exact decimal arithmetic in PowerShell gives 0.0202230481673916. The script gives 0.02022304816739. Net of funding is −1.04609084.
2. **Three more trades by a different route:** `unzip -p` plus `awk`, with no code of mine. ONT short (81 settlements, Σrate 0.01124434), IOST short (90, 0.00759452) and BAT long (35, 0.00322026). All three equal the script. The first two have mixed 1 h / 4 h / 8 h intervals.
3. **Two routines agree.** A scan and a prefix-sum with binary search agree on all 1,969 trades: the largest difference in a trade's rate sum is 1.1e−15, and every settlement count is equal.
4. **The run's page 1 reproduced exactly.** n, m, SE and G for all, long, short and the seven years (n 1,969, m +0.1682, SE 0.0744, G 81; long 1,122 / +0.312 / 0.118; short 847 / −0.023 / 0.104).
   - FABLE-AUDIT's split also reproduces: 2020–21 +0.389 (t 3.62) and 2022–26 +0.067 (t 0.72).
   - R10.13's SEs (month 0.0744, two months 0.0692, week 0.0643, day 0.0485 with G 81 / 41 / 319 / 1,005) and the excess (+0.1206, SE 0.0686) are reproduced. So is the total +331.2 R.
5. **Completeness.** In 1,914 windows there are 91,300 consecutive-settlement pairs. No window has a gap above 8 h + 1 min, and none ends after the files.
   - Two pairs, both on ONT, do not match their interval label: 2026-01-02 18:00 → 20:00 and 2026-06-24 00:00 → 08:00. A row may be absent.
   - Replacing a missing settlement by its neighbours' mean would move m by at most 6e−7.
6. **Sensitivities** (net of funding, covered; none decides):

   | Variant | m | mean funding cost |
   |---|---|---|
   | the frozen rule | +0.121593 | 0.020887 |
   | notional = the mean of entry and exit price | +0.119908 | 0.022572 |
   | no settlement at exactly exitT | +0.121607 | 0.020873 |
   | a settlement at exactly t0 also counted | +0.121630 | 0.020850 |

   - A rising long's larger notional costs 0.0017 R of m. The boundary choices move it by 0.00004, so the 45% jitter question does not matter in practice.
   - The raw-stamp variant I did not run. It lies between the last two rows, since it drops settlements nominally at exitT and counts those at t0 by chance.
7. **Swap nights.** 22:00Z rollovers average 15.156 against 15.412 days held. The largest difference in a trade is 0.83 nights.
8. **Runtime:** the full funding read and pricing took about 1 second per run. All runs fell between 20:00Z and 20:13Z, outside 10:25–11:15Z. `git status` of the repository is clean. I wrote only to my scratch folder and `progress.md`.

**Facts for external-apis (Binance's funding files; I wrote nothing there):**
- calc_time is not on the exact hour: 45% of the 128,225 rows of the 17 coins fall 1–47 ms after the nominal hour, 55% fall exactly on it, and none fall before. "Every one on the hour" holds to the second only. Floor to the second before comparing with an hour.
- IOST and ONT carry 1 h (IOST 303 rows, ONT 628) and 4 h (416 and 1,872) intervals beside 8 h. The other 15 coins have only 8 h.
- Rates per settlement run from −2.00% to +0.60% for the 17 coins.
- First settlement of the 17 (the perp's start in the files): BTC, ETH and BCH 2020-01-01 (the file start); XRP 01-06; LTC 01-09; TRX 01-15; ETC 01-16; LINK 01-17; XMR 02-01; ZEC and DASH 02-04; BNB 02-10; ONT 02-11; BAT 02-13; IOST 02-21; ALGO 06-01; CHZ 2021-01-01.
- The 13 coins' perp funding starts: COTI 2021-03, ZEN 2020-11, SOL, AVAX and UNI 2020-09, AAVE and NEAR 2020-10, CAKE 2023-11, AR 2021-09, LPT 2021-11, IMX 2022-02, WOO 2022-04, APT 2022-10.

**What this does not cover, stated once:** the 20 bps cost is the spot figure (perp fees and the spot–perp basis are not modelled). Funding is on the entry value. The swap is symmetric and continuous. "Up-trend month" is a proxy. Finotive's actual swap and its section 7.12 answer are not known.

## 4. Questions, each with my recommendation

1. **Should the next statement on perp-tradable TREND-D use +0.142 R (covered), not +0.168 R?** The 55 pre-listing trades are untradable on perps and carry 17.6% of the profit. Recommended: yes. Put both numbers in the decisions entry, and use +0.122 R net of funding as the perp number.
2. **Run the cheap screen (section 2.5 item 6) on the 17 opened coins?** Recommended: only if you would trade crypto away from Finotive. It is a few hours of work on held data, with pass lines fixed first. Otherwise hold, and keep the 13 coins unopened. They stay clean for a weekly rank book or for a forward test.
3. **Should "a swap line beside every multi-day result" (E5, change 4) use the real mean hold?** Recommended: yes. E5's example used 30 days. TREND-H's mean is 15.4 days, so the cost is 0.036 / 0.073 / 0.109 R, not 0.06 / 0.12 / 0.18.

## 5. Files (all in the scratch folder named above)

- **Scripts:** `zipread.mjs`, `common.mjs`, `price.mjs` (steps 1–3), `gate.mjs` (step 4), `hand.mjs`, `hand2.mjs`, `chk6.mjs`, `chk6b.mjs`, `coverage.mjs`, `jitter.mjs`.
- **Outputs:** `price.out`, `tables.md`, `gate.out`, `trades-priced.json` (each trade's funding, swap and flags), and the run logs.
- **Progress:** `E:\coding\Claude\supervisor\polymarket-follow\workers\TREND-FUNDING\progress.md`.
