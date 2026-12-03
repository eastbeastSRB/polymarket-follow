# TREND-H — the frozen rules (R1–R14)

Written 2026-12-03 by TRENDH-BUILD from the plan, `docs/reviews/trend-h-plan-2026-12-02.md` (commit
`62639cd`), its sections 1–12, and from decisions 2026-12-02 ("TREND-H's PLAN APPROVED" and the entries
below it, down to "TREND-D: A CHEAP SCREEN"). Where the plan and these rules differ, these rules are what is
frozen. The owner's answers: Q1, D's mean R net of 20 bps decides, against zero; Q2, B = +0.30; Q3, two
looks, 2020–22 first with an early stop for DROP only. The supervisor's rulings: Q4, the null's window is
the 30 days after the entry day; Q5, XMR ends at its own delisting; Q6, KEEP where KEEP and DROP both hold.

TREND-H tests D, TREND-D exactly as SCREEN-3 ran it (its line D), on Binance's hourly klines of 17 coins,
2020-01-01 → 2026-10-31, which no test of this rule has opened. It decides KEEP, DROP or TOO FEW TO TELL
(R6, R7). Everything else is printed beside and decides nothing.

Notation. HOUR = 3,600,000 ms, DAY = 24 HOUR, LIMIT = 30 DAY. Every instant is UTC, in ms since
1970-01-01 00:00Z; day number d is the day [d × DAY, (d + 1) × DAY). ⌊x⌋ is the floor. Numbers are IEEE
doubles; a formula is computed in the order written, left to right. "lib" is `lib.mjs`, a byte copy of
SCREEN-3's library (SHA-256 `895f6bcf96bffd674dbce7864e38d099a6272799b6e90942b1fd4b70dd954499`); where a rule
names a lib function, the rule also spells out what it does.

## R1. The files

- **The manifest:** `F:\polymarket-follow-research\BINANCE\manifest-h1.tsv`, SHA-256
  `aa45c3b9d40e57d0d7a69e26d132d173b090f275357869e264eddce7cb4c4704`. Lines split on `\n`, a final `\r`
  removed, empty lines skipped. The first line is exactly `file⇥bytes⇥sha256` (tab-separated); each other
  line is `<file>⇥<bytes>⇥<sha256>`, with `<file>` = `<COIN>USDT-1h-<YYYY>-<MM>.zip` and COIN one of R3's
  17. Anything else stops the run. It lists 1,623 files.
- **The files a run opens:** of each coin, its listed months from its first to the run's last month (R3's
  table): `--screen` 2019-12 (261 files), look 1 2022-12 (873), look 2 and `--counts` 2026-10 (1,623).
  `--placebo` opens none. No other data file is opened.
- **Each coin's opened months run without a hole** from its first month to the run's last month, or to
  2024-02 for XMR when the run's last month is later. Otherwise the run stops.
- **Each opened file** `F:\polymarket-follow-research\BINANCE\h1\<file>` is held to:
  - its manifest line: its byte count and SHA-256;
  - its `<file>.CHECKSUM`, which, trimmed and split on white space, is exactly its SHA-256 and its name;
  - its zip: the central directory lists exactly one entry, named `<file>` with `.zip` replaced by `.csv`,
    stored (method 0) or deflated (method 8), whose inflated bytes have the entry's size and CRC-32
    (`lib.unzipOne`). The bytes are read as UTF-8 text.

  Any failure stops the run.

## R2. Rows, units, hours and days

- **Lines:** the text split on `\n`, each line trimmed, empty ones skipped. A line has exactly 12 cells,
  split by `,`, and cells 0 and 6 are digits only (`^[0-9]+$`). Anything else, a header line included,
  stops the run.
- **Units:** a cell 0 of 13 digits is the open time t in ms. A cell 0 of 16 digits is in µs:
  Number(cell 0) mod 1,000 must be 0, and t = Number(cell 0) / 1,000. Any other length stops the run. A
  file of a month before 2025-01 must hold only 13-digit stamps, a file of 2025-01 or later only 16-digit
  stamps; otherwise the run stops.
- **Used:** t, and open, high, low, close and volume = Number(cell 1 … cell 5).
- **The run stops on:** a price (open, high, low, close) that is not a finite number > 0; a volume that is
  not ≥ 0 (NaN included); low > min(open, close); high < max(open, close); t outside its file's month
  [the month's first instant, the next month's first instant); t not greater than the t of the row before
  it in the same file. A coin's files are read in month order, so its rows are in time order.
- **Hours (`lib.toHours`),** over a coin's rows in order. A row's hour is h = t − (t mod HOUR).
  - h equal to the last hour's: the row merges into it (high = the larger, low = the smaller, close = the
    row's close; the open stays).
  - Otherwise a new hour with the row's open, high, low and close.

  An hour's open time is h; it ends at h + HOUR.
- **Days (`lib.toDays`):** the hours with open time in day d form day d's bar: open = the first hour's
  open, high = the highest high, low = the lowest low, close = the last hour's close. A day with no hour
  has no bar. Bars are indexed i = 0, 1, … in day order; day(i) is bar i's day number.

## R3. The coins, the start and the ends

- **The coins, in this order,** which orders trades of the same instant: BTC, ETH, BNB, XRP, LTC, TRX, ETC,
  XMR, ZEC, DASH, LINK, BCH, IOST, ALGO, BAT, ONT, CHZ.
- **Every coin's bars from its first hour** feed its signals and ATRs.
- **The runs' starts S and ends E** (E is a coin's end):

  | Run | S | E | Files to |
  |---|---|---|---|
  | look 1 | 2020-01-01 00:00Z | 2023-01-01 00:00Z, every coin | 2022-12 |
  | look 2 | 2020-01-01 00:00Z | 2026-11-01 00:00Z; XMR 2024-02-20 03:00Z | 2026-10 |
  | `--counts` | as look 2 | as look 2 | 2026-10 |
  | `--screen` | 2017-09-01 00:00Z | 2020-01-01 00:00Z, every coin | 2019-12 |

- Look 2 and `--counts` stop unless XMR's last hour opens at 2024-02-20 02:00Z.
- **Every coin starts flat at S:** a signal entering before S is not traded and blocks nothing.

## R4. D, SCREEN-3's line D, unchanged

`lib.runCoin(H, D, {k: 3, longOnly: false, delay: 1}, {start: S, end: E})` on each coin. Written out with
an entry delay of δ hours (D's δ is 1; R10's entry-hour lines use 0, 6 and 12):

For each coin, freeFrom = −∞, then the bars i = 20, 21, … in order:
1. **The signal:** hi = the highest and lo = the lowest close of bars i−20 … i−1. close(i) > hi is long
   (side +1); close(i) < lo is short (−1); otherwise there is none.
2. **The instants:** C = (day(i) + 1) × DAY, the close; T = C + δ × HOUR, the entry instant.
3. **Which signals trade,** checked in this order:
   - T < S: skipped (counted as before the start); it blocks nothing.
   - T ≥ E: skipped, not counted.
   - Otherwise it is a **counted signal**.
   - C < freeFrom: **ignored** (a position is open).
   - k0 = the first hour with open time ≥ T. None, or its open time ≥ E: skipped.
   - t0 = hour k0's open time. t0 + LIMIT > E: **past the end**, not traded; freeFrom is unchanged.
   - t0 ≠ T is counted as **entry hour missing**; the trade is still made at k0.
4. **The trade:**
   - entry = open(k0);
   - ATR = (Σ over j = i−19, …, i, in that order, of (max(high_j, close_{j−1}) − min(low_j, close_{j−1})))
     / 20, with high, low and close of bars;
   - risk = 2 × ATR; stop = entry − side × risk; target = entry + side × 3 × risk.
5. **The walk (`lib.walk`),** hour by hour, k = k0, k0 + 1, …:
   1. a long's low(k) ≤ stop, or a short's high(k) ≥ stop: **stop**. It fills at open(k) when the open is
      past the stop (a long's open < stop, a short's open > stop: a **gap stop**), otherwise at the stop.
   2. else a long's high(k) ≥ target, or a short's low(k) ≤ target: **target**, at the target.
   3. else open time(k) + HOUR ≥ t0 + LIMIT: **time**, at close(k).

   The exit instant is open time(k) + HOUR. With no hour left: **cut**, at the last hour's close, the exit
   instant that hour's open time + HOUR.
6. freeFrom = the exit instant.
7. **R gross** = side × (exit price − entry) / risk; cost1 = entry / risk / 10⁴; **net(c)** = gross − c ×
   cost1. net(20) decides; net(40) is beside.

The signal day of a trade is day(i).

## R5. The statistic

- **The decide trades:** R4's trades of all 17 coins, ordered by t0, then by R3's coin order (**R5's
  order**).
- x_i = net(20)_i; n their number; **m** = (Σ x_i, summed in R5's order) / n.
- **SE** (`lib.clusterSE`): g(i) is the UTC calendar month of t0 (`YYYY-MM`). For each month g with a
  trade, s_g = Σ over its trades, in R5's order, of (x_i − m). G is the number of such months. SE = √((G /
  (G − 1)) × Σ_g s_g²) / n, the squares summed in the order of each month's first trade. It is empty when
  G < 2.
- Every line beside (R10) uses the same m and SE on its own trades, with its own months, unless it says
  otherwise.

## R6. The verdict (look 2)

z = 3.0, B = +0.30:
- **KEEP** when m − 3.0 × SE > 0;
- **DROP** when m + 3.0 × SE < 0.30;
- **TOO FEW TO TELL** otherwise, and when the SE is empty. **Where KEEP and DROP both hold, KEEP.**

## R7. The two looks

- **Look 1:** R1–R5 with look 1's files, S and ends. When m + 3.0 × SE < 0.30, the decision is **DROP**:
  the test ends with DROP, and 2023-01 → 2026-10 is not opened. Otherwise (an empty SE too) it is
  **CONTINUE**. Look 1 never gives KEEP.
- **Look 2,** at once after a CONTINUE: R1–R6 with look 2's files and ends. The verdict is decided on all
  of 2020-01 → 2026-10.
  - Its D trades with t0 < 2022-12-02 00:00Z must equal look 1's D trades, row by row, in every field of
    R14's trade row but R8's two (look 1 cuts R8's windows at its own end). Otherwise look 2 stops with no
    verdict.

## R8. The hindsight-free null (beside, deciding nothing)

For each D trade (its coin, side, t0, entry and risk):
- e = ⌊t0 / DAY⌋, the entry day; ρ = risk / entry.
- **The candidates:** for d = e + 1, e + 2, …, e + 30, in order, T_d = d × DAY + HOUR. Day d is a
  candidate when an hour opens exactly at T_d and T_d + LIMIT ≤ E, the coin's end.
- **A candidate at hour k** is R4's trade and walk with entry = open(k), the trade's side, risk = ρ ×
  open(k), the target at 3R and the 30-day limit, valued at net(20):
  `lib.netR(lib.position(H, D, k, side, ρ × open(k), {k: 3, longOnly: false, delay: 1}), 20)`.
  No position rule applies: candidates never block one another or D.
- **The trade's null value** = (Σ of its candidates' net(20), in d order) / their number. A trade with no
  candidate has none; it is left out of the excess and counted.
- **The excess:** y_i = net(20)_i − null_i over the trades with a null value, in R5's order; its mean and
  its SE by R5 (months of those trades). Printed with the mean null value and the trades without a
  candidate.

## R9. V1, the literature's exit (beside)

`lib.runCoin` with `{k: null, longOnly: false, delay: 1}`: R4's signal, its steps 2–3 without the
past-the-end rule, its entry, ATR, risk and stop; no target and no time limit. The exit:
- **X:** e0 = the first bar with day ≥ ⌊t0 / DAY⌋. For e = max(e0, 10), e0 + 1, … in order, hi10 and lo10
  are the highest and lowest close of bars e−10 … e−1. X = (day(e) + 1) × DAY at the first e where a
  long's close(e) < lo10, or a short's close(e) > hi10. No such bar: no X.
- **The walk,** hour by hour from k0:
  0. when X exists and open time(k) ≥ X + δ × HOUR: exit at open(k); it is a **stop** when the open is at
     or past the stop (a long's open ≤ stop, a short's open ≥ stop), otherwise an **exit**. The exit
     instant is open time(k), the hour's start.
  1. else R4's step 5.1 (the stop, with the same fill and exit instant).

  With no hour left: **cut**, as R4.
- freeFrom = the exit instant; after an exit at an open (step 0), max(the exit instant, X + 1).
- R gross and net(c) as R4. V1 has no past-the-end rule: a trade still open at the run's last hour is cut
  at its close.
- Counted: its stops, its exits ("10-day exits") and its cuts.

## R10. The lines beside (each with n, m and SE by R5, and "deciding nothing")

1. **Look 1** (in look 2's report): look 1's n, m, SE, G, m + 3.0 × SE and its CONTINUE.
2. **The hindsight-free null** (R8).
3. **V1** (R9), with its stops, 10-day exits and cuts.
4. **Halves:** the first ⌈n / 2⌉ D trades in R5's order, and the rest.
5. **Years:** by t0's UTC year.
6. **Coins:** each of the 17 apart.
7. **Long and short:** D's long trades, and its short trades.
8. **Entry hours:** D re-simulated whole (R4) with δ = 0, 6 and 12.
9. **40 bps:** net(40) of D's trades.
10. **BTC and ETH alone:** D's trades on BTC and ETH.
11. **Concentration:** D's trades without the 2 entry days (⌊t0 / DAY⌋), and without the 2 Monday-based
    entry weeks (⌊(⌊t0 / DAY⌋ + 3) / 7⌋), of largest summed net(20) (sums in R5's order; on a tie, the
    one whose first trade comes first).
12. **The old nulls** (R11).
13. **SE variants of D's m:** clusters by entry day (⌊t0 / DAY⌋), by Monday-based entry week, and by two
    calendar months of entry (January–February, March–April, …, November–December of each year: ⌊(12 ×
    year + month − 1) / 2⌋, month 1–12), each with its G.
14. **SCREEN-3's own fields** (its `stats()`, copied) for D and V1: W / L / T (targets, stops, times; V1:
    stops, exits, cuts), win share (D: targets ÷ n; V1: the share with net(20) > 0), wins ÷ (wins +
    stops) against 1/4 with its z (D), median net(20), mean gross, mean cost at 20 bps (20 × cost1),
    median risk % (100 × risk / entry), median hold in days ((exit instant − t0) / DAY), gap stops, entry
    hour missing, the lowest leave-one-coin-out mean, counted signals, ignored, past the end; its SEs by
    entry day.
15. **Counts:** D's shorts whose target < 0 (n, m); D's longs whose stop ≤ 0 (n); the worst single trade
    (the lowest net(20): coin, t0, exit kind, net(20)).
16. **The path** (R12).

## R11. The old nulls, for the record (the checker need not reproduce them)

SCREEN-3's `flipNull` and `driftNull`, their code and seeds, on D's trades in R5's order:
- **The coin flip:** F_i = net(20) of the trade's mirror: R4's trade at the same hour k0, risk and spec,
  on the other side (`lib.position(H, D, k0, −side, risk, spec)`). Then 2,000 flips with
  `lib.rng(20261202)`: in each, for each trade in order, a draw u < 0.5 takes x_i, otherwise F_i; the
  flip's mean. Printed: the mean of the flip means, p = the share of flip means ≥ m − 10⁻¹², and the mean
  of the F_i.
- **The same-month null:** `lib.rng(20261203)`. For each trade in order: its candidates are the days d
  of t0's UTC calendar month, in order, whose T_d = d × DAY + HOUR is an hour's exact open time, with T_d
  < E and T_d + LIMIT ≤ E. With none, the trade is counted and skipped. Otherwise 200 draws, each k =
  the candidates' entry ⌊u × their number⌋ (u a draw), summing net(20) of `lib.position(H, D, k, side,
  (risk / entry) × open(k), spec)`; the null = the sum / 200; the excess = net(20) − the null. Printed:
  the mean null, the mean excess and its SE clustered by entry day (⌊t0 / DAY⌋), the trades without a
  candidate.

## R12. The path and the arithmetic (beside), on D's trades

- **In exit order** (exit instant, then R5's order): the cumulative net(20) from 0 and its running peak
  (from 0); the **deepest fall** of the cumulative from its peak; the **longest run** of consecutive
  trades with net(20) < 0; the **worst exit day** (UTC day of the exit instant) and **exit week**
  (Monday-based) by summed net(20), summed in R5's order: the lowest sum.
- **Marked to market** at each instant t = S, S + DAY, S + 2 DAY, …, up to and including the latest E:
  - v(t) = the sum over the trades, in R5's order, of: net(20) for a trade with exit instant ≤ t; side ×
    (c − entry) / risk − 20 × cost1 for a trade with t0 < t < exit instant, where c is the close of the
    coin's last hour with open time < t (the last hour ending at or before t); nothing otherwise;
  - from that series: the deepest fall from the running peak (from 0); the worst one-day change, min(0,
    the lowest v(t) − v(t − DAY)); the worst 30-day change, min(0, the lowest v(t) − v(t − 30 DAY)); the
    most trades open at one instant (t0 < t < exit instant), and the most open on one side.
- **Counts:** trades a month, n / G (R5's G) and the most in one month; the most entries on one UTC day.
- **The arithmetic:** 9 ÷ (the marked deepest fall) and 4.5 ÷ (minus the worst one-day change): the risk
  per trade, in % of the account, at which that path reaches Finotive's 9% and 4.5% limits.

## R13. Page 1's readings (fixed now, deciding nothing)

Page 1 shows the decision (look 1: DROP or CONTINUE; look 2: the verdict) with m, SE, n, G, m − 3.0 × SE
and m + 3.0 × SE. Then: R8's excess; long and short; the years; the entry hours; V1; the path in R and
the arithmetic; the trades a month; look 1's line (look 2). It adds each sentence whose condition holds,
word for word:

| Condition | Sentence |
|---|---|
| look 1 is DROP | "DROP on 2020–22 alone (look 1): an edge of +0.30 R a trade is ruled out there. 2023-01 → 2026-10 was not opened." |
| KEEP, and R8's excess ≤ 0 | "KEEP, but the same side entered on a random later day (within 30 days) earned as much: the edge is in the side the breakout picks, not in its day." |
| KEEP, and the short line's m ≤ 0 | "KEEP rests on the long trades alone." |
| KEEP, and the long line's m ≤ 0 | "KEEP rests on the short trades alone." |
| KEEP, and both the 06:00 and the 12:00 line's m ≤ 0 | "KEEP needs the 01:00 entry: a 06:00 or 12:00 entry did not keep it." |
| KEEP, and either half's m ≤ 0 | "KEEP rests on one half of the years." |
| not KEEP, and V1's m − 3.0 × SE > 0 | "V1, the literature's exit, cleared zero beside; it decides nothing, and a test of it would need data no test has opened." |

## R14. The checks, the freeze and the runs

`node --max-old-space-size=4096 apps/poller/trendh/trendh.mjs --counts | --screen | --placebo | --jumps |
--look 1 | --look 2`. Every mode refuses a heap limit below 4 GB and runs at low priority. Outputs go under
`F:\polymarket-follow-research\TREND-H\`.

- **Check 1, the counts** (`--counts`, before the freeze; outcome-free). It reads every file with look 2's
  S and ends. No entry price, exit or R is computed; an entry hour is checked for presence only.
  - **Per coin:** files; rows with t ≥ S; rows with 16-digit stamps; missing hours (hours in [S, E) with
    no row); missing days (days d with d × DAY in [S, E) and no hour); off-hour rows (t mod HOUR ≠ 0)
    with t ≥ S; merged hours (all years). **Overall:** files with 13-digit and with 16-digit stamps.
  - **Continuity:** each coin's hours with open time < 2020-01-01 00:00Z, serialized as check 2 says, equal
    SCREEN-3's cache.
  - **D's counted signals** (R4 with δ = 1: T in [S, E), whatever the positions): all, long, short; by T's
    UTC year, all and long; by coin; past the end (T + LIMIT > E); entry hour missing (no hour opens at
    T); 20-bar windows wider than 20 days (day(i) − day(i − 20) ≠ 20); ATR = 0; wide stops (2 × ATR /
    close(i) > 1/3), shorts and longs apart; look 1's (T < 2023-01-01 00:00Z): all, long, past its end
    (T + LIMIT > 2023-01-01 00:00Z) and wide stops.
  - They must equal `ref/plan-counts.json`; a difference is explained and approved before anything else
    runs.
- **Check 2, SCREEN-3 reproduced** (`--screen`): it reads 2017-08 → 2019-12 with `--screen`'s S and E and
  must give, against `ref/screen3-ref.json`:
  - each coin's hours, serialized as `JSON.stringify({coin, t, o, h, l, c})` (the coin's name and lib's
    arrays of open times, opens, highs, lows and closes), with the SHA-256 of SCREEN-3's cache index;
  - D's 331 and V1's 305 trades, row by row (R14's trade row), exactly;
  - bit-equal: D's `stats()` fields and counts; the entry-hour lines (δ 0, 6, 12) of D and V1 as
    SCREEN-3's `cell()` gives them (n, mean, SE by entry day); the coin flip (+0.1374, p 0.0205, mirrors
    −0.0149) and the same-month null (+0.6293, excess −0.3418 ± 0.0804);
  - R8's excess on 2017–19, +0.1628467343598999 (the plan's `gate.json`).
- **Check 3, the checker** (`check/`, written from these rules alone): on 2017–19, D and V1 against
  `ref/screen3-ref.json` and R8's excess; check 1's counts; in each look, every D and V1 trade (fields
  exact, prices to 1e−9), R8's null value per trade, and m, SE, G and the decision.
- **Check 4, the placebo** (`--placebo`): D and R8 on a seeded random walk; no file is read.
  - **The walk:** the 17 coins, in R3's order, from one stream `lib.rng(20261210)`. Each coin starts at
    100 and has every hour from 2019-01-01 00:00Z to 2026-10-31 23:00Z. Each hour: open = the price p;
    then 60 steps, each p = p × exp(σ × z − σ² / 2), with σ = 0.01 / √60 and z = √(−2 × ln(1 − u₁)) ×
    cos(2π × u₂) from two draws u₁, u₂ in that order; high = the largest and low = the smallest of the
    open and the 60 prices; close = the last price.
  - S = 2020-01-01 00:00Z and E = 2026-11-01 00:00Z for every coin; costs 0 (net(0) = gross).
  - **It passes** when D's mean gross R, and R8's excess computed on gross R, are each within ±3.0 × SE
    (R5) of zero.
  - **Its control:** D with δ = −23 (entry at the signal day's own 01:00, 23 hours before the close that
    makes the signal: a deliberate look-ahead) must fall outside ±3.0 × SE.
- **Check 5, the jumps** (`--jumps`; only the supervisor runs it, after the freeze and before look 1; it
  refuses unless frozen, as the looks do): it reads look 2's files and lists, for each coin, every hour k
  with open time in [S, E) whose close moved more than 30% from the close of the hour before it in the
  coin's hours (|close(k) / close(k − 1) − 1| > 0.30), giving only the coin, hour k's open time and the
  size close(k) / close(k − 1) − 1. It decides nothing; the supervisor reads it before look 1.
- **The trade row** (`trades.json`, and the rows check 2 compares): coin, side, signal day (`YYYY-MM-DD`),
  t0, entry, ATR, stop, target (null for V1), exit kind, exit instant, exit price, gross, net(20); D's rows
  add R8's null value (null when none) and the number of its candidates.
- **The freeze:** `FROZEN.sha256` in this folder lists `<sha256>  <path>` for every file of this folder
  and its subfolders but itself, and for `manifest-h1.tsv` (paths from the repository root, or absolute),
  and a line `node v24.13.0`. The supervisor commits it and tags the commit `trendh-freeze-1`.
- **`--look 1` and `--look 2` refuse to run unless:** HEAD carries the tag; this folder is clean (git
  status, untracked files included); every line of the list matches; the list names every file it must;
  this is node v24.13.0; and the time is outside 02:30–06:00Z and 10:25–11:15Z.
  - **`--look 2` also refuses** unless the run log's last look-1 line names a run made at HEAD's commit,
    whose `run.json` and `trades.json` exist with the SHA-256s the line records, and whose decision is
    CONTINUE.
- **The output:** `look1-<stamp>\` and `look2-<stamp>\` (stamp: the ISO instant with `:` and `.` as `-`),
  each with `run.json` (every number above, the commit, the node version, and every file opened, in
  order), `trades.json` (D's, V1's and the entry-hour lines' trade rows) and `report.md` (page 1, then the
  lines beside). The checker adds its own output there. Each look appends one line to `runs.log`: JSON
  with the look, the instant, the folder, the commit, the decision and the SHA-256s of `run.json` and
  `trades.json`.
- **The order:** checks 1–4 pass; then the freeze; then check 5; then look 1, the checker and the
  comparison; after a CONTINUE, look 2, the checker and the comparison; then the verdict. Never in
  02:30–06:00Z or 10:25–11:15Z.
- **A crash** is fixed and the run repeated. **A disagreement** is decided by these rules: only the code
  that departs from them is fixed, with a decisions entry and a new freeze, and both programs run once
  more. Nothing else re-runs.
