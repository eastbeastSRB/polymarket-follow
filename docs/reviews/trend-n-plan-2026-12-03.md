# TREND-N-PLAN — the plan of TREND-N, TREND-D's frozen test on 13 new coins (D unchanged, and F3, the cap of 5): whether it can answer, the gate, the coin order, the data, the checks, the build

TREND-N-PLAN (Opus 5.5, max), 2026-12-03 01:40Z – 02:17Z (UTC; every stamp from `date -u`), for polymarket-follow's
supervisor. The frame:
- decisions 2026-12-02/03, from "TREND-D: A CHEAP SCREEN" up to "SCREEN-4's RESULT";
- TREND-H's `rules.md`, plan, look 2 report and Final review (the template);
- SCREEN-4's report and code (read only).

**This is a plan: nothing is built before the owner's answer. Its first finding is that the test probably cannot
answer.**

**What was read** (section 12 in full):
- **The 17 coins** (`BINANCE\h1\`, opened for this rule): anything. D and F3 were rebuilt and matched SCREEN-4's
  2,308 and 920 trades row by row, and TREND-H's look 2 bit for bit; then the coin-order study, the month ICCs and
  the holds.
- **The 13 new coins** (`BINANCE\h1b\`), only after the supervisor's "data complete" (02:05Z): rows, units,
  stamps, gaps, listing months and D's signals. For a signal: its coin, side and day, its entry instant, whether
  that hour exists, the past-the-end test, and 2·ATR ÷ close at the signal's own close. **No entry price, exit or
  R, and no price after a signal, was computed.**
- **F3's coin order for the new coins** was drawn by a fixed seed at 01:53Z, before any h1b file was opened.
- No agent was started and polymarket-lab was not touched. Each read ran alone, at idle priority with a 4 GB heap
  flag, outside the closed windows.

Evidence: scripts and outputs in
`C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\TREND-N-PLAN\`
(section 12); progress in the supervisor folder's `workers/TREND-N-PLAN/progress.md`.

---

## Page 1 — for the owner, in plain words

**Can it answer? Probably not.**
- **The likely result is "too few to tell":** about 9 times in 10 for D and 8 for F3, whatever the truth, once
  TREND-H's own result is taken into account.
- **Why:** the 13 new coins trade in the same months as TREND-H's 17 (2020–26). Trades of the same month rise and
  fall together, as much across the two sets of coins as within one. So new coins add trades but not new months,
  and the test would mostly re-read TREND-H's months.

**What would be tested.**
- **Two lines:** TREND-D unchanged (D), and F3, the same rule with at most 5 positions open across all coins.
- **The coins:** AAVE, AR, AVAX, NEAR, CAKE, COTI, IMX, LPT, WOO, ZEN, SOL, APT and UNI, which no test has opened.
- **The data:** Binance's hourly prices, from each coin's listing (2020-02 to 2022-10) to 2026-10.
- **Counted without looking at any result:** 5,941 signals. That should give about 1,220 D trades (16 a month)
  and about 640 F3 trades (8 a month), over 78 months.

**The answer for each line is one of three, fixed now:**
- **KEEP:** the average trade after 20 bps beats zero by more than 3.21 standard errors (3.21 rather than 3.0,
  because two lines share the error budget);
- **DROP:** an edge of +0.30 R a trade is ruled out just as strictly;
- **TOO FEW TO TELL:** neither.

**The chance of a clear answer** (KEEP / DROP / too few to tell, in %):

| If the truth is… | D | F3 |
|---|---|---|
| TREND-H's +0.17 R a trade (F3: SCREEN-4's +0.21) | 13 / 6 / 82 | 25 / 2 / 73 |
| half of it | 1.5 / 29 / 69 | 3 / 19 / 78 |
| zero | 0.1 / 69 / 31 | 0.1 / 66 / 34 |
| **any edge from 0 to +0.30, given TREND-H's result** | **too few 86–95** | **too few 76–94** |

The first three rows treat the 13 coins as a fresh, independent sample. The last row accounts for the months they
share with TREND-H.

**More coins would not fix it.** Even with unlimited coins over these 78 months, D's standard error could not
fall below about 0.065. KEEP would then still need about +0.21 R a trade, above TREND-H's +0.17.

**Your options:**
1. **Pool the 13 with a period of the 17 not yet used:** there is none. All of 2017-08 → 2026-10 is opened;
   2026-11 is not yet published and would add one month.
2. **A looser z:** at 2.5, KEEP rises to 33% for D and 52% for F3 if TREND-H's edge is true. But a false KEEP,
   nominally 0.6% a line, becomes about 10% once TREND-H's months are counted (about 29% at z 2.0).
3. **D alone at z 3.0:** KEEP 18% if TREND-H's edge is true, DROP 76% if there is none. Given TREND-H's result,
   still about 9 in 10 too few to tell.
4. **Not running it:** TREND-D stays "positive, not proven" (TREND-H), and the 13 coins stay unopened for a rule
   they can test better. A rule whose trades last hours or days is judged by days, not months, so for it the 13
   coins really are new evidence.

**Recommended: option 4, do not run TREND-N now.** It would spend the 13 coins' fresh data to most likely repeat
TREND-H's "too few to tell". This plan is complete, so it can be built later exactly as written, in about 4 hours.

*An idea beyond the brief, your call:* a rule whose trades last weeks needs many independent months. Binance's
crypto history has about 110, all now opened for this rule. The same rule on Finotive's other markets
(currencies, indices, metals), over decades of public daily prices, would have hundreds. It would start as a cheap
screen, and the data needs your yes.

**If you want it run anyway, the recommended settings:**
- D and F3 both decide, each at z 3.21; the DROP bound +0.30; one look at all months.
- F3's ties (more signals than free slots at one close) go in a seeded random coin order, fixed before the data was
  opened. Finotive's spreads are not used for the order: they carry hindsight (section 3).
- Beside, deciding nothing, for both lines: the hindsight-free null, V1, entry hours, years, coins, the path and
  Finotive's arithmetic.
- **Timeline:** about 4 hours from your yes. The build and an independent checker run side by side (about 2½
  hours), then the freeze, one run, and a Final review.

**What a KEEP would mean for your trading** (section 8):
- **F3 is the version that fits Finotive's limits.** On the 17 coins in 2020–26 it reached the 9% limit at 0.28%
  risk a trade, against D's 0.11%. At that risk its edge was worth about +0.44% of the account a month.
- **A KEEP would show the rule carries to other coins in the same years.** It would not show that it holds in
  other years.

**Your decisions** (section 11):
- Q1: run TREND-N now (recommended: no);
- Q2: what decides, if it runs (both lines at z 3.21);
- Q3: the DROP bound (+0.30);
- Q4: F3's coin order (the seeded random order);
- Q5: one look or two (one).

---

## 1. Can it answer?

### 1.1 The trades, projected from listing months and signals (outcome-free)

**The coins** (section 5 has every count): first hours on Binance from 2020-02-26 (COTI) to 2022-10-19 (APT); all
run to 2026-10-31 23:00Z. Each coin's first possible entry is 21 daily bars after its first hour.

**The signals:** 5,941, of which 2,675 long (45%; the 17's were 54% long in 2020–26).

| Entry year | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 (to 10-31) | all |
|---|---|---|---|---|---|---|---|---|
| signals | 158 | 753 | 939 | 1,124 | 1,028 | 1,029 | 910 | **5,941** |
| of them long | 82 | 481 | 283 | 610 | 537 | 321 | 361 | 2,675 |

**The projection** (`project13.mjs`):
- The 13's real signals, with D's one position per coin, and for F3 the cap of 5 in R3's coin order.
- Holds drawn at random from D's 1,969 holds on the 17 in 2020–26 (median 12.6 days; opened data).
- 2,000 seeded runs.

| Line | n (5–95%) | months | trades a month | share long |
|---|---|---|---|---|
| **D** | **1,220** (1,188–1,255) | 78 with a trade, of the 80 from 2020-03 to 2026-10 | 15.7 | 45% |
| **F3** | **642** (616–670) | 78 | 8.2 | 50% |

By entry year, D / F3: 2020 41 / 37; 2021 150 / 101; 2022 207 / 106; 2023 219 / 107; 2024 216 / 105; 2025
218 / 104; 2026 170 / 82.

**The method, checked on the 17's 2020–26** (`open17.mjs`, `project13.mjs` on the 17's signals):
- D: 1,874 projected against the real 1,969 (−5%); F3: 728 against 716 (+2%).
- The projected SEs were within 1.3% of the real ones (D 0.0734 against 0.0744; F3 0.0789 against 0.0795).
- So D's n on the 13 is likely nearer 1,280. That moves its SE by about 1%.

### 1.2 The SE: clusters by calendar month of entry (as TREND-H)

**From the 17's 2020–26 trades** (`open17.mjs`):
- sd of R: 1.55 for both lines;
- the month ICC (moment-matched to `lib.clusterSE`): **D 0.137** (month bootstrap 10–90%: 0.104–0.164), **F3
  0.098** (0.059–0.131). F3's lower ICC fits its cap: fewer of its trades are entered on the same day.

**Projected** with SE² = σ²/n² × (n + ρ·(Σ n_g² − n)) × G/(G − 1), over the drawn months:

| Line | SE | ICC low / high | stress (σ × 1.1, ρ × 1.5) | floor (unlimited coins, same months) |
|---|---|---|---|---|
| **D** | **0.081** | 0.074 / 0.087 | 0.104 | 0.065 |
| **F3** | **0.083** | 0.075 / 0.089 | 0.101 | 0.055 |

**So, at z 3.21:**
- **KEEP** needs m above +0.26 (D) or +0.27 (F3);
- **DROP** needs m below +0.04 (D) or +0.03 (F3).

**The floor** is σ·√(ρ/G): the part of the error that no number of coins removes, because a month's trades move
together. TREND-H, with 17 coins, was already near it (0.074 against 0.064).

### 1.3 The z: the error budget's 3.0, split between two lines

- **One deciding line at z 3.0** gives a false KEEP 0.135% of the time (once in 740).
- **Two deciding lines** share that budget, split evenly: P(Z > 3.21) = 0.066% each, at most 0.13% for either.
  The exact split value is 3.205, rounded up so as to stay inside.
- **Why the budget stays at 3.0 for "new" coins:**
  - the months are TREND-H's (1.6);
  - F3 is the best of four filters picked on opened years;
  - TREND-D has now been looked at three times (SCREEN-3, TREND-H, SCREEN-4).
- **Considered and not used:**
  - The exact two-line value for D and F3's correlation of 0.76 is 3.17. It would add about a point of KEEP but
    rests on an estimated correlation.
  - Holm's step-down (judging the second line at 3.0 once one line KEEPs) would add 2.7 points to D's KEEP and 1.0
    to F3's, at the cost of one more rule.

### 1.4 B, the DROP bound: +0.30 (recommended)

DROP when m + 3.21·SE < B, both lines deciding. DROP's chance in %, D / F3:

| B | truth zero | half | TREND-H's (+0.17; F3 +0.21) |
|---|---|---|---|
| +0.20 | 23 / 21 | 4 / 2 | 0.2 / 0 |
| +0.25 | 45 / 42 | 12 / 7 | 1.4 / 0.3 |
| **+0.30** | **69 / 66** | **29 / 19** | **5.7 / 1.6** |
| +0.35 | 87 / 84 | 53 / 40 | 17 / 6 |
| +0.40 | 96 / 95 | 76 / 63 | 37 / 18 |

**Recommend +0.30.**
- **It means what TREND-H's DROP meant:** an edge the size of the screen's (+0.29) is ruled out. The two tests then
  speak the same language.
- **It sits near where the rule starts to pay for its path at Finotive.** At +0.30 a trade, F3 at the risk the 9%
  limit allows would make about +0.7% a month (section 8). Below it, the gain a month is small against a 9% fall.
- **+0.40** would DROP more often, but only rule out what TREND-H itself left barely open (its m + 3·SE was
  +0.39).
- **+0.25** is the choice if an edge of +0.10–0.20 should be kept alive more often.
- KEEP is unchanged by B.

### 1.5 The chances, by design

KEEP / DROP / too few to tell, in %. 1,000,000 seeded normal draws per cell, with the SEs of 1.2 taken as known and
D and F3's correlation 0.76 (month bootstrap on the 17). The cells treat the 13 as an independent sample; 1.6 adds
TREND-H.

| Design | TREND-H's +0.17 (F3 +0.21) | half | zero |
|---|---|---|---|
| **both decide, z 3.21 each (recommended if run)** | D 13 / 6 / 82; F3 25 / 2 / 73; **either KEEP 28** | D 1.5 / 29 / 69; F3 3 / 19 / 78; either KEEP 3 | D 0.1 / 69 / 31; F3 0.1 / 66 / 34; **both DROP 57** |
| D alone, z 3.0 | 18 / 9 / 74 | 2.5 / 37 / 61 | 0.1 / 76 / 24 |
| F3 alone, z 3.0 | 32 / 3 / 65 | 4 / 25 / 70 | 0.1 / 73 / 27 |
| both, z 2.5 each | D 33 / 19 / 47; F3 52 / 8 / 41 | D 7 / 57 / 36; F3 11 / 44 / 45 | false KEEP 0.6 a line |
| both, z 2.0 each | D 53 / 36 / 12; F3 71 / 18 / 12 | D 17 / 75 / 9; F3 23 / 63 / 14 | false KEEP 2.3 a line |
| *stress,* both at 3.21 | D 6 / 3 / 92; F3 13 / 1 / 86 | D 1 / 13 / 86; F3 1.5 / 10 / 89 | D 0.1 / 38 / 62; F3 0.1 / 41 / 59 |

**KEEP's chance by the true edge** (both at 3.21), D / F3: +0.10 → 2 / 2; +0.15 → 9 / 8; +0.20 → 23 / 21; +0.25 →
45 / 42; +0.30 → 69 / 66; +0.35 → 87 / 84.

**The side mix leans against D here.**
- In TREND-H the edge lived in the longs (+0.31) while the shorts earned −0.02.
- The 13's signals are 55% short, counted without results: more of their breakouts were downward.
- If TREND-H's long/short split held, D's mean on the 13 would be about +0.13, and its KEEP chance about 5%.

### 1.6 The shared months: why the 13 would mostly re-read TREND-H

**Two sets of coins over the same months move together** (`open17.mjs`, on the opened 17, 2020–26):
- 20 random splits of the 17 into 9 and 8 coins: under a month bootstrap the two halves' D means correlate **0.72**
  (10–90%: 0.67–0.80).
- A trade's correlation with a trade of the other half in the same month (0.144) is as large as the month ICC of
  all the 17's trades (0.137).

**So the 13's means lean on the 17's.** With the projected months, D's mean on the 13 would correlate about 0.71
with TREND-H's. F3's would correlate 0.45–0.65 with F3's on the 17 (between F3's own ICC and D's cross-coin one).

**Given what the 17 showed in 2020–26** (D +0.168 ± 0.074; F3, R3's order, +0.185 ± 0.080), for a true edge
shared by both sets of coins (`given.mjs`):

| True edge | D: its mean on the 13 expected near | D: KEEP / DROP / too few | F3 (corr 0.65): KEEP / DROP / too few |
|---|---|---|---|
| 0 | +0.13 | 1.2 / 5.8 / 93 | 1.3 / 7.0 / 92 |
| +0.084 | +0.15 | 2.6 / 2.8 / 95 | 3.5 / 2.9 / 94 |
| +0.168 | +0.17 | 5.4 / 1.3 / 93 | 8.3 / 1.0 / 91 |
| +0.211 | +0.18 | 7.6 / 0.8 / 92 | 12 / 0.6 / 87 |
| +0.30 | +0.20 | 14 / 0.3 / 86 | 24 / 0.1 / 76 |

With F3's lower correlation (0.45), too few is 60–87%. Under a flat prior on the edge, given TREND-H alone, D's
mean on the 13 is +0.168 ± 0.060: KEEP 6%, DROP 2%, too few 92%.

**A false KEEP is also likelier than its nominal rate.** If the true edge is zero, TREND-H's +0.168 came from its
months, and the 13 share them. D's chance of a false KEEP is then:
- 1.2% at z 3.21 (nominally 0.066%);
- 2.4% at z 3.0, 10% at 2.5, and 29% at 2.0.

Holding it to the budget would need z ≈ 3.9, which leaves KEEP under 1% at TREND-H's edge. **This is why a looser
z is not a way out, and the main reason the plan recommends not running the test.**

---

## 2. The deciding lines and the error budget

**Recommended if the test runs: D and F3 both decide, each at z 3.21.**
- **It is what the owner ruled** (decisions 2026-12-03): D unchanged as the confirmation line, one filtered line,
  the budget split between them.
- **Its cost is small:** either-KEEP is 28% at TREND-H's edge.
  - D alone at 3.0 gives 18%.
  - F3 alone at 3.0 gives 32%, but drops the unchanged rule as a decider; and F3 is the flattered winner of four
    on opened years.
- **It answers two questions:** whether the rule as screened carries to new coins (D), and whether the version
  the owner could trade does (F3).

**Reading the two verdicts together** (R13 prints the sentences):
- **Both KEEP:** the rule and its capped version carry to the new coins.
- **F3 KEEP, D not:** the cap's version carries; D unchanged was not confirmed.
- **D KEEP, F3 not:** the rule carries; the cap of 5 was not shown to keep it.
- **Both DROP:** an edge of +0.30 is ruled out for both on the new coins; TREND-D closes.
- **Both too few:** the most likely outcome (1.6).
- A line can KEEP while the other DROPs only rarely (under 1% in every world).

---

## 3. F3 on the new coins

### 3.1 The rule (SCREEN-4's Q3 wording; R5)

D's signal, entry, stop, target, limit and costs, with one more rule: **at most 5 F3 positions open at once
across the 13 coins.**
- A position holds its slot from its signal's close to its exit instant, so an exit exactly at a close frees the
  slot at that close.
- Signals at the same close are taken in the fixed coin order (3.2).
- The coin's own rule comes first: a signal while its coin's F3 position is open is ignored.
- A signal past the end takes no slot.
- A capped signal is ignored and blocks nothing; its coin's next signal can trade.

SCREEN-4's `runAll` (with `cap: 5`), its three cap tests and its day-loop check are the references.

### 3.2 The coins' order for same-close ties: a seeded random order (recommended)

**What the 17 show** (`open17.mjs`, `order17b.mjs`; opened data, 2017-09 → 2026-10):

| F3's coin order | n | m | t (m ÷ SE) | BTC + ETH trades |
|---|---|---|---|---|
| R3's (BTC first; SCREEN-4) | 920 | +0.211 | 2.91 | 261 |
| reversed | 906 | +0.187 | 2.62 | 75 |
| alphabetical | 929 | +0.181 | 2.57 | 155 |
| **Finotive's spread, tightest first** | 926 | **+0.242** | **3.57** | 206 |
| 1,000 random orders: 5% / median / 95% | 900 / 923 / 947 | +0.155 / +0.202 / +0.250 | 2.28 / 2.94 / 3.61 | 87 / 147 / 238 |

**What it says:**
- **The order matters:** across random orders, t ranges from 2.3 to 3.6. Which 5 of many same-day signals are
  taken moves m by about ±0.05.
- **R3's big-first order did not flatter F3's t:** 2.91 sits at the 48th percentile of the random orders, though
  BTC and ETH did get most slots.
- **Drawing a new order at every close takes away none of this:** sd of m 0.029, the same as with one fixed order.
  It only evens out the coins' shares. A fixed order is as good and simpler.
- **The spread order is at the 94th percentile.** On the 17, the snapshot spread is correlated with D's own
  result by coin: Spearman −0.55 over 2017–26 and −0.63 over 2020–26, so the tight-spread coins earned more.

**Why the spread order carries hindsight for the 13:**
- **8 of the 13 spreads are one unit of the last quoted digit:** AAVE 93.87 / 93.88, and LPT, AR, WOO, IMX, COTI,
  APT and AVAX (section 5).
- **So their spread in bps is mostly that quoting step ÷ today's price.** A coin whose price held up relative to
  its quoting step comes first.
- The snapshot was taken on 2026-12-02, after the whole test period. It encodes each coin's price history, which is
  hindsight for a test of 2020–26.
- **The spread is not a liquidity measure here.** SOL, the largest of the 13 by market value, comes 9th (7.79 bps).
  AAVE comes first (1.07 bps) because its price, 93.87, is large against its quoting step of 0.01.

**Recommended:** the 13 in the order UNI, AVAX, SOL, NEAR, LPT, COTI, APT, ZEN, IMX, AAVE, CAKE, WOO, AR.
- It is `lib.rng(20261203)`'s Fisher–Yates shuffle of the alphabetical list. It was drawn once at 01:53Z, before
  any h1b file was opened (`order13.out`, `progress.md`).
- By chance it puts four of the larger coins first. It was not chosen; the seed was fixed before the draw.
- **R11 prints F3 under 1,000 other random orders beside,** so the owner sees how much a verdict depended on the
  order.

**F3's projected trades by coin under it:** UNI 81, AVAX 82, SOL 74, NEAR 67, COTI 67, LPT 51, ZEN 45, AAVE 41,
IMX 31, CAKE 29, APT 26, AR 25, WOO 22. Under the spread order AAVE (84) and CAKE (72) would lead. The order
changes which coins F3 trades, not how many trades (642 either way).

---

## 4. The lines beside (each deciding nothing)

For D and for F3 unless said (R8–R12):

| Line | What |
|---|---|
| **the hindsight-free null** | TREND-H's R8 for each line's trades: the same side entered on each of the 30 days after the entry day, every day once, no seed; the excess and its SE by month |
| **V1** | the literature's 10-day exit on D's signal (TREND-H's R9) |
| halves, years, coins | as TREND-H's R10 |
| long / short | each line's long and short trades |
| entry hours | D and F3 re-simulated whole with entry at 00:00, 06:00 and 12:00 |
| 40 bps | net(40) |
| concentration | without the best 2 entry days, and the best 2 entry weeks |
| SE variants | by entry day, Monday week, two months |
| **F3 under 1,000 random orders** (R11) | m and t at the 5th, 50th and 95th percentile, and how many orders KEEP |
| fields | W / L / T, gap stops, entry hour missing, counted, ignored, capped (F3), past the end, median risk %, median hold, the lowest leave-one-coin-out |
| counts | shorts whose target < 0, longs whose stop ≤ 0, the worst single trade |
| **the path and Finotive's arithmetic** (R12) | closed and marked drawdowns, the worst day and 30 days, the longest losing run, the most open at once and on one side, trades a month; 9 ÷ drawdown and 4.5 ÷ worst day, and the return a month at the risk that reaches 9% |

**Not carried over from TREND-H:** its R11, the old nulls. SCREEN-3's same-month null carries hindsight, and the
coin flip adds little beside R8. Dropping them keeps the build lean.

---

## 5. The data (counted 02:05Z, outcome-free; `counts13.mjs`)

**The files:**
- **891 zips** in `manifest-h1b.tsv` (SHA-256 `e53d2e6562911794747f26f160bde02007138a5962f192fa7c9d4e7a932c95f4`,
  892 lines with its header).
- Each zip was held to its manifest line, its `.CHECKSUM`, its single entry's name, CRC-32 and size. Not one
  departure.

**The rows (TREND-H's R2 checks):**
- 645,925 rows, all with 12 cells and digit stamps, prices > 0, volume ≥ 0, low ≤ open, close ≤ high, inside their
  file's month and in time order. No header line.
- **µs stamps:** every file from 2025-01 has only 16-digit stamps (286 files, 22 a coin, 208,728 rows, all whole
  ms). Every earlier file has only 13-digit stamps (605 files). TREND-H's rule applies unchanged.
- No off-hour row, no merged hour, no missing day. 1–5 zero-volume rows a coin, kept as in TREND-H.

| Coin | first hour | first possible entry | files | rows | missing hours (windows, longest) | D signals |
|---|---|---|---|---|---|---|
| COTI | 2020-02-26 14Z | 2020-03-18 01Z | 81 | 58,521 | 25 (13, 4 h) | 548 |
| ZEN | 2020-07-06 05Z | 2020-07-27 01Z | 76 | 55,392 | 19 (10, 4 h) | 468 |
| SOL | 2020-08-11 06Z | 2020-09-01 01Z | 75 | 54,527 | 19 (10, 4 h) | 516 |
| UNI | 2020-09-17 03Z | 2020-10-08 01Z | 74 | 53,642 | 19 (10, 4 h) | 449 |
| AVAX | 2020-09-22 06Z | 2020-10-13 01Z | 74 | 53,519 | 19 (10, 4 h) | 525 |
| NEAR | 2020-10-14 05Z | 2020-11-04 01Z | 73 | 52,992 | 19 (10, 4 h) | 504 |
| AAVE | 2020-10-15 03Z | 2020-11-05 01Z | 73 | 52,970 | 19 (10, 4 h) | 472 |
| CAKE | 2021-02-19 06Z | 2021-03-12 01Z | 69 | 49,925 | 13 (6, 4 h) | 448 |
| AR | 2021-05-14 12Z | 2021-06-04 01Z | 66 | 47,909 | 7 (3, 4 h) | 453 |
| LPT | 2021-05-28 05Z | 2021-06-18 01Z | 66 | 47,580 | 7 (3, 4 h) | 414 |
| IMX | 2022-01-10 10Z | 2022-01-31 01Z | 58 | 42,133 | 1 (1, 1 h) | 419 |
| WOO | 2022-02-08 06Z | 2022-03-01 01Z | 57 | 41,441 | 1 (1, 1 h) | 399 |
| APT | 2022-10-19 01Z | 2022-11-09 01Z | 49 | 35,374 | 1 (1, 1 h) | 326 |

**Gaps, listing and the end:**
- **The gaps are the exchange's own:** they fall in the same windows as the 17's (the longest 4 hours from
  2021-08-13 02Z; the last 2023-03-24 13Z). **None is a 01:00Z hour,** so no entry hour is missing (0 of 5,941).
- **Listing and warm-up:** each coin starts at its first Binance hour, mid-month. Its first daily bar is a
  partial day, and its first signal can come at bar 20, three weeks after listing. No extra warm-up is
  recommended: D needs 20 closes and an ATR of 20 ranges, and that is what it gets.
- **No coin has too little history.** APT, the shortest, has 48 months and about 67 D trades (26 F3).
- **The end:** every coin's last hour is 2026-10-31 23:00Z. No coin was delisted; 2026-11 is not published.
  E = 2026-11-01 00:00Z for all, so the last entries are on 2026-10-01.

**The signals** (D, δ = 1, whatever the positions; check 1 must find these):
- **5,941:** 2,675 long and 3,266 short; by year in 1.1; by coin in the table above.
- **Past the end:** 106. **Entry hour missing:** 0. **20-bar windows wider than 20 days:** 0. **ATR of zero:** 0.
- **Wide stops** (2·ATR ÷ close > 1/3): 279 shorts and 9 longs, 138 of them in 2021-05/06 (56), 2021-12 (23) and
  2022-05/06 (59). No long has a stop at or below zero.
- **The stop's size at the signal close** (2·ATR ÷ close): median **15.8%** (p10 9.9%, p90 27.4%), against 11.9%
  for the 17. By year: 2020 21.7%, 2021 21.7%, 2022 18.6%, 2023 12.3%, 2024 16.2%, 2025 17.4%, 2026 13.0%. So
  20 bps costs about 0.013 R a trade.
- **They come together:** 1,657 signal days. 61% of signals fall on days when 5 or more coins signal, and on 359
  days more than 5 coins signal at one close, so F3's order decides.

  | Coins on one day | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
  |---|---|---|---|---|---|---|---|---|---|---|---|---|---|
  | Days | 531 | 315 | 193 | 146 | 113 | 80 | 60 | 59 | 47 | 43 | 29 | 25 | 16 |

**Finotive's spreads for the 13** (the 2026-12-02 snapshot, `spreads.json`; bid / ask): AAVE 1.07 bps
(93.87 / 93.88), CAKE 4.66, LPT 4.68, AR 4.81, WOO 5.25, IMX 6.00, ZEN 6.10, COTI 7.13, SOL 7.79, APT 10.09,
UNI 10.35, AVAX 11.02, NEAR 12.92. With 6 bps of commission, the round trip costs at most about 19 bps; the test
charges 20, with 40 beside.

---

## 6. The checks before the run

1. **The counts, outcome-free** (`--counts`, before the freeze; R14).
   - Per coin: rows, units, gaps, off-hour rows, merges; and D's signals by year, coin and side, past the end,
     entry hour missing, wide windows, ATR of zero, wide stops.
   - They must equal `ref/plan-counts.json`, built from this plan's `out/counts13.json` (SHA-256 `412ed332…d601`).
2. **The frozen code reproduces TREND-H and SCREEN-4 on the 17, row by row** (`--repro`):
   - from 2020-01-01: D's 1,969 trades, with R8's null values and m and SE bit-equal, and V1's 1,840 trades,
     against TREND-H look 2's `trades.json`;
   - from 2017-09-01: D's 2,308 and F3's 920 trades (5,942 capped) against SCREEN-4's `trades.json`.
   - **Why:** the new engine (any coin list and order) is shown to be D and F3 exactly as tested, before any new
     coin is priced.
3. **An independent checker** (`check/`), written by a second worker from `rules.md` alone:
   - its own reader, bars, signal, walk, cap, R8, V1, SE and verdict;
   - check 1's counts and check 2's rows;
   - at the look, every D, F3 and V1 trade (fields exact, prices to 1e−9), R8 per trade, and each line's n, m, SE
     (to 1e−12, N1's lesson), G and verdict.
   - It may start from TREND-H's checker, which shares no code with lib.
4. **A placebo with a look-ahead control** (`--placebo`):
   - D, F3 and R8 on a seeded random walk of 13 coins (TREND-H's walk, seed 20261212), at gross. Each must be
     within ±3.21 SE of zero.
   - **The control:** D and F3 entered 23 hours before the close that makes the signal (a deliberate look-ahead).
     Each must fall outside.
   - **Why:** reproducing the 17 proves the copy faithful. A look-ahead in the shared bench would be copied too,
     and this catches it.
5. **The jumps** (`--jumps`, the supervisor, after the freeze, before the look): every hourly close move over 30%,
   listed. New listings may show several in their first days; they decide nothing.

---

## 7. The freeze list, the code's home and the build

**Home: `apps/poller/trendn/`,** plain Node 24 ES modules (`.mjs`), no build step, as TREND-H. Three one-line
repository edits keep `pnpm verify` green and the byte copies exact:
- `.prettierignore`: `apps/poller/trendn`;
- the ESLint ignores: `apps/poller/trendn/**`;
- `.gitattributes`: `apps/poller/trendn/** -text`.

**The files:**

| File | What | Source |
|---|---|---|
| `rules.md` | R1–R14 from section 9, the owner's answers filled in | new |
| `lib.mjs` | byte copy of SCREEN-3's library | `895f6bcf…4499`, as TREND-H's |
| `read.mjs` | TREND-H's reader, taking a data set (folder, manifest and its SHA-256, coins, last month): h1b for the look, h1 for check 2 | TREND-H `read.mjs` (`62f8ef7f…bc74`) |
| `trendn.mjs` | D (`lib.runCoin`), F3 (SCREEN-4's `runAll`, the coin list and order as arguments), V1, R8 for both lines, R6's statistics and R7's verdicts, R10–R12, the readings, the report; modes `--counts`, `--repro`, `--placebo`, `--jumps`, `--look` | new; copied parts from TREND-H `trendh.mjs` (`07f6e368…7ab0`) and SCREEN-4 `screen4.mjs` |
| `tests.mjs` | `node:test` (below) | new |
| `ref/plan-counts.json` | check 1's counts | this plan's `out/counts13.json` |
| `check/check.mjs`, `check/tests.mjs` | the independent checker | the second worker |
| `FROZEN.sha256` | every file above | the supervisor |

**`FROZEN.sha256` also names:**
- `manifest-h1b.tsv` (`e53d2e65…95f4`) and `manifest-h1.tsv` (`aa45c3b9…4704`);
- check 2's references: TREND-H's `look2-2026-12-03T00-41-11-332Z\trades.json` (`951fff72…fd74`), and SCREEN-4's
  `trades.json` (`3cf1297e…3ba9`) from its durable copy;
- `node v24.13.0`.

**Before the build, keep SCREEN-4's bench safe (Q6).** Its code and its output folder
`out\2026-12-03T01-35-40-295Z\` live only in the scratch folder, which a reboot can clear. Check 2 needs its
`trades.json`.

**What `tests.mjs` covers:**
- the reader on two data sets (h1b refuses a file of h1 and the reverse), µs and ms, a hole refused;
- R3's order constant and its seed (a test re-draws it);
- F3: SCREEN-4's three cap tests (five taken in order, the sixth capped; a slot freed by an exit exactly at a
  close; the control with no cap), plus a past-the-end signal that takes no slot;
- R6's summing order on a hand-computed case;
- R7: each bound on both sides with a margin, KEEP where both hold, the two lines judged apart;
- R8 for F3's trades; R11's draws reproducible;
- R12's return a month;
- R13: each sentence on both sides of its condition;
- the look's gates.

**Order and times (T0 = the owner's yes):**

| When | Who | What |
|---|---|---|
| T0 | supervisor | the decisions entry with the answers; SCREEN-4's bench copied to a durable folder |
| T0 → +0:30 | TRENDN-BUILD | `rules.md` from section 9; the supervisor reads and commits it, and the checker starts from it |
| +0:30 → +2:30 | TRENDN-BUILD | the reader, the program and the tests; checks 1, 2 and 4 |
| +0:30 → +2:30 | TRENDN-CHECK (in parallel) | `check/` from `rules.md`; check 3 on the counts and check 2's rows |
| +2:30 → +3:00 | supervisor | the freeze (`FROZEN.sha256`, the three ignore lines, commit, tag `trendn-freeze-1`); `pnpm verify` green |
| +3:00 → +3:15 | supervisor | check 5; **the look**; the checker; the comparison. Not in 02:30–06:00Z or 10:25–11:15Z |
| +3:15 → +4:15 | TRENDN-FINAL (fresh) | the Final review: the freeze, both programs equal, the verdicts' arithmetic, a re-pricing from the raw files; the report into `docs/reviews` |

**About 4 hours of wall time.** Runs take seconds: this plan's pass over the 891 zips took 1.3 s, and TREND-H's
look 2 took 5 s. The heaviest new part, R11's 1,000 orders, takes seconds if each signal's position is priced once
and reused.

---

## 8. What a KEEP would and would not mean for the owner's hand trading

(Arithmetic on results already opened; the run would print the same lines for the 13.)

**The account:**
- a Finotive two-step Challenge: 4.5% a day and 9% in all; swap zero, since the owner pays a nightly fee;
- the 13 coins' spreads were 1–13 bps on 2026-12-02, plus 6 bps commission. That is at most about 19 bps a round
  trip; the test charges 20, with 40 beside.

**What a KEEP says:**
- Over 2020–26, on 13 coins no test had opened, the line's signals earned more than 20 bps a round trip.
- Chance alone, with no edge, would give that margin once in about 1,500 times per line (z 3.21). Because the
  months are shared, the realistic figure is nearer 1 in 85 (1.6).

**What it means in practice, F3** (on the 17, 2020–26, R3's order; `path17.mjs`, SCREEN-4's path code):
- **Trades:** 716 in 82 months, about 8.7 a month, never more than 5 open, at times all 5 on one side.
- **The path:** marked drawdown 32.7 R; worst day −5.7 R; worst 30 days −14.9 R.
- **Finotive's limits:** the 9% limit is reached at 0.275% risk a trade, the 4.5% daily limit at 0.79%.
- **The return:** at 0.275% and +0.185 R a trade, about +0.44% of the account a month (+0.49% on 2017–26 at
  +0.211).
- **Return against the path:** at that risk, one deepest fall (9%) is about 20 months of the average gain.
- **Position size:** a stop of s% of the price at r% of the account is a position of r ÷ s of the account. On the
  13, the median stop is 15.8%, so at 0.275% a position is about 1.7% of the account, and 5 open positions about
  9%.

**D for comparison:**
- up to 17 open at once and a marked drawdown of 80.4 R;
- so 0.11% risk a trade, for about +0.45% a month;
- the same return as F3, with a path two and a half times as deep in R.

**The entry hour:** the test enters at 01:00 UTC. TREND-H's 06:00 and 12:00 lines kept the edge (+0.21, +0.20).
The run prints both lines for the 13; page 1 says so if both fail.

**What a KEEP does not say:**
1. **That it holds in other years:** the 13 share 2020–26 with the 17.
2. **That F3 on all 30 coins together earns it:** that is a different portfolio, more signals for 5 slots.
3. **That another coin order earns it:** R11 shows the spread over 1,000 orders.
4. **That a chosen subset earns it:** coins, sides and years are beside, and picking among them after the run is
   not tested.
5. **That Finotive's prices behave the same:** a USD CFD differs from Binance's USDT spot by a few bps and the
   USDT/USD basis, which the 20 bps and the wide stops absorb.
6. **That the account survives the path:** the arithmetic above is the honest reading.
7. **That coins which died would have earned it:** the 13 are coins Finotive lists today with tight spreads.
8. **That it continues after 2026-10.**

**Finotive's other rules against D and F3** (TREND-H's plan, section 9):
- D opens at 01:00, so the 21:00–22:59 UTC rule never applies.
- No hold is under 2 minutes.
- The floating limit per symbol is one position's loss, since there is one position per coin.

---

## 9. The rules to freeze (the build writes them into `rules.md` as R1–R14)

Notation as TREND-H's `rules.md`:
- HOUR = 3,600,000 ms, DAY = 24 HOUR, LIMIT = 30 DAY;
- every instant UTC, in ms; day d is [d × DAY, (d + 1) × DAY);
- numbers are IEEE doubles, computed in the order written;
- "lib" is the byte copy of SCREEN-3's `lib.mjs` (SHA-256
  `895f6bcf96bffd674dbce7864e38d099a6272799b6e90942b1fd4b70dd954499`).

Where a rule says "TREND-H's Rn, word for word", the build copies that text from `apps/poller/trendh/rules.md`
(`2d5ac73`) into `rules.md`, so the checker reads one self-contained file.

- **R1, the files.**
  - **The 13 coins' data (decides):** `F:\polymarket-follow-research\BINANCE\manifest-h1b.tsv`, SHA-256
    `e53d2e6562911794747f26f160bde02007138a5962f192fa7c9d4e7a932c95f4`, in TREND-H's R1 form:
    - the header `file⇥bytes⇥sha256`;
    - each line `<COIN>USDT-1h-<YYYY>-<MM>.zip⇥<bytes>⇥<sha256>`, COIN one of R3's 13.

    It lists 891 files, held in `…\BINANCE\h1b\`.
  - **The 17's data (check 2 only):** `manifest-h1.tsv` and `h1\`, TREND-H's R1 unchanged (1,623 files).
  - **The files a run opens:**
    - `--counts`, `--jumps` and `--look`: every h1b file of each coin, from its first month to 2026-10 (891);
    - `--repro`: the 1,623 h1 files, and check 2's two reference files (R14);
    - `--placebo`: none.

    No other data file is opened.
  - **Each coin's months run without a hole** from its first month to 2026-10. Otherwise the run stops.
  - **Each opened file** is held to its manifest line, its `.CHECKSUM` and its zip, exactly as TREND-H's R1. Any
    failure stops the run.
- **R2, rows, units, hours and days:** TREND-H's R2, word for word. That covers the 12 cells; 13-digit stamps in
  ms before 2025-01 and 16-digit stamps in µs from 2025-01, divided by 1,000; the row checks; `lib.toHours`; and
  `lib.toDays`.
- **R3, the coins, the order, the start and the end.**
  - **The 13 coins, in this order:** UNI, AVAX, SOL, NEAR, LPT, COTI, APT, ZEN, IMX, AAVE, CAKE, WOO, AR.
    - The order sorts trades of the same instant (R6) and F3's signals of the same close (R5).
    - It is the Fisher–Yates shuffle of the alphabetical list by `lib.rng(20261203)`: for a = 12 … 1, b =
      ⌊u × (a + 1)⌋, swap a and b. It was fixed on 2026-12-03 before any h1b file was opened.
  - **Every coin's bars from its first hour** feed its signals and ATRs.
  - **No common start:** every signal from bar 20 on is counted; S = −∞ in `lib.runCoin`.
  - **The end E = 2026-11-01 00:00Z for every coin.** `--counts` and `--look` stop unless every coin's last hour
    opens at 2026-10-31 23:00Z.
  - **`--repro` (check 2):** the 17 with TREND-H's R3 order and ends (XMR 2024-02-20 03:00Z). S = 2020-01-01 00:00Z
    against TREND-H's look 2, and S = 2017-09-01 00:00Z against SCREEN-4.
- **R4, D, unchanged:** TREND-H's R4, word for word, with R3's S and E.
- **R5, F3: a cap of 5 open positions across the 13 coins** (SCREEN-4's `runAll` with `cap: 5`):
  1. **The signals:** every coin's D signals (R4 step 1), with C and T as R4 step 2 (δ = 1), in order of C, then
     R3's coin order.
  2. **For each, in that order:**
     - T < S: skipped (before the start). T ≥ E: skipped, not counted. Otherwise it is a **counted signal**.
     - C < freeFrom of its coin (its own F3 position is open): **ignored**.
     - k0 = the first hour with open time ≥ T. None, or its open time ≥ E: skipped.
     - t0 + LIMIT > E: **past the end**, not traded. It takes no slot.
     - **The slots** are F3's trades already taken whose exit instant is after C. When there are 5, the signal is
       **capped:** ignored. It blocks nothing, and its coin's freeFrom is unchanged.
     - Otherwise **the trade:** R4 steps 4–7 (entry, ATR, risk, stop, target, the walk, R). freeFrom of its coin
       = its exit instant. It holds its slot until its exit instant, so an exit exactly at a close frees the slot
       at that close.
  3. **Counted:** signals, ignored, capped, past the end, entry hour missing (t0 ≠ T).
- **R6, the statistic, for each line (D and F3) apart.**
  - The line's trades are ordered by t0, then R3's coin order (**R6's order**). x_i = net(20)_i; n is their
    number; **m** = (Σ x_i, summed in R6's order) / n.
  - **SE** (`lib.clusterSE`):
    - g(i) is t0's UTC calendar month (`YYYY-MM`);
    - for each month, s_g starts at 0, and for each of its trades in R6's order **s_g = (s_g + x_i) − m** (the
      library's own order; TREND-H's Final review, N1);
    - G is the number of months with a trade;
    - SE = √((G / (G − 1)) × Σ_g s_g²) / n, the squares summed in the order of each month's first trade. It is
      empty when G < 2.
  - Every line beside (R10) uses the same m and SE on its own trades, unless it says otherwise.
- **R7, the verdict, for each line apart; one look.**
  - **z = 3.21 and B = +0.30:**
    - **KEEP** when m − 3.21 × SE > 0;
    - **DROP** when m + 3.21 × SE < 0.30;
    - **TOO FEW TO TELL** otherwise, and when the SE is empty. Where KEEP and DROP both hold, KEEP.
  - **Why 3.21:** the error budget's z = 3.0 (a one-sided 0.135%) split equally between the two deciding lines.
    P(Z > 3.21) is 0.066% for each, at most 0.13% for either.
  - **One look:** all months to 2026-10 at once. No early stop.
- **R8, the hindsight-free null (beside):** TREND-H's R8, word for word. It applies to D's trades and, apart, to
  F3's trades: each trade's candidates, its null value, the excess, its mean and its SE by R6, for each line.
- **R9, V1 (beside):** TREND-H's R9, word for word, on the 13 with R3's S and E.
- **R10, the lines beside** (each with n, m and SE by R6, and "deciding nothing"), for D and for F3 unless said:
  1. R8's excess.
  2. V1 (D's signal only), with its stops, 10-day exits and cuts.
  3. Halves: the first ⌈n / 2⌉ trades in R6's order, and the rest.
  4. Years, by t0's UTC year.
  5. Coins, each of the 13 apart.
  6. Long and short.
  7. Entry hours: D and F3 re-simulated whole (R4, R5) with δ = 0, 6 and 12.
  8. 40 bps: net(40).
  9. Concentration: without the 2 entry days, and without the 2 Monday-based entry weeks, of largest summed
     net(20), as TREND-H's R10.11.
  10. SE variants of m: by entry day, by Monday-based entry week and by two calendar months, as TREND-H's R10.13,
      each with its G.
  11. F3 under 1,000 random coin orders (R11).
  12. Fields:
      - W / L / T (targets, stops, times; V1: stops, exits, cuts);
      - gap stops; entry hour missing;
      - counted signals, ignored, capped (F3), past the end;
      - median risk % (100 × risk / entry); median hold in days ((exit instant − t0) / DAY);
      - the lowest leave-one-coin-out mean.
  13. Counts: shorts whose target < 0 (n, m); longs whose stop ≤ 0 (n); the worst single trade (coin, t0, exit
      kind, net(20)).
  14. The path (R12).
- **R11, F3 under 1,000 random coin orders** (beside; the checker need not reproduce it).
  - One stream, `lib.rng(20261211)`. For draw j = 1 … 1,000: R3's 13 coins shuffled by Fisher–Yates as in R3, then
    R5 and R6 with that order.
  - Printed, of the 1,000 values of m and of m / SE, each sorted ascending: the 51st, the 501st and the 951st.
    Also the number of draws with m − 3.21 × SE > 0.
- **R12, the path and the arithmetic (beside), for D and for F3:** TREND-H's R12 on the line's own trades, with the
  marks at t = S′, S′ + DAY, … up to and including E. S′ is the start of the UTC day of the line's first t0. Added:
  - **months** = the calendar months from the first t0's month to 2026-10; trades a month = n / months;
  - **the return a month** at the risk that reaches the 9% limit = m × (n / months) × (9 ÷ the marked deepest
    fall), in % of the account.
- **R13, page 1's readings** (fixed now, deciding nothing).
  - Page 1 shows each line's verdict with m, SE, n, G, m − 3.21 × SE and m + 3.21 × SE.
  - Then, for each line: R8's excess; long and short; the years; the entry hours; the path and the arithmetic; the
    trades a month. Then V1 and R11.
  - It adds each sentence whose condition holds, word for word, with ‹line› replaced by D or F3:

  | Condition | Sentence |
  |---|---|
  | a line is DROP | "‹line› DROP: an edge of +0.30 R a trade is ruled out for ‹line› on the 13 new coins." |
  | a line is KEEP, and its R8 excess ≤ 0 | "‹line› KEEP, but the same side entered on a random later day (within 30 days) earned as much: the edge is in the side the breakout picks, not in its day." |
  | a line is KEEP, and its short line's m ≤ 0 | "‹line› KEEP rests on the long trades alone." |
  | a line is KEEP, and its long line's m ≤ 0 | "‹line› KEEP rests on the short trades alone." |
  | a line is KEEP, and its 06:00 and 12:00 lines' m are both ≤ 0 | "‹line› KEEP needs the 01:00 entry: a 06:00 or 12:00 entry did not keep it." |
  | a line is KEEP, and either of its halves' m ≤ 0 | "‹line› KEEP rests on one half of the years." |
  | F3 is KEEP, and fewer than 500 of R11's draws have m − 3.21 × SE > 0 | "F3's KEEP depends on the coin order: fewer than half of 1,000 random orders would have kept it." |
  | a line is KEEP | "‹line› KEEP shows the rule on new coins in TREND-H's years, 2020–26; it does not show it in other years." |
  | both lines are TOO FEW TO TELL | "Neither line can be told apart from zero, or from +0.30, on these coins. The plan expected this outcome most often, because the 13 coins share TREND-H's months." |
  | no line is KEEP, and V1's m − 3.21 × SE > 0 | "V1, the literature's exit, cleared zero beside; it decides nothing, and a test of it would need data no test has opened." |

- **R14, the checks, the freeze and the run.**
  - **The command:** `node --max-old-space-size=4096 apps/poller/trendn/trendn.mjs --counts | --repro | --placebo |
    --jumps | --look`. Every mode refuses a heap limit below 4 GB and runs at low priority. Outputs go under
    `F:\polymarket-follow-research\TREND-N\`.
  - **Check 1, the counts** (`--counts`, before the freeze). It is outcome-free: no entry price, exit or R is
    computed, and an entry hour is checked for presence only.
    - Per coin: files; first and last hour; rows; rows with 16-digit stamps; missing hours (hours in [the coin's
      first hour, E) with no row); missing days; off-hour rows (t mod HOUR ≠ 0); merged hours. Overall: files
      with 13-digit and with 16-digit stamps.
    - D's counted signals (R4, δ = 1, whatever the positions): all, long, short; by T's UTC year, all and long; by
      coin; past the end; entry hour missing; 20-bar windows wider than 20 days; ATR = 0; wide stops
      (2 × ATR / close(i) > 1/3), shorts and longs apart.
    - They must equal `ref/plan-counts.json` (this plan's section 5). A difference is explained and approved
      before anything else runs.
  - **Check 2, the reproduction** (`--repro`). It reads h1 and the two references, each held to its SHA-256.
    - **From 2020-01-01:** D's 1,969 trades must equal TREND-H look 2's `trades.json` row by row, in every field of
      the trade row, R8's null value and candidates included.
      - The file: `F:\polymarket-follow-research\TREND-H\look2-2026-12-03T00-41-11-332Z\trades.json`, SHA-256
        `951fff72edf18155a475a4cacee08d80bf13a41c1ae44b4e98f33f4c30abfd74`.
      - m 0.16818258840048508 and SE 0.07435633229848462 must be bit-equal, and V1's 1,840 rows equal.
    - **From 2017-09-01, in R3's order of the 17:** D's 2,308 and F3's 920 trades must equal SCREEN-4's
      `trades.json` row by row (SHA-256 `3cf1297e619fdd3f7ebef5735c391525c98418e97dd35423ad9373b8e4773ba9`, from
      its durable copy), with F3 capping 5,942.
  - **Check 3, the checker** (`check/`, written from `rules.md` alone): check 1's counts and check 2's rows. At the
    look, every D, F3 and V1 trade (fields exact, prices to 1e−9), R8's null value for each trade of D and of F3,
    and each line's n, m, SE (to 1e−12), G and verdict. R11 need not be reproduced.
  - **Check 4, the placebo** (`--placebo`): TREND-H's check 4 with the 13 coins in R3's order and the stream
    `lib.rng(20261212)`.
    - D, F3, and R8's excess of each, at gross. It passes when each is within ±3.21 × SE of zero.
    - **The control:** D and F3 with δ = −23 (entry 23 hours before the close that makes the signal) must each
      fall outside ±3.21 × SE.
  - **Check 5, the jumps** (`--jumps`): TREND-H's check 5 on the 13 coins' hours. Only the supervisor runs it,
    after the freeze and before the look.
  - **The trade row:** TREND-H's (coin, side, signal day, t0, entry, ATR, stop, target, exit kind, exit instant,
    exit price, gross, net(20)). D's and F3's rows add R8's null value and its candidates.
  - **The freeze:** `FROZEN.sha256` lists `<sha256>  <path>` for:
    - every file of `apps/poller/trendn/` and its subfolders but itself;
    - `manifest-h1b.tsv` and `manifest-h1.tsv`;
    - check 2's two reference files;

    and a line `node v24.13.0`. The supervisor commits it and tags the commit `trendn-freeze-1`.
  - **`--look` refuses to run unless:**
    - HEAD carries the tag, and the folder is clean (untracked files included);
    - every line of the list matches, and the list names every file the run loads;
    - this is node v24.13.0;
    - the time is outside 02:30–06:00Z and 10:25–11:15Z.
  - **The output:** `look-<stamp>\`, with:
    - `run.json`: every number above, the commit, the node version, and every file opened, in order;
    - `trades.json`: the rows of D, F3, V1 and the entry-hour lines;
    - `report.md`: page 1, then the lines beside.

    The checker adds its own output there. The look appends one line to `runs.log`: JSON with the instant, the
    folder, the commit, both verdicts and the SHA-256s of `run.json` and `trades.json`.
  - **The order:** checks 1–4 pass; the freeze; check 5; the look, the checker and the comparison; the Final
    review; then the verdict goes to the owner. Never in 02:30–06:00Z or 10:25–11:15Z.
  - **A crash** is fixed and the run repeated. **A disagreement** is decided by these rules: only the code that
    departs from them is fixed, with a decisions entry and a new freeze, and both programs run once more. Nothing
    else re-runs.

---

## 10. Risks, and how each is caught

| Risk | Caught by |
|---|---|
| the 13 share TREND-H's months, so the verdict echoes TREND-H | measured (1.6); the recommendation; R13's sentences |
| F3's same-close order flatters or hurts it | the order fixed by a seed before h1b was opened (3.2); R11's 1,000 orders beside |
| the spread order's hindsight | not used (3.2) |
| the new engine differs from D or F3 as tested | check 2: 1,969 + 1,840 + 2,308 + 920 rows on the 17 |
| a look-ahead in the shared bench | check 4's placebo and its control |
| µs stamps misread | R2's digits-and-period rule; check 1 (286 µs files) |
| listing days' wide ranges | the rule as written (20 bars, ATR of 20); wide stops counted (288 signals); check 5 lists the jumps |
| the 13 are survivors picked by today's spreads | stated (section 8, point 7); long and short beside |
| the short-heavy side mix | stated (1.5); long and short beside |
| the SE is estimated from about 78 months | the stress case (1.2, 1.5); day, week and two-month SEs beside |
| SCREEN-4's bench lost to a reboot | Q6: copied before the build, held by hash |
| a data file changed after the freeze | every zip held to its manifest, each manifest to `FROZEN.sha256` |
| a disagreement between the two programs | R14 |

---

## 11. Questions, each with a recommendation

1. **Run TREND-N now?**
   - **Recommend no.** Given TREND-H's result, it ends "too few to tell" about 9 times in 10, whatever the
     truth (1.6), and it would spend the 13 coins' fresh data.
   - Keep this plan; it can be built exactly as written later.
   - If you prefer to run it, the recommended settings follow (Q2–Q5); it takes about 4 hours.
2. **What decides, if it runs?**
   - **Recommend:** D and F3 both, each at z 3.21 (either KEEPs 28% at TREND-H's edge).
   - The alternatives: D alone at 3.0 (18%), or F3 alone at 3.0 (32%, but without the unchanged rule as a
     decider).
   - Not a looser z: given TREND-H's months, a false KEEP would be about 10% at z 2.5.
3. **The DROP bound B.**
   - **Recommend +0.30:** the same meaning as TREND-H's DROP; DROP 69% (D) and 66% (F3) if there is no edge.
   - **+0.25** keeps a small edge alive more often (DROP 45% / 42% at zero).
4. **F3's coin order.**
   - **Recommend** the seeded random order, UNI, AVAX, SOL, NEAR, LPT, COTI, APT, ZEN, IMX, AAVE, CAKE, WOO, AR,
     with R11's 1,000 orders beside.
   - Not Finotive's spread order: on the 17 it put F3's t at the 94th percentile of random orders, and for the 13
     it mostly encodes today's prices (3.2).
5. **One look or two?**
   - **Recommend one.** An early DROP on 2020–22 (about 400 D trades, SE near 0.13) would need D's mean there below
     about −0.13. TREND-H's look 1 earned +0.26 on the same months, so given the shared months that is nearly
     impossible.
   - And no later test is waiting for the months an early stop would keep unopened.
6. **For the supervisor: SCREEN-4's bench.**
   - Copy its code and `out\2026-12-03T01-35-40-295Z\` from the scratch folder to a durable folder before any
     build; check 2 needs its `trades.json` (`3cf1297e…3ba9`).
   - **Recommend yes,** whatever Q1's answer: the bench is evidence for decisions 2026-12-03.
7. **For the supervisor: three facts for the lessons and code-rules.**
   - (a) **A new set of coins over the same months is not an independent test of a weeks-long rule.** Two disjoint
     halves of the 17 have means correlated 0.72 by month, and no number of coins brings the month-clustered SE
     below σ·√(ρ/G). Check the months, not only the coins, before planning a confirmation.
   - (b) **A spread snapshot carries hindsight.** Of the 13's spreads, 8 are one quote tick. On the 17, the
     snapshot's spread ranks D's per-coin results (Spearman −0.63) and lifts F3's t to the 94th percentile of
     random orders.
   - (c) **A tie order drawn afresh at each close takes away none of a cap's order luck,** only the coins' shares
     (sd of m 0.029 both ways).
   - **Recommend:** record (a) and (b) in the lessons, and (c) in code-rules beside the order rule.

---

## 12. What I read and measured

**Documents:**
- CLAUDE.md and `docs/claude-code-rules.md`;
- decisions 2026-12-02/03, from "TREND-D: A CHEAP SCREEN" to "SCREEN-4's RESULT";
- TREND-H's `rules.md`, its plan, its look 2 report and its Final review;
- SCREEN-4's report, and its `screen4.mjs`, `tests.mjs`, `check.mjs`, `read.mjs`, `gate.mjs` and `lib.mjs` (read
  only; imported by my scripts);
- external-apis, "Binance's public data files";
- Finotive's 2026-12-02 snapshot, through `finotive-crypto.cjs` and my `spreads.cjs`, on COMP-H-PLAN's saved
  `web\symbols.html`.

**The 17 coins** (h1, opened; every read through SCREEN-4's gate, which refuses h1b):
- **`open17.mjs`** (01:50:41–01:50:56Z):
  - every counted D signal priced once; D and F3 rebuilt by one engine and equal to SCREEN-4's 2,308 and 920 trades
    row by row; D from 2020 bit-equal to TREND-H's look 2 (n, m, SE);
  - the coin-order study (named orders and 1,000 seeded random ones);
  - sd, month ICCs and their bootstrap, D–F3 correlation, the 9/8 coin splits;
  - the projection method checked against the real n and SE.
- **`order17b.mjs`** (01:54:24–01:54:39Z): the order drawn afresh at each close, and the hashed variant.
- **`dump17.mjs`** (01:58Z): the 17's 2020–26 signals (8,692, TREND-H's count) for the dry run of
  `project13.mjs`.
- **`path17.mjs`** (02:03Z): D's and F3's path on 2020–26 with SCREEN-4's `pathOf`.

**The 13 new coins** (h1b, after "data complete" at 02:05Z; outcome-free):
- **`counts13.mjs`** (02:05:51–02:05:53Z), with my reader `read13.mjs`:
  - every file held to the manifest, `.CHECKSUM`, CRC-32 and size; rows parsed for the checks, units, hours and
    daily bars;
  - each D signal recorded with only its coin, side, close, entry instant, the first hour at or after it, the
    past-the-end test, its window's span, ATR = 0, and 2·ATR ÷ close at its own close.
- **`project13.mjs`** (02:06:17–02:06:25Z): reads only `signals13.json`, the 17's holds and statistics, and TREND-H
  look 2's trade months. No price file.
- **`given.mjs`**, **`extra13.mjs`** (02:08–02:10Z): no data read.

**Not computed or looked at on the 13:** any entry price, exit, R, win or loss; any price after a signal; any
return, drift or hourly move. `signals13.json` holds only coin, side, close, entry instant, the first hour at or
after it, state and stop share.

**The order was fixed first:** `order13.mjs` (01:53Z) drew the 13's order before any h1b file was opened.

**Outputs** (`out\`, SHA-256):
- `counts13.json` `412ed332…d601`, `signals13.json` `0dda2d7e…de17`;
- `project-13.json` `bce5c9df…975d`, `project-17.json` `40fded9d…14fa`;
- `open17.json` `01cb7d48…832c`, `order17b.json` `8ad49279…7633`;
- `holds17.json` `0c79c470…24bb`, `path17.json` `0fc8aae9…7ff3`;
- `signals17.json` `eb3ab59c…7860`; `given.out`, `extra13.out`;
- beside them, `spreads.json` `98e5d61d…90c0` and `order13.out` `81930d91…e731`.
