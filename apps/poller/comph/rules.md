# COMP-H — the frozen rules (R1–R14)

Written 2026-12-02 by COMPH-BUILD from the plan, `docs/reviews/comp-h-plan-2026-12-02.md`, sections 1–13
and its addendum, section 14 (commit `26ad227`), and from decisions 2026-12-02 ("COMP-H's PLAN APPROVED,
WITH BINANCE FROM 2017-08" and the entries below it). Where the plan and these rules differ, these rules
are what is frozen. The owner's answers: Q1 yes (Binance from 2017-08), Q2 yes (S in), Q3 yes (z 2.58,
B +0.15); the owner's swap is zero (nightly fee paid).

COMP-H tests D, SCREEN-1's COMPRESSION D, on decide data no test has opened. It decides KEEP, DROP or
TOO FEW TO TELL (R8). Everything else is printed beside and decides nothing.

Notation. MIN = 60,000 ms, HOUR = 60 MIN, DAY = 1,440 MIN. Every instant is UTC. A segment has a grid
start G and an end; its slot s is the instant G + s·MIN, and N = (end − G) / MIN slots. A slot holds at
most one row: a price (empty or > 0), and on Hyperliquid also an oracle price and a funding rate. A
"row" below means a slot with a price > 0. Numbers are IEEE doubles; a formula is computed in the order
written.

## R1. Binance's minute price

- **Files:** `F:\polymarket-follow-research\BINANCE\zips\<SYMBOL>-1m-<YYYY>-<MM>.zip`, SYMBOL `BTCUSDT`
  (BTC) and `ETHUSDT` (ETH), 2017-08 → 2023-05: 140 files, 70 a pair.
  - Each is held to its line of `F:\polymarket-follow-research\BINANCE\manifest.tsv` (tab-separated,
    header `file bytes sha256`): its byte count and SHA-256. The manifest's own SHA-256 is
    `94e0934fe23e1f845d004f36bcb09d811fef04a91f24ee46ca3cb606db03311c`.
  - A zip holds one entry, named like the zip with `.csv`, deflated; the inflated bytes must match the
    entry's CRC-32 and size.
- **Rows:** lines split on `\n`, empty lines skipped; no header; 12 cells split by `,`. Used: 0 open time (ms), 1 open, 2 high,
  3 low, 4 close, 5 volume, 7 quote volume, each read as JavaScript's `Number(cell)`.
- **The run stops** on a line without 12 cells; a used cell that is not a finite number; low > open,
  low > close, open > high or close > high; a negative volume or quote volume; a (floored) open time
  outside the file's month; and on two klines in one minute unless exactly one of them is on the minute.
- **Off-minute open times** (2017-12-04 → 12-18 and 2018-02-09 → 02-10): the open time T is floored to
  its minute F = T − (T mod MIN). An on-minute kline has F = T.
  - Two klines with the same F, one on the minute and one off it (once a pair: 2017-12-04 06:00): the
    on-minute one is kept, and the other is dropped and counted.
- **Slots:** the kline of minute F gives its close to slot (F + MIN − G) / MIN and its quote volume to
  slot (F − G) / MIN, but only to slots whose instant is before the join (R3, 2023-05-20 00:00Z). A
  missing kline leaves both slots empty. Binance gives no oracle and no funding.

## R2. Hyperliquid's minute price

- **Files:** `asset_ctxs/<YYYYMMDD>.csv.lz4` in a store folder, each held to its line of the store's
  `manifest.jsonl` (one JSON object a line; `key`, `bytes`, `sha256`): its byte count and SHA-256. The
  manifests' SHA-256:
  - WAVE-H `F:\polymarket-follow-research\WAVE-H\store`:
    `5e4bd9e9fcdd5e5a70c7387c74c480263a2227b949447da5179185c36b082b0b`;
  - EARLY `F:\polymarket-follow-research\EARLY\store`:
    `e2b1f213f2c78becfcf5021c5f0595cb6c340857fa266f4e1e2e3d6587c102d4`;
  - FRESH `F:\polymarket-follow-research\FRESH\store`:
    `6ed21b8ddef2eb4cd47e1574c3f47faa20955bab4372612c0bfcf47e8ebb7aed`.
- **Decoding:** one LZ4 frame, by the repository's decoder `apps/poller/dist/polish/lz4.js`
  (`decodeAll`, SHA-256 `8291fcb8e1643959914ffce776e13d8e0272e23528797856bcced6f02125524f`), read as
  latin1 text. Lines split on `\n`, a final `\r` removed, empty lines skipped; cells split by `,`.
- **The header** (the first line) must be exactly
  `time,coin,funding,open_interest,prev_day_px,day_ntl_vlm,premium,oracle_px,mark_px,mid_px,impact_bid_px,impact_ask_px`;
  any other stops the run.
- **Rows read:** those whose `coin` is exactly `BTC` or `ETH`. Such a row is dropped (and counted) when:
  - its `time` does not match `YYYY-MM-DDTHH:MM:SSZ` (digits); or
  - any of `open_interest`, `mark_px`, `mid_px`, `oracle_px`, `funding` is empty or not a finite
    `Number(cell)`.
- **The slot** of a row stamped t is ⌈(t − G) / MIN⌉ (SCREEN-1's H10). A row is kept only when its slot
  is in [0, N) and the slot's instant is in its store's range (R3).
- **The latest stamp wins:** a kept row fills its slot only if its t is greater than the stamp already
  there; on an equal stamp the row read first stays. Files are read in day order, rows in file order.
- **What a slot holds:** the price is `mid_px`, or empty when `mid_px` ≤ 0; the oracle is `oracle_px`
  and the funding rate is `funding`, from the same row, whatever the mid.

## R3. The segments

| Segment | Grid G → end | Prices | Decide entries from |
|---|---|---|---|
| **E** (check 2 only) | 2025-05-25 → 2026-05-29 | WAVE-H, day files 2025-05-25 → 2026-05-28 (369) | 2025-06-30 (E's start) |
| **A** | 2017-08-17 → 2025-05-25 | Binance (R1) before the join 2023-05-20 00:00Z; EARLY from it, day files 2023-05-20 → 2025-05-24 (736) | 2017-11-15 |
| **S** | 2025-05-25 → 2026-09-15 | WAVE-H before 2026-05-29 00:00Z, day files 2025-05-25 → 2026-05-28 (369); FRESH from it, day files 2026-05-29 → 09-14 (108; 07-08 has none) | 2026-05-29 |

- Every boundary is 00:00Z. A store's range is the instants it covers in its row: a row is kept only when
  its slot's instant is in that range. The file counts are checked.
- **A trade's source:** in A, **A1** (Binance) when its entry instant is before the join, else **A2**
  (Hyperliquid); in S, **S**; on E, **E**.
- Each coin's series in a segment is one array of slots; bars, boxes, quantiles and EMAs run over the
  whole segment, warm-up included.

## R4. D, SCREEN-1's COMPRESSION D, unchanged

For each segment and coin (BTC, ETH):

- **Bars.** Bar b of `len` slots holds slots [b·len, (b+1)·len), b < ⌊N / len⌋: open = its first row,
  high = the highest, low = the lowest, close = its last row. A bar with no row is empty. 1H bars have
  len 60; G is on the hour, so they are UTC hours.
- **The box at bar t** (t ≥ 23): bars t−23 … t, all non-empty. zh = the highest high, zl = the lowest
  low, width = (zh − zl) / close(t). Otherwise the width is empty.
- **P20 at bar t:** the valid widths of bars max(0, t−2160) … t−1, sorted ascending, when there are at
  least 720 (else empty): with n of them in a[0..n−1], x = (n − 1) × 0.2, i = ⌊x⌋, P20 = a[i] + (x − i)
  × (a[i+1] − a[i]) if i + 1 < n, else a[i] (type 7).
- **The scan.** `armed` starts true. For t = 24, 25, … while t + 1 < ⌊N / 60⌋:
  - compressed = width(t) ≤ P20(t); an empty width or P20 is not compressed;
  - not compressed: armed = true, next t;
  - compressed but not armed: next t;
  - else side = +1 (long) if close(t+1) > zh(t), −1 (short) if close(t+1) < zl(t), else 0 (an empty
    close(t+1) gives 0); side 0: next t, still armed;
  - otherwise a **signal**: armed = false. Its close slot is sig = (t + 2) × 60, its box's first slot is
    (t − 23) × 60, and its stop is zl(t) for a long, zh(t) for a short.
- **The trade** (delay d = 5, k = 2, a limit of 2,880 slots):
  - the entry is the first row in slots [sig + d, sig + d + 5] (and < N), at its price; none: skipped
    (**no entry row**);
  - then R5's skips, in R5's order;
  - risk = side × (entry − stop); risk ≤ 0: skipped (**stop passed at entry**);
  - target = entry + side × k × risk.
- **The exit** (SCREEN-1's `simulate`): end = entry slot + 2,880. For s = entry slot + 1 … end + 5 (and
  < N), each row p, in time:
  1. side × (p − stop) ≤ 0: **loss**, filled at the stop, or at p when slot s − 1 holds no row (a gap
     before it);
  2. else side × (p − target) ≥ 0: **win**, filled at the target;
  3. else s ≥ end: **time**, at p.

  With no row in [end, end + 5], the time exit is at the last row before (the entry itself if there is
  none). The exit slot is the slot of that row.
- **R gross** = side × (exit − entry) / risk.

## R5. The decide trades

Checked in this order after the entry row is found:
1. **before decide:** the entry slot's instant is before the segment's decide start;
2. **past the end:** entry slot + 2,885 ≥ N;
3. **across the join** (A only): the box's first slot < J ≤ entry slot + 2,885, with J the slot of
   2023-05-20 00:00Z.

Every other signal with a risk > 0 is a decide trade. A1, A2 and S together are the decide sample; E is
not in it. **The order of trades** everywhere: by entry instant, then BTC before ETH.

## R6. Costs and funding (`lib.priceTrade`)

- net(c) = R gross − (c / 10⁴) × entry / risk − fundR. **c = 20 decides;** 10 is beside.
- fundR = (Σ side × rate × oracle) / risk over each hour boundary slot b = 60·⌊entry slot / 60⌋ + 60,
  b + 60, … ≤ exit slot:
  - rate = the funding of the latest slot in b−1 down to b−60 that has one;
  - oracle = the latest positive oracle in slots b down to b−59;
  - a boundary without either adds nothing. Binance has neither, so A1 pays no funding.

## R7. The statistic

- **m** = the mean of net(20) over the n decide trades.
- **SE** = √(G/(G − 1) × Σ_g (Σ_{i∈g} (x_i − m))²) / n, with x_i = net(20); empty when n < 2 or G < 2.
- **The clusters g** are the connected components of the graph on the trades that links two trades
  when they enter on the same UTC day (⌊entry instant / DAY⌋), or when their [entry instant, exit
  instant] intervals overlap, ends included, whatever their coins. G is their number.
- Every line beside (R11) uses the same m and SE on its own trades, with its own clusters.

## R8. The verdict

z = 2.58, B = +0.15:
- **KEEP** when m − z·SE > 0;
- **DROP** when m + z·SE < B;
- **TOO FEW TO TELL** otherwise. DROP wins where both hold.

## R9. V1 TREND and V2 CANDLE (SCREEN-2's checks, unchanged; beside)

- **EMA(n)** of a bar series' closes: α = 2 / (n + 1). Before it starts it is empty; it starts at the
  n-th non-empty close as the mean of the first n non-empty closes; after that each non-empty close x
  gives e = α·x + (1 − α)·e, and an empty close keeps e.
- **The stack** at bar b ≥ 1, with E1, E2, E3 the EMAs 21, 50, 200 of the same bars: +1 when close >
  E1 > E2 > E3 and each of E1, E2, E3 is above its value at b − 1; −1 mirrored (every `>` a `<`); else
  0 (an empty value anywhere gives 0). st1 is on the 1H bars, st4 on the 4H bars (len 240, from G).
- **V1:** st1(t+1) = side and st4(⌊sig / 240⌋ − 1) = side.
- **V2** (A1 only; elsewhere no V2), with b = t + 1:
  - range: high(b) − low(b) ≥ (2 × s) / 24, s = Σ_{j=b−24}^{b−1} (high(j) − low(j));
  - volume: b ≥ 20 and v(b) ≥ (1.5 × s′) / 20, s′ = Σ_{j=b−20}^{b−1} v(j), where v(h) is the sum of the
    hour's 60 minute quote volumes (R1), in time order, empty if any minute is empty; an empty v fails.
  - **On E** (check 2), v is SCREEN-2's: each hour's traded notional from the analyzer's minute table,
    copied into `ref/e-vol1h.json` (each hour's 60 minutes summed in time order).
- A V1 or V2 trade is D's trade on a signal that passes; the lines are D's trades filtered.

## R10. EXIT-BACK-IN (beside)

D's trade, also closed when a 15-minute bar closes back inside the box (decisions 2026-12-02):
- 15-minute bars as in R4 (len 15, from G, so UTC-aligned). Bar i is counted only if its first slot
  15·i is after the entry slot; a bar's close is its last row; an empty bar is passed over.
- **The trigger:** the first counted bar whose close is ≤ zh(t) for a long, or ≥ zl(t) for a short. The
  back-in exit is **due** from slot 15·i + 20 (the bar's end, 15·i + 15, plus 5).
- **The exit:** R4's walk, with one more test: at each row, 1. the stop, 2. the target, 3. if the slot
  is ≥ the due slot, **back**, at that row's price, 4. the time exit.
- Funding (R6) runs to its exit; costs are D's.

## R11. The lines beside (each deciding nothing)

Each line is printed with n, m and SE (R7) and the words "deciding nothing".
- **The owner's question** (addendum 14.6), on page 1 beside the verdict:
  - **2020 onward:** decide trades entering from 2020-01-01 (A and S);
  - **2017–19:** entries 2017-11-15 → 2019-12-31;
  - each with its year lines. **"2017–19 carries a KEEP"** when the verdict is KEEP and the 2020-onward
    line's m − 2.58·SE ≤ 0; page 1 then says in words that the KEEP rests on 2017–19 and that from 2020
    on alone the result is not clear.
- **V1, V2, EXIT-BACK-IN.**
- **10 bps:** net(10).
- **Halves:** the first ⌈n / 2⌉ trades in R5's order, and the rest.
- **Coins; long and short; awake** (entries at 07:00–21:59 UTC) **and night** (the rest).
- **Delays:** D with d = 15 and d = 60 (R4's entry window moves with d; R5 as written).
- **1:3:** D with k = 3.
- **Sources apart** (A1, A2, S) and **each year apart** (the entry's UTC year).
- **The nulls** (R12).
- **Costs and carry:** gross; cost in R ((20 / 10⁴) × entry / risk); fundR by source; no carry (gross
  less that cost); net of the swap (R13) at 0, 10, 20 and 30% a year, the owner's (zero, so net(20));
  and the break-even rate, 365 × mean(net(20)) / mean(rollovers × entry / risk).
- **The path,** in exit order (by exit instant, then R5's order): the deepest drawdown of the
  cumulative net(20) from its running peak (which starts at 0); the longest run of trades with
  net(20) < 0; the worst exit day (UTC) and ISO week (Monday 00:00Z) by summed net(20); the most trades
  open at once ([entry, exit] instants, ends included) on one coin, and on both.
- **Finotive's windows:** trades whose entry and exit instants are both in [21:00, 23:00) UTC of the same
  day (count, Σ net(20), and their share of Σ net(20) when that is > 0); trades held across that window
  on some day (SCREEN-1's count: a day D with entry < D 23:00 and exit ≥ D 21:00); trades with exit
  slot − entry slot ≤ 1.
- **Data:** trades whose 48 hours (slots entry + 1 … entry + 2,880) hold a run of more than 5, and of
  more than 60, slots without a row, and m without them; trades not stopped whose closest approach to
  the stop, or not won whose closest approach to the target, is within one typical minute's move (the
  median |p_s − p_{s−1}| over the source's decide range, both slots rows, s stepping by 7 from its first
  slot + 1).
- **Concentration:** m without the 2 entry days of largest summed net(20); m without the calendar month
  (of entry) of largest summed net(20).
- **SCREEN-1's own fields** (its `stats()`; SE clustered by entry day only), with the day-only SE of D.
  Its halves are the halves above (on E, SCREEN-1's split at 2025-12-13); its FILTER fields
  (`filterIn`, `filterOut`, `filterUnknown`, `volumeIn`, `volumeOut`) are not computed: they belong to
  SCREEN-1's funding filter, not to D.

## R12. The nulls (SCREEN-1's code; the checker need not reproduce them)

Seed names `COMPRESSION|D|flip` and `COMPRESSION|D|drift` (SCREEN-1's `hashSeed`, `mulberry32`), so
E's nulls reproduce. The coin flip: 2,000 draws, each trade or its mirror (the opposite side, the same
entry, stop and k) at 20 bps. The drift null: 200 draws a trade, the same side, stop distance and k, at
a random row of the trade's own calendar month inside its own source's range: from its decide start (A2
from the join) to its end (A1 to the join) less 2,880 + 6 slots.

## R13. The swap model (beside; the owner's swap is zero)

One charge for each 17:00 America/New_York instant in (entry instant, exit instant], every day of the
week, at rate ÷ 365 × entry ÷ risk in R. 17:00 New York is 21:00Z from the second Sunday of March to
the day before the first Sunday of November, and 22:00Z otherwise.

## R14. The checks, the freeze and the one run

- **Check 1, the counts** (`--counts`): D's signals on A and S, counted without any price after a signal
  (entry rows by presence only), must equal `ref/plan-counts.json` (addendum 14.4). Minute moves over
  10% between consecutive rows of the decide series are listed (instant and size).
- **Check 2, E** (`--e`): E's BTC and ETH price, oracle and funding arrays bit-equal SCREEN-1's
  (SHA-256 in `ref/e-ref.json`); D's 178 trades row by row (coin, side, entry slot and price, stop,
  target, outcome, exit slot and price, net(20)), SCREEN-1's statistics fields, delays and skips; V1's 40
  and V2's 94 trades equal SCREEN-2's lists.
- **Check 3, the checker** (`check/`, written from these rules alone): on E, D, V1 and V2 against
  `ref/e-ref.json`, and EXIT-BACK-IN, +15, +60 and 1:3 against the build's E file; check 1's counts; in
  the run, every trade of D, V1, V2 and EXIT-BACK-IN (prices to 1e−9), m, SE and the verdict.
- **Check 4, the placebo** (`--placebo`): D on a seeded random walk, 5 years × 2 coins of minutes with
  no gaps and costs 0, each minute's return normal with E's per-minute standard deviation of that coin
  (over E's consecutive slot pairs that are both rows, from E's start); it passes when the gross mean
  is within ±2.58 SE (R7) of zero.
- **The freeze:** `FROZEN.sha256` in this folder lists `<sha256>  <path>` for every file of this folder
  but itself, the decoder, and the four manifests (paths from the repository root, or absolute), and a
  line `node v24.13.0`. The tag is `comph-freeze-1`. `--decide` refuses unless HEAD carries the tag,
  this folder is clean, every line matches, and the list names every file the run loads.
- **The run:** `--decide` once, then the checker; compare; the verdict. Not in 02:30–06:00Z or
  10:25–11:15Z. It writes to `F:\polymarket-follow-research\COMP-H\`.
- A crash is fixed and the run repeated. A disagreement is decided by these rules (which code departs
  from them): only that code is fixed, with a decisions entry, and both run once more. Nothing else
  re-runs.
