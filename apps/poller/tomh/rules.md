# TOM-H — the frozen rules (R1–R13)

Written 2026-12-04 by TOMH-BUILD from the plan, `docs/reviews/tom-h-plan-2-2026-12-04.md` (commit `bc44df8`),
its section 12 with sections 1–11 for the reasons, and from decisions 2026-12-04, "TOM-H-PLAN-2's SETTINGS ACCEPTED"
and "EVERY RED-TEAM FIX ACCEPTED". Where the plan and these rules differ, these rules are what is frozen.

TOM-H tests **TOMS**, IDX-TOM with a 2·ATR(20) stop: long US500, US100, UK100, FRA40 and JPN225 from the open of a
month's last bar to the close of the next month's 3rd bar. It is judged on its excess over the clean null (R4), on
Dukascopy's daily index files: look 1 on the turns of December 2011 → November 2025, then one look each January to
2031 (R6). It decides KEEP, DROP, WAIT or, at look 6, TOO FEW TO TELL (R5). Everything else is printed beside and
decides nothing.

**Notation.** A day number d counts whole days since 1970-01-01 UTC; date(d) is its `YYYY-MM-DD`. weekday(d) =
(d + 4) mod 7: 0 Sunday, 1 Monday … 5 Friday, 6 Saturday. month(d) = 12 × (d's UTC year) + (d's UTC month − 1), so
January 2012 is 24,144. Prices are in Dukascopy's points, as read; no rule needs a point divisor. Numbers are IEEE
doubles; a formula is computed in the order written, left to right, and a sum runs from 0 in the order stated.
`lib` is `SCREEN-5/lib.mjs`, `bars` is `SCREEN-5/bars.mjs` and `lib6` is `SCREEN-6/lib6.mjs`, byte copies of the
screens' code (R13 gives their SHA-256). Where a rule names one of their functions, the rule also spells out what it
does.

## R1. The files

- **The source:** Dukascopy's yearly daily BID candle files `<ID>-<YYYY>-BID_candles_day_1.bi5`, in
  `F:\polymarket-follow-research\DUKASCOPY\day\`.
- **The instruments, in this order** (which orders trades of the same day), each from its first year:

  | Role | Name | ID | First year |
  |---|---|---|---|
  | judged | US500 | `USA500IDXUSD` | 1980 |
  | judged | US100 | `USATECHIDXUSD` | 1990 |
  | judged | UK100 | `GBRIDXGBP` | 1988 |
  | judged | FRA40 | `FRAIDXEUR` | 1987 |
  | judged | JPN225 | `JPNIDXJPY` | 1986 |
  | beside | US30 | `USA30IDXUSD` | 2013 |
  | beside | GER40 | `DEUIDXEUR` | 2013 |
  | beside | HK50 | `HKGIDXHKD` | 2013 |
  | beside | AUS200 | `AUSIDXAUD` | 2014 |
  | beside | EU50 | `EUSIDXEUR` | 2014 |
  | beside | ESP35 | `ESPIDXEUR` | 2014 |
  | beside | CHINA50 | `CHIIDXUSD` | 2017 |
  | the Sunday-row cross-check only | XAUUSD | `XAUUSD` | 1999 |
  | the Sunday-row cross-check only | EURUSD | `EURUSD` | 1999 |

  "The 5" are the judged indices, "the 7" the beside ones, "the 12" both.
- **The manifest:** `apps/poller/tomh/ref/data-manifest.tsv`. Lines are split on `\n`, a final `\r` removed, empty
  lines skipped. The first line is exactly `file⇥bytes⇥sha256` (tab-separated). Each other line is
  `<file>⇥<bytes>⇥<sha256>`: `<file>` a name of the form above with an ID of the table, `<bytes>` digits, `<sha256>`
  64 lower-case hex digits; no name twice. Anything else stops the run. At look 1 it lists 309 files: the 5 from their
  first years to 2011 (129), XAUUSD and EURUSD 1999–2011 (26), and the 12 for 2012–2025 (154).
- **The year gate Y:** 2011 in `--check2`, `--placebo` and `--sunday`. In `--check1` and `--look L` it is 2024 + L,
  set only after R13's freeze checks pass.
- **The files a mode opens:** of each of its instruments, in the table's order, every year from the first year to Y,
  in year order. `--check2` and `--placebo`: the 5 (129 files). `--sunday`: XAUUSD and EURUSD (26). `--check1` and
  `--look L`: the 12 (283 files at look 1). No other data file is opened.
- **Before a file is opened** it must have a name of the form above, an ID of the mode's instruments, a year ≤ Y, a
  path in the directory above, and a manifest line. Otherwise the run stops, and nothing is opened.
- **Reading a file:** its bytes are read once; their count and SHA-256 must equal its manifest line; they are decoded
  from those same bytes by `C:\Program Files\Git\mingw64\bin\xz.exe --format=lzma -dc` (the bytes on its input).
- **The records:** the decoded length is above 0 and a multiple of 24. Record r starts at byte 24r: int32 t (seconds
  from the year's start), int32 open, int32 close, int32 low, int32 high, float32 volume, all big-endian. The volume
  is not used.
  - d = d0 + t / 86,400, where d0 is 1 January of the file's year. d must be a whole number with d0 ≤ d < d1 (1
    January of the next year).
  - Each record's d is the previous record's d + 1; a file after an instrument's first is consecutive with the file
    before it (its first d is that file's last d + 1).
  - A file of a year after 2025 holds 365 or 366 records (a whole year).

  A failure stops the run, naming the file and the record, never a price.
- An instrument's **rows** are its records, files in year order, each with d, open, high, low and close.

## R2. Bars (`bars.foldRows` and `bars.cleanBars(B, 1, 20)`, unchanged)

- **A flat row** (open = high = low = close) is not a trading day.
- **The fold,** over an instrument's rows in order, with no Sunday row held at the start:
  1. A row with weekday(d) = 0 (Sunday): if it is not flat, it is held; either way it makes no bar yet.
  2. Any other row: its bar is the row itself unless it is flat (then none). If a Sunday row is held:
     - with no bar (the row is flat), the bar is the Sunday row re-dated to this row's d;
     - otherwise the bar is this row's d with open from the Sunday row, high = the larger and low = the smaller of
       the two rows', close from this row.

     The held row is then released.
  3. A row after a held Sunday row whose d is not the Sunday's d + 1 stops the run. A Sunday row still held after
     the last row makes no bar.

  **Only Sunday rows fold.** A weekday row holding only an evening reopening (1 January or 25–26 December on the CFD
  bars) is a bar like any other. Saturday rows stay as bars.
- **The cleaning rule** (decisions 2026-12-04, "SCREEN-5's DATA RULES FIXED"; not amended after the freeze), over
  the folded bars in order, with T = 1 and K = 20. Let m be the number of bars kept so far, P the last kept close,
  and tr the kept bars' true ranges.
  - When m ≥ 21: A = (Σ of tr over the last 20 kept bars, oldest first) / 20.
    - out = max(0, max(open, close) − high, low − min(open, close)); far = max(|open − P|, |high − P|, |low − P|,
      |close − P|).
    - out > T × A: the bar is dropped ("out"). Otherwise far > K × A: dropped ("far").
  - A bar not dropped (every bar while m < 21) is kept with H = max(high, open, close) and L = min(low, open, close);
    its true range is H − L for the first kept bar and max(H, P) − min(L, P) after.

  A bar is judged against the last **kept** bar. So the first 21 kept bars are only widened (the decision's text says
  20; the code that ran, frozen here, judges a bar once 21 are kept).
- **The bars B** of an instrument are its kept bars, indexed k = 0, 1, … in day order: day(k), open o(k), high h(k),
  low l(k), close c(k). **Each index's bars are its own calendar:** a bar on an exchange holiday counts as a trading
  day.

## R3. The lines (`lib6.runTom(B, withStop, endMonth)`, unchanged, on each index)

- **TOMS, judged:** withStop true. **TOM, beside:** withStop false.
- **endMonth:** January 2012 (24,144) in `--check2`, `--placebo` and `--sunday`; January of Y + 1 in `--check1` and
  `--look L` (January 2026 at look 1).
- **runTom,** with N bars and lastExit = −1, for k0 = 0, 1, …, N − 1 in order:
  1. M = month(day(k0)). If k0 + 1 < N and month(day(k0 + 1)) = M, k0 is not its month's last bar: next k0. (The
     series' last bar counts as its month's last.)
  2. Checked in this order, each counted when it applies, and then the next k0:
     - k0 < 21: **early**;
     - k0 ≤ lastExit: **ignored**;
     - M + 1 ≥ endMonth: **past the end**;
     - ke = k0 + 3; ke ≥ N, or month(day(k0 + 1)) ≠ M + 1, or month(day(ke)) ≠ M + 1: **short**;
     - two consecutive bars among k0 − 1 … ke more than 7 calendar days apart (`lib6.hole(B, k0 − 1, ke)`):
       **hole**, its entry day named.
  3. **The trade:** ATR = (Σ over j = k0 − 20 … k0 − 1, in that order, of max(h(j), c(j − 1)) − min(l(j), c(j − 1)))
     / 20 (`lib.atr(B, k0 − 1)`); **risk** R = 2 × ATR; **entry** = o(k0); the entry day t0 = day(k0); ρ = R / entry.
  4. **The walk** (`lib6.tomTrade`): with the stop, stop = entry − R and, for k = k0 … ke in order, the first k with
     l(k) ≤ stop is a **stop** exit at bar k, filled at o(k) when o(k) < stop (a **gap stop**), otherwise at stop.
     With no such k, or without the stop, a **time** exit at c(ke), bar ke. The exit bar is that k.
  5. lastExit = ke, whatever the exit.
- **gross** = (exit price − entry) / R; cost1 = entry / R / 10⁴; **net(c)** = gross − c × cost1 (`lib.netR`). net(5)
  is the line's value; net(1) is the account's.
- **The turn's last bar ke** is always k0 + 3; the exit bar is ke or an earlier stop bar.
- **The look's sample:** the trades whose ke is dated 2012-01-01 or later, that is the turns entered in December 2011
  or later. Look 1 holds the turns of December 2011 → November 2025. In `--check2`, `--placebo` and `--sunday`
  every trade is taken (endMonth makes their ke earlier than 2012).
- **Printed:** each index's counts (months, early, ignored, past the end, short, hole) over its whole series, and the
  hole days.

## R4. The clean null and the statistic

**R4's order:** trades by t0, then by R1's order of their instrument.

**The windows** of an index: bar e is a month's last bar when e = N − 1 or month(day(e + 1)) ≠ month(day(e)). Every
such e marks bars e, e + 1, e + 2 and e + 3 (those that exist) as **window bars**.

For each trade (its index's bars B, t0, entry, R, ρ = R / entry, and its line's stop rule):
- **The candidates,** for d = t0 + 1, t0 + 2, …, t0 + 30 in order: day d is a candidate when a bar k has day(k) = d,
  bar k + 3 exists (k + 3 < N), and no two consecutive bars among k − 1 … k + 3 are more than 7 calendar days apart.
  These are its **candidates, all**.
- **Left out:** a candidate any of whose bars k, k + 1, k + 2, k + 3 is a window bar of its index.
- **A kept candidate** is `lib6.tomTrade(B, k, k + 3, ρ × o(k), withStop)`: R3's trade and walk with entry o(k), risk
  ρ × o(k), its own stop when the line has one, a time exit at c(k + 3); valued at net(5).
- **The null value** = (Σ of its kept candidates' net(5), in d order) / their number. A trade with no kept candidate
  has none: it is left out of the statistic and named.
- **The statistic:** x_i = net(5)_i − null_i over the look's TOMS trades of the 5 with a null value, in R4's order;
  n their number; **m** = (Σ x_i) / n.
- **SE** (`lib.clusterSE`): g(i) = month(t0_i), the calendar month of the entry bar's date. For each month g, in the
  order of its first trade, s_g starts at 0 and, over its trades in order, s_g ← (s_g + x_i) − m. G is the number of
  such months; S = Σ_g s_g², in the same order; **SE** = √((G / (G − 1)) × S) / n. It is empty when G < 2. t = m /
  SE.
- Every line beside (R8) uses the same m and SE on its own trades and months, unless it says otherwise.
- **Read with it:** the clean null holds the days before the turn. On the explore years the placebo at 18 days late
  gives −0.084 R (t −2.3), the month-end selling the literature describes, so about 0.02–0.03 of the +0.141 is that
  dip. It does not touch the false-KEEP rate.

## R5. The verdict at look L (L = 1 … 6)

| Look L | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| k_L | 2.79 | 2.99 | 3.03 | 3.05 | 3.05 | 3.05 |
| d_L | 2.69 | 2.89 | 2.93 | 2.95 | 2.95 | 2.95 |

With B = 0.15:
- **KEEP** when m − k_L × SE > 0;
- **DROP** when m + d_L × SE < B;
- **where both hold, KEEP** (the plan's odds count it so);
- **otherwise WAIT,** and at look 6 **TOO FEW TO TELL**; an empty SE gives the same.

A KEEP or a DROP ends the test.
- **The KEEP bars** are the months-spent bars plus 0.10, which holds the total false KEEP at 0.5% on the explore
  months' real shape.
- **What B means:** a DROP says the edge is below 0.15 R. At the screened size a wrong DROP comes 0.8% of the time by
  2031.
- **The verdict is free of costs.** Trade and null carry the same cost in R. A KEEP says the turn beat the rest of the
  month, not that the trade pays after costs and swap.

## R6. The looks

| Look | earliest run | Y, the last year read | endMonth | turns | G |
|---|---|---|---|---|---|
| 1 | after the freeze and Check 1 | 2025 | 2026-01 | 2011-12 → 2025-11 | 168 |
| 2 | 15 January 2027 | 2026 | 2027-01 | → 2026-11 | 180 |
| 3 | 15 January 2028 | 2027 | 2028-01 | → 2027-11 | 192 |
| 4 | 15 January 2029 | 2028 | 2029-01 | → 2028-11 | 204 |
| 5 | 15 January 2030 | 2029 | 2030-01 | → 2029-11 | 216 |
| 6 | 15 January 2031 | 2030 | 2031-01 | → 2030-11 | 228 |

G is the expected number of entry months; the run prints the G it finds beside it.

**For each later look L:**
1. Year Y's 12 files are fetched once at the approved pace, hashed into the manifest and passed through the format
   facts. A file that is not a whole year (365 or 366 rows) is refused (R1).
2. The new manifest lines are committed with an unchanged program and tagged `tomh-freeze-L`.
3. The program first recomputes look L − 1 (its Y and endMonth) and must reproduce the SHA-256 of that look's saved
   `trades.json`. Only then does it read year Y.
4. Check 1 runs on year Y.

**A year whose file has not appeared:** the look waits for it. If it never comes, that look is skipped and its bars
go unused; later looks keep their own bars. A later look then needs a decisions entry and a new freeze, since R1
reads consecutive years and R13 asks for look L − 1's run. **No look runs after a KEEP or a DROP.**

## R7. Page 1 of the report

The verdict comes first, with m, SE, n, G and the look's bars (k_L, d_L, B), and m − k_L × SE and m + d_L × SE. Then
one fixed sentence when it applies, word for word, where "m at 1 bp" is the mean net(1) of the look's TOMS trades of
the 5 (R8, its SE by R4) and an estimate **clears** when estimate − k_L × SE > 0:

| Condition | Sentence |
|---|---|
| m at 1 bp clears and the excess does not | "being long those 4 days paid, but the turn did not clearly beat the rest of the month" |
| the excess clears and m at 1 bp does not | "the turn beat the rest of the month, but the trade did not clearly pay after costs" |

## R8. Beside, deciding nothing

No beside line prints KEEP or DROP: each gives its n, the estimate, its SE (R4) and the interval estimate ± 1.96 × SE.
The trades are the look's sample (R3) unless a line says otherwise; a line of excesses uses its trades with a null
value. The lines:
- **TOM without the stop:** its clean excess (R4 with TOM's trades and TOM's candidates, no stop) and its m, the mean
  net(5).
- **TOMS's m** at 1 bp and at 5 bps: the mean net(1) and net(5) of all its trades.
- **TOMS by index:** the clean excess of each of the 5.
- **By the year of ke:** 2012–2019, and 2020 to Y.
- **The 7 and the 12:** TOMS's clean excess on each of the 7, and on the 12 pooled (R4's order over the 12).
- **The format periods** (the plan's section 6), by the year of ke: 2012–2013, 2014–2015, 2016–2017, and 2018 to Y.
- **P3** (R9); **the placebo** (R10); **the swap line and Finotive's arithmetic** (R11).
- **The stops:** of the TOMS trades, the share stopped and the share stopped through a gap; of all the kept candidates
  of those trades, the same two shares.

## R9. P3, Friday month-ends

- **The groups:** each judged TOMS trade with a null value falls in one of two groups by weekday(t0), the weekday of
  its entry bar's date after the Sunday fold: Friday (5), or another day.
- **Printed at each look:**
  - the trades and entry months in each group;
  - each group's mean clean excess and its month-clustered SE (R4);
  - the difference Friday − other, with SE √(SE_F² + SE_o²), and its interval.
- No verdict word.
- **Written before the look:** on the explore years Friday entries gave +0.068 against +0.196, a difference of
  −0.128 R (SE 0.068, t −1.89).

## R10. The placebo

- **The made-up turns:** on each of the 5, the bars' day numbers are moved 10 days earlier (made-up day = day − 10),
  so each made-up month starts on the real month's 11th day. R3's TOMS runTom runs on the moved days, with the mode's
  endMonth applied to them; prices, ATR and the hole rule are unchanged.
- **The real windows** are R4's windows on the real days; **the made-up windows** are R4's windows on the moved days.
- **Skipped and counted:** a made-up trade any of whose bars k0 … k0 + 3 is a real window bar.
- **The made-up trade's null:** R4's candidates from its real entry day day(k0), with its ρ and TOMS's stop, left out
  when any of the bars k … k + 3 is a real or a made-up window bar.
- **The statistic:** as R4, x = net(5) − null, in R4's order, clustered by the made-up month, month(day(k0) − 10).
- **Before the freeze,** on the explore years (`--placebo`, Y 2011), it must give +0.0310 (SE 0.0368, t 0.84,
  n 1,501).
- **In the run,** the same is computed on the made-up trades whose ke is dated 2012-01-01 or later (real days), beside.

## R11. The swap line and Finotive's arithmetic (beside, on the look's TOMS trades of the 5)

- **Swap:** each trade's nights = day(exit bar) − t0. Its charge in R = rate × nights / 365 × entry / R, at rates
  0.025, 0.05 and 0.08 a year. Printed: the mean charge, and the mean of net(1) − charge (the account's line after
  swap) with its SE.
- **The marked drawdown** (SCREEN-5's path): for each day t = S, S + 1, …, E, with S the first trade's t0 and E the
  day of 1 January of Y + 1: v(t) = Σ, over the trades in R4's order, of net(5) for a trade whose day(exit bar) + 1 ≤
  t, and of (c − entry) / R − 5 × cost1 for a trade with t0 < t < day(exit bar) + 1, where c is the close of its index's
  last bar dated before t. The drawdown D = the largest (running peak of v, from 0) − v(t).
- **The sizes:** r9 = 9 / D (% of the account a trade), and r18 = 9 / (2 × D), at twice the drawdown. At each size r:
  - **the paper return a month** = m5 × (n / G') × r, with m5 the mean net(5) and G' the number of entry months of the
    trades;
  - **the worst day** against 4.5% of the prior closing balance, floating loss counted: for each trade and each bar j
    from k0 to its exit bar, its value (fill − entry) / R on a stop's exit bar and (l(j) − entry) / R otherwise, summed
    by day(j) over the trades. The worst day W is the lowest sum, printed with its date, as r × W, and with the
    size 4.5 / (−W) above which one such day breaks 4.5%;
  - **the worst floating loss a symbol** against 2%: a trade's f = the largest of −(its bars' values above); printed
    r × the largest f, and the strikes, the trades with r × f > 2;
  - **the notional of 5 open positions** against 3,000%: 5 × r / ρ̄, with ρ̄ the mean of R / entry.
- **Inactivity:** the executions are the trades' entry days and exit-bar days. Printed: the longest stretch in days
  between two consecutive distinct executions; and, of the distinct entry days in order, how many follow the previous
  one by more than 30 days, out of their number − 1.

## R12. The checks

- **Tests and deliberate breaks** (`tests.mjs`, `breaks.mjs`), on made-up files only.
- **Check 2** (`--check2`, before the freeze, Y 2011):
  - the explore trades equal SCREEN-6's 1,504 TOM and 1,504 TOMS rows in `ref/screen6-trades.json`, row by row in
    R4's order: index, entry date and net(5), exactly;
  - the clean excesses are +0.1374 (SE 0.0371) for TOM and +0.1413 (SE 0.0352) for TOMS, n 1,503 each, at 4
    decimals.
- **The placebo** (`--placebo`, before the freeze, Y 2011): R10's +0.0310 (SE 0.0368, t 0.84, n 1,501).
- **The Sunday-row cross-check** (`--sunday`, before the freeze, Y 2011): R3's TOMS and R4's statistic on XAUUSD and
  EURUSD 1999–2011, which carry Sunday rows, every trade taken and their own windows. Engine and checker must agree
  row by row (R13's trade row). It decides nothing.
- **Check 1** (`--check1`, after the freeze, before look 1, and on each later look's year Y). It decides nothing. Its
  years: 2012 → 2025 at look 1, year Y at a later look. It lists, by index, date and rule only, on the 12:
  - every bar dated in its years that the cleaning rule drops, with "out" or "far";
  - every non-flat row dated 1–2 January or 25–26 December in its years;
  - every TOMS trade whose ke is dated in its years and whose bars k0 … ke span more than 7 calendar days (day(ke) −
    day(k0) > 7): entry and ke dates;
  - per index and year of its years after the index's first year: whether the open of the year's first non-flat row
    lies within 0.5–2 times the close of the previous year's last non-flat row (0.5 ≤ open / close ≤ 2: yes; no, or
    either missing: no).

  The cleaning rule is not amended after the freeze. **One tripwire:** more than 5 drops on one of the 5, or a "no"
  on one of the 5, gives **TRIPPED**: the run stops before any outcome is read and goes to the owner. Otherwise
  **PASSED**. The 7 are listed and do not trip. No price, return or R is printed or recorded.
- **The checker** (`check/check.cjs`) runs after the engine's look. It must equal:
  - every judged TOMS row: index, entry date, entry, risk, exit kind, exit date, exit price, and net(5) and the null
    value to 1e−9;
  - the kept candidates (their days);
  - n, m, SE, G and the verdict.

## R13. The freeze, the gate and the runs

- **The command:** `node --max-old-space-size=4096 apps/poller/tomh/tomh.mjs --check2 | --placebo | --sunday |
  --check1 | --look L`. Every mode refuses a heap limit below 4 GB, runs at low priority, and refuses to run in
  02:30–06:00Z or 10:25–11:15Z.
- **The byte copies,** each with its folder (`lib6.mjs` imports `../SCREEN-5/lib.mjs`):
  - `SCREEN-5/lib.mjs` `2e7aa295310c0527b44447a5dd4813e1d9805934efe068b268522d64ddc1b80a`;
  - `SCREEN-5/bars.mjs` `2c37f15e76bfb764d5709ea7d692729107cd2c98943d3618287a7e214968010e`;
  - `SCREEN-6/lib6.mjs` `3a5978965b306b02a75e7be27bdcd98695db051f1e3bae09e22e049daddc3d54`;
  - `ref/screen6-trades.json` `3d28f03c9da4f2b104911b437e6858692727be084b1e57013165b175625e64e0`.
- **The freeze:** `FROZEN.sha256` in this folder lists:
  - `<sha256>  <path>` for every file of this folder and its subfolders but itself (paths from the repository root),
    `ref/data-manifest.tsv` among them;
  - the line `node v24.13.0`;
  - the line `xz 5.8.2 <sha256>`, the SHA-256 of `C:\Program Files\Git\mingw64\bin\xz.exe`;
  - the line `liblzma-5.dll <sha256>`, the SHA-256 of `C:\Program Files\Git\mingw64\bin\liblzma-5.dll`, which
    holds the decoding code (the supervisor's ruling, 2026-12-04).

  The supervisor commits it and tags `tomh-freeze-1`; each later look adds only its manifest lines (and the list's
  line for the manifest), under `tomh-freeze-L`.
- **`--check1` and `--look L` refuse unless:**
  - HEAD carries the look's tag (`--check1` takes L from the one `tomh-freeze-L` tag at HEAD);
  - this folder is clean (git status, untracked files included);
  - every line of the list matches, and the list names every file it must;
  - Node is v24.13.0, the xz binary's and liblzma-5.dll's SHA-256s are the list's, and `xz --version` reports 5.8.2
    for xz and liblzma.
- **`--look L` also refuses:**
  - without Check 1's line for look L in `runs.log`, made at HEAD's commit, PASSED, its `run.json` present with the
    SHA-256 the line records;
  - for L ≥ 2, without look L − 1's line in `runs.log`, its `run.json` present with the SHA-256 the line records, and
    its verdict WAIT;
  - if look L's line exists in `runs.log`, or a `lookL-*` folder holds a `run.json`.
- **The output:** `F:\polymarket-follow-research\TOM-H\<mode>-<stamp>\`, where mode is `check2`, `placebo`, `sunday`,
  `check1` or `lookL` and stamp is the ISO instant with `:` and `.` as `-`, holding:
  - `run.json`: every number above, the commit, Node's and xz's versions, and every file opened, in order, with its
    bytes and SHA-256;
  - `trades.json` (not for `--check1`): the trade rows, with no instant in it, so a rerun reproduces its bytes;
  - `report.md`: page 1, then the lines beside.

  The checker adds its output there. Each `--check1` and `--look` run appends one JSON line to
  `F:\polymarket-follow-research\TOM-H\runs.log`: the mode, the look, the instant, the folder, the commit, the
  verdict (Check 1: PASSED or TRIPPED), and the SHA-256s of `run.json` and `trades.json` (null for Check 1).
- **The trade row:** index, entry date, entry, risk, exit kind (`stop` or `time`), exit date (the exit bar's), exit
  price, gap stop (true or false), gross, net(5), net(1), the null value (null when none), the candidates kept and all
  (two numbers), and the kept candidates' days. A placebo row adds its made-up entry date. `trades.json` holds TOMS's
  rows of the 5, TOM's rows of the 5, TOMS's rows of the 7 (a look) and the placebo's rows (a look and `--placebo`),
  each in R4's order.
- **The order:**
  1. the tests and breaks;
  2. Check 2;
  3. the placebo and the Sunday-row cross-check;
  4. the freeze;
  5. Check 1;
  6. look 1;
  7. the checker;
  8. the comparison;
  9. the Final review.

  Before the freeze, no program, test or fixture touches a sealed file.
- **A crash or a disagreement:**
  - A crash is fixed and the run repeated.
  - A disagreement is decided by these rules: only the code that departs from them is fixed, with a decisions entry and
    a new freeze, and both programs run once more.
  - A flaw in the rules found after the look is recorded and changes nothing.
