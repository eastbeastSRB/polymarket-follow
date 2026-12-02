# COMP-H-PLAN — the plan of COMP-H, the lean frozen test of the owner's compression breakout (line D): the sample, the bars, the costs, the gate, the build

COMP-H-PLAN (Opus 5.5, max), 2026-12-02 18:36Z – 19:13Z (UTC; every stamp from `date -u`), for
polymarket-follow's supervisor. The frame:
- decisions 2026-12-02, from "THREE CHEAP SCREENS ON E" up to "THE BINANCE DOWNLOAD GOES AHEAD; THE
  FROZEN TEST'S TWO BESIDE LINES";
- the screens' reports, `docs/reviews/screen-1-2026-12-02.md` and `screen-2-2026-12-02.md`, and D's code
  on their bench (read only);
- the brief: a lean test of about a day, in five steps (this plan, a build of D's code, an independent
  check, one run on the decide sample, a Final review). This plan is step 1 and builds nothing.

**This is a plan: nothing is built before the owner's yes.**

**What was read.**
- **E:** anything (D's 178 trades from SCREEN-1's dump, SCREEN-2's V1 and V2 lists, SCREEN-1's cache).
- **The decide sample:** rows, gaps, signals and the overlap's prices only (section 13). No price after a
  signal, no entry price, no exit, no R, no win or loss was computed or looked at.
- **Finotive's public pages,** 2026-12-02 18:41–18:45Z.
- No agent was started; polymarket-lab was not touched. Each heavy read ran alone, at idle priority with a
  heap flag, outside the closed windows.

Evidence: scripts and outputs in the scratch folder
`C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\COMP-H-PLAN\`
(section 13); progress in the supervisor folder's `workers/COMP-H-PLAN/progress.md`.

---

## Page 1 — for the owner, in plain words

**What is tested.** D, exactly as the screens ran it:
- BTC and ETH, 1-hour bars;
- a quiet 24-hour box, among the narrowest fifth of the last 90 days;
- the first hourly close outside the box, and entry 5 minutes after that close;
- the stop at the box's other edge, the target at twice the risk, at most 48 hours.

Every signal is taken, day and night. Each trade pays 20 bps for the round trip, plus funding where the
price source has it.

**On what.** About 5½ years that no test has opened:
- Binance's BTC and ETH minutes, 2020-04 → 2023-05-19 (the files you approved);
- Hyperliquid's own prices, 2023-05-20 → 2025-05-24 (the archive we hold);
- the newest months we have whole, 2026-05-29 → 2026-09-14.

Counted without looking at any result: **about 1,015 trades** (636 + 324 + 55). E had 178.

**The answer is one of three, fixed now:**
- **KEEP:** the average trade beats its costs by more than chance would give once in 200 times.
- **DROP:** an edge of +0.15 R a trade or more is ruled out.
- **TOO FEW TO TELL:** neither of the two.

**The chance of a clear answer** (the decided bar):

| If the truth is… | KEEP | DROP | too few to tell |
|---|---|---|---|
| E's +0.12 R a trade | 46% | 2% | 52% |
| half of it, +0.06 | 9% | 23% | 68% |
| zero | 0.5% | 69% | 31% |

- E's +0.12 probably overstates the truth: compression was the one idea of three that passed, and
  narrowly. If the truth is half of it, the most likely answer is "too few to tell".
- **One cheap way to make a clear answer likely:** Binance's files back to 2017-08. That is about 58 more
  monthly files and no new code, but it needs your yes. It gives about 1,495 trades: KEEP 67% if E is
  right, DROP 88% if the true edge is zero (Q1).

**What a KEEP would mean for your own trading** (section 9):
- **It would say:** the setup, taken every time at the hourly close + 5 minutes, earned more than its
  costs over 5½ years.
- **It would not say that the edge is in your hours.** On E the profit came from night entries (+0.40 R a
  trade); entries at 07–22 UTC gave −0.02. The test prints both halves of the day.
- **It would not include the swap.** Finotive publishes no crypto swap figure. Each trade holds through
  about 1.2 daily rollovers, so at 20% a year the swap would cost about 0.035 R a trade, a third of E's
  edge. You can read it in MT5 (Q3).
- **Finotive's rules fit D:**
  - its 21:00–22:59 UTC rule counts only trades opened *and* closed in that window. None of E's 178
    were; holding through it is allowed;
  - none of E's D trades lasted under 2 minutes.
- **The drawdown is what a prop account feels.** On E, D's deepest drawdown was 13.45 R. At a risk of
  r% of the account a trade, that is 13.45 × r%, so the 9% floor is reached at r ≈ 0.67% (arithmetic
  from E).

**Timeline, from your yes:**
- the build, about 4 hours, and the independent check, about 3 hours, side by side;
- the freeze, then one run of about 20 minutes;
- a Final review of about 1½ hours.

About a day in all.

**Your decisions** (section 12):
- Q1: the 2017–19 extension (recommend yes);
- Q2: the newest months in the test (yes);
- Q3: the swap read from MT5 (please);
- Q4: keep the decided bar (yes);
- Q5: your account type, for the arithmetic.

---

## 1. The decide sample

### 1.1 Years and sources (recommended)

| Segment | Prices | Grid (the series) | Decide entries | Signals counted |
|---|---|---|---|---|
| A1 Binance | BTCUSDT, ETHUSDT spot 1m klines | 2020-01-01 → 2025-05-25, one series with A2 | 2020-04-01 → 2023-05-19 | 636 |
| A2 Hyperliquid | EARLY's `asset_ctxs` mids | (A1's series, from 2023-05-20 00:00Z) | 2023-05-20 → 2025-05-24 | 324 |
| S Hyperliquid | FRESH's `asset_ctxs` mids | 2025-05-25 → 2026-09-15, E's data as warm-up | 2026-05-29 → 2026-09-12 | 55 |
| **Total** | | | | **1,015** |

- A trade is a signal less a stop already passed at entry. On E there were none.
- **E (2025-06-30 → 2026-05-29) is not in the sample:** it chose D. E's own run is the reproduction
  check only (section 6).
- The counts are D's signals by D's own code (section 13), so the run must find the same numbers before
  any result is read.

### 1.2 S, and how (recommended: in, Q2)

- **Why in:**
  - it is the newest market and the closest to the owner's;
  - it was never used for this question;
  - it is read by the same reader as A2;
  - it adds about 6% to n.
- **Coverage, counted** (both coins alike):
  - from 2026-05-29 to 09-14 every day is whole or misses under an hour, except:
    - 05-30 (418 minutes);
    - 07-08 (no file);
    - 08-08 (691), 08-09 (1,035), 08-27 (670), 08-30 (514).
  - From 2026-09-15 a day's file covers one stretch only: 156 minutes on 09-15, and no whole day in
    October.
- **The cut:**
  - S's grid ends at 2026-09-15 00:00Z, the first partial day after 2026-09-01.
  - D's own past-the-end rule keeps only trades whose 48 h 5 min window ends before it.
  - So the last entries are on 09-12.
- **Warm-up:** S's series is E's (WAVE-H's store from 2025-05-25), then FRESH's from 2026-05-29: one
  Hyperliquid series. E's prices feed only S's trailing windows, as the pre-E days fed E's.
- **What it holds:**
  - 55 signals: 15 in June, 15 in July, 18 in August, 7 in September;
  - 3 of them have a gap over 60 minutes in their window.
- **On its own,** S says little (SE about 0.21). It is printed apart as a source.

### 1.3 Where Binance and Hyperliquid meet

**The join:** Binance's prices for instants before 2023-05-20 00:00Z, Hyperliquid's from then on, as
one series a coin.

**The price check on the overlap**, 2023-05-20 → 2023-05-31, 17,033 minutes with both:

| | BTC | ETH |
|---|---|---|
| Hyperliquid mid − Binance price, median | −3.98 bps | −4.54 bps |
| p1 / p99 | −6.25 / −1.13 | −7.77 / +0.26 |
| largest gap | 13.1 bps | 43.1 bps |
| 1-minute moves, correlation at lag 0 | 0.971 | 0.962 |
| at lag −1 / +1 minute | −0.007 / +0.017 | +0.027 / +0.036 |
| 24-hour box width, Hyperliquid ÷ Binance: median (p5–p95) | 1.004 (0.992–1.024) | 1.008 (0.970–1.034) |

**What it means:**
- The join is a near-constant step of about 4 bps: USDT against USD, plus the perpetual's basis. That
  is 0.2% of a typical 2% box.
- The box widths, which decide compression, agree within 1% at the median.
- The lag row confirms the minute alignment of section 2.1.

**The rule:**
- A signal whose box or trade window contains the join instant is skipped (R5). That is 1 signal.
- The 90-day width window straddles the join for 90 days. The widths' agreement makes that immaterial,
  and nothing else crosses it.

### 1.4 The warm-up

- **A:**
  - The grid starts at 2020-01-01; decide entries start at 2020-04-01 00:00Z.
  - So every decide trade's P20 is read over a full 90-day window (less the hours whose box is void). On
    E, the first 54 days had only 36–90 days of it.
  - V1's EMA200 on 4H bars is seeded by early February 2020, eight weeks before the first trade. On E
    the seed moved V1 by 2 trades; here it moves nothing.
  - The 19 signals before 2020-04-01 are warm-up only.
- **S:** E's data is the warm-up, so every window is full.
- **If Q1 is yes:**
  - the grid starts at Binance's first 2017-08 day, and decide entries start 90 days later;
  - 2020-01 → 03 joins the sample;
  - the counts are made again, outcome-free, before the freeze.

## 2. Making Binance's bars the same as E's

### 2.1 One price a minute: the minute's close, placed at the minute's end (recommended)

**E's price:**
- one Hyperliquid snapshot a minute;
- its slot is the instant of its stamp (SCREEN-1's H10: `ceil((stamp − grid start) / 1 min)`);
- slot s holds the price at instant s.

**Binance's stand-in:**
- The close of the kline that opens at T is the last trade before T + 1 min, so it stands for slot
  T + 1 min.
- The lag check in 1.3 confirms it: the minute moves correlate 0.96–0.97 at lag 0 and near 0 at
  ±1 minute.
- Placing the close at slot T, the obvious reading, would make every Binance slot hold the price one
  minute later than E's slots do; the correlation at that lag is about 0.02.

**One price for everything:**
- the bars (OHLC of the minute prices) and the breakout close;
- the entry row, the stop and target checks, and the time exit.

Binance's own highs and lows are not used.

**Why not the OHLC:**
1. E's +0.12 was measured on one sample a minute. The true highs and lows would widen boxes, move
   breakouts and stop more trades by wicks: a different line, never measured.
2. The Hyperliquid years have only snapshots, so the two sources would differ in kind.
3. For D's 2% stops, wicks inside a minute rarely decide anything. On E, no trade came within one
   typical minute's move of its stop without being stopped (SCREEN-1's count, 0 of 178).

**Volume (V2 only):** the kline's quote volume, in USDT, goes to slot T (its minute's start), as E's
traded notional did.

### 2.2 The maintenance gaps: no special handling (recommended)

**What there is:**
- 15 windows, the same in both pairs, of 60–354 missing minutes each, from 2020-02-09 to 2023-03-24;
- 2,325 and 2,326 minutes missing out of 1,795,680 (0.13%).

**How they are handled:** a missing minute is a missing row, as E's 133 missing minutes were, and D's
own code takes it from there:
- an hour without a row voids every 24-hour box that holds it, and the episode re-arms;
- entry is the first row in [close + 5, close + 10] minutes, or there is no trade;
- a stop crossed across a gap fills at the first row after it (worse); a target fills at the target;
- the time exit is the first row at or after 48 h within 5 minutes, else the last row before.

**Counted:**
- 8 of A1's 636 signals have such a gap inside their 48-hour window, all over 60 minutes;
- every signal has an entry row.

**Hyperliquid's own gaps are larger:**
- EARLY has 86 days missing over 60 minutes, 85 of them in 2024; the worst is 2024-08-22, with 846 of
  1,440 minutes;
- 46 of A2's 324 windows hold a gap over 5 minutes, and 19 one over 60;
- so the deciding mean without trades whose window holds a gap over 5 minutes is printed beside.

**Validity, counted:**
- Binance's 3,586,709 rows all have low ≤ open, close ≤ high and volume ≥ 0, with no duplicate,
  off-minute or out-of-month row.
- EARLY's 2,075,762 BTC and ETH rows and FRESH's 370,692 all carry a positive mid and a number in
  every cell SCREEN-1's extract checks (open interest, mark, mid, oracle, funding; `cells.mjs`).
- A mid equal to the minute before is 3.5–8.5% of Hyperliquid's minutes in 2023–25, about as on E
  (6.3–6.5%); on Binance it is 0.1–2.9%.

## 3. Costs, funding and the swap

### 3.1 Costs
- **20 bps a round trip decides, and 10 is printed beside,** as decided.
- **Finotive's published crypto costs** (finotivefunding.com, read 2026-12-02 18:42–18:45Z):
  - the symbols page's snapshot spread: BTCUSD 29.43 on 59,489 (4.9 bps), ETHUSD 1.06 on 1,667
    (6.4 bps);
  - commission 0.06% (Challenge, Instant) and 0.045% (Pro), from the page's own table code; whether
    per side or per trade is not said.
  - A round trip is therefore about 11–18 bps (Pro 9–15), so 20 bps is at that level or a little
    above it.

### 3.2 Funding
- **Binance spot has none:** A1's trades carry no funding.
- **Hyperliquid:** D's code as on E. At each hour boundary held through, the trade pays the hour's
  funding cell (`:59`, else the hour's latest) times the oracle. On E that cost 0.004 R a trade on
  average.
- **Printed beside:** funding R by source, and "no carry" (gross − 20 bps).

### 3.3 The swap
**Finotive publishes no crypto swap figure.** Searched 2026-12-02:
- the rules and symbols pages show none; the symbols page only says "Clear, upfront swap and financing
  costs";
- Finotive Markets' help says "Current swap rates are viewable in MT5 under instrument specifications".

**It matters, because of the 28-hour hold.** On E, a trade held through 1.22 rollovers on average (17:00
New York: none for 34 trades, one for 70, two for 74). In R a trade:

| Swap a year | 10% | 20% | 30% |
|---|---|---|---|
| Cost in R a trade (E's holds) | 0.018 | 0.035 | 0.053 |
| Share of E's +0.12 | 15% | 29% | 44% |

**How the plan treats it:**
- The deciding line stays as decided: 20 bps plus the venue's funding. The swap is a property of the
  owner's account, not of the setup.
- Printed beside:
  - the result net of swap at 0, 10, 20 and 30% a year, and at the owner's MT5 figures if they come
    before the freeze (Q3);
  - the break-even swap rate.
- The run's page 1 shows the swap-adjusted mean next to the verdict.
- **The model (R13):**
  - one charge for each 17:00 America/New_York instant held through, since Finotive's trading day
    starts at 17:00 New York (its home page);
  - all seven days, as crypto trades 24/7 there;
  - a triple day only if MT5 shows one.

## 4. The gate

### 4.1 The rule (as decided)
- **KEEP** when m − 2.58·SE > 0;
- **DROP** when m + 2.58·SE < +0.15;
- **TOO FEW TO TELL** otherwise. DROP wins where both hold, which this n cannot reach.

Here m is the mean R net of 20 bps over every decide trade (A1, A2 and S).

**Recommended: keep z = 2.58 and B = +0.15** (Q4).
- **z = 1.96** would raise KEEP-if-true to 70%, but a sample with no edge would then KEEP 2.5% of the
  time, against this project's 0.5% bar for every frozen test.
- **B = +0.20** would DROP a true +0.12 edge 17% of the time.

### 4.2 The SE: the overlapping trades need a little more than day clusters (recommended)

The SE of E's 178 trades (sd of R 1.267) under each clustering:

| Clustering | Clusters | SE |
|---|---|---|
| none (naive) | 178 | 0.0950 |
| entry day (SCREEN-1's) | 123 | 0.1145 |
| ISO week | 46 | 0.1094 |
| calendar month | 11 | 0.0962 |
| overlapping trades, same coin | 133 | 0.0995 |
| overlapping trades, either coin | 76 | 0.1189 |
| **entry day joined with overlapping trades, either coin** | **73** | **0.1166** |

- On E, 44–45 trades overlap an earlier open trade on the same coin, and 102 on either coin.
- Clustering by day already catches most of the dependence: BTC and ETH break out together. Linking
  overlapping lifetimes adds 2% more; wider calendar blocks add nothing.
- **Recommended (R7):** clusters are the connected groups of trades linked by the same UTC entry day or
  by overlapping [entry, exit] on either coin, with lib's formula. This contains the day clustering
  and costs about 20 lines. The day-only SE is printed beside.

### 4.3 n
- **From the counts:** 1,015 signals (A1 636, A2 324, S 55).
- **Signals a day:**
  - Binance 0.556;
  - Hyperliquid 0.440, partly through 2024's gaps, which void boxes (2024: 0.39 a day; 2021–22: 0.61);
  - S 0.52;
  - E 0.538.
- **SE** = 1.227 × 1.267 / √n, from E's spread and its cluster inflation: 0.0488 at 1,015.

### 4.4 The chances (KEEP / DROP / too few to tell, %; `out/gate.json`)

| n | SE | KEEP above | DROP below | E's +0.121 true | half, +0.060 | zero | no edge (gross 0, −0.12 net) |
|---|---|---|---|---|---|---|---|
| **1,015 (A + S)** | **0.0488** | **+0.126** | **+0.024** | **46 / 2 / 52** | **9 / 23 / 68** | **0.5 / 69 / 31** | **0 / 99.8 / 0.2** |
| 960 (A only) | 0.0502 | +0.130 | +0.020 | 43 / 2 / 55 | 8 / 21 / 70 | 0.5 / 66 / 34 | 0 / 99.7 / 0.3 |
| 1,015, sd × 1.15 (stress) | 0.0561 | +0.145 | +0.005 | 34 / 2 / 65 | 7 / 16 / 77 | 0.5 / 54 / 46 | 0 / 98.7 / 1.3 |
| ≈1,495 (Q1: + Binance 2017-11 → 2020-03) | 0.0402 | +0.104 | +0.046 | 67 / 3 / 30 | 14 / 36 / 50 | 0.5 / 88 / 12 | 0 / 100 / 0 |
| 1,015, z 1.96 (not recommended) | 0.0488 | +0.096 | +0.054 | 70 / 9 / 22 | 24 / 45 / 32 | 2.5 / 87 / 11 | 0 / 100 / 0 |

**How to read it:**
- **KEEP needs the decide mean above +0.126,** at least E's own level. Even if E's +0.12 is exactly
  right, KEEP is about a coin flip.
- **The plausible truth sits between "half" and E.** E's figure was the best of three ideas, so a
  winner's curse is likely. In that range the most likely answer is "too few to tell" unless n grows.
- **A sample with no edge after costs is caught:** DROP 69%, KEEP 0.5%.
- **Random timing** (gross zero, so net about −0.12) is DROPped almost surely.
- **The extension** (Q1) estimates about 480 more signals at the 2020–23 rate over 2017-11-15 →
  2020-03-31. The 90 days from the first file, 2017-08-17, are warm-up.

## 5. The lines beside (each deciding nothing; printed with n, m, SE and the same clusters)

| Line | What | Where | Signals counted |
|---|---|---|---|
| **V1 TREND** | D, plus the 1H stack at the breakout bar and the 4H stack at the last closed 4H bar agree with the side (SCREEN-2's, EMA 21/50/200, SMA seed) | A1, A2, S | 270 (168 + 90 + 12) |
| **V2 CANDLE** | D, plus the breakout bar's range ≥ 2× the box's mean bar and its volume ≥ 1.5× the prior 20 bars' mean (SCREEN-2's) | **A1 only:** `asset_ctxs` hold no minute volume | 312 |
| **EXIT-BACK-IN** | D, also closed when a 15-min bar wholly after entry closes back inside the box; exit at that bar's close + 5 min (R10) | all | 1,015 |
| 10 bps | the cost beside | all | 1,015 |
| halves | the first ⌈n/2⌉ trades by entry time, and the rest | all | ≈ 508 each |
| coins | BTC / ETH | all | 501 / 514 |
| long / short | | all | 543 / 472 |
| awake / night | entries 07:00–21:59 UTC / the rest | all | 678 / 337 |
| delays | entry at close + 15 and + 60 min | all | ≈ 1,015 |
| 1:3 | target at 3R | all | 1,015 |
| **sources apart** | A1 Binance / A2 Hyperliquid / S | | 636 / 324 / 55 |
| **each year apart** | by the entry's UTC year | | 2020: 137 · 2021: 224 · 2022: 225 · 2023: 159 · 2024: 143 · 2025: 72 · 2026: 55 |
| the nulls | SCREEN-1's coin flip (2,000) and drift null (200 draws a trade, same side, same month, own segment and source) | all | |
| costs and carry | gross; cost R; funding R by source; no carry; net of swap at 0/10/20/30% a year and at the owner's figures; the break-even swap | all | |
| the path | deepest drawdown in R (by exit time), longest run of losses, worst exit day and week, most trades open at once on one coin and on both | all | |
| Finotive's windows | trades opened and closed in 21:00–22:59 UTC (count, share of R); held across it (SCREEN-1's count); held under 2 minutes | all | |
| data | trades with a gap over 5 and over 60 min in their window, and m without them; trades within one typical minute's move of the stop or target | all | 57 / 30 (8 + 46 + 3; 8 + 19 + 3) |
| concentration | without the best 2 days; without the best calendar month | all | |

- SCREEN-1's own beside fields (W/L/T, win rate against 1/(k+1), median, median hold, median risk) come
  with D's stats function at no cost.
- **Considered and not recommended:**
  - a "wicks" line on Binance's highs and lows (2.1: never measured, and E shows no near misses);
  - a "morning entry" line for night signals (the +15 and +60 min delays already show how fast the edge
    fades: +0.06 and +0.04 on E).

## 6. The checks before the one run

1. **The counts, outcome-free.** The build's `--counts` mode reads the decide sample's rows and counts
   D's signals. They must equal this plan's (`ref/plan-counts.json`, section 13):
   - A: 960 (Binance 636 / Hyperliquid 324; BTC 470 / ETH 490; long 511 / short 449);
   - skipped: 19 before 2020-04-01, 1 past the end, 1 across the join;
   - V1 258; V2 312; awake 638;
   - S: 55 (BTC 31 / ETH 24; long 32 / short 23).

   A difference is explained and approved before anything else runs. It is the cheapest catch for a
   reader that is off by a minute or a day.
2. **D reproduces E exactly.** The frozen program reads WAVE-H's store and must give:
   - SCREEN-1's 178 trades, row by row: coin, side, entry slot and price, stop, target, outcome, exit
     slot and price, R20;
   - every statistics field SCREEN-2's regression compared, the +15 and +60 min lines, and the skips
     (3 before E, 1 past the end);
   - its E arrays (BTC and ETH mid, oracle and funding) bit-equal to SCREEN-1's cache;
   - V1's 40 and V2's 94 trades equal to SCREEN-2's lists.

   The references are copied into the repository (`ref/e-ref.json`), since the scratch can be cleared.
3. **The independent checker equals it.**
   - **Independence:** a second worker writes `check/check.mjs` from `rules.md` alone. It has its own
     Binance and `asset_ctxs` readers, bars, boxes, quantile, simulator, funding and statistics; it
     shares only the repository's lz4 decoder.
   - **On E, it must equal:**
     - D's 178 trades and V1 and V2 against the references;
     - EXIT-BACK-IN's E trades, the +15 and +60 min lines and 1:3 against the build;
     - the counts of check 1.
   - **In the run, it must equal every trade** of D, V1, V2 and EXIT-BACK-IN (prices to 1e−9), and m,
     SE and the verdict.
4. **A placebo (recommended; about 30 lines and a minute).**
   - **What:** D on a seeded random walk: 5 years × 2 coins of minutes, at E's per-minute volatility,
     with no gaps and costs 0.
   - **Pass:** the gross mean is within ±2.58 SE of zero.
   - **Why:** reproducing E only proves the copy is faithful. A look-ahead in the bench itself would be
     copied too, and this catches it.
   - The coin-flip and drift nulls are printed beside. No placebo is run on real data, since that would
     spend a look.
5. **Validity, before the run.** Minute jumps over 10% on the decide series are listed (SCREEN-1's
   check found none on E). Any jump is shown to the supervisor before the run.

## 7. The freeze list and the code's home

**Home: `apps/poller/comph/`**, plain Node 24 ES modules (`.mjs`), no build step, beside the other frozen
tests' folders. Three one-line repository edits keep `pnpm verify` green and the byte copies exact:
- `.prettierignore`: `apps/poller/comph` ("COMP-H's frozen files: hashed at its freeze");
- `eslint.config.mjs` ignores: `apps/poller/comph/**`;
- `.gitattributes`: `apps/poller/comph/** -text`.

**The files:**

| File | What | Source, SHA-256 |
|---|---|---|
| `rules.md` | the frozen rules (section 10), answers to Q1–Q3 filled in | new |
| `lib.mjs` | byte copy of SCREEN-1's library (bars, quantile, `simulate`, `priceTrade`, `seClustered`, `rng`) | SCREEN-1 `code/lib.mjs`, `681986c07fd498cc24213f223c3d38125660b4a6fc4b30f4cefc5089f3e1dceb` |
| `lib2.mjs` | byte copy of SCREEN-2's (stacks, candle, volume bars) | SCREEN-2 `code/lib2.mjs`, `043af80ec1e3bf7767f98de6115df0aa4503d08247e61ed52334e19a25a2cc71` |
| `read.mjs` | the two readers (R1, R2) | new |
| `comph.mjs` | the program: segments, D (SCREEN-1's `compression()` and `make()` copied, the grid constants as parameters), V1, V2, EXIT-BACK-IN, the statistics (SCREEN-1's `stats()` copied, plus R7, the swap, the path and the windows), the verdict, the report; modes `--e`, `--counts`, `--placebo`, `--decide` | new; D's parts from SCREEN-1 `code/screens.mjs` `eeafa4357a77de2f5f9b21aea5d18f88fd229c8f5d92b42952eb88bcad2def51` |
| `tests.mjs` | `node:test` (section 8) | new |
| `ref/e-ref.json` | SCREEN-1's 178 rows and D's fields; SCREEN-2's V1 and V2 rows | `out/screens.json` `5d9ad7e56f28c7f4270b95185d0bed9f8a7d71a1ac5a686f0478755348a788b8`; `out/screen2.json` `0eef39ea33dab3a560e58613fe4b939cd6c788e5fc09333a15c84e17498db93e` |
| `ref/plan-counts.json` | this plan's counts (check 1) | section 13 |
| `check/check.mjs`, `check/tests.mjs` | the independent checker | the second worker |
| `FROZEN.sha256` | every file above, sha256sum form | |

**`FROZEN.sha256` also names:**
- the decoder the program imports, `apps/poller/dist/polish/lz4.js`
  (`8291fcb8e1643959914ffce776e13d8e0272e23528797856bcced6f02125524f` at 2026-12-02 18:59Z; checked at
  load);
- Node `v24.13.0`;
- the data manifests:
  - Binance `manifest.tsv`: `e4ae9f8994871a25ca50343d616e1d5524b90e3f49d4bb035dfa17d6ad15b0db` (82
    files; new after Q1);
  - EARLY: `e2b1f213f2c78becfcf5021c5f0595cb6c340857fa266f4e1e2e3d6587c102d4`;
  - FRESH: `6ed21b8ddef2eb4cd47e1574c3f47faa20955bab4372612c0bfcf47e8ebb7aed`;
  - WAVE-H: `5e4bd9e9fcdd5e5a70c7387c74c480263a2227b949447da5179185c36b082b0b`.

**How the freeze is held:**
- Every data file is held to its manifest line, and every manifest to its line in `FROZEN.sha256`.
- **The tag is `comph-freeze-1`.** The supervisor commits the list and tags the commit.
- `--decide` refuses to run unless:
  - HEAD carries the tag;
  - `apps/poller/comph` is clean;
  - every line of the list matches.
- The run writes to `F:\polymarket-follow-research\COMP-H\`: the run's JSON, every trade, the report and
  the checker's output.

## 8. The build: parts, size, order and times

**Parts and size** (about 1,250 new lines, plus 368 copied):

| Part | Lines | Holds |
|---|---|---|
| `read.mjs` | ~150 | Binance: manifest, SHA-256, one entry, CRC-32, minute and month checks, R1's slots. `asset_ctxs`: manifest, header, H10, latest stamp |
| `comph.mjs` | ~500 | segments, series, D, V1, V2, EXIT-BACK-IN, statistics, verdict, report, the four modes, the freeze gate |
| `tests.mjs` | ~250 | a made-up zip (the slot T + 1 min, a gap, a bad CRC refused); a made-up `asset_ctxs` day (H10, two rows a minute); the join skip; EXIT-BACK-IN (a back-in exit, a stop before its fill, the bar that holds the entry ignored, a short, no back-in); clusters (a chain across days merges); swap nights across a DST change; the verdict both sides of each bound with a margin; the counts check |
| `check/` | ~400 + ~100 | the second worker's code |

**Order and times (T0 = the owner's answers):**

| When | Who | What |
|---|---|---|
| T0 | supervisor | decisions entry with the answers. If Q1 is yes: the download (about 10 minutes) and the manifest |
| T0 → +0:30 | COMPH-BUILD | `rules.md` from section 10. The supervisor reads and commits it; the checker starts from it |
| +0:30 → +4:00 | COMPH-BUILD | readers and tests; the program; checks 1, 2, 4 and 5 |
| +0:30 → +3:30 | COMPH-CHECK (in parallel) | `check/` from `rules.md`; check 3 on E and the counts |
| +4:00 → +4:30 | supervisor | build against checker on E's beside lines; the freeze (`FROZEN.sha256`, three ignore lines, commit, tag); `pnpm verify` green |
| +4:30 → +5:00 | supervisor | **the run:** `--decide`, then the checker; compare; the verdict. Not in 02:30–06:00Z or 10:25–11:15Z |
| +5:00 → +6:30 | COMPH-FINAL (fresh) | the Final review: freeze, hashes, both runs equal, the verdict's arithmetic; the report into `docs/reviews` |

About 6½ hours of wall time.
- The heavy reads take minutes: this plan's pass over all three sources took 2 min 25 s.
- The run's nulls are 200 draws a trade over about 1,000 trades, a minute or two.
- The heap flag is 8 GB: the series are about 250 MB.

## 9. What a KEEP would and would not mean for the owner's hand trading

(Arithmetic on the results; the run's report repeats it with the decide numbers.)

**What a KEEP says:**
- Over about 5½ years of BTC and ETH that no test had opened, the mechanical rule earned more than 20
  bps a round trip (plus funding where it applied).
- The rule is: every signal, day and night, entry 5 minutes after the hourly close, the stop at the box's
  far edge, the target at 2R, out after 48 hours.
- Chance alone would rarely give the margin: once in 200 times with no edge.

**What it does not say:**
1. **That the edge is in your hours.**
   - On E, entries at 07–22 UTC gave −0.02 R a trade (120 trades) and night entries +0.40 (58).
   - The decide sample has about 678 day and 337 night trades, so it can tell whether this repeats: E's
     gap of 0.42 R would stand about four SEs clear (SE of the difference ≈ 0.10).
   - If the night carries the edge again, a trader who takes only daytime signals gets little of it,
     even under a KEEP.
   - Taking the night signals means acting within minutes of a night hourly close. The +15 and +60 min
     lines show the decay: +0.06 and +0.04 on E.
2. **That it pays after your swap.** See 3.3; the swap lines and the break-even rate show it.
3. **That a hand-picked subset earns it.** The test is of every signal, unfiltered. V1 and V2 show
   whether the guides' filters pick better ones; on E they did not.
4. **That Finotive's prices behave the same.**
   - The test prices on Binance spot and Hyperliquid's perpetual.
   - A CFD feed differs by some bps, which the 20 bps covers at Finotive's published spread and
     commission (3.1).
5. **That it is large.**
   - +0.12 R a trade at about 190 trades a year on two coins is about +23 R a year before swap.
   - At r% of the account a trade, that is about 23 × r% a year, with E's deepest drawdown of 13.45 R
     on the way.

**Finotive's rules, as its public page states them** (finotivefunding.com/rules, raw page, 2026-12-02
18:42Z), against D:

| Rule | What the page says | D on E (178 trades) | In the run |
|---|---|---|---|
| **21:00–22:59 UTC** ("liquidity abuse") | "Under 20% of your profit may come from trades opened and closed 21:00 to 22:59 UTC"; "Trading the Asian session itself is fine" | 0 opened and closed inside it. 146 held across it, which the rule allows | both counts and their share of R |
| **Under 2 minutes** ("high frequency trading") | "Under 20% of your profit may come from trades held less than 2 minutes" (checked from 10 closed trades) | 0 (median hold 28 h) | the count |
| **News** | no news rule on the public page | cannot be tested | if your dashboard has one, D's entries sometimes fall in news windows |
| **Floating drawdown** | per symbol, the combined floating profit "may drop to −2% of the initial account balance" (Challenge), −1.5% (Instant), no further | up to 3 trades open on one coin at once | the most open per coin |
| **Daily and max drawdown** | 4.5% a day; 9% floor (Two Step, as shown) | deepest drawdown 13.45 R; longest losing run 8; worst exit day −3.32 R; worst week −5.17 R | the path lines over 5½ years, likely deeper than E's |

**The brief's reading needs a correction:** its 21:00–22:59 rule is "no holds across". The page counts
only trades opened and closed in the window. The supervisor should correct the record (Q6).

**The arithmetic for one account:**
- With r% risk a trade, E's deepest drawdown costs 13.45 × r% of the account, so the 9% floor is reached
  at r ≈ 0.67%.
- E's worst day reaches the 4.5% daily limit at r ≈ 1.36%.
- Three trades open on one coin reach the −2% floating limit at r ≈ 0.67%.

The decide sample's longer path will move these numbers; the run prints them.

## 10. The rules to freeze (the build writes them into `rules.md` as R1–R14)

- **R1, Binance's minute price.**
  - The files: `<SYMBOL>-1m-<YYYY>-<MM>.zip`, one entry named like the zip with `.csv`, no header, 12
    columns, open time in ms on the minute. Each file is held to `BINANCE\manifest.tsv` (bytes, SHA-256)
    and to its entry's CRC-32 and size.
  - The kline opening at T gives its close to slot T + 1 min, and its quote volume (column 8) to slot T.
  - A missing kline leaves both slots empty. A row breaking low ≤ open, close ≤ high, a duplicate, an
    off-minute or an out-of-month row stops the run (none exist).
- **R2, Hyperliquid's minute price.** `asset_ctxs` day files with the pinned 12-column header, each held to
  its store's manifest line. Rows of `BTC` and `ETH` only, read as SCREEN-1's extract did:
  - a row whose `open_interest`, `mark_px`, `mid_px`, `oracle_px` or `funding` is empty or not a number
    is dropped (counted: none in EARLY's or FRESH's BTC and ETH rows; none on E);
  - the slot is `ceil((stamp − grid start) / 1 min)`, and the latest stamp in a slot wins;
  - `mid_px` ≤ 0 leaves the slot without a price but keeps its funding and oracle (counted: none);
  - funding and `oracle_px` come from the same row.
- **R3, the segments:**
  - **E** (the reproduction only): 2025-05-25 → 2026-05-29, WAVE-H's store.
  - **A:**
    - the grid runs 2020-01-01 → 2025-05-25 (2017-08's first day if Q1 is yes);
    - prices are Binance's before 2023-05-20 00:00Z and EARLY's from it;
    - decide entries start at 2020-04-01 00:00Z (90 days after the grid's start if Q1).
  - **S:**
    - the grid runs 2025-05-25 → 2026-09-15;
    - prices are WAVE-H's store before 2026-05-29 00:00Z and FRESH's from it;
    - decide entries start at 2026-05-29 00:00Z.
- **R4, D: SCREEN-1's COMPRESSION D, unchanged** (`compression(coin, 5, {tf: 1, k: 2})` and `make()`),
  with the segment's grid start, grid end and decide start in place of `GRID0`, `E_END` and `E_START`.
  Spelled out for the checker:
  - **The box:**
    - 1H bars are the OHLC of the minute prices in each UTC hour; an hour with no row is empty;
    - the box at bar t is bars t−23..t, all non-empty;
    - width = (highest high − lowest low) ÷ the close of bar t;
    - P20 is the type-7 0.2-quantile of the valid widths of bars t−2160..t−1, when there are at least
      720.
  - **The signal:**
    - compressed means width ≤ P20; an empty width or P20 is not compressed;
    - the scan starts at bar 24, armed, and a bar not compressed re-arms;
    - a compressed bar t, while armed, whose next bar closes above the box's high (long) or below its
      low (short), is a signal and disarms.
  - **The trade:**
    - entry at the first row in slots [(t+2)·60 + 5, (t+2)·60 + 10];
    - the stop at the box's far edge; the target is entry + 2 × (entry − stop), signed; skipped if the
      stop is already passed at entry;
    - a limit of 2,880 slots.
  - **The exit** (`lib.simulate`): each later row, up to the first row at or after the limit within 5
    slots, is checked:
    - first the stop, filled at the stop, or at the row's own price when that row follows an empty
      slot;
    - then the target, filled at the target;
    - then the time exit at that row's price;
    - with no row in those 5 slots, the time exit is at the last row before.
- **R5, the decide trades.**
  - Entry is at or after the segment's decide start.
  - Entry + 2,885 slots falls before the grid's end.
  - In A, a signal is skipped when 2023-05-20 00:00Z falls between its box's first slot and
    entry + 2,885 slots.
- **R6, costs.** `lib.priceTrade`:
  - net at cost c = gross − (c ÷ 10⁴) × entry ÷ risk − fundR;
  - c = 20 decides; 10 is beside;
  - fundR is side × rate × oracle, summed over each hour boundary in (entry, exit] and divided by risk.
    The rate is the latest funding in the 60 slots before the boundary; the oracle is at the boundary,
    else the latest of the 59 slots before it;
  - there is no funding where none exists (Binance).
- **R7, the statistic.**
  - m is the mean of R net 20 over all decide trades.
  - SE = √(G/(G−1) · Σ_g (Σ_{i∈g}(x_i − m))²) / n.
  - The clusters g are the connected components of the graph that links two trades with the same UTC
    entry day, or with overlapping [entry slot, exit slot] (either coin).
- **R8, the verdict:** as 4.1; z = 2.58, B = +0.15.
- **R9, V1 and V2:** SCREEN-2's checks, unchanged.
  - Stacks (EMA 21/50/200, SMA seed) are built on the segment's continuous 1H and 4H closes.
  - V1: `st1[t+1] = side` and `st4[floor(sig/240) − 1] = side`, where sig = (t+2)·60.
  - V2: `candleRange(t+1, 24)` and `candleVolume(v1, t+1, 1.5)`, with v1 the hourly sums of R1's quote
    volumes. A1 only.
- **R10, EXIT-BACK-IN:** decisions 2026-12-02, read as follows.
  - 15-min bars of the minute prices, UTC-aligned. The first bar counted starts after the entry's slot;
    a bar's close is its last row, and an empty bar is passed over.
  - The trigger: a long's bar closing ≤ the box's high, or a short's closing ≥ the box's low.
  - The exit fills at the first row at or after bar end + 5 slots (bar end = the bar's first slot + 15),
    at that row's price.
  - Rows are checked in time: stop, then target, then a due back-in exit, then time.
  - Funding runs to the exit; costs are as D's.
- **R11, the lines beside:** section 5's, each with n, m, SE (R7) and "deciding nothing".
- **R12, the nulls:** SCREEN-1's code and seed names (`COMPRESSION|D`), so E's nulls reproduce.
  - The drift null draws within the trade's own month and its own segment and source (A1, A2 or S),
    inside the decide range less the limit.
  - The checker need not reproduce the nulls.
- **R13, the swap model:** section 3.3. One charge per 17:00 America/New_York instant in (entry, exit],
  at rate ÷ 365 × entry ÷ risk in R, or by the owner's MT5 fields.
- **R14, the order and the one run:**
  - checks 1–5 pass, then the freeze, then the run of both programs, then the comparison, then the
    verdict;
  - a crash is fixed and the run is repeated;
  - a disagreement is decided by `rules.md` (which code departs from it): only that code is fixed, with a
    decisions entry, and both run once more;
  - nothing else re-runs.

## 11. Risks, and how each is caught

| Risk | Caught by |
|---|---|
| A Binance minute off by one (the obvious reading is) | R1's rule; the lag check (1.3); check 1's counts |
| A reader differs from the screens' | check 2 (bit-equal E arrays, 178 rows); check 1 |
| Hyperliquid's 2024 gaps (86 days > 60 min missing) | D's gap rules, as on E; the counts (46 of 324 windows); the "without gaps" line |
| The join's 4 bps step | R5 skips the 1 straddling signal; widths agree within 1% |
| Stale or bad mids | counted: no bad mid; staleness like E's; jumps over 10% listed before the run (check 5) |
| A look-ahead in the bench's own code | the placebo (check 4) |
| The swap unknown | the swap lines, the break-even rate, Q3 |
| E's +0.12 inflated by choice among ideas | the "half" world in the gate; the plan says "too few to tell" is the likeliest answer there; Q1 |
| Overlapping trades understate the SE | R7's clusters, day-only SE beside |
| A disagreement between the two codes in the run | R14 |
| A scratch reference cleared by a reboot | `ref/e-ref.json` in the repository |
| A data file changed after the freeze | manifests held in `FROZEN.sha256` |

## 12. Questions, each with a recommendation

1. **Extend Binance's files back to 2017-08 (the owner's yes, Iron Rule 1)?**
   - About 58 more monthly zips of the same two pairs, the same format, checked the same way. The
     listing is confirmed first.
   - n rises from about 1,015 to 1,495. A clear answer becomes likely: KEEP 67% if E is right (from 46%),
     DROP 88% if the true edge is zero (from 69%), and a clear answer 50% of the time under "half" (from
     32%).
   - **Recommend: yes.** It is the one cheap lever, about 10 minutes of download and no new code.
   - The older market (2017–19) is printed year by year, so a KEEP that rests only on it would show.
2. **Include S, 2026-05-29 → 2026-09-14, in the decide sample?** **Recommend: yes.** It is the newest
   whole data, never used for this question, read by the same reader; 55 trades.
3. **Read the swap in MT5 before the freeze?**
   - The fields are BTCUSD's and ETHUSD's swap long, swap short, swap type, and the triple-swap day
     (Market Watch → the symbol → Specification).
   - **Recommend: yes.** At a plausible 20% a year the swap takes about a third of E's edge. It stays
     beside; the deciding line is as decided.
4. **Keep z = 2.58 and B = +0.15?** **Recommend: yes,** for the reasons in 4.1.
5. **Which Finotive account do you trade:** Challenge, Instant or Pro? It sets the commission (0.06% or
   0.045%) and the floating limit (−2% or −1.5%) in section 9's arithmetic. It changes no verdict.
   **Recommend:** tell the supervisor.
6. **For the supervisor:** correct the record of Finotive's 21:00–22:59 UTC rule wherever it reads "no
   holds across". The page says "trades opened and closed" in the window, under 20% of profit.
   **Recommend: yes,** with a dated note citing the page and its time.

## 13. What I read and measured (outcome-free on the decide sample)

**E** (anything):
- `e-stats.mjs`: the SE under each clustering; overlaps; holds; rollovers; the swap in R; the
  21:00–22:59 count.
- `e-path.mjs`: the path.
- Both read SCREEN-1's `out/screens.json`.

**The decide sample.** `series.mjs` ran 18:50:27–18:52:52Z, alone, at idle priority, `--max-old-space-size=6144`:
- **Binance:** all 82 zips, each held to `manifest.tsv` and its CRC-32. All rows were parsed (open time,
  open, high, low, close, quote volume) for the counts and the series.
- **EARLY:** 736 `asset_ctxs` files, each held to the manifest. The BTC and ETH rows: time, mid, and
  whether funding and oracle were present.
- **FRESH:** the 170 `asset_ctxs` files (2026-05-29 → 11-15), the same way.
- **S's warm-up:** SCREEN-1's E cache (held to its index).
- **`cells.mjs`** (19:10–19:11Z, the same way): EARLY's and FRESH's BTC and ETH rows again, for one
  question only: whether any cell SCREEN-1's extract checks is empty or not a number, or any mid ≤ 0.
  None is.

**From the series:**
- rows, missing minutes, gaps over 5 minutes, coverage by day, staleness by year;
- the overlap comparison (1.3) and the lag check (`lag.mjs`).

**`signals.mjs` (18:54Z, and again at 18:58Z to add S's cut):**
- First, the same signal code on E reproduces SCREEN-2's funnel: 179 breakouts; V1 71 / 41 / 43; V2
  102 / 94 / 129, all equal.
- Then D's signals on A and S. Each is recorded with only:
  - its nominal entry time, coin, side and source;
  - its V1 and V2 flags;
  - whether an entry row exists in [+5, +10] minutes;
  - the longest run of empty slots in its 48-hour window (row presence).
- No entry price, exit, R, win or loss was computed. No price after a signal was printed or compared;
  the overlap's level comparison is the only price comparison.

**The counts, `ref/plan-counts.json`'s content:**

| | A1 Binance | A2 Hyperliquid | A total | S |
|---|---|---|---|---|
| signals | 636 | 324 | 960 | 55 |
| BTC / ETH | 316 / 320 | 154 / 170 | 470 / 490 | 31 / 24 |
| long / short | | | 511 / 449 | 32 / 23 |
| awake 07–22 UTC | | | 638 | 40 |
| V1 | 168 | 90 | 258 | 12 |
| V2 | 312 | — | 312 | — |
| range ≥ 2× alone | 324 | 177 | 501 | |
| window gap > 5 / > 60 min | 8 / 8 | 46 / 19 | 54 / 27 | 3 / 3 |
| skipped | | | before 2020-04-01: 19; past the end: 1; across the join: 1 | |
| first / last entry | | | 2020-04-01 14:05Z / 2025-05-18 06:05Z | June → September (entries by 2026-09-12) |

**By year (A):** 2020 137, 2021 224, 2022 225, 2023 159, 2024 143, 2025 72.

**Files:** in the scratch folder `COMP-H-PLAN\`:
- scripts: `e-stats.mjs`, `e-path.mjs`, `series.mjs`, `signals.mjs`, `lag.mjs`, `cells.mjs`,
  `gate.mjs`, `web-around.cjs`, `web-symbols.cjs`;
- outputs: `out\e-stats.json`, `out\series.json`, `out\signals.json`, `out\cells.json`, `out\gate.json`,
  `out\hashes.txt`, `out\series.log`;
- Finotive's pages: `web\` and `web-facts.md`.

The minute caches of the decide sample's prices were deleted after the counts, so nothing outside the
frozen run can price a trade on it.

---

## 14. Addendum, 2026-12-02 19:26–19:32Z: the owner's answers, Binance from 2017-08, the recount

Written after the owner's rulings (decisions 2026-12-02, "COMP-H's PLAN APPROVED", commit `58febd6`) and
the supervisor's integrity check of the new files. It is outcome-free, as before. Where it differs from
sections 1–13 it supersedes them; nothing above is edited.

### 14.1 The manifest
- `F:\polymarket-follow-research\BINANCE\manifest.tsv`: 141 lines, that is 140 zips, BTCUSDT and
  ETHUSDT, 2017-08 → 2023-05.
- SHA-256 `94e0934fe23e1f845d004f36bcb09d811fef04a91f24ee46ca3cb606db03311c`.
- It replaces `e4ae9f89…b0db` in section 7. R1's count becomes 140 files, 70 a pair.
- Every zip was held to it and to its CRC-32 again here (`series2.mjs`, 19:28–19:29Z).

### 14.2 The reader rule for off-minute open times (R1, amended)

**What the files hold**, counted in both pairs:
- **Two stretches where every open time sits off the minute:**
  - 2017-12-04 06:00:20 → 2017-12-18 10:00:20: BTC +20,799 ms, ETH +20,810 ms, 20,401 rows each;
  - 2018-02-09 09:59:14 → 2018-02-10 05:59:14, right after the February 2018 outage: +14,789 and
    +14,800 ms, 1,201 rows each.
- **One minute with two klines once floored:** 2017-12-04 06:00, in each pair. It holds an on-minute row
  and an off-minute row with 0 trades and 0 volume.
- **Nothing else:** no out-of-month, duplicate, bad-OHLC or negative-volume row in the 140 files.
- The first kline of both pairs opens 2017-08-17 04:00Z.

**The rule:**
- An open time off the minute is floored to its minute. The kline then gives its close to slot
  floor + 1 min and its quote volume to slot floor, exactly as an on-minute kline does.
- **Two klines in one minute:** the on-minute one is kept, and the dropped one is counted.
- Two on-minute klines in one minute (a duplicate), or two off-minute ones, stop the run. None exist.

**Why:**
- Each off-minute row is one real minute of trading. Flooring keeps exactly one kline a minute and leaves
  no hole.
- Inside a stretch, every slot's price is 15–21 s later than its instant. That holds for the signal's
  close and for the entry alike, so the entry still comes 5 minutes after the close it acts on. Nothing
  looks ahead, and a 21-second shift is immaterial to 1-hour bars.
- The one collision drops a row with no trade.

**Considered and not recommended:** placing each close at the first slot at or after its own close time,
H10's way. It avoids this collision, but it makes others at the stretches' ends and leaves a one-minute
hole at a start.

### 14.3 The gaps of 2017–19
**Counted from the first kline (2017-08-17 04:00Z) to 2023-05-31,** each pair misses:

| Year | 2017 | 2018 | 2019 | 2020–23 | In all (BTC / ETH) |
|---|---|---|---|---|---|
| Minutes missing | 497 | 3,976 | 1,764 | 2,325 / 2,326 | 8,562 / 8,563 |

**Against the supervisor's 63,683:** that figure counts from 2017-08-01 in both pairs, so it includes the
16 days before Binance's first kline.

**The long gaps:** 27 over 60 minutes a pair, 12 of them in 2017–19. The longest is the 2,011-minute
outage from 2018-02-08 00:28Z. D's gap rules handle them as in 2.2.

### 14.4 The recount, outcome-free
`signals2.mjs`, 19:29–19:30Z: the E check came out equal again, then D's signals on segment A were
counted. The grid runs from 2017-08-17 00:00Z, and decide entries start at 2017-11-15 00:00Z, 90 days
later (R3, amended). Otherwise R3–R5 are unchanged.

**Consistency:** the entries from 2020-04-01 give 960 again (636 + 324), as in section 13.

| | 2017–19 | 2020 onward, A | A total | S | **Pooled** |
|---|---|---|---|---|---|
| signals | 429 | 985 | 1,414 | 55 | **1,469** |
| Binance / Hyperliquid | 429 / 0 | 661 / 324 | 1,090 / 324 | 0 / 55 | |
| BTC / ETH | 230 / 199 | 488 / 497 | 718 / 696 | 31 / 24 | 749 / 720 |
| long / short | 210 / 219 | 525 / 460 | 735 / 679 | 32 / 23 | 767 / 702 |
| awake, 07–22 UTC entries | 279 | 649 | 928 | 40 | 968 |
| V1 | 119 | 266 (176 + 90) | 385 | 12 | 397 |
| V2 (Binance only) | 209 | 326 | 535 | — | 535 |
| window gap > 5 / > 60 min | 14 / 14 | 55 / 27 | 69 / 41 | 3 / 3 | 72 / 44 |

**By year:**

| | 2017 | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|---|---|---|---|---|
| Binance | 10 (from 11-15) | 214 | 205 | 162 | 224 | 225 | 50 (to 05-19) | | | |
| Hyperliquid | | | | | | | 109 | 143 | 72 | 55 (S) |

**Skipped:** 41 before 2017-11-15, 1 past the end, 1 across the join.

**The first signal** enters 2017-11-18 17:05Z. Late 2017 gave few signals: 10 in 47 days.

**Check 1's counts** (`ref/plan-counts.json`) become this table.

### 14.5 The gate at the new n
SE = 1.555 / √n, as in section 4. The cells are KEEP / DROP / too few to tell, in %.

| n | SE | KEEP above | DROP below | E's +0.121 true | half, +0.060 | zero | no edge (gross 0) |
|---|---|---|---|---|---|---|---|
| **1,469 (pooled)** | **0.0406** | **+0.105** | **+0.045** | **66 / 3 / 31** | **14 / 35 / 51** | **0.5 / 87 / 13** | **0 / 100 / 0** |
| 1,469, sd × 1.15 (stress) | 0.0467 | +0.120 | +0.030 | 50 / 3 / 47 | 10 / 25 / 65 | 0.5 / 74 / 26 | 0 / 99.9 / 0.1 |
| 1,469, day clusters only | 0.0399 | +0.103 | +0.047 | 68 / 3 / 29 | 14 / 37 / 49 | 0.5 / 88 / 11 | 0 / 100 / 0 |
| 1,015 (the plan before Q1) | 0.0488 | +0.126 | +0.024 | 46 / 2 / 52 | 9 / 23 / 68 | 0.5 / 69 / 31 | 0 / 99.8 / 0.2 |

**Reading:**
- A clear answer is now likely if E is right: 69%.
- It is likely too if there is no edge: 87%.
- Under "half", a clear answer comes about half the time: 49%.
- The estimate of about 1,495 was close.

### 14.6 The owner's question: the 2020-onward and 2017–19 lines
These are fixed by decisions `58febd6`. They are printed on page 1 beside the verdict, and they decide
nothing.

| Line | Trades | n | SE | Its own m − 2.58·SE > 0 needs m above | That chance if E's +0.12 is true |
|---|---|---|---|---|---|
| **2020 onward** | every decide trade entering from 2020-01-01 (A and S) | 1,040 | 0.048 | +0.124 | 47% |
| **2017–19** | entries 2017-11-15 → 2019-12-31 | 429 | 0.075 | +0.194 | 17% |

- Each line is printed with n, m, SE (R7's clusters) and its own year lines.
- The 2020-onward line alone is as large as the plan's whole sample was before Q1.
- **"2017–19 carries a KEEP"** (the owner's words), read now: the pooled verdict is KEEP but the
  2020-onward line alone does not clear zero, that is its m − 2.58·SE ≤ 0. Then page 1 says, in words,
  that the KEEP rests on 2017–19 and that from 2020 on alone the result is not clear. It still decides
  nothing.

### 14.7 The swap is zero for the owner
- The owner pays a nightly fee and is not charged for positions held overnight; MT5's BTCUSD and ETHUSD
  specification shows no swap rows (decisions `58febd6`).
- So the deciding line, 20 bps plus the venue's funding and no swap, is the owner's own account's line.
  At 0.03% a deal, in and out, plus the 4.9–6.4 bps spread, a round trip is about 11–13 bps. 20 bps is
  conservative.
- Section 3.3's lines at 10, 20 and 30% a year stay beside as reference, deciding nothing. Page 1 of the
  run says that the owner's swap is zero.
- Section 9's swap caveat (point 2) no longer applies to the owner's account.
- **The owner's account:** a two-step Challenge. Section 9's limits are therefore −2% floating a symbol,
  4.5% a day and 9% in all.

### 14.8 What changes for the build
- **R1:** 140 files, and the off-minute rule above.
- **R3:** A's grid from 2017-08-17 00:00Z, decide entries from 2017-11-15 00:00Z. S is unchanged.
- **Section 7:** the new manifest hash.
- **Section 5's year lines:** 2017 … 2026.
- **The beside lines:** the two lines of 14.6.
- **Check 1:** the counts of 14.4.
- **Evidence** (scratch `COMP-H-PLAN\`):
  - scripts: `series2.mjs`, `signals2.mjs`;
  - outputs: `out\series2.json`, `out\signals2.json`, `out\gate-1469.json`.
- The rebuilt price caches were deleted after the counts.
