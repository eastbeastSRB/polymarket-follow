# SYSTEM-MATH: the goal worked backwards (report 13:51Z, 2026-12-04, date -u)

*Filed verbatim by the supervisor (decisions 2026-12-04), extracted from the worker's transcript with `tools/handback.cjs`. The supervisor recomputed the line-worth table from SCREEN-6's trades.json (`verify\SYSTEM-MATH\check-months.cjs`): TOM +0.491 R a month, S 0.157 over the 252 all-5 months (+0.098 a trade); all 383 months +0.475, S 0.178; TOMS +0.508, S 0.171; all equal. The pass rates rest on the worker's engine and its independent check.mjs (TOM at r9 71.2% against 70.9%).*

---

## Page 1, in plain words for the owner

**What a passing system looks like.**
- **It is steadier than TOM.** On the owner's 2-Step, a system passes about 9 times in 10 when:
  - its average month is about a third of its usual monthly swing (S ≈ 0.3);
  - it runs at about 0.25% of the account per trade;
  - it has about 3–4 independent lines of TOM's quality.
- **Then it needs about 2 years:** a median of 18–22 months to pass both phases.
- **Its worst day must fit inside the 4.5% daily limit.** The limit counts open losses against the previous day's closing balance (terms §7.4). This turned out to be the rule that decides, not the 9% maximum.
  - TOM buys 5 indices that move together, and 3 of its 252 month turns lost 10–10.4 R at the day's lows.
  - So above about 0.43% a trade (0.53% if measured at the closes), one bad month turn ends the account.
  - SCREEN-6's own 2·ATR-stop version of TOM caps that worst day near −5 R and never touches the daily limit up to 0.6% a trade.

**What each line is worth** (the owner's 2-Step, explore years 1990–2011, each at its best risk):

| Line set | Pass both phases | Median (90th pct) months | Account lost in the challenge |
|---|---|---|---|
| No edge at all (the yardstick) | 28% | 49 (95) | 68% |
| TOM alone, 0.44% a trade | 71% (79% at the closes) | 39 (76) | 28% |
| TOM + FOMC-DAY, 0.39% | 87% | 39 (75) | 11% |
| TOM + 2 lines like it, 0.25% | 92% | 30 (58) | 8% |
| TOM + 4 lines like it, 0.25% | 84% | 18 (32) | 16% |

- **TOM alone is about 0.21% a month** at the size its drawdown allows. It passes about 3 times as often as no edge, but takes about 3–4 years. HORIZON's "about 40 months" holds.
- **FOMC-DAY lifts the pass chance a lot.** It is nearly independent of TOM (month r +0.06), but it is a beside line that decides nothing, and its 2010–11 trades were negative.
- **A funded year pays about 3.3% of the account for TOM alone** (about $326 per $10K at the 80% split), and 4–7% with 2–4 partners.
- **A normal swap of 5% a year costs TOM about a quarter of its edge** (0.098 → 0.074 R a trade), and its pass chance falls to 58%.

**Which account fits a slow system, as facts:**
- **Pro 2-Step** (5% daily, 10% maximum; from $50K only) gives TOM-like lines the highest pass chance: TOM alone 80% vs 71% on the 2-Step. Its 5% daily limit removes most daily breaches at TOM's size.
  - Pro's 100% split needs weekly trade counts within ±25% of their average (§10.6), which TOM cannot keep. So it pays as a standard 80% account.
- **Instant accounts** pay from the first month. For TOM alone they show the most cash within 3 years: Lite about +$186 and Standard about +$121 per $10K, from inferred prices.
  - Their 3.5%/7% (Standard) and 3%/6% (Lite) limits lose the account within the first year in 28–48% of TOM paths at those sizes.
  - TOM holds over weekends 76% of the time, so these accounts need the Weekend Holding add-on (price not shown).
- **The 2-Step Solo forbids EAs** (§8.8.3).
- **Own money** (no targets, swap charged), TOM alone:
  - 0.5% a trade: about 2.9% a year with no swap, 2.2% at a 5% swap; a 10% drawdown inside 5 years in 44% of paths.
  - 1% a trade: 5.9% a year, with a 20% drawdown in 44% of paths.

## The tables

### 1. Finotive's programmes

Read at the source on 2026-12-04: finotivefunding.com's terms and conditions (undated) and its checkout page. The site's programme pages render their numbers in script, so they showed none.

| Programme | Targets | Daily DD* | Max DD (static, from initial) | Profitable days (≥0.5% of initial) | Split | Floating loss a symbol | EA | Price (checkout) |
|---|---|---|---|---|---|---|---|---|
| **2-Step** (the owner's) | 7.5% then 5% | 4.5% | 9% | 2 + 2 | 80%, to 95% by scaling | 2% (strike when funded) | own EA allowed (§7.10) | $100 at $10K (a promo page confirms) |
| 1-Step | 10% | 4.0% | 7.5% | 3 | 80% → 95% | 2% | own | $110 at $10K (inferred) |
| 2-Step Solo (Solo FX) | 10% then 5% | 5.0% | 10% | 4 + 4 | 80% → 95%; first payout after 14 days | 2.5% funded | **all EAs forbidden**; FX only; 1:33 | $40 at $10K (inferred) |
| Instant Standard | none | 3.5% | 7.0% | 0 | 75% → 90% | 1.5% (reminder at 1.0%; first time a warning) | own | $500 at $10K (inferred) |
| Instant Lite | none | 3.0% | 6.0% | 5 before every payout | 70% → 85%; 14-day cooldown | 1.5% | own | $250 at $10K (inferred; a 2025-07 blog: $199) |
| Pro 1-Step | 10% | 4.0% | 8.0% | 3 | 80%; 100% after 30 funded days while Pro status is kept | 2% | own | from $50K: $469 or $514 (which is which: not read) |
| Pro 2-Step | 7.5% then 5% | 5.0% | 10.0% | 2 + 2 | as Pro 1-Step | 2% | own | as Pro 1-Step |

\*Daily DD: reset at 17:00 New York against the previous trading day's closing balance, with open and floating losses counted (§7.4). The percentage base is not stated; I used the prior balance.

Common rules:
- **Payouts:**
  - The first request is on demand, then a 7-day cooldown (Lite 14 days).
  - The minimum is 1% of the initial balance (§12.3). The owner's current rules page shows "no minimum payout"; the simulation keeps the 1%.
  - Positions must be closed before a request.
- **Scaling to 95%** (§8.6) needs 50+ trades per 90 days, no more than 7.5% of profit from one trade, and 2 of 3 months profitable. So every simulation uses 80% (Instant 75% and 70%).
- **Fee refund:** on the 2-Step, 1-Step and Pro, the fee is refunded if the account is funded and in net profit on day 30 (§8.5, §14.2). Instant fees are non-refundable.
- **Instant accounts only:**
  - Non-crypto positions must close before the weekend unless the Weekend Holding add-on is bought (§7.7).
  - If 60% or more of a cycle's profit comes from one position, a payout request draws a conditional strike (§7.15).
- **Pro consistency** (§10.6) starts on day 31:
  - weekly trade count and volume must stay within ±25% of earlier averages;
  - each rolling 90 days must make at least 5%;
  - otherwise the account is downgraded to standard funded.
- **The notional limit** is 3,000% at $10K and 2,000% at $50K. A breach is a strike plus a reset.
- **Strikes:** 5 close the account.
- **Inactivity:** 30 calendar days "without executing any trade" (§7.20); "trade" is not defined.
- **No time limit** was seen.
- **Swap-free add-on:** clause 7.12 is set aside by the owner's ruling.
- **Prices:** the homepage showed a 65%-off code that ends 2026-12-04 23:59 CET. The prices above are before any code.
- **Not read:** the Weekend Holding and Swap-Free add-on prices, the Account Refresh price, and the exact split steps.

### 2. The simulation (the owner's 2-Step; N = 10,000 paths a cell)

Common to every row:
- r = % of the initial balance risked per 1 R (R = 2·ATR(20), as SCREEN-6).
- Lines are charged 5 bps as screened.
- The challenge is capped at 120 months.
- A breach means touching a limit.
- The "funded year" is the mean payout in the first 12 funded months for those who pass.

| Set | r | Pass | Median / p90 months | Breach (daily) | Funded-year payout | Funded account lost in year 1 |
|---|---|---|---|---|---|---|
| No edge | 0.25 / 0.44 / 0.50 / 1.0 | 12 / 28 / 24 / 15% | 86, 49, 36, 10 | 33 (0) / 68 (23) / 75 (39) / 85 (78) | 1.0–3.9% | — |
| TOM alone | 0.25 | 68% | 72 / 107 | 4 (0); 28% unfinished at 120 months | 1.63% | 0% |
| TOM alone | 0.44 (r9) | 71% | 39 / 76 | 28 (15) | 3.26% | 9% |
| TOM alone | 0.50 / 0.75 / 1.0 | 56 / 36 / 24% | 29 / 14 / 8 | 44 / 65 / 76, mostly daily | 3.8–5.6% | 16–80% |
| TOM alone, close-to-close marks | 0.44 / 0.50 | 79 / 77% | 41 / 34 | 18 (0) / 22 (0) | 3.3–3.8% | 2–4% |
| TOM + FOMC-DAY | 0.25 / 0.39 (r9) / 0.50 | 86 / 87 / 60% | 62 / 39 / 24 | 2 / 11 (0) / 40 (33) | 2.0 / 3.5 / 4.5% | 0 / 2 / 19% |
| TOM + 1 | 0.25 / 0.50 | 91 / 44% | 43 / 14 | 6 / 56 (51) | 3.1 / 5.9% | 1 / 47% |
| TOM + 2 | 0.25 / 0.50 | 92 / 35% | 30 / 9 | 8 / 65 (63) | 4.3 / 6.8% | 3 / 72% |
| TOM + 2, partners on other days | 0.25 / 0.50 | 94 / 55% | 29 / 10 | 5 / 45 (35) | 4.4 / 8.2% | 2 / 46% |
| TOM + 3 | 0.25 | 89% | 22 / 42 | 11 (6) | 5.5% | 6% |
| TOM + 4 | 0.25 | 84% | 18 / 32 | 16 (12) | 6.7% | 12% |
| TOMS (SCREEN-6's stop version) | 0.41 (r9) / 0.50 / 0.75 | 83 / 80 / 67% | 46 / 36 / 20 | 13 (0) / 19 (0) / 34 (0) | 3.1 / 3.7 / 5.7% | 1 / 3 / 18% |

**The r at which TOM's daily-breach share falls under 10%** (2-Step; a scan on a 0.01 grid):

| Version | r | Pass | Median / p90 months |
|---|---|---|---|
| Lows summed | 0.43 | 76% | 41 / 80 |
| Close-to-close | 0.55 | 71% (21% max breaches) | 29 / 60 |
| TOMS (stop) | never above 10% up to 0.60 | 74% at 0.60 | 28 / 56 |

On both TOM versions the pass chance peaks near 80% at r 0.37–0.46.

**Programmes at each set's best r** (pass; median months; cash within 36 months of purchase per $10K):

| Set | 2-Step | 1-Step | Pro 2-Step | Pro 1-Step | Instant Std (cash; year-1 loss) | Instant Lite | Generic looser 2-step (10%/5%, 5%/10%; no price) |
|---|---|---|---|---|---|---|---|
| No edge | 28%; 49; −$81 | 31%; 33; −$68 | 31%; 53; −$84 | 31%; 33; −$61 | −$128; 81% | $0; 52% | 25%; 63 |
| TOM | 71%; 39; +$10 | 79%; 58; −$89 | 80%; 42; +$11 | 79%; 58; −$81 | +$121; 28% | +$186; 48% | 77%; 50 |
| TOM + FOMC | 87%; 39; +$44 | 92%; 49 | 91%; 39; +$46 | 92%; 48 | +$251; 19% | +$270; 33% | 89%; 47 |
| TOM + 2 | 92%; 30; +$199 | 90%; 22; +$335 | 95%; 30; +$199 | 91%; 22; +$332 | +$491; 14% | +$472; 26% | 94%; 37 |
| TOM + 4 | 84%; 18; +$679 | 78%; 12; +$734 | 91%; 19; +$730 | 78%; 12; +$726 | +$532; 44% | +$327; 67% | 91%; 22 |

Two notes on the cash column:
- Cash within 36 months favours fast lines and Instant accounts. For slow lines, most funded payouts fall after month 36.
- The Instant rows assume the Weekend Holding add-on, whose price was not read.

**Swap at 5% a year** (2-Step, same r): TOM 71 → 58%; TOM + FOMC 87 → 81%; TOM + 2 92 → 85%; TOM + 4 84 → 75%.

**What a system must look like** (TOM's real month shape, shifted to a steadiness S and scaled to a monthly sd; 2-Step; pass %, median months, breach % of which daily):

| S | sd 1.5% (r 0.48) | sd 2% (r 0.64) | sd 3% | sd 4% |
|---|---|---|---|---|
| 0 | 23, 39, 76 (40) | 19, 22, 81 (63) | 16 | 13 |
| 0.2 | 60, 28, 40 (32) | 43, 17, 57 (54) | 29 | 21 |
| 0.3 | 70, 23, 30 (27) | 51, 14, 49 (47) | 34 | 25 |
| 0.4 | 76, 19, 24 (23) | 58, 12, 42 (42) | 39 | 28 |
| 0.5 | 80, 16, 20 (19) | 63, 11, 37 (37) | 44 | 31 |
| 0.6 | 83, 14, 17 (17) | 67, 10, 33 (33) | 48 | 34 |

Almost every breach here is the daily limit, because TOM's shape stacks 5 index longs. A shape with a bounded worst day (stops, lines on different days) keeps most of the 17–42 breach points. The check's no-daily-limit run gives TOM at r 0.5 73.6% (a smooth formula: 77.0%).

**Own money** (60 months, fixed risk of the start; % a year / 5-year median / chance of a 10% and of a 20% drawdown in 5 years):

| Set | r | No swap | Swap 5% |
|---|---|---|---|
| No edge | 0.5 | 0.0% / +0.4% / 75% / 18% | — |
| TOM | 0.5 | 2.9% / +15% / 44% / 3% | 2.2% / +11% / 51% / 5% |
| TOM | 1.0 | 5.9% / +30% / 98% / 44% | 4.5% / +23% / 98% / 52% |
| TOM + FOMC | 0.5 | 4.1% / +21% / 40% / 2% | 3.4% / +17% / 47% / 4% |
| TOM + 2 | 0.5 | 8.8% / +44% / 87% / 16% | 6.7% / +33% / 92% / 25% |
| TOM + 4 | 0.5 | 14.8% / +74% / 98% / 27% | 11.1% / +56% / 99% / 42% |

### 3. Each line's worth (per month)

| Set | Trades a month | Mean a month | S | % a month at the r shown |
|---|---|---|---|---|
| TOM alone (all-5 era, 252 months) | 5 | +0.491 R (+0.098 a trade) | 0.157 | 0.21% at 0.437 |
| TOM, all 383 months | 3.9 | +0.475 R (+0.121 a trade) | 0.178 | 0.21% |
| TOM + FOMC-DAY (215 months) | 7 | +0.682 R | 0.208 | 0.27% at 0.391 |
| TOM + k | 5(k+1) | (k+1) × 0.491 R | 0.157·√(k+1): 0.22 / 0.27 / 0.31 / 0.35 | 0.25 / 0.37 / 0.49 / 0.61% at 0.25 |
| TOMS (stop) | 5 | +0.508 R | 0.171 | 0.21% at 0.415 |

Per trade, TOM's +0.098 R becomes +0.113 at a 1 bp cost, and +0.084, +0.074 or +0.065 at a 3, 5 or 7% swap (4.8 nights on average).

## Checks and self-review

**Data.**
- The marks were rebuilt with SCREEN-5's loader; nothing dated 2012 or later is read (its gate, plus my own throw).
- All 1,504 TOM, 431 FOMC-DAY and 1,504 TOMS trades equal the saved ones (entry, fill, net5).
- My path reproduces SCREEN-6's marked drawdown of 20.62 R, worst day −6.04 R and total +181.8 R, and SCREEN-7's FOMC-DAY 2.57 R and −2.08 R.
- **Two fixes made before any result:**
  - marks carry over days without a bar (weekends and holidays);
  - one trade (JPN225 2003-10-31 → 11-21, a thin month) runs past its block's 14th.

**Tests and breaks.**
- tests.mjs passes 15 of 15. They include:
  - a fair coin passing at a/(a+b) (6/11; both phases 6/11 × 6/10; 9/14);
  - a biased coin matching the gambler's-ruin formula;
  - the expected time to pass, (b² + 2ab)/3;
  - the daily limit at −4.5% against −4.4%, scaled to the balance;
  - the static maximum, the profitable-day gate, strikes and the 10% cut, the Instant warning, the minimum payout, the concentration rule, the refund, and how parts of a set combine.
- breaks.cjs killed 26 of 26 deliberate breaks, after 3 tests were added.

**Runs.**
- One main run (13:43Z, 400 cells, 59 s).
- One supplementary run you approved (13:47Z, "supplementary, after the main run"): TOM close-to-close (a plan item I had missed), the other-days fix, TOMS and the r scan.
  - **The bug:** the main run's "TOM + 2 other days" used partner shifts −11/+2 instead of −11/+10, because the one extended block set the maximum offset.
  - **The fix:** the offset is taken without that block. Its main-run rows stay as they were and are superseded.
- For TOMS, data.mjs now takes the stop fill on the exit day. blocks.json's hash is unchanged (f268a319…); the tests and breaks were rerun after the change.

**check.mjs: 13 ok, 0 bad** (an independent 2-Step simulator, the month sums from trades.json, own money against 12·r·mean, notional).
- Its first run printed 6 BAD. The cause was the check's own 32-bit xorshift generator, which was broken (chi² 95,483 on 251 df).
- It was replaced by sfc32 with a uniformity self-test (chi² 253). The engine's mulberry32 tests at chi² 275.
- The independent simulator then agreed within Monte Carlo error: for example, TOM at r9 71.2% against 70.9%.

**Limits of these numbers.**
- **The low-sum mark is a pessimistic bound** (the index lows are not simultaneous); the close-to-close mark is not a bound the other way either. The truth for TOM alone at r9 lies between 71% and 79% pass.
- **The daily-breach share rests on 3 of 252 month turns** (1998-07, 1999-12, 2007-02, at −10.0 to −10.4 R at the lows). The future's worst could be worse (AUDIT L3); see the r9/2 rows.
- **The months are drawn independently;** the lag-1 autocorrelation is −0.04 to −0.07.
- **The hypothetical partners are TOM's own months drawn independently,** on the same days and their own symbols. Real partners would differ.
- **The payout rule is fixed and mechanical:** monthly, all profit above the start, 80%.
- **Prices are partly inferred,** Pro exists only from $50K, and the 1-Step's payout days are assumed equal to its 3 challenge days.
- **Strikes never changed a pass:** at most 0.00 points, with mean strikes ≤ 0.07. The notional peak is 514% at 1% risk (TOM + 4: at most 2,570%), under 3,000%.
- **Inactivity is a fact to settle, not a simulated rule:** TOM's openings are 31–33 days apart in 171 of 383 months, and its longest stretch with nothing open is 28 days. FOMC-DAY alone would idle 58 days.

**Scope.**
- I wrote only in the scratch folder and progress.md; the repository is unchanged by me. An untracked `docs/reviews/tom-h-plan-2-2026-12-04.md` is not mine.
- I started no agents. The web was read with WebFetch and one WebSearch, Finotive pages only.

**Files** (`C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\SYSTEM-MATH\`):
- code: data.mjs, sim.mjs, main.mjs, beside2.mjs, check.mjs, tests.mjs, breaks.cjs, dry.mjs, show.cjs, best.cjs;
- main run: out\2026-12-04T13-43-34-387Z\results.json (fce78ada…) and report.txt;
- supplementary run: out\2026-12-04T13-47-57-594Z-beside2\results.json (cc1ec1f5…);
- data\blocks.json (f268a319…) and facts.json;
- logs: test.out, breaks.out, run.out, beside2.out, check.out.

## Questions, each with my recommendation

1. **Should TOM-H-PLAN-2 name which version the frozen test judges (TOM, or SCREEN-6's 2·ATR-stop TOMS) before any 2012+ outcome?** Recommended: yes, as SCREEN-6's Q3 asked. On every account with a daily limit, the stop version keeps the worst day inside the limit at TOM's size (no daily breach up to 0.6%), while plain TOM sits on a knife edge at about 0.43%.
2. **Inactivity (§7.20) does not say whether a close counts as "executing a trade".** Recommended: the owner asks Finotive this one question in writing before any EA runs. If only openings count, TOM's openings are more than 30 days apart in 45% of months.
3. **The prices: Instant and Pro (mapping inferred) and the Weekend Holding add-on (not shown).** Recommended: the owner reads them once on the checkout screen (no purchase) and I add them, or the supervisor notes them. They move the Instant cash rows by hundreds of dollars.
4. **Should the S grid be rerun on a shape with a bounded worst day** (TOMS, or lines on different days), so it reads as "what a system must look like" without TOM's stacked lows? Recommended: only if the stop version is planned; it is about 1 minute of compute.
5. **Should the owner's own MT5 history and intraday equity (OWNER-LOG) settle where TOM sits between the two bounds** (71% vs 79% pass at r9)? Recommended: yes, folded into OWNER-LOG when it runs.
