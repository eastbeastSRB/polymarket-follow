# TREND-H-PLAN — the plan of TREND-H, the frozen test of TREND-D on the unopened 2020-01 → 2026-10: the gate, the null, the parts, the data, the checks, the build

TREND-H-PLAN (Opus 5.5, max), 2026-12-02 22:58Z – 2026-12-02 23:40Z (UTC; every stamp from `date -u`), for
polymarket-follow's supervisor. The frame:
- decisions 2026-12-02, from "TREND-D: A CHEAP SCREEN" up to "TREND-D GETS A FROZEN TEST, TREND-H";
- SCREEN-3's report (`docs/reviews/screen-3-2026-12-02.md`) and its bench, read only;
- COMP-H's plan, rules and Final review, as the template.

**This is a plan: nothing is built before the owner's yes.**

**What was read** (section 13 in full):
- **2017-08 → 2019-12** (the screen's years): anything. SCREEN-3's 331 trades, its hour cache, its code.
- **2020-01 → 2026-10** (the decide sample): rows, units, stamps, gaps and D's signals only. For each signal:
  its coin, side and day, whether its 01:00Z hour exists, and its stop as a share of its own close. No
  entry price, exit, R, win or loss was computed, and no return over 2020–26 was looked at.
- No agent was started; polymarket-lab was not touched. Each heavy read ran alone, at idle priority with a
  heap flag, outside the closed windows.

Evidence: scripts and outputs in the scratch folder
`C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\TREND-H-PLAN\`
(section 13); progress in the supervisor folder's `workers/TREND-H-PLAN/progress.md`.

---

## Page 1 — for the owner, in plain words

**What is tested.** TREND-D exactly as SCREEN-3 ran it:
- each day, on 17 coins, a daily close above the highest (or below the lowest) of the 20 closes before it;
- entry one hour later, at 01:00 UTC, on that side;
- the stop at 2 × the 20-day average range, the target at 3 × the risk, out after 30 days at most;
- one position per coin, and 20 bps for the round trip.

**On what.** Binance's hourly prices of the 17 coins, 2020-01 → 2026-10. That is 82 months that no test of
this rule has opened; XMR runs only to its delisting in February 2024.
- Counted without looking at any result: **8,692 signals**.
- With one position per coin, they should give **about 1,830 trades**, about 22 a month. That is 5½ times
  the screen's 331.

**The answer is one of three, fixed now:**
- **KEEP:** the average trade after 20 bps beats zero by more than 3 standard errors. Chance alone would
  do that about once in 740 times.
- **DROP:** an edge of +0.30 R a trade, the screen's own size (+0.29), is ruled out just as strictly.
- **TOO FEW TO TELL:** neither of the two.

**The chance of a clear answer:**

| If the truth is… | KEEP | DROP | too few to tell |
|---|---|---|---|
| the screen's +0.29 R a trade | 84% | 0% | 15% |
| half of it, +0.14 | 16% | 21% | 63% |
| zero | 0.1% | 88% | 12% |

If 2020–26's trades move together more than 2017–19's did (a stress case), KEEP falls to 55% in the
first row and DROP to 60% in the last.

**What decides: the average trade after costs.** The hindsight-free null (the same side, entered on a
random later day) is printed beside it and decides nothing. Two reasons:
- **The market's rise cannot carry the result.** The trades should be about 51% long and 49% short,
  counted without results, so a rise that helps the longs hurts the shorts about as much.
- **Beating the null asks a narrower question:** was the breakout's *day* better than a later day on the
  same side? A test that required it would KEEP only 28% of the time, even if the screen's numbers were
  exactly right.

**Your question: all at once, or in parts?** Recommended: **two looks, with an early stop for DROP only.**
1. First open 2020–22, about 800 trades. If an edge of +0.30 is already ruled out there, stop: DROP.
   Then 2023-01 → 2026-10 stays unopened.
2. Otherwise open the rest at once, and decide on all 82 months.

What it gives and costs:
- **The same chances as opening everything at once,** within about a point.
- **If the rule has no edge,** it stops early 40% of the time. That keeps 46 months (about 1,000 trades)
  unopened for a later filter or another idea. A filter tested there would need about +0.32 R a trade to
  pass.
- **It costs** one more run (about 30 minutes), and you still read one report.

**Not recommended: holding back the last 12 months.**
- It lowers the chance of a clear answer by about 8 points (KEEP 76%, DROP 81%).
- The 12 months hold only about 240 trades. A filter would need about +0.61 R a trade to pass there, so
  they could show a direction but never confirm one.

**What a KEEP would mean for your trading** (section 9):
- **Trades:** about 22 a month across the 17 coins, often many on the same day. Up to 17 can be open at
  once, usually on the same side.
- **Stops are wide:** the median is 12% of the price. So each position is small for the risk you take.
- **The path is long.** On 2017–19, marked to market each day, the deepest drawdown was 25 R and the
  worst day −10.7 R. At r% of the account a trade, that path reaches your 9% limit at r ≈ 0.36%, and the
  4.5% daily limit at r ≈ 0.42%. 2020–26, with all 17 coins at once, is likely deeper; the run prints it.
- **The entry hour:** the test enters at 01:00 UTC. The 06:00 and 12:00 lines show whether a later entry
  keeps the edge; on 2017–19 both gave +0.26.

**Timeline from your yes:**
- the build and an independent checker side by side, about 3 hours;
- the freeze, then the run (minutes: look 1, then look 2 at once);
- a Final review, about 1½ hours.

About 5½ hours in all.

**Your decisions** (section 12):
- Q1: what decides (recommend: the average trade);
- Q2: the DROP bound (+0.30);
- Q3: all at once or in parts (two looks);
- Q4: the null's window (the 30 days after the entry day);
- Q5: XMR's end (its own);
- Q6: if KEEP and DROP both hold (KEEP).

---

## 1. The deciding statistic and the gate

### 1.1 What decides: D's mean R net of 20 bps, against zero (recommended)

**The candidates**, each at z = 3.0 on design (i), with B = +0.30 for m and +0.17 for the excess (the
screen's +0.163, rounded up). Cells are KEEP / DROP / too few to tell, in %; the method is in 1.3.

| Deciding statistic | screen's numbers true (m +0.29, excess +0.16) | half of them | zero |
|---|---|---|---|
| **D's mean R net of 20 bps (m)** | **84 / 0 / 15** | **16 / 21 / 63** | **0.1 / 88 / 12** |
| D's excess over the hindsight-free null | 28 / 0 / 72 | 4 / 5 / 92 | 0.1 / 32 / 68 |
| both, each at z = 3.0 | 28 / 0 / 72 | 3 / 22 / 76 | 0 / 89 / 12 |
| m at z = 3.0 and the excess above zero (the screen's form) | 84 / 0 / 15 | 16 / 21 / 63 | 0.1 / 88 / 12 |

**Why m decides:**
1. **It is what the account earns:** every signal, at 20 bps, the bar the owner fixed (z = 3.0).
2. **Drift cannot carry it.** The brief asks about 2020–26's rise. I did not compute any return over
   2020–26, since that is a price after the signals. The outcome-free answer is the side mix:
   - D's signals in 2020–26 are 54% long (4,723 of 8,692). With one position per coin, the simulated
     trades are 51% long.
   - A drift adds about the same R to a long that it takes from a short. In a made-up check
     (`drift-check.mjs`: D's bracket on a random walk with 5% daily sd), a 40% yearly rise in the price
     gave a long +0.11 R and a short −0.11 R. The average of the two did not move (+0.0145 with no rise,
     +0.0142 with it, each ± 0.006).
   - So the rise moves m by the long share minus the short share, times about 0.11 R: +0.002 R at 51%
     long, +0.008 R at 54%.
3. **The year-to-year swing is the rule's purpose, not flattery.** The signals were 72% long in 2020, 65%
   in 2021, 37% in 2022, 58% in 2023 and 2024, 45% in 2025 and 42% in 2026.
   - Riding a year-long rise and a year-long fall is what a trend rule is for.
   - A later-entry null removes exactly that part, because it keeps D's side.
4. **The excess asks a narrower question:** did the breakout's day beat a random later day on the same
   side? That removes the trend's continuation, which D is built to catch. Deciding on it, alone or with
   m at z = 3.0, would KEEP only 28% of the time even if the screen's numbers were exactly true.
5. **The screen's form costs nothing in the three worlds, and it guards little.**
   - The form is "m clears zero, and the excess is above zero."
   - Consider a world where D pays +0.29 but its day adds nothing (excess 0). The form turns KEEP there from
     84% into 49%: it drops a paying rule half the time.
   - A drift-only world cannot reach KEEP through m anyway (point 2).
   - Instead, page 1 prints the excess with a fixed reading (5.2), which tells the owner which kind of
     edge a KEEP is.

### 1.2 The SE: clusters by calendar month of entry (recommended)

**On the open years** (SCREEN-3's 331 trades; sd of R 1.597; `open-stats.mjs`):

| Clustering | Clusters | SE |
|---|---|---|
| none | 331 | 0.088 |
| entry day (SCREEN-3's) | 204 | 0.113 |
| ISO week | 96 | 0.133 |
| **calendar month of entry** | **27** | **0.152** |
| two calendar months | 14 | 0.128 |
| calendar quarter | 10 | 0.096 |
| entry day joined with overlapping trades (COMP-H's R7) | **6** | 0.114 |
| month sums, Newey-West lag 1 / lag 2 | 27 | 0.109 / 0.086 |

**What it shows:**
- **R7's clusters chain everything.** Holds of two weeks across 17 coins overlap almost without a break:
  - 6 clusters on 2017–19;
  - on 2020–26, under 200 simulated hold sets (outcome-free, 1.3), **one cluster in 199 of 200 runs.**
  - So R7's SE cannot be computed here.
- **Day clusters understate.** Trades opened on different days are still open together. Month is the
  largest of the well-populated SEs (0.152 against 0.113 by day).
- **Wider blocks have too few clusters to estimate.** Two months gives 14 and quarters give 10.
- **No sign that months leak into each other:** the Newey-West lags on monthly sums lower the SE (a
  negative autocovariance).

**Recommended (R5):** one cluster per UTC calendar month of the entry instant, with lib's `clusterSE`. That
gives G ≈ 81. The SEs by day, by ISO week and by two months are printed beside.

**Two small cautions,** both inside the stress case of 1.3:
- The SE is itself estimated from 81 clusters. So a reading of 3.0 is about as strict as 2.9 with a known
  SE: chance alone about once in 550 times, not 740.
- A run of bad months would make months correlated.

### 1.3 n and the SE for 2020–26 (outcome-free)

**n.** D's trade count depends on when each trade exits, which is an outcome. So it was simulated:
- the real 2020–26 signals, with one position per coin;
- holds drawn from SCREEN-3's 331 holds (median 13.6 days), over 2,000 seeded runs (`decide-counts.mjs`).

| Sample | n (5–95%) | months | share long |
|---|---|---|---|
| **2020-01 → 2026-10** | **1,831 (1,793–1,870)** | **81** | 51.0% |
| 2020-01 → 2025-10 | 1,572 | 69 | 52.3% |
| 2020-01 → 2022-12 (look 1) | 803 | 36 | 53.8% |

- **The bounds:** 1,111 if every trade lasted 30 days; 8,554 if every trade lasted an hour (every signal
  inside the end).
- **By entry year:** 2020 285, 2021 268, 2022 274, 2023 281, 2024 265, 2025 259, 2026 200 (entries to
  10-01). That is about 22.6 a month.
- **Trades a coin:** about 16 a year. SCREEN-3's page 1 said "about 10 a year per coin"; its own 331
  trades over 18.8 coin-years of possible entries were 17.6 a year.

**The SE,** projected from 2017–19's spread and its within-month correlation:
- SE² = σ²/n² × (n + ρ·(Σ n_g² − n)) × G/(G − 1), with n_g the trades of month g.
- σ = 1.597. ρ = 0.117 is the month ICC; resampling the 27 months, its 10–90% range is 0.064–0.153.
- The stress case multiplies σ by 1.1 and ρ by 1.5.

| Sample | SE of m | stress | SE of the excess (R8) | stress |
|---|---|---|---|---|
| **2020-01 → 2026-10** | **0.072** | 0.092 | 0.067 | 0.087 |
| 2020-01 → 2025-10 | 0.078 | 0.100 | 0.073 | 0.094 |
| 2020-01 → 2022-12 | 0.109 | 0.141 | 0.103 | 0.132 |
| 2023-01 → 2026-10 | 0.097 | 0.124 | 0.091 | 0.117 |
| 2025-11 → 2026-10 (12 months) | 0.203 | 0.261 | 0.191 | 0.245 |

**So:**
- **KEEP** needs m above +0.215 (stress +0.276).
- **DROP** needs m below +0.30 − 0.215 = +0.085 (stress +0.024).

The month clusters dominate: 2020–26 has 5.5 times the screen's trades but only 3 times its months. Each
month holds about 22.6 trades that move together.

### 1.4 B, the DROP bound: +0.30 (recommended)

DROP when m + 3.0·SE < B. The chances on design (i), statistic m, in % (KEEP / DROP / too few to tell):

| B | screen's +0.29 | half, +0.14 | zero | stress: KEEP if the screen is true · DROP if zero |
|---|---|---|---|---|
| +0.20 | 84.5 / 0.0 / 15.5 | 15.9 / 1.3 / 82.8 | 0.1 / 41.8 / 58.0 | 55.0 · 20.5 |
| +0.25 | 84.5 / 0.0 / 15.5 | 16.0 / 6.5 / 77.5 | 0.1 / 68.7 / 31.2 | 55.1 · 38.9 |
| **+0.30** | **84.4 / 0.2 / 15.3** | **16.1 / 20.6 / 63.3** | **0.1 / 88.3 / 11.6** | **55.0 · 60.3** |

**What B means at other true edges** (KEEP / DROP, %):

| True edge | +0.05 | +0.10 | +0.15 | +0.20 | +0.25 |
|---|---|---|---|---|---|
| B +0.30 | 1 / 69 | 5 / 42 | 18 / 18 | 42 / 5 | 69 / 1 |
| B +0.25 | 1 / 42 | 5 / 18 | 18 / 6 | 42 / 1 | 69 / 0 |

**Recommend +0.30.**
- **Its meaning is simple:** DROP means the screen's edge is ruled out. That is COMP-H's choice too: its
  B of +0.15 sat just above its screen's +0.12.
- **It gives the most clear answers** where the truth is small. "Too few to tell" falls from 31% to 12% at
  zero, and from 78% to 63% at half.
- **Its cost:** a true edge of +0.10 is DROPped 42% of the time (18% at B +0.25). Such an edge is about
  +27 R a year at 22.6 trades a month, about the size of 2017–19's deepest drawdown (25 R). If the owner
  would trade an edge that small, B +0.25 is the choice (Q2).

**Where KEEP and DROP both hold, KEEP** (Q6). This differs from COMP-H's "DROP wins". It needs
6·SE < 0.30, so SE < 0.05, which the projection does not reach.
- Here B sits at the screen's size, not at the smallest edge worth trading.
- So a mean that clears zero but stays below +0.30 is a paying rule that is smaller than screened.
- Page 1 then says so in numbers.

### 1.5 The chances, collected

These are design (i) and the recommended gate: m, z = 3.0, B +0.30, month clusters. Section 3 compares the
designs.

| | KEEP | DROP | too few to tell |
|---|---|---|---|
| screen's +0.29 true | 84.4% | 0.2% | 15.3% |
| half, +0.14 | 16.0% | 20.6% | 63.3% |
| zero | 0.1% | 88.3% | 11.6% |
| *stress:* screen / half / zero | 55.0 / 7.5 / 0.1 | 0.2 / 9.7 / 60.3 | 44.7 / 82.8 / 39.5 |

The method: 1,000,000 seeded normal draws per cell (`gate.mjs`, `designs.mjs`), with the projected SEs.

---

## 2. The hindsight-free null, exactly

### 2.1 The rule (R8; beside, deciding nothing)

For each decide trade, take its coin, side, entry day e (the UTC day of its 01:00 entry) and relative risk
ρ = risk ÷ entry.
- **The candidates** are the days e + 1 … e + 30. A day counts when its 01:00Z hour exists, and when its
  01:00 instant + 30 days falls at or before the coin's end.
- **Each candidate** is a hypothetical trade by D's own walk:
  - entry at that hour's open, on the same side;
  - risk = ρ × that entry, the target at 3R, a 30-day limit;
  - net of 20 bps.
  - No position rule applies: candidates never block each other or D.
- **The trade's null value** is the mean over all its candidates. Every candidate counts once, so there are
  **no random draws and no seed.** This is the exact expectation of a uniform random day in the window:
  deterministic, and reproducible by the checker trade by trade.
- **The excess** is the mean over trades of (net(20) − null value), with the SE by R5's month clusters.
- **A trade with no candidate** has no null value. It is left out of the excess and counted.

### 2.2 Why this window

**On the open years,** every window computed exhaustively (`open-stats.mjs`):

| Window (same side, 01:00 entries) | trades with a null | candidates: median, min | null mean | D's excess | SE (month) | corr. with D (month sums) |
|---|---|---|---|---|---|---|
| same month, every day (SCREEN-3's; hindsight) | 331 | 30, 22 | +0.631 | −0.344 | 0.078 | 0.69 |
| same month, from the entry day on (the diagnostic's split) | 331 | 15, 1 | +0.122 | +0.166 | 0.094 | 0.73 |
| same month, after the entry day | 325 | 14, 1 | +0.107 | +0.188 | 0.099 | 0.72 |
| **the 30 days after the entry day (recommended)** | **331** | **30, 5** | **+0.125** | **+0.163** | **0.143** | **0.67** |
| the entry day and the 29 after | 331 | 30, 6 | +0.133 | +0.154 | 0.136 | 0.67 |
| any day of 2017-09 → 2019-11 (same side) | 331 | 575, 86 | +0.070 | +0.218 | 0.151 | 1.00 |

**The reasons:**
- **The same window for every trade.** "Within the month, from the entry day" gives a trade on the 1st
  thirty days and a trade on the 31st a single day.
- **No copy of D inside its own null.** The entry day's only candidate is D's own entry (the same hour,
  side and risk). Counting it puts D into its own null: in a month-from-entry window, a late-month trade's
  null is mostly D itself.
- **30 days is D's own horizon** (its time limit), and close to the owner's "within the month".
- **The two readings agree on 2017–19:** +0.163 against the diagnostic's +0.17 (+0.166 exhaustive).
- **It stays free of hindsight:** every candidate enters after D does, so none can ride the 20 days of
  move that made the signal.

The last row is not proposed: it is not "from the entry day on" (the owner's ruling).

### 2.3 Edge cases

- **The sample's end.** Candidates must finish by the coin's end. So the trades entering in the last 30
  days before it get fewer than 30 candidates:
  - entries 2026-09-02 → 10-01, about 22 trades;
  - XMR's from 2023-12-23.
  - The very last entry day (2026-10-01; XMR 2024-01-21) has none.
  - Under look 1 the same happens before 2023-01-01, and those trades get their full windows at look 2.
- **Missing hours:** no 01:00Z hour is missing anywhere in 2020–26 (4.4), so no candidate is lost to a
  gap.
- **Shorts whose target is below zero** keep ρ. Their candidates have the same feature.
- **A candidate that is itself a signal day** is kept: the null knows nothing of signals.

**The old same-month null** (SCREEN-3's, with its hindsight) and **the coin flip** are printed for the
record, with SCREEN-3's code and seeds (R11).

---

## 3. The owner's question: all at once, or in parts?

All with statistic m, z = 3.0 and B +0.30; cells are KEEP / DROP / too few to tell, in %
(`designs.mjs`). "Stops early" is the share of runs ended by a DROP at look 1.

| | (i) all at once | (ii) last 12 months held back | **(iii) 2020–22 first, early stop for DROP only** | (iii) with 2020–21 first |
|---|---|---|---|---|
| decides on | 2020-01 → 2026-10, n ≈ 1,831 | 2020-01 → 2025-10, n ≈ 1,572 | look 1: 2020–22, n ≈ 803; then all, n ≈ 1,831 | look 1: 2020–21, n ≈ 553; then all |
| screen's +0.29 true | 84 / 0 / 15 | 76 / 0 / 24 | **84 / 0 / 16** (stops early 0.2%) | 84 / 0 / 16 (0.2%) |
| half, +0.14 | 16 / 21 / 63 | 13 / 16 / 71 | **16 / 22 / 62** (5.8%) | 16 / 21 / 63 (3.4%) |
| zero | 0.1 / 88 / 12 | 0.1 / 81 / 19 | **0.1 / 88 / 12** (40%) | 0.1 / 88 / 12 (23%) |
| stress: KEEP if the screen is true · DROP if zero | 55 · 60 | 45 · 50 | 55 · 61 (stops early 19%) | 54 · 60 (11%) |
| left unopened | nothing | 2025-11 → 2026-10: ~243 trades, SE ≈ 0.20 | after an early DROP: 2023-01 → 2026-10, ~1,000 trades, SE ≈ 0.10 | after an early DROP: 2022-01 → 2026-10 |
| a later filter needs there, to pass at z = 3.0 | — | about +0.61 R a trade (+0.41 at z = 2) | about +0.32 R a trade, if it keeps half the trades (+0.29 with all) | similar |
| cost | one run | one run, fewer trades for D | one run, or two; about 30 minutes more | the same |

**What each gives the owner:**
- **(i)** gives the best chance of a clear answer with one run, and nothing left over. Any later filter
  would wait for new months (about 22 trades a month), or for new coins (below).
- **(ii)** costs D about 8 points of clear answers in each world. Its holdout is too small to confirm
  anything: a filter would need about +0.61 R a trade on 12 months.
- **(iii)** keeps (i)'s chances within about a point (KEEP within 0.4). The early look can only DROP, so a
  false KEEP is no more likely than in (i): it removes paths, never adds them.
  - If the rule has no edge, it stops after 2020–22 in 40% of runs. That keeps 46 months unopened, about
    1,000 D trades.
  - That is enough for a later filter, or another idea, to get its own frozen test, though only a strong
    one would pass (about +0.3 R a trade).
  - If the rule does have the screen's edge, it almost never stops (0.2%).
- **The owner's "after 2 years"** (the last column) stops less often (23% at zero) but keeps more when it
  does stop (58 months).
  - On average the 2020–22 look keeps more: 18 against 13 unopened months at zero.
  - Its 36 monthly clusters give a steadier SE than 24.

**Recommend (iii) with 2020–22 first.**
- **Look 2 follows at once** after a CONTINUE, so the owner reads one report. Look 1's numbers appear in
  it as a line.
- **"Unopened" means** no outcome of any rule has been computed on those months. The outcome-free counts
  of this plan and of check 1 read every file, and they leave the months unopened in that sense.
- **A better source for a later filter's test than held-back time:** D's signals on coins outside the 17,
  2020–26 (Binance USDT pairs; a new download, the owner's yes under Iron Rule 1). They are fresh and
  plentiful, though their months move with the 17's.

---

## 4. The coins and the data

### 4.1 What the files hold, counted (`decide-counts.mjs`, `decide-detail.mjs`)

- **Files:** the 1,623 zips in `manifest-h1.tsv` (SHA-256 `aa45c3b9…4704`, as recorded). Each was held to
  its manifest line, its `.CHECKSUM`, and its entry's CRC-32 and size. Each coin's months run without a
  hole from its first month to 2026-10 (XMR to 2024-02).
- **Continuity:** my reader's 2017-08 → 2019-12 hours equal SCREEN-3's cache exactly, for 17 of 17
  coins.
- **Rows:** every row has 12 cells and digits-only times. Every row has low ≤ open, close ≤ high, prices
  > 0 and volume ≥ 0, sits in its file's month and in time order. There is no header line in any file.
- **In 2020–26:**
  - 59,873 hourly rows a coin (XMR 36,236 to its end);
  - no missing day, no off-hour stamp, no merge.
- **Not used, for the record:** over 2017–26, 8–15 rows a coin have a close time that is not open + 1 h −
  1 unit, and 3–15 have zero volume. They are kept, as in the screen.

### 4.2 XMR's end

- **Where it ends:** XMR's last hour is 2024-02-20 02:00Z, the delisting. There are no files from 2024-03.
- **Recommended (Q5): its own end,** E = 2024-02-20 03:00Z.
  - A trade's 30 days must end by it, so the last XMR entries are on 2024-01-21. Later signals are past
    the end.
  - XMR has 323 signals in the decide range; its last signal enters 2024-02-07.
  - With one end for all coins, up to 6 more XMR signals could become trades cut at delisting, an exit
    the rule does not have.
- **The null's candidates** for XMR use the same end.

### 4.3 Microsecond stamps from 2025-01

- **What the files hold:** every file from 2025-01 (16 coins × 22 months = 352 files) gives its open and
  close times in µs (16 digits). Every file before 2025-01 gives them in ms (13 digits): 1,271 files. No
  file mixes the two.
- **The rule (R2):** 13 digits are ms; 16 digits are µs, divided by 1,000, which must divide exactly.
  - The unit must match the file's period (ms before 2025-01, µs from it).
  - Anything else stops the run.
  - After the division every 2025–26 stamp falls on the hour.
- **Why by digits** rather than by date alone: the file says its own unit, and the period check catches a
  change.

### 4.4 Gaps

- **31 missing hours a coin in 2020–26** (XMR's in its range), in 15 windows. BTC and CHZ were checked
  hour by hour and are the same; the other coins have the same count and longest gap.

  | Year | Windows (start, length) |
  |---|---|
  | 2020 | 02-09 02Z +1 h; **02-19 12Z +5 h (the longest)**; 03-04 10Z +1; 04-25 02Z +2; 06-28 02Z +3; 11-30 06Z +1; 12-21 15Z +3; 12-25 02Z +1 |
  | 2021 | 02-11 04Z +1; 03-06 02Z +1; 04-20 02Z +2; 04-25 05Z +3; 08-13 02Z +4; 09-29 07Z +2 |
  | 2023 | 03-24 13Z +1 |

- **None is a 01:00Z hour.** So every signal's entry hour exists, every null candidate's too, and no entry
  shifts.
- **No missing day,** so a signal's 20 bars are always 20 calendar days.
- **D's walk passes a missing hour** as SCREEN-3's does: the next present hour is checked, and a stop
  crossed in between fills at that hour's open if the open is past the stop.

### 4.5 Listing edges and the decide sample's start

- **Every coin is listed before 2020.** BCH is the last, from 2019-11-28 10:00Z. So every coin has at least
  34 daily bars before 2020-01-01. No coin is delisted in 2020–26 except XMR.
- **The first decide signals** are the closes of 2019-12-31, entered at 2020-01-01 01:00Z.
  - Their 20 closes (12-11 → 12-30) and ATR ranges (12-12 → 12-31, prior close from 12-11) are 2019's
    bars, the screen's years.
  - Every coin's bars from its first hour feed the warm-up.
- **Every coin starts flat:** a signal entering before 2020-01-01 is not traded and blocks nothing.
  - SCREEN-3 cut its trades at 2019-12-31 (its past-the-end rule), so nothing of its run is open at the
    start either.
  - December 2019's signals are traded by neither.
- **The end (look 2):** 2026-11-01 00:00Z, so the last entries are on 2026-10-01. 2026-11 was not
  published on 2026-12-02 and is not used; the decided sample ends 2026-10-31.

### 4.6 Stops wider than a third of the price (targets below zero)

**A short's 3R target is below zero** when its risk exceeds a third of its entry. Counted on the signals
with the signal's own close in place of the entry (2·ATR ÷ close; the entry price was not read):
- **184 signals:** 183 shorts and 1 long (2021-03).
- **Mostly in crash months:**

  | Month | 2020-03 | 2020-09 | 2021-04 | 2021-05 | 2022-05 | 2024-12 | 2025-11 → 2026-10 | 10 other months |
  |---|---|---|---|---|---|---|---|---|
  | Wide-stop signals | 26 | 17 | 12 | 51 | 15 | 9 | 20 | 34 |

- **The widest:** shorts on 2021-05-24, with ETC's stop 108% of its close, ONT's 102%, ZEC's 98%. Such a
  short is stopped only if the price doubles.
- **No long has a stop at or below zero.**

**The rule is kept.** The run counts, by the real entry: the shorts whose target is below zero (n and m),
the longs whose stop is at or below zero, and the worst single trade (beside).

**The stops' size** at the signal close (2·ATR ÷ close, all 8,692 signals):
- median **11.9%**; p10 6.6%, p25 8.9%, p75 15.9%, p90 21.6%;
- by year: 2020 12.2%, 2021 16.1%, 2022 13.7%, 2023 8.8%, 2024 11.1%, 2025 12.0%, 2026 10.2%;
- the screen's median was 14.1% at the entry.

The cost of 20 bps is therefore about 0.015–0.02 R a trade.

### 4.7 The signals, counted (outcome-free; check 1 must find these)

| | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 (to 10-31) | all |
|---|---|---|---|---|---|---|---|---|
| signals (qualifying closes; entry year) | 1,279 | 1,264 | 1,204 | 1,376 | 1,321 | 1,185 | 1,063 | **8,692** |
| of them long | 923 | 821 | 447 | 794 | 766 | 530 | 442 | 4,723 |

**By coin:**

| BTC | ETH | BNB | XRP | LTC | TRX | ETC | XMR | ZEC | DASH | LINK | BCH | IOST | ALGO | BAT | ONT | CHZ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 581 | 563 | 514 | 483 | 477 | 510 | 503 | 323 | 532 | 503 | 554 | 490 | 517 | 544 | 520 | 530 | 548 |

**Other counts:**
- **Past the end:** 138 (132 with one end for all coins).
- **Look 1** (entries before 2023-01-01): 3,747 signals, 2,191 long; 101 past its end; 155 wide stops.
- **Zero:** entry hour missing; 20-bar windows spanning more than 20 days; ATR of zero.
- **They come together.** The signals fall on 1,937 days, and 71.5% of them on days when 5 or more coins
  signal. The coins signalling on one day:

  | Coins | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 |
  |---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
  | Days | 535 | 313 | 239 | 150 | 128 | 101 | 68 | 74 | 60 | 64 | 46 | 42 | 35 | 25 | 22 | 20 | 15 |

---

## 5. The lines beside (each deciding nothing)

### 5.1 The list (R10–R12; each with n, m, SE by month and "deciding nothing")

| Line | What |
|---|---|
| **look 1** | look 1's n, m, SE and its CONTINUE (R7) |
| **the hindsight-free null** | R8: the null mean, D's excess and its SE, trades without a candidate |
| **V1** | the literature's exit (SCREEN-3's V1 unchanged), with its counts of stops, 10-day exits and cuts |
| halves | the first ⌈n/2⌉ trades by entry, and the rest |
| years | 2020 … 2026, by the entry's UTC year |
| coins | the 17 apart |
| long / short | D's long trades and short trades |
| entry hours | D re-simulated whole with entry at 00:00 (no delay), 06:00 and 12:00 UTC |
| 40 bps | net(40) |
| BTC and ETH alone | D's trades on BTC and ETH, SCREEN-3's V4 |
| concentration | without the best 2 entry days; without the best 2 entry weeks (Monday-based) |
| the old nulls, for the record | SCREEN-3's same-month null (200 draws, seed 20261203) and coin flip (2,000, seed 20261202), its code unchanged |
| SE variants | by entry day, ISO week, two calendar months |
| SCREEN-3's own fields | W / L / T, win %, wins ÷ resolved against 1/4 (z), median, gross, cost R, median risk %, median hold, stops through a gap, entry hour missing, the lowest leave-one-coin-out, signals, ignored, past the end |
| counts | shorts whose target is below zero (n, m); longs whose stop ≤ 0; the worst single trade |
| the path (R12) | closed-trade drawdown; marked-to-market drawdown, worst day and worst 30 days (each 00:00Z); the longest losing run; worst exit day and week; most open at once and on one side; trades a month (mean, most); most entries on one day; the owner's arithmetic (9 ÷ drawdown, 4.5 ÷ worst day) |

**Considered and not added:**
- V2 and V3 (long only, 1:2) and SCREEN-3's 1/(k+1) table beyond D's own fields, to keep the line count
  down (V2's longs are not D's long trades: shorts no longer block);
- a whole-period same-side null, since 1.1 point 2 settles drift by arithmetic.

### 5.2 Page 1's readings (R13, fixed now, deciding nothing)

Page 1 shows the verdict with m, SE, n, G and both bounds. Then it shows:
- the hindsight-free null's excess;
- long and short, the years and the entry hours;
- V1;
- the path, in R and as the owner's arithmetic;
- the trades a month;
- look 1's line.

It adds these sentences word for word when their condition holds:

| Condition | Sentence |
|---|---|
| DROP at look 1 | "DROP on 2020–22 alone (look 1): an edge of +0.30 R a trade is ruled out there. 2023-01 → 2026-10 was not opened." |
| KEEP and R8's excess ≤ 0 | "KEEP, but the same side entered on a random later day (within 30 days) earned as much: the edge is in the side the breakout picks, not in its day." |
| KEEP and the long or the short line's m ≤ 0 | "KEEP rests on the long (short) trades alone." |
| KEEP and both the 06:00 and 12:00 lines' m ≤ 0 | "KEEP needs the 01:00 entry: a 06:00 or 12:00 entry did not keep it." |
| KEEP and either half's m ≤ 0 | "KEEP rests on one half of the years." |
| not KEEP and V1's m − 3.0·SE > 0 | "V1, the literature's exit, cleared zero beside; it decides nothing, and a test of it would need data no test has opened." |

---

## 6. The checks before the run

1. **The counts, outcome-free (`--counts`, before the freeze).**
   - **What it reads:** every file (R1), with no price after a signal (entry hours by presence only).
   - **Per coin:** files, decide-range rows, units, missing hours and days, off-hour rows and merges.
   - **D's signals:**
     - all, long and short, by year and by coin;
     - past the end;
     - entry hour missing, 20-bar windows wider than 20 days, ATR of zero;
     - stops wider than a third of the close;
     - look 1's signals, longs and past-its-end.
   - **The test:** they must equal `ref/plan-counts.json` (section 4, from `out/decide-counts.json`
     `5441f2bb…faea`). A difference is explained and approved before anything else runs.
   - **Validity:** hourly close-to-close moves over 30% in the decide range are listed (coin, hour, size)
     for the supervisor before the run.
2. **SCREEN-3 reproduced by the frozen code (`--screen`).** The program reads 2017-08 → 2019-12 with
   SCREEN-3's settings: entries from 2017-09-01, one end of 2020-01-01. It must give:
   - each coin's hours byte-equal to SCREEN-3's cache, by the cache JSON's SHA-256 against
     `cache/index.json` (`e93c56e6…6770`, copied into `ref/`);
   - D's 331 trades and V1's 305, row by row: coin, side, signal day, entry time and price, ATR, stop,
     target, exit kind, time and price, gross, net(20). They are checked against `ref/screen3-ref.json`,
     from `out/screen.json` (`fac75378…5561`) and `out/trades.csv` (`bece4d89…b5be`);
   - bit-equal, since the code, seeds and order are the same:
     - D's statistics fields, and the delay lines of D and V1;
     - the coin flip (+0.1374, p 0.0205, mirrors −0.0149);
     - the same-month null (+0.6293, excess −0.3418 ± 0.0804);
   - R8's excess on 2017–19: **+0.16284673** (this plan's value, `gate.mjs`).
3. **The independent checker (`check/`).** A second worker writes it from `rules.md` alone.
   - **Its own code:** a zip reader (node:zlib only), units, hours, days, signal, ATR, walk, positions,
     costs, month SE, verdict, R8's null and V1.
   - **On 2017–19,** it must equal `ref/screen3-ref.json` (D, V1) and R8's +0.16285.
   - **Check 1's counts.**
   - **In each look:** every D and V1 trade (exact fields, prices to 1e−9), R8's null value per trade, and
     m, SE, G and the verdict. R8 is deterministic, so it can be compared trade by trade.
   - R11's seeded nulls need not be reproduced.
4. **A placebo (`--placebo`).** D and R8 run on a seeded random walk (seed 20261210).
   - **The walk:** 17 coins over 2019-01 → 2026-10. Each hour is built from 60 one-minute steps with a
     log-sd of 1% an hour in all (about 5% a day, the coins' order of size; a listing's first hours would
     distort a measured one) and drift −σ²/2, so the price is a martingale. No gaps, costs 0, no file
     read.
   - **It passes** when D's gross mean and R8's gross excess are each within ±3.0 SE (R5) of zero.
   - **Expect a small positive mean,** well inside that band. A stop reached inside an hour fills
     exactly at the stop (SCREEN-3's convention), which spares a loss its overshoot. On a made-up walk of
     6 steps an hour this was worth about +0.015 R a trade (`drift-check.mjs`), and less with 60 steps.
   - **Why:** reproducing SCREEN-3 proves the copy is faithful. A look-ahead in the bench itself would be
     copied too, and this catches it.
   - No placebo runs on real data, since that would spend a look.

---

## 7. The freeze list and the code's home

**Home: `apps/poller/trendh/`,** plain Node 24 ES modules (`.mjs`), no build step, as COMP-H. Three
one-line repository edits keep `pnpm verify` green and the byte copies exact:
- `.prettierignore`: `apps/poller/trendh` ("TREND-H's frozen files: hashed at its freeze");
- `eslint.config.mjs` ignores: `apps/poller/trendh/**`;
- `.gitattributes`: `apps/poller/trendh/** -text`.

**The files:**

| File | What | Source, SHA-256 |
|---|---|---|
| `rules.md` | the frozen rules (section 10), the owner's answers filled in | new |
| `lib.mjs` | byte copy of SCREEN-3's library: `unzipOne`, `toHours`, `toDays`, `signal`, `atr`, `v1Trigger`, `walk`, `position`, `netR`, `runCoin`, `clusterSE`, `rng`. Its `allowed`, `START`, `END`, `ROOT`, `SCR` are not used | SCREEN-3 `code/lib.mjs`, `895f6bcf96bffd674dbce7864e38d099a6272799b6e90942b1fd4b70dd954499` |
| `read.mjs` | the reader (R1, R2): manifest, SHA-256, `.CHECKSUM`, unzip, units, row checks, the look's file gate | new |
| `trendh.mjs` | the program: D and V1 by lib's `runCoin` with each coin's own end; the statistics (SCREEN-3's `stats()` and `cell()` copied, plus R5, R8 and R12); SCREEN-3's `flipNull` and `driftNull` copied with each coin's end (R11); the verdict, the readings, the report; modes `--counts`, `--screen`, `--placebo`, `--look 1`, `--look 2` | new; copied parts from SCREEN-3 `code/screen.mjs`, `4f312f6223549b70a0b7b91ab81e3ea2b977ec8b7d1f90220d868dc38cb72c0f` |
| `tests.mjs` | `node:test` (section 8) | new |
| `ref/screen3-ref.json` | D's 331 and V1's 305 rows and the fields check 2 compares; the 17 cache hashes | `out/screen.json` `fac753782f9f4d3e7546b5e0737245ba94f2086aa49a88a7ab1ddc1983535561`; `out/trades.csv` `bece4d894dd58112805e9696f55799f53969fb6cce809b94d4e27b631ed6b5be`; `cache/index.json` `e93c56e6dab267aa7dd1005f6f91349867f39d167c9fa906ab886338cb966770` |
| `ref/plan-counts.json` | this plan's counts (check 1) | `out/decide-counts.json` `5441f2bbb79ebde6459f908a09c6f9fcefaed85d97914333f091df448886faea` |
| `check/check.mjs`, `check/tests.mjs` | the independent checker | the second worker |
| `FROZEN.sha256` | every file above | |

**`FROZEN.sha256` also names:**
- `F:\polymarket-follow-research\BINANCE\manifest-h1.tsv`:
  `aa45c3b9d40e57d0d7a69e26d132d173b090f275357869e264eddce7cb4c4704`;
- Node `v24.13.0`.

**How the freeze is held:**
- **Holding:** every zip is held to its manifest line and `.CHECKSUM`, and the manifest to its line in
  the list.
- **The tag is `trendh-freeze-1`.** The supervisor commits the list and tags the commit.
- **`--look 1` and `--look 2` refuse to run unless:**
  - HEAD carries the tag, and `apps/poller/trendh` is clean;
  - every line of the list matches;
  - the list names every file the run loads.
- **`--look 2` also refuses** unless look 1's run file exists, with its SHA-256 in the run log, and says
  CONTINUE.
- **Look 1 opens files to 2022-12 only** (873 files). A test pins the gate, and the run log lists every
  file opened.
- **The output:** `F:\polymarket-follow-research\TREND-H\look1-<stamp>\` and `look2-<stamp>\`, each with
  `run.json`, `trades.json`, `report.md` and the checker's output.

**Before the build: keep SCREEN-3's bench safe.** Its code, `out` and `cache/index.json` live only in the
scratch folder, which a reboot can clear. Check 2 needs them. The supervisor should copy them to a durable
folder now (Q7). The hashes above identify them.

---

## 8. The build: parts, order and times

**Parts and size** (about 800 new lines, plus about 350 copied):

| Part | Lines | Holds |
|---|---|---|
| `read.mjs` | ~100 | manifest, SHA-256, `.CHECKSUM`, unzip, units by digits and period, row checks, months without holes, the look gate, XMR's last hour check |
| `trendh.mjs` | ~450 (~120 copied) | the coins' series; D, V1 and the delays; R5's SE; the verdict and the looks; R8; R11 (copied); R12's path; the readings; the report; the four modes; the freeze gate |
| `tests.mjs` | ~250 | see below |
| `check/` | ~350 + ~80 | the second worker's code |

**What `tests.mjs` covers:**
- **The reader:** a made-up zip in ms and one in µs; a mixed file refused, a µs file before 2025 refused, a
  bad CRC refused, a header line refused.
- **Hours and days:** the hour floor and merge.
- **The start and the ends:**
  - a signal entering before 2020-01-01 blocks nothing;
  - XMR's own end (a trade past it is not traded);
  - look 1's end;
  - look 1's trades equal look 2's prefix.
- **R5's month SE:** a hand-computed case.
- **The verdict:** both sides of each bound with a margin, and KEEP where both hold.
- **R8:**
  - a window cut by the end, and a trade with no candidate;
  - D's own day never a candidate;
  - a hand-priced candidate.
- **R12:** the path on a made-up pair of trades, marked to market across a day.
- **The readings:** each sentence on both sides of its condition.
- **The gates:** look 2 refused without look 1's CONTINUE; look 1 never opens a 2023 file.

**Order and times (T0 = the owner's answers):**

| When | Who | What |
|---|---|---|
| T0 | supervisor | the decisions entry with the answers; SCREEN-3's bench copied to a durable folder (Q7) |
| T0 → +0:30 | TRENDH-BUILD | `rules.md` from section 10. The supervisor reads and commits it, and the checker starts from it |
| +0:30 → +3:00 | TRENDH-BUILD | the reader and tests; the program; checks 1, 2 and 4 |
| +0:30 → +2:30 | TRENDH-CHECK (in parallel) | `check/` from `rules.md`; check 3 on 2017–19 and the counts |
| +3:00 → +3:30 | supervisor | the freeze (`FROZEN.sha256`, the three ignore lines, commit, tag); `pnpm verify` green |
| +3:30 → +4:00 | supervisor | **look 1**, the checker, compare; after a CONTINUE, **look 2** at once, the checker, compare; the verdict. Not in 02:30–06:00Z or 10:25–11:15Z |
| +4:00 → +5:30 | TRENDH-FINAL (fresh) | the Final review: freeze, hashes, both programs equal, the verdict's arithmetic, a re-pricing from the raw files; the report into `docs/reviews` |

**About 5½ hours of wall time;** (i) would save about 15 minutes.
- **Runs take seconds:** SCREEN-3's whole screen ran in 0.7 s, and this plan's pass over all 1,623 zips
  took 8 s.
- **The heaviest part** is R11's same-month null: 200 draws × about 1,830 trades.
- **The heap flag is 4 GB;** the series are about 60 MB.

---

## 9. What a KEEP would and would not mean for the owner's hand trading

(Arithmetic on the results; the run's report repeats it with the decide numbers.)

**The account:**
- a Finotive two-step Challenge: 4.5% a day, 9% in all;
- the swap is zero, since the owner pays a nightly fee;
- Finotive lists these coins as USD CFDs. Their spreads were 1–15 bps by the coin rule, and the
  commission is 6 bps (decisions 2026-12-02). So a round trip costs at most about 21 bps; the test
  charges 20, with 40 beside.

**What a KEEP says:**
- Over 82 months that no test of this rule had opened, every TREND-D signal on the 17 coins earned more
  than 20 bps a round trip.
- The rule: entry at 01:00 UTC, a 2-ATR stop, a 3R target, 30 days.
- Chance alone would rarely give that margin: about once in 740 times with no edge.

**What it means in practice:**
- **How many trades:** about 22 a month, about 270 a year, about 1.3 a coin a month.
  - They come in bursts: 71.5% of signals fall on days when 5 or more coins signal.
  - In the simulated runs, the busiest day had 9 new entries on average (13 at most).
  - Every run had all 17 coins open at some moment.
  - On 2017–19, 16 positions were once open together, all on the same side.
- **How large each is:** the median stop is 11.9% of the price (2020–26 signals; 14.1% in 2017–19). At r%
  of the account a trade and a stop of s% of the price, a position's size is r ÷ s of the account. At
  0.25% and 12% that is about 2% of the account, and 17 positions are about 35%.
- **The path, on 2017–19** (331 trades, about 12 a month; `gate.mjs`):

  | | R |
  |---|---|
  | deepest drawdown, closed trades | 19.7 |
  | deepest drawdown, marked to market each 00:00Z | 25.3 |
  | worst day, marked to market (2019-02-24) | −10.7 |
  | worst 30 days, marked to market | −15.3 |
  | worst exit day / week (closed trades) | −7.1 / −12.2 |
  | longest run of losses | 13 trades |

  - At r% a trade, that path reaches the 9% limit at r ≈ 9 ÷ 25.3 = 0.36%, and the 4.5% daily limit at
    r ≈ 4.5 ÷ 10.7 = 0.42%.
  - 2020–26 has nearly twice the trades a month and all 17 coins at once, so its path is likely deeper.
  - The run prints the same lines and the same two divisions.
  - The marked path is read once a day at 00:00Z. A dip inside a day, or measured from Finotive's own
    day start, can be deeper.
- **The size of the edge:** at the screen's +0.29 R a trade, about 270 trades a year are about +78 R a
  year; at half, about +39 R. At r% a trade, that is 78 × r% or 39 × r% a year, with the path above on
  the way.

**What a KEEP does not say:**
1. **That a later entry keeps the edge.** The verdict is for 01:00 UTC entries. The 06:00 and 12:00 lines
   show a later entry (2017–19: +0.26 and +0.26, against +0.29); page 1 says so if both fail (5.2).
2. **That a chosen subset earns it.** Coins, sides, years and V1 are beside. Picking the best of them
   after the run is not tested.
3. **That Finotive's prices behave the same.** The test prices Binance's USDT spot. A USD CFD differs by
   a few bps and the USDT/USD basis, which the 20 bps and the wide stops absorb (cost about 0.015 R a
   trade).
4. **That the account survives the path.** The drawdowns in R are large, and the arithmetic above is the
   honest reading of them.
5. **That a gap is impossible.** A crash hour can open past a stop, giving a loss beyond −1R. That
   happened 0 times in 2017–19; the run counts gap stops and the worst single trade.
6. **That it continues after 2026-10.**

**Finotive's other rules against D:**
- **The 21:00–22:59 UTC rule** counts trades opened and closed in that window. D opens at 01:00, so none
  is.
- **No hold is under 2 minutes.**
- **The floating limit per symbol** (−2% on the Challenge) is one position's loss, since there is one
  position per coin. At r ≤ 0.5% it is reached only through a gap of 4R or more.

---

## 10. The rules to freeze (the build writes them into `rules.md` as R1–R14)

Notation: HOUR = 3,600,000 ms, DAY = 24 HOUR. Every instant is UTC. Numbers are IEEE doubles, computed in
the order written. "lib" is the byte copy of SCREEN-3's `lib.mjs`.

- **R1, the files.**
  - **The paths:** `F:\polymarket-follow-research\BINANCE\h1\<COIN>USDT-1h-<YYYY>-<MM>.zip` for R3's coins,
    each from its first month to 2026-10 (XMR to 2024-02): 1,623 files.
  - **The holding:**
    - each file is held to its line of `manifest-h1.tsv` (tab-separated, header `file bytes sha256`;
      SHA-256 `aa45c3b9d40e57d0d7a69e26d132d173b090f275357869e264eddce7cb4c4704`), and to its `.CHECKSUM`
      (`<sha256>  <file>`);
    - one entry named like the zip with `.csv`, deflated or stored, whose inflated bytes match its CRC-32
      and size (`lib.unzipOne`);
    - a coin's months run without a hole.
  - **The files a run opens:** every file up to its last month: `--screen` 2019-12, look 1 2022-12, look 2
    and `--counts` 2026-10. `--placebo` opens none.
- **R2, rows, units, hours and days.**
  - **Lines:** split on `\n`, trimmed, empty ones skipped; 12 cells split by `,`; cells 0 and 6 digits only
    (anything else, a header included, stops the run).
  - **Units:** a cell 0 of 13 digits is ms; one of 16 digits is µs and is divided by 1,000, which must
    divide exactly. Files before 2025-01 hold only ms, files from 2025-01 only µs; anything else stops the
    run.
  - **Used:** open time, open, high, low, close and volume (cells 0–5), each `Number(cell)`.
  - **The run stops on:** a price that is not a finite number above 0; a negative volume; low > min(open,
    close); high < max(open, close); an open time outside its file's month; open times not strictly
    increasing within a coin.
  - **Hours (`lib.toHours`):** each open time is floored to its hour. A row in the same hour as the one
    before merges into it (high max, low min, its close).
  - **Days (`lib.toDays`):** the hours opening in [d, d + DAY) give open = the first's open, high = the
    highest, low = the lowest, close = the last's close. A day with no hour has no bar.
- **R3, the coins, the start and the ends.**
  - **The coins, in this order** (it orders trades of the same instant): BTC, ETH, BNB, XRP, LTC, TRX,
    ETC, XMR, ZEC, DASH, LINK, BCH, IOST, ALGO, BAT, ONT, CHZ.
  - **The decide start** S = 2020-01-01 00:00Z. Every coin's bars from its first hour feed its signals and
    ATRs.
  - **A coin's end E:**
    - look 2: 2026-11-01 00:00Z, and XMR 2024-02-20 03:00Z (the run checks that XMR's last hour is
      2024-02-20 02:00Z);
    - look 1: 2023-01-01 00:00Z for every coin;
    - `--screen`: 2020-01-01 00:00Z for every coin, with S = 2017-09-01.
- **R4, D: SCREEN-3's line D, unchanged** (`lib.runCoin(H, D, {k: 3, longOnly: false, delay: 1},
  {start: S, end: E})`), spelled out for the checker. For each coin, the daily bars i = 20, 21, … in order:
  - **The signal:** close(i) > the highest close of bars i−20 … i−1 is long (+1); below their lowest is
    short (−1); otherwise none.
  - **The instants:** the close instant C = (day(i) + 1) × DAY; the entry instant T = C + HOUR.
  - **Which signals trade:**
    - T < S: skipped, blocks nothing; T ≥ E: not counted;
    - C < the coin's freeFrom: ignored;
    - k0 = the first hour at or after T; if there is none, or its open time ≥ E: not counted;
    - its open time + 30 DAY > E: **past the end**, not traded, blocks nothing.
  - **The trade:**
    - entry = the open of hour k0;
    - ATR = (Σ over j = i−19 … i, in that order, of (max(high_j, close_{j−1}) − min(low_j, close_{j−1})))
      ÷ 20;
    - risk = 2 × ATR; stop = entry − side × risk; target = entry + side × 3 × risk.
  - **The walk (`lib.walk`),** hour by hour from k0:
    1. a long's low ≤ stop (a short's high ≥ stop): **stop**, at the stop, or at the hour's open when that
       open is past the stop;
    2. else a long's high ≥ target (a short's low ≤ target): **target**, at the target;
    3. else when the hour's end ≥ entry time + 30 DAY: **time**, at the hour's close.

    The exit instant is the exit hour's end. With no hour left, the trade is cut at the last close.
  - **freeFrom** = the exit instant.
  - **R gross** = side × (exit − entry) / risk; **net(c)** = gross − c × (entry / risk / 10⁴).
- **R5, the statistic.**
  - **The decide trades:** R4's trades, in order of entry instant, then R3's coin order.
  - **m** = the mean of x = net(20) over them.
  - **SE** = √(G/(G − 1) × Σ_g (Σ_{i∈g} (x_i − m))²) / n (`lib.clusterSE`), where g is the UTC calendar
    month of the entry instant and G their number. It is empty when n < 2 or G < 2.
- **R6, the verdict.** z = 3.0, B = +0.30:
  - **KEEP** when m − z·SE > 0;
  - **DROP** when m + z·SE < B;
  - **TOO FEW TO TELL** otherwise. KEEP wins where both hold.
- **R7, the two looks.**
  - **Look 1:** R1–R5 with look 1's files and ends. DROP when m₁ + z·SE₁ < B: the test ends with DROP.
    Otherwise CONTINUE; look 1 never gives KEEP.
  - **Look 2,** at once after a CONTINUE: R1–R6 with look 2's files and ends. Its trades entering before
    2022-12-02 00:00Z must equal look 1's trades, row by row.
  - (If the owner chooses (i): look 2 alone, as `--decide`.)
- **R8, the hindsight-free null:** section 2.1. Candidate day d ∈ [e + 1, e + 30], instant d × DAY + HOUR,
  that hour present, instant + 30 DAY ≤ E. It is priced as
  `lib.netR(lib.position(H, D, k, side, ρ × H.o[k], {k: 3, longOnly: false, delay: 1}), 20)`.
- **R9, V1** (`spec {k: null, longOnly: false, delay: 1}`): R4's signal, positions, entry and stop, with
  no target and no time limit.
  - **The exit:** at the open of the first hour at or after X + HOUR. X is the close instant of the first
    daily bar, from the entry day's bar on, whose close is beyond the opposite extreme of the 10 closes
    before it. If that open is past the stop, the exit is a stop. Before that hour, R4's stop applies.
  - **freeFrom** = the exit instant; for an exit at that open, max(the exit instant, X + 1 ms).
  - **The end:** V1 has no past-the-end rule; a trade still open at the look's end is cut at the last
    close.
- **R10, the lines beside:** section 5.1, each with n, m, SE (R5) and "deciding nothing". The halves are
  the first ⌈n/2⌉ trades in R5's order, and the rest. The weeks are Monday 00:00Z-based. The delay lines
  re-run R4 with delay 0, 6 and 12.
- **R11, the nulls for the record** (SCREEN-3's `flipNull` and `driftNull`, its seeds and its trade order;
  the checker need not reproduce them):
  - **the coin flip:** 2,000 flips, `lib.rng(20261202)`;
  - **the same-month null:** 200 draws a trade, `lib.rng(20261203)`, from the days of the entry's calendar
    month whose 01:00Z hour exists, with instant < E and instant + 30 DAY ≤ E; SE by entry day.
- **R12, the path and the arithmetic (beside).**
  - **In exit order** (exit instant, then R5's order): the deepest fall of cumulative net(20) from its
    running peak (from 0); the longest run of net(20) < 0; the worst exit day (UTC) and ISO week by summed
    net(20).
  - **Marked to market at every 00:00Z** from S to the end:
    - closed trades count at net(20);
    - a trade open at the instant (entry < instant < exit) counts at side × (the close of the last hour
      ending at or before it − entry) / risk − 20 × (entry / risk / 10⁴);
    - from that series: the deepest fall from the running peak, the worst one-day change, the worst 30-day
      change, and the most trades open (and on one side).
  - **Counts:** trades a month (the mean and the most) and the most entries on one day.
  - **The arithmetic:** 9 ÷ (the marked-to-market drawdown) and 4.5 ÷ (minus the worst one-day change).
- **R13, page 1's readings:** section 5.2, word for word.
- **R14, the checks, the freeze and the runs.**
  - **The order:** checks 1–4 (section 6) pass; then the freeze (section 7); then look 1, the checker and
    the comparison; after a CONTINUE, look 2, the checker and the comparison; then the verdict.
  - **The times:** never in 02:30–06:00Z or 10:25–11:15Z.
  - **A crash** is fixed and the run is repeated.
  - **A disagreement** is decided by these rules: only the code that departs from them is fixed, with a
    decisions entry and a new freeze, and both programs run once more.
  - Nothing else re-runs.

---

## 11. Risks, and how each is caught

| Risk | Caught by |
|---|---|
| µs stamps misread (×1,000 off) | R2's digits-and-period rule; check 1's counts (352 µs files) |
| a reader differs from SCREEN-3's | check 2: the 2017–19 hours byte-equal to the cache, 331 + 305 rows |
| a look-ahead in the bench itself | the placebo (check 4) |
| XMR's delisting | R3's own end; tests |
| look 1 opens 2023+ | the file gate, its test, the run log's file list (873 files) |
| month clusters understate (a run of bad months) | the stress case (1.3); the two-month and ISO-week SEs beside; the Final review reads them |
| the screen's +0.29 inflated by luck | the "half" world: "too few to tell" is the likeliest answer there, said plainly on page 1 |
| a drift flattering D | 1.1 point 2: the side mix (51% long); long and short beside; R8's excess beside |
| the same-month null's hindsight | R8 replaces it as the null of record; the old one is printed for the record only |
| wide stops (targets below zero) | kept as the rule; counted (184 signals); beside |
| a stop inside an hour fills exactly at the stop (SCREEN-3's convention) | about +0.015 R a trade of optimism on a made-up walk, far below the KEEP bar (+0.215); kept as the rule, and named in the Final review's task list |
| SCREEN-3's bench lost to a reboot | Q7: copied before the build; hashes in section 7 |
| a data file changed after the freeze | every zip held to the manifest, and the manifest to `FROZEN.sha256` |
| a disagreement between the two programs | R14 |

---

## 12. Questions, each with a recommendation

1. **What decides?**
   - **Recommend:** D's mean R net of 20 bps against zero at z = 3.0, with the hindsight-free null printed
     beside and read in words on page 1 (1.1).
   - Deciding on the excess, alone or together with m, would KEEP only 28% of the time even if the
     screen's numbers are true.
   - The screen's form (m, and the excess above zero) costs nothing in the three worlds. But it halves
     KEEP in a world where D pays only through the side it picks.
2. **B, the DROP bound.**
   - **Recommend +0.30:** DROP means the screen's +0.29 is ruled out. DROP is 88% if there is no edge, and
     "too few to tell" falls to 12%.
   - Choose **+0.25** if an edge as small as +0.10 R a trade is worth keeping alive: it DROPs such an edge
     18% of the time instead of 42%, at DROP 69% if there is no edge.
3. **All at once, or in parts?**
   - **Recommend (iii):** 2020–22 first, with an early stop for DROP only, then the rest at once. It has the
     same chances as (i) within about a point, and keeps 2023–26 unopened 40% of the time if there is no
     edge.
   - Choose (i) if you prefer a single run.
   - Not (ii): its 12 months cannot confirm a filter, and it costs D 8 points.
4. **The null's window.**
   - **Recommend** the 30 days after the entry day, every day once (no draws, no seed).
   - The alternative is "within the calendar month from the entry day on", as in the diagnostic. Its
     windows run from 1 to 31 days by the date, and it counts D's own entry in its null.
5. **XMR's end.** **Recommend** its own end, 2024-02-20 03:00Z. One end for all coins could add up to 6
   XMR trades cut at delisting, an exit the rule does not have.
6. **Where KEEP and DROP both hold.** **Recommend KEEP:** a mean that clears zero at z = 3.0 is a paying
   rule, smaller than screened. COMP-H's convention was DROP. The case needs SE < 0.05, which the
   projection does not reach.
7. **For the supervisor: SCREEN-3's bench.** Copy its `code`, `out` and `cache\index.json` from the
   scratch folder to a durable folder now; check 2 needs them. **Recommend yes,** before the build.
8. **For the supervisor: two facts for the record.**
   - (a) COMP-H's overlap-joined clusters collapse to one cluster for multi-week trades across many coins,
     while month clusters fit them (1.2).
   - (b) SCREEN-3's "about 10 trades a year per coin" was about 17.6 a coin-year; 2020–26 should give
     about 16.
   - **Recommend:** record (a) in the lessons, and quote (b) from this plan wherever trades a coin are
     quoted.

---

## 13. What I read and measured (outcome-free on the decide sample)

**Documents:**
- CLAUDE.md and `docs/claude-code-rules.md`;
- decisions 2026-12-02, from "TREND-D: A CHEAP SCREEN" to the top;
- SCREEN-3's report;
- COMP-H's plan, `apps/poller/comph/rules.md` and its Final review;
- external-apis, "Binance's public data files".

**SCREEN-3's bench, read only:**
- `lib.mjs` (imported by my scripts);
- `load.mjs`, `screen.mjs`, `verify.mjs`, `diag.mjs` (read);
- `out/screen.json`, `out/trades.csv` (its header), `out/diag.out`, `out/check-drift.out`;
- `cache/*.json` and `cache/index.json` (2017–19).

**The open years** (anything; 23:06–23:21Z):
- `open-stats.mjs`: the SE under each clustering, the month ICC, the holds, and the null under six
  windows, each computed exhaustively.
- `gate.mjs`: R8's excess per trade, the ICCs and their bootstrap, the m–excess correlation, and the path
  (closed and marked to market). Then the projections and the chances.
- `extra.mjs`, `designs.mjs`, `coinyears.mjs`: no data read beyond the outputs above, and the cache index's
  first hours.
- `drift-check.mjs` (23:37Z): no data read, a made-up random walk only (1.1 point 2, check 4). Its first
  version (23:33–23:36Z) set the walk's log drift where the price drift was meant. It was corrected, and
  that output is not used.

**The decide sample, outcome-free:**
- **`decide-counts.mjs`,** 23:10:37–23:10:45Z, alone, at idle priority, `--max-old-space-size=4096`:
  - all 1,623 zips, each coin from its first month, each held to the manifest, its `.CHECKSUM`, CRC-32
    and size;
  - every row parsed, for the row checks, units, hours and daily bars;
  - counted: rows, units, stamps, missing hours and days, off-hour rows, merges, close-time oddities and
    zero-volume rows;
  - the 2017–19 hours compared with SCREEN-3's cache (17/17 equal);
  - D's signals, each recorded with only its coin, side and day, entry instant, whether its 01:00 hour
    exists, its 20-bar window's span, and 2·ATR(20) ÷ close at its own close;
  - the trade-count simulation, with holds from 2017–19 only.
- **`decide-detail.mjs`,** 23:13Z, the same way:
  - open times only (BTC, CHZ, XMR), for the missing-hour windows and XMR's last hour;
  - from the saved signal list, the wide stops by month;
  - under simulated holds, R7's clusters, the most entries on one day and the most open at once.
- **`look1.mjs`:** look 1's counts, from the saved signal list.

**Not computed or looked at on 2020–26:**
- any entry price, exit, R, win or loss;
- any price except to form each signal and its 2·ATR ÷ close at its own close;
- any return, drift or hourly move.

No price cache of the decide sample was written: `out/decide-signals.json` holds only the coin, side,
entry instant, stop share and hour flag.

**Files,** in the scratch folder `TREND-H-PLAN\`:
- **scripts:** `open-stats.mjs`, `decide-counts.mjs`, `decide-detail.mjs`, `look1.mjs`, `gate.mjs`,
  `extra.mjs`, `designs.mjs`, `coinyears.mjs`, `drift-check.mjs`;
- **outputs** (`out\`):
  - `open-stats.json` `01a9ebbe…2b27`;
  - `holds.json` `0e6dd9e9…9038`;
  - `decide-counts.json` `5441f2bb…faea`;
  - `decide-signals.json` `2fa45cc8…df7f`;
  - `decide-detail.json`;
  - `gate.json` `750f1678…4049`;
  - `designs.json` `1cc4cd86…0bce`;
  - each script's `.out`.
