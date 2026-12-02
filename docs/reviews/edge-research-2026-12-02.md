# EDGE-RESEARCH: directional, hand-traded, stop-and-target ideas our data can test, ranked, each with a cheap screen (the report)

EDGE-RESEARCH (Opus 5.5, xhigh, fresh), 2026-12-02, 16:28Z to 16:48Z (`date -u`).

**What was read.** The docs and reviews on the brief's list. Also prop-firm-facts page 1 (your yes to Q1) and the public web: primary sources, plus Binance's public-data README only (your yes to Q3).

**What was not done.** Nothing on F: was read, nothing in the repository changed, no agent was started and nothing was downloaded.

**Where the numbers come from.** Every setup count below is an **estimate from the docs and from reasoning**, and is marked as one. The arithmetic is in `C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\EDGE-RESEARCH\gate.cjs`. Its outputs sit beside it: `out-gate-258.txt`, `out-gate-281.txt`, `out-challenge.txt` and `out-filter.txt`. Progress is logged in `E:\coding\Claude\supervisor\polymarket-follow\workers\EDGE-RESEARCH\progress.md`.

**R** is a trade's result in units of its own risk (entry to stop). A 1:2 trade ends at +2 R or −1 R. The report weighs what to test; what to trade stays the owner's decision.

---

## Page 1 — for the owner, in plain words

**First lesson: a risk–reward ratio is not an edge.**
- Suppose price moves like a fair coin: no drift, no memory. Then every mix of stop, target and time limit averages exactly 0 R before costs.
  - A 1:2 trade wins one time in three.
  - A 1:3 trade wins one time in four.
  - A 1:1 trade wins one time in two.
  - In each case the wins and losses cancel.
- This is a mathematical fact (the optional-stopping theorem). Kaminski and Lo (2014) prove the same for stop-losses: under a random walk, a stop cannot stop losses.
- So **an edge can only come from where a method enters.** The entry must find moments when the next move leans one way.
- That gives every test below an exact "no edge" yardstick: 33% wins at 1:2, 25% at 1:3, 50% at 1:1.
- What a test measures is the average R per trade after costs, and how sure we can be of it.

**Second lesson: tight stops make costs big.**
- Costs are paid in basis points, but results are counted in R.
- A round trip costs about 10 bps at Hyperliquid's fees (Propr, HyperPnL), and about 15–25 bps at a CFD firm (commission plus spread).
- On a 4–5% daily-chart stop that is 0.02–0.05 R. On a 0.5% one-hour stop it is 0.2–0.4 R.
- At 0.3 R of costs, a 1:2 method needs about 43% wins to break even, not 33%.

**Third lesson: one prop challenge says almost nothing about a method.**

My simulation (`out-challenge.txt`) assumes 1% risk per trade, 1:2 trades, a +10% target and a −10% loss limit. It ignores daily loss limits.
- A method with **no edge at all passes about 49% of the time**, after about 50 trades.
- With a −6% limit it passes about 37%.
- Even a real +0.15 R edge passes only about 81%, and +0.30 R about 95%.
- A method that only pays its costs (−0.15 R) still passes about 17%.

**What our data covers: crypto only.**
- Hyperliquid's BTC, ETH and about 190 other coins: price, funding and open interest every minute from 2023-05-20.
- Every Hyperliquid fill, with liquidation flags, from 2025-05-25.
- Polymarket Perps' history since 2026-05-29, and our own recordings since 2026-11-10.

So a test here can speak for **BTC and ETH**, and for other coins the firms list (SOL, XRP …). **Gold, FX (EURUSD, GBPUSD) and indices are outside our data:** nothing here can say anything about them. Binance's files would be crypto too.

**The record and the literature agree once the time scale is named.**

*Minutes to a day after forced or impatient flow, prices come back:*
- the wave after liquidations, +82.6 ± 40.9 bps on Hyperliquid's history, carried by the forced-sell side;
- public trades against the last hour's move, followed by +87 ± 35 (MARKET-FIND);
- traders chasing sudden jumps did about 50 bps worse (FIND-4);
- copying the crowd loses to the market, −11.8 ± 2.7 (COPY-H).

*Over days to months, trends persist:*
- crypto time-series momentum at daily and weekly horizons (Liu and Tsyvinski, RFS 2021);
- a daily breakout trend system that beat holding BTC, net of fees (Zarattini, Pagani and Barbon, 2025).

So, inside the day, *fading a stop-run* fits our record and *chasing a breakout* runs against it. *Riding a daily breakout* fits the literature.

**The ranking:**
1. **SWEEP.** The liquidity-sweep reversal, the mechanical core of smart money concepts. Price runs the prior day's high or low, closes back inside, and the trade goes the other way.
2. **COMPRESSION.** Your primary system made mechanical: a 1H/4H compression zone and its breakout.
3. **FLUSH.** After a market-wide liquidation flush (open interest drops while price falls), buy BTC. This is the wave, moved to BTC and read from open interest.
4. **TREND-D.** The daily 20-day breakout at 1:3, the literature's strongest pattern.
5. **FILTER.** Funding and open interest used as a filter on whichever of 1 and 2 survives.
6. **ZONES.** Supply/demand zones and order blocks, as a mechanical stand-in.
7. **FUNDING-FADE.** The "pressure meter" as an entry: fade extreme funding while open interest piles up.
8. **INDICATORS.** RSI and MACD rules, kept as the lab's control.

**Test first: SWEEP and COMPRESSION, screened together on one small bench.**
- **Cheapest.**
  - Both run on E's minute prices for BTC and ETH, which are already on F:.
  - One bench of about 500–700 lines serves every idea; each rule adds 50–150 lines.
  - A screen runs in minutes. Building and reading one takes one or two worker sessions: hours, not days.
- **Most likely to pass the screen and then give a yes:**
  - SWEEP about 8%, COMPRESSION about 7%;
  - about 12% and 11% with Binance's older prices as a second sample;
  - the other six are 1–6%.
- **The only two our data can answer.** Setups that come several times a week give the hundreds of trades a test in R needs. A frozen test gives a clear answer:
  - 58% (SWEEP) and 80% (COMPRESSION) of the time on Hyperliquid's 2023–25 months alone;
  - 82% and 91% with Binance's 2020–23 one-hour prices.
- **COMPRESSION is your own method,** so a clear answer is worth the most to you, whether yes or no.

**FLUSH comes next.**
- It is the one idea our own evidence backs, and its screen is cheap: the same bench plus the polishing's liquidation counts.
- But on BTC its events are too rare for a clear answer: 11–17% of the time.

**Honestly:** most screens will likely say no. That is why they come first: a no then costs hours, not the days CARRY-H and COPY-H took.

---

## The ranking table

Plan gate: z 2.58.
- Clear yes: mean R − 2.58·SE > 0, net of costs.
- Clear no: mean R + 2.58·SE < B = +0.15 R. A +0.10 R bar is shown in `out-gate-258.txt`'s second block.

Screen: a pass needs E's mean R net of costs ≥ +0.10 R.

Priors are three worlds, all net of costs: no edge (−cost in R), +0.10 R and +0.30 R. Each idea's weights are given in its section.

| # | Idea | Chart | Setups a year a coin (est.) | Clear answer: 2023–25 / + Binance | Screen passes | Screen passes AND full yes: 2023–25 / + Binance | Yes after a pass | Screen cost | Full frozen test |
|---|---|---|---|---|---|---|---|---|---|
| 1 | SWEEP | 1H (4H beside) | 60–120 (gate uses ~70) | **58% / 82%** | 24% | **8% / 12%** | 33% / 51% | shared bench, hours | ~2–3 days |
| 2 | COMPRESSION | 1H (4H beside) | ~110 on 1H; ~35 on 4H | **1H 80% / 91%**; 4H 17% / 54% | 16% (1H); 29% (4H) | **7% / 11% (1H)**; 3% / 6% (4H) | 45% / 64% (1H) | shared bench, hours | ~2–3 days |
| 3 | FLUSH | 1H signal, BTC | ~50 episodes | 11% (BTC); 16% (ten coins); 17% (+ S, FRESH-2) | 38% | 3–5% | 7–13% | bench + one join, hours | ~2–3 days |
| 4 | TREND-D | 1D | ~10 | 3%; 10% (+ Binance); 17% (ten coins + Binance) | 46% (a weak screen) | 1–6% | 2–14% | bench + Binance fetch | needs Binance |
| 5 | FILTER | on 1 or 2 | half the method's | a +0.3 R difference: 31% (COMPRESSION-1H), 17% (SWEEP); +0.15 R: 6% / 4% | — | — | — | minutes | inside the method's test |
| 6 | ZONES | 4H | ~45 | 26% | 24% | 3% | 11% | bench + ~100 lines | ~2–3 days |
| 7 | FUNDING-FADE | 1H trigger | ~6 | 3% (BTC + ETH); 9% (ten coins) | 34–40% | 0–1% | 1–3% | bench | — |
| 8 | INDICATORS | 4H | ~35 | 17% | 25% | 1% | 5% | bench + ~50 lines | control only |

- **Which ideas pass the plan gate (a clear answer above 50%):**
  - on Hyperliquid alone, only SWEEP-1H and COMPRESSION-1H;
  - with Binance, COMPRESSION-4H also passes (54%).
- **If both go to a frozen test in one round,** z rises to 2.81 (Bonferroni). Clear answers then fall to 51% (SWEEP) and 76% (COMPRESSION), and screen-and-yes to 7% each (`out-gate-281.txt`).
- **The sd of R.** A pure 1:2 trade has sd √2 = 1.41 at the null; in general it is (k+1)√(p(1−p)). With a time limit I use 1.3 for 1:2 and 1.6 for 1:3. Cluster inflation runs from 1.15 (BTC and ETH signalling together) to 2.0 (ten coins in one flush).
- **Trades needed for 80% power** at sd 1.3, with no inflation: +0.30 R needs 220, +0.20 R 495, +0.15 R 880, +0.10 R 1,979.

**Context: what studies of traders say** (primary sources, title-checked):
- 74–89% of EU retail CFD accounts lose money (ESMA, 2018).
- Fewer than 1% of Taiwan's day traders earn reliably positive returns net of fees (Barber, Lee, Liu and Odean, JFM 2014).
- Of 19,646 Brazilians who started day trading mini-index futures, 1.1% earned more than the minimum wage, with no sign of learning (Chague, De-Losso and Giovannetti).
- Capping retail forex leverage cut high-leverage traders' losses by 40% (Heimer and Simsek, JFE 2019).
- In crypto, the same retail traders who are contrarian in stocks chase momentum (Kogan, Makarov, Niessner and Schoar, JFE 2024).
- I found **no peer-reviewed study of prop-firm outcomes.** The firms' own pass rates are unaudited; for example, HyroTrader's dashboard shows 13.5% for one step and 8.7% for two.

---

## 1. SWEEP — the liquidity-sweep reversal

**The rule** (the deciding line; BTC and ETH; 1H bars built from minute mid prices):
- **Levels:** the prior UTC day's high and low.
- **A sweep:** a 1H bar trades above the prior day's high by at least 0.1 × ATR(1H, 24), and that bar or the next closes back below it. The low is the mirror. Only the first sweep of each level each day counts.
- **Entry:** against the sweep, at the reclaiming close + 5 min, at the mid plus costs.
- **Stop:** the extreme since the breach, ± 0.1 × ATR.
- **Target and time limit:** 2 R; 24 h.
- **Beside, deciding nothing:**
  - 1:1 and 1:3 from the same entries;
  - entries at +15 and +60 min;
  - an awake-hours line (07–22 UTC);
  - a 4H version on 20-bar swings;
  - the same line priced on the oracle (Hyperliquid's CEX spot index, closer to an MT5 firm's feed);
  - the open-interest filter (idea 5).
- **Fidelity:** this is the fixed core of a "liquidity sweep" or stop hunt (the turtle-soup pattern). It leaves out the context a smart-money trader adds: structure breaks, order blocks, premium/discount. That context cannot be pinned down without choices only the trader makes.

**Evidence for:**
- It matches our record's theme, reversal after pressure within the day:
  - the wave, with the forced-sell side at +121.9 ± 51.7 (WAVE-H);
  - trades against the last hour's move, +87 ± 35 (MARKET-FIND);
  - entries that chased a sudden jump did about 50 bps worse (FIND-4, a near miss).
- Short-term reversal is the reward for supplying liquidity, and it is larger in turmoil (Nagel, RFS 2012).
- Price pressure fades within about a day (Hendershott and Menkveld, as cited by NEXT-IDEAS).
- Stop-loss orders cluster just beyond obvious levels (Osler, JF 2003). So a run through a level is a burst of forced orders, the same kind of flow as the wave.

**Evidence against:**
- Osler also finds that once those stops trigger, moves speed up (FRBNY Staff Report 150, "price cascades"). A sweep can be the start of a breakout.
- BTC prices cluster at round numbers, but no return pattern follows (Urquhart, Economics Letters 2017).
- MARKET-FIND: new 7-day highs and lows showed nothing over 24 h (68 days).
- On 1H stops of about 0.4–1%, costs run 0.1–0.3 R a trade.
- I found no primary study of the sweep pattern itself.

**How often (estimated):**
- The prior day's high or low is breached on most days. Requiring the overshoot and the close back inside, I estimate 60–120 sweeps a year per coin.
- The gate uses about 70: about 130 for both coins on E, and about 260 on 2023–25 after its coverage holes.

**Plan gate** (priors 65 / 25 / 10):
- SE ≈ 0.13 R on E and 0.09 R on 2023–25.
- On 2023–25 a clear answer comes **58%** of the time: a yes 7% at +0.10 R and 74% at +0.30 R; a no 74% at no edge.
- With Binance's 2020–23 one-hour prices (about 750 trades) it is **82%**.

**Cheap screen:**
- **The look:** on E, BTC and ETH, the deciding line and at most five named neighbours: overshoot 0.05 / 0.2 ATR, 1:1, 1:3, and 4H.
- **Printed for each:**
  - mean R net of 10 and of 20 bps;
  - the random-direction null at the same instants;
  - the same-side null at random times in the same month, which removes drift;
  - long and short apart, and each half of E.
- **The bar:** the deciding line must reach ≥ +0.10 R net at the deciding cost and beat the same-side drift null; otherwise it is killed.
- **Chances:**
  - a pass 24%;
  - a pass AND a full yes 8% (12% with Binance);
  - after a pass, a full yes 33% (51%).
- **Cost:** the shared bench plus about 100 lines; minutes of run; one session.

**By hand:**
- **The alert and the delay:** the alert is a 1H close; there are minutes to act. The test prices entry at +5 min and prints +15 and +60.
- **Hours:** signals fall at all hours; the awake line shows what 07–22 UTC catches.
- **Prop rules** (prop-firm-facts, 2026-11-25):
  - a few hours' hold with a stop always set fits every firm read;
  - daily loss limits are 3–5% and total limits 5–10%; at Propr a momentary touch breaches;
  - FTMO's funded Standard accounts restrict trading for 2 minutes around news.
- **Size at 1% risk** is the account × 1% ÷ the stop's distance. A 0.5% stop means 2× the account:
  - within Propr's 10× and Finotive's 1:10;
  - FTMO's crypto 1:3.3 (a blog extract) means stops must be at least 0.3%;
  - FTMO's Swing 1:1 means stops of at least 1%.

**Build and reuse:**
- The bench reuses:
  - WAVE-H's minute-row conventions (H10);
  - NEXT-COUNT's reader for the 2023–25 files;
  - the kit's two-way SE;
  - the stores on F:, read only.
- A full frozen test is about 1,000–1,500 lines with tests, about 2–3 days in 4–6 worker sessions. That is lighter than CARRY-H: no spot leg and no funding episodes.

**Samples:** explore on E; decide on 2023-05-20 → 2025-05-24, whose prices no test has opened. A third check is Binance 2020–23 (your yes) or FRESH-2, forward.

## 2. COMPRESSION — the owner's compression breakout

**The rule** (deciding on 1H, 4H beside; BTC and ETH):
- **The zone:** the last 24 closed 1H bars (12 on 4H). The zone is compressed when its high-to-low width is at or below the 20th percentile of that coin's 24-bar widths over the trailing 90 days.
- **The breakout:** the first bar that closes beyond the zone right after a compressed state.
- **Entry:** that close + 5 min.
- **Stop:** the zone's other edge.
- **Target and time limit:** 2 R; 48 h (5 days on 4H). One trade per zone.
- **Beside:**
  - the stop at the zone's middle;
  - a retest entry at the edge within 6 bars (a limit order);
  - 1:1 and 1:3;
  - volume on the breakout bar ≥ 1.5×, on E only (volume needs fills; the 2023–25 rows carry only a rolling 24-hour volume);
  - the crowd filter (idea 5).
- **Fidelity:** good for the box form of a zone. Your own reading is narrower (counting touches, wicks against bodies, which zones are "clean"). The screen should print about 10 example zones per coin so you can compare them by eye **before** anything is frozen.

**Evidence for:**
- Volatility clusters: quiet spells are followed by larger moves. A compression therefore predicts a bigger range, but not its direction.
- Crypto time-series momentum at daily and weekly horizons (Liu and Tsyvinski).
- Corbet, Eraslan, Lucey and Sensoy (FRL 2019) tested range-breakout rules on high-frequency BTC. Moving-average rules did best; range breakouts did less well.

**Evidence against:**
- My search (2026-12-02) found no peer-reviewed test of compression or squeeze breakouts.
- Our record:
  - within the day, chasing loses (FIND-4);
  - copying the crowd loses;
  - new 7-day highs and lows showed nothing (MARKET-FIND).
- A compressed zone is narrow, so its stop is tight. On 1H, costs are about 0.15–0.3 R a trade.
- Rules that look good in-sample often fail out of sample and after costs:
  - Sullivan, Timmermann and White (JF 1999): the best rule failed in the next ten years (from the working paper's abstract; the full text would not open);
  - Bajgrowicz and Scaillet (JFE 2012): low costs wipe out even the in-sample gains.

**How often (estimated):**
- 1H: about 110 a year per coin (about 200 on E, 430 on 2023–25).
- 4H: about 35 (about 60 on E, 130 on 2023–25).

**Plan gate** (priors 75 / 18 / 7):
- 1H: SE 0.11 on E and 0.07 on 2023–25. A clear answer comes **80%** of the time: a no 94% at no edge, a yes 94% at +0.3 R. With Binance, **91%**.
- 4H: 17%, or 54% with Binance.

**Cheap screen:**
- **The look:** as SWEEP's.
- **Chances:**
  - a pass 16% on 1H, 29% on 4H;
  - a pass AND a full yes 7% on 1H (11% with Binance), 3% on 4H;
  - after a pass, a full yes 45% on 1H (64% with Binance).
- **Cost:** the shared bench plus about 100 lines.

**By hand:**
- **The alert:** 1H closes, as in SWEEP. 4H closes fall at 00, 04, … 20 UTC; awake hours catch 3–4 of the 6.
- **Prop rules:** as SWEEP. The tight stop is the problem under FTMO-like leverage caps.

**Samples:** as SWEEP's.

## 3. FLUSH — the crash-side flush, BTC

**The rule** (deciding on BTC only, so there is one position per event):
- **The signal hour:** the market's total open interest (all coins, in dollars) falls by an amount in the bottom 2% of the trailing 90 days' hours, and BTC's return over that hour is at most −1.5 × its 30-day hourly sd. Cool-down: 12 h.
- **Entry:** long BTC at the hour's end + 5 min.
- **Stop:** the lowest price since the hour began, minus 0.25 × ATR(1H, 24).
- **Target and time limit:** 2 R; 48 h.
- **Beside:**
  - ETH;
  - ten large coins;
  - entries at +15 and +60 min;
  - 1:1 and 1:3;
  - the forced-buy side, shown only: WAVE-H −19.0 ± 64.8, and FRESH's split −747.5 over 285.
- **On E only, before any outcome, a calibration:**
  - what share of the flagged hours carry the polishing's venue-wide liquidation count (at least 336 accounts in the hour);
  - how many such hours the proxy misses.

  That tells us whether open interest sees what the fills see.

**Evidence for:**
- The project's one positive lead, the wave:
  - +82.6 ± 40.9 on Hyperliquid's ten months;
  - forced sells +121.9 ± 51.7;
  - the polishing's venue-wide cut N passed its check months at +211.3 ± 122.1.
- At wave moments BTC came back +62 ± 37 and ETH +111 ± 49 over 24 h (MARKET-FIND, 68 days).
- On FRESH, buying after forced selling gave +83.4 over 2,715 positions (small coins; seen after the look, so it decides nothing).
- Supplying liquidity pays most in turmoil (Nagel).
- Minute-level studies of the October 2025 crash describe the liquidation feedback loop: Lim on SSRN; Garcia Seuma, arXiv 2607.27070 (both seen as search summaries only).

**Evidence against:**
- FRESH did not repeat the venue-wide 715 cut: +4.5 ± 91.7, WITHHELD.
- The gain sits on a few cascade days: without the two best, +51.6. The losing tail is a fall that keeps going.
- WAVE-H's late entries kept little: +33 at one hour against +95 (MARKET-FIND's kept most).
- The rule is long only. E's market fell (COPY-H's explore) and 2023–25's rose. So the excess over the same-side random-time null must decide, not the raw mean.
- Open interest is only a proxy for liquidations, and Hyperliquid was small in 2023.

**How often (estimated):** about 2% of hours by construction, so about 50 episodes a year after the cool-down: about 45 on E and 100 on 2023–25, for BTC.

**Plan gate** (priors 60 / 28 / 12):
- SE 0.23 on E and 0.16 on 2023–25.
- A clear answer comes **11%** of the time.
- With ten coins, 16%: their flushes come together, so the error barely falls.
- Adding S and a year of FRESH-2 gives 17%.
- **It fails the gate on our data.** Only an effect of +0.3 R or more could show.

**Cheap screen:**
- **The look:** the calibration first, then the deciding line with the same nulls as SWEEP.
- **The bar:** ≥ +0.10 R net and above the drift null.
- **Chances:** a pass 38%. But a pass says little: with only about 45 events on E, a full yes after it is just 7–13%.
- **Cost:** the bench, the market-wide open-interest sum, and a join to the polishing's ANALYZER counts. Hours.

**By hand:**
- **The alert:** one live read of every coin's open interest each minute (keyless; a few tokens a minute).
- **The delay:** the bounce takes hours, so delays of 15–60 min are printed.
- **When:** flushes come at any hour and often on news.
  - FTMO's funded news rule bites.
  - CFD spreads widen in crashes: a ×3 cost line is printed.
- **Consistency rules:** the money comes on few days, so FTMO's "best day at most 50% of profit" and CFT's 40% matter.

**Samples:**
- Explore on E.
- Decide on 2023–25. Its open-interest cells were read only for NEXT-COUNT's funding counts; no price after a flush was ever read.
- Third checks: S and FRESH-2. S is partly used for liquidation questions, since the exam printed its lines there.

## 4. TREND-D — the daily breakout

**The rule** (BTC and ETH, daily bars closing at 00:00 UTC):
- **The signal:** a close above the highest close of the prior 20 days means long; below the lowest means short.
- **Entry:** by 06:00 UTC (printed at 00:05, 06:00 and 12:00).
- **Stop, target and time limit:** stop 2 × ATR(20); target 3 R; 30 days. One position per coin.
- **Beside:**
  - the literature's own exit: a 10-day opposite breakout, with no target;
  - long only;
  - 1:2.

**Evidence for** (the strongest in the literature):
- Time-series momentum across 58 futures, 1985–2009 (Moskowitz, Ooi and Pedersen, JFE 2012).
- In crypto at daily and weekly horizons (Liu and Tsyvinski, RFS 2021).
- A Donchian ensemble on BTC and up to the 20 most liquid coins since 2015 beat holding BTC, net of fees, with a Sharpe above 1.5 (Zarattini, Pagani and Barbon, a 2025 working paper; abstract read).
- Hudson and Urquhart (Annals of OR 2021): many rule classes profitable on BTC, ETH, LTC and XRP after snooping corrections.
- Crypto retail chases momentum (Kogan et al.), and that demand feeds trends.

**Evidence against:**
- Few trades.
- A fixed 1:3 target cuts off the long winners trend-following lives on.
- 2023–25 was a strong bull market, so drift flatters long trades.
- The early crypto studies may not hold as markets mature: Sullivan, Timmermann and White's best rule failed out of sample.

**How often (estimated):** about 10 a year per coin; about 18 on E and 40 on 2023–25.

**Plan gate** (priors 55 / 30 / 15):
- 3% on 2023–25 alone.
- 10% with Binance's spot daily prices: 2017 → 2023-05, start dates still to be confirmed by a listing.
- 17% with ten coins and Binance.
- **It needs Binance's years.**

**Cheap screen:**
- E's 18 trades cannot screen it: SE 0.45 R. They can only kill a disaster (a mean below −0.3 R).
- The better path is to screen on Binance 2017–19 and decide on 2020–25, with your yes.

**By hand:**
- The easiest of all: one decision a day, with hours of slack.
- Holds last days to weeks, so:
  - weekends matter: allowed for crypto at most firms read, but FTMO's Standard funded accounts must close before market breaks of over 2 h (Swing exempt);
  - swap and funding add up (Breakout charges 0.033% a day);
  - at about 10 trades a year per coin, a challenge takes months.

**Build:** the bench, a Binance fetch tool (about 150 lines), and your ruling under Iron Rule 1.

## 5. FILTER — does our crowd data pick the better trades?

**The filters,** one per method, fixed before its screen:
- **SWEEP:** open interest fell over the sweep bar, so stops or liquidations were really taken.
- **COMPRESSION:** the break goes against the crowd's funding. Up-breaks count when the 8-hour funding is ≤ 0; down-breaks when it is in its top fifth.
- **TREND-D:** funding is not in its top tenth in the trade's direction.

**Evidence:**
- Exchange teaching pages (Kraken, OKX) claim it, but I found no peer-reviewed test.
- Cao, Luo, Cheng and Dong (SSRN 6365329; abstract via search only, since SSRN returned 403) tested 170 predictors of perpetual returns. A two-factor model built on the log basis (the premium) and a price-volume factor explains the 63 that work.
- The BIS's "Crypto carry": a high carry predicts crashes (as read by NEXT-IDEAS).

**Gate:**
- A filter is judged by the difference between the trades it lets in and the trades it keeps out. That difference's error is about twice the method's own (`out-filter.txt`).
- On COMPRESSION-1H's 430 trades from 2023–25, a +0.3 R difference shows 31% of the time; a +0.15 R one, 6%.
- On SWEEP's 260, it is 17% and 4%.
- Funding and open interest exist only for Hyperliquid's months; Binance's README lists no such files.

**So:** filters are printed on E, beside the method. A filter decides only if its method survives and its difference on E is large. Cost: minutes.

## 6. ZONES — supply/demand and order blocks, as a stand-in

**The rule:**
- **The impulse:** a 4H bar whose range is ≥ 2 × ATR(4H, 20) and which closes in its outer quarter.
- **The zone:** the last opposite-coloured 4H bar before the impulse.
- **Entry:** the first return to the zone within 10 days, by limit order at the zone's near edge.
- **Stop, target and time limit:** beyond the far edge + 0.1 ATR; 2 R; 5 days.

**Evidence:**
- Chart patterns can be made algorithmic, and some carry information (Lo, Mamaysky and Wang, JF 2000). But their best detectors were not their most profitable ones.
- Definitions are many, so the risk of snooping is high.
- I found no primary evidence on order blocks.
- Fidelity to the owner's discretionary zones is low.

**How often (estimated):** about 45 a year per coin (about 80 on E, 180 on 2023–25).

**Gate and screen:** gate 26%; a pass 24%; a pass AND a yes 3%. The screen is cheap, but a fail says little about your own zones.

## 7. FUNDING-FADE — the pressure meter as an entry

**The rule:**
- **The setup:** the 8-hour mean funding (annualised) is in the top 1% of its trailing year, and open interest is up ≥ 10% in 3 days.
- **Entry:** short at the first 1H close below the prior 4H bar's low, within 24 h.
- **Stop, target and time limit:** above the prior 24 h high; 2 R; 72 h. The most negative funding is the mirror.

**Evidence:**
- For: "high carry predicts crashes" (BIS).
- Against, from our record:
  - funding extremes showed nothing on 68 days (MARKET-FIND);
  - NEXT-IDEAS put its gate at 5–9%;
  - the one direct test of funding against later returns was an unverified blog.

**How often (estimated):** about 6 a year per coin.

**Gate:** 3% (BTC and ETH), 9% (ten coins). **It fails.** It is better used as a filter (idea 5).

**The rest of the meter cannot be tested on our history:**
- The crowd's net positioning can be rebuilt from fills only on E.
- Distance to liquidation needs each account's leverage and margin, which fills do not hold. A live map built from per-account reads would be forward-only, with no history to test.

## 8. INDICATORS — the control

**The rule:** RSI(14) on 4H crosses back above 30 (long) or below 70 (short); stop 1.5 ATR; 2 R; 3 days. The second member is MACD's signal cross in the direction of the 200-bar EMA.

**Evidence:**
- Corrected for snooping and costs, little is left (Sullivan, Timmermann and White; Bajgrowicz and Scaillet).
- Crypto showed predictability in its early years (Hudson and Urquhart).
- Moving-average rules did best on BTC in Corbet et al.

**Its role:** a known rule run through the same pipeline shows what "nothing" looks like under our costs and nulls. Gate 17%; a pass AND a yes 1%.

**Not mechanisable faithfully:**
- trendlines (the anchor points are the trader's choice);
- smart money concepts' context (structure, premium/discount);
- A+ grading.

The only honest test of those is forward: a journal of your own calls, written with entry, stop and target **before** the outcome, and scored in R against the 1/(k+1) yardstick. A first reading needs about 200 calls.

---

## The guard against fooling ourselves

1. **Screens only explore; only frozen tests decide.** Every screen runs on E. Nothing on 2023–25, Binance or S is opened before a freeze.
2. **Small named grids.** At most 6 variants per idea, written before the screen and all printed. The best-of-grid's luck is printed with White's Reality Check or Hansen's SPA, and the deflated Sharpe (Bailey and López de Prado, 2014).
3. **Everything is frozen:**
   - entry, stop, target, time limit and delay;
   - costs and coins;
   - the samples, the statistic and the verdict words.

   Then the hashes and a tag, as for WAVE-H and COPY-H.
4. **An error budget for 2023–25: 1% one-sided in all.** One idea uses z 2.58; two in one round use z 2.81 each. A later idea on the same months gets only what remains (z ≥ 3.0). Every screen and every decision is counted in a register.
5. **Three nulls:**
   - the exact 1/(k+1) win rate;
   - a coin-flip direction at the same instants, which controls for hour and volatility;
   - the same side at random times in the same month, which controls for drift (E fell; 2023–25 rose).
6. **Concentration checks** (the lesson of WAVE-H and CARRY-H): without the best two days and weeks; by year; by coin; leave one out.
7. **A follower's prices:**
   - entry at the close + the delay;
   - a stop fills at the stop, or worse through a gap;
   - a round trip costs 20 bps in the deciding line, 10 beside, and double as a stress line;
   - funding is charged on holds.
8. **Data:**
   - Minute snapshots miss wicks inside a minute. Print how many trades come within one minute's typical move of their stop or target. Binance's 1-minute bars carry true highs and lows.
   - On 2023–25, 191 of 736 days miss minutes. A trade that crosses a gap longer than 5 min is priced by a rule fixed now, and the verdict is WITHHELD if more than 5% of trades do.
9. **The verdict words:** KEEP (a clear yes), DROP (a clear no), TOO FEW TO TELL, WITHHELD.

**Which periods each idea uses:**

| Idea | Screen (explore) | Decides | Third check |
|---|---|---|---|
| SWEEP, COMPRESSION, ZONES, INDICATORS | E: 2025-06-30 → 2026-05-29 | 2023-05-20 → 2025-05-24 | Binance 2020–23 (your yes), or FRESH-2 forward |
| FLUSH | E, plus the calibration on E's fills | 2023–25 (open interest) | S and FRESH-2 |
| TREND-D | Binance 2017–19 (your yes); E only as a disaster check | 2020 → 2025-05 | FRESH-2 forward |
| FILTER, FUNDING-FADE | E | 2023–25 | S (partial asset_ctxs) |

These methods come from today's chart folklore, which grew up on these very years. So Binance's 2020–23 months are the cleanest check: today's method on yesterday's market.

## What surprised me

1. **The risk–reward ratio adds nothing by itself, and a prop challenge at zero edge passes about 49% of the time.** One passed or failed challenge is close to a coin flip.
2. **Costs in R are largest exactly where your method lives.** A compression means a narrow zone, so a tight stop and up to 0.3 R of costs a trade on 1H.
3. **Our record and the literature split cleanly by time scale.** Within a day, fading forced flow wins; over days to weeks, trends win. Your 1H/4H breakout sits on the side where chasing has lost.
4. **I found no primary evidence, either way, for compression breakouts or smart money concepts.** Our data could give the first honest answer for them on BTC and ETH.
5. **The project's best evidence, the wave, is the hardest to decide on BTC:** flushes are too rare. Frequent setups can be decided, most likely as a clear no.
6. **Two firms price from Hyperliquid itself** (Propr; HyperPnL is "powered by Hyperliquid"), so our data is their price. For MT5 firms, Hyperliquid's oracle (a CEX spot index) is the nearer feed.
7. **FTMO's crypto leverage of 1:3.3** (a blog extract) means that at 1% risk a stop cannot be tighter than about 0.3%. A 1:1 Swing account needs stops of at least 1%.

## Questions, each with my recommendation

1. **Which cost decides: Hyperliquid's fees (about 10 bps a round trip, as at Propr or HyperPnL) or a CFD firm's (about 20)?**
   - Recommendation: decide at 20 bps, print 10 beside, and have the owner name his firm.
2. **May SWEEP's and COMPRESSION's screens be built and run on E now?** This means one bench, BTC and ETH, read-only from the stores, at most 6 named variants each.
   - Recommendation: yes. That is one or two worker sessions. FLUSH's screen and calibration follow on the same bench.
3. **Binance's published klines as a second decision sample.** This needs your ruling in decisions under Iron Rule 1.
   - Recommendation: yes in principle, ruled per idea after its screen passes.
   - First, a metadata-only listing of start dates and sizes. I could not read the terms page (HTTP 503), so it should be read then.
4. **Instruments: BTC and ETH only, or also the large coins the firms list?**
   - Recommendation: decide on BTC and ETH, and print the ten beside.
   - For FLUSH and TREND-D, make the ten the deciding line only if the owner would trade them.
5. **The awake-hours window for the hand-trader line.**
   - Recommendation: 07–22 UTC (CARRY-H's default) unless the owner says otherwise.
6. **A forward journal of the owner's own discretionary calls**, logged before the outcome and scored in R. It is the only honest test of smart money context and trendlines.
   - Recommendation: yes, as a light page in v1, with no reading before about 200 calls.

## Sources (title-checked at publisher, repository, NBER, SSRN or arXiv listings, 2026-12-02)

**Momentum and trend:**
- Liu & Tsyvinski, "Risks and Returns of Cryptocurrency", RFS 34(6) 2021: https://ideas.repec.org/a/oup/rfinst/v34y2021i6p2689-2727..html ; https://nber.org/papers/w24877
- Moskowitz, Ooi & Pedersen, "Time Series Momentum", JFE 104(2) 2012: https://econpapers.repec.org/RePEc:eee:jfinec:v:104:y:2012:i:2:p:228-250
- Zarattini, Pagani & Barbon, "Catching Crypto Trends; A Tactical Approach for Bitcoin and Altcoins", SFI RP 25-80: https://ideas.repec.org/p/chf/rpseri/rp2580.html ; abstract https://abarbon.com/papers/catching-crypto-trends

**Technical rules, costs and data snooping:**
- Hudson & Urquhart, "Technical trading and cryptocurrencies", Ann. Oper. Res. 297 (2021): https://link.springer.com/article/10.1007/s10479-019-03357-1
- Corbet, Eraslan, Lucey & Sensoy, "The effectiveness of technical trading rules in cryptocurrency markets", FRL 31 (2019): https://ideas.repec.org/a/eee/finlet/v31y2019icp32-37.html
- Sullivan, Timmermann & White, "Data-Snooping, Technical Trading Rule Performance, and the Bootstrap", JF 54(5) 1999: https://econpapers.repec.org/RePEc:bla:jfinan:v:54:y:1999:i:5:p:1647-1691 (out-of-sample result from the working paper's abstract; full text unreadable)
- White, "A Reality Check for Data Snooping", Econometrica 68(5) 2000: https://www.econometricsociety.org/publications/econometrica/2000/09/01/reality-check-data-snooping
- Hansen, "A Test for Superior Predictive Ability", JBES 2005, DOI 10.1198/073500105000000063
- Bajgrowicz & Scaillet, "Technical trading revisited: False discoveries, persistence tests, and transaction costs", JFE 106(3) 2012: https://econpapers.repec.org/RePEc:eee:jfinec:v:106:y:2012:i:3:p:473-491
- Lo, Mamaysky & Wang, "Foundations of Technical Analysis…", JF 55(4) 2000: https://web.mit.edu/Alo/www/Papers/techanal.html
- Bailey & López de Prado, "The Deflated Sharpe Ratio…", JPM 40(5) 2014: https://papers.ssrn.com/abstract=2460551

**Stops, levels and reversal:**
- Osler, "Currency Orders and Exchange Rate Dynamics: An Explanation for the Predictive Success of Technical Analysis", JF 58(5) 2003: https://ideas.repec.org/a/bla/jfinan/v58y2003i5p1791-1819.html ; Osler, FRBNY Staff Report 150 (stop-loss orders and price cascades): https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr150.html
- Urquhart, "Price clustering in Bitcoin", Econ. Letters 159 (2017): https://ideas.repec.org/a/eee/ecolet/v159y2017icp145-148.html
- Kaminski & Lo, "When do stop-loss rules stop losses?", JFM 18 (2014): https://econpapers.repec.org/RePEc:eee:finmar:v:18:y:2014:i:c:p:234-254
- Nagel, "Evaporating Liquidity", RFS 25(7) 2012: https://www.nber.org/papers/w17653

**Funding, carry and liquidation cascades** (abstracts via listings or search summaries only):
- Cao, Luo, Cheng & Dong, "Anatomy of Cryptocurrency Perpetual Futures Returns", SSRN 6365329 (403; search summary only)
- Christin et al., "The Crypto Carry Trade": https://www.andrew.cmu.edu/user/azj/files/CarryTrade.v1.0.pdf (listing)
- Lim, "Anatomy of a Crypto Cascade: Minute-Level Evidence from the October 2025 Crash", SSRN 6579278 (summary)
- arXiv 2607.27070 (summary)
- As read by NEXT-IDEAS: BIS WP 1087 "Crypto carry"; He, Manela, Ross & von Wachter, "Fundamentals of Perpetual Futures"; Hendershott & Menkveld, "Price pressures"

**Trader outcomes:**
- Barber, Lee, Liu & Odean, "The cross-section of speculator skill: Evidence from day trading", JFM 18 (2014): https://ideas.repec.org/a/eee/finmar/v18y2014icp1-24.html
- Chague, De-Losso & Giovannetti, "Day Trading for a Living?": https://ideas.repec.org/p/fgv/eesptd/525.html
- Heimer & Simsek, "Should Retail Investors' Leverage Be Limited?", JFE 132(3) 2019: https://www.nber.org/papers/w24176
- Kogan, Makarov, Niessner & Schoar, "Are Cryptos Different? Evidence from Retail Trading", JFE 159 (2024): https://www.nber.org/papers/w31317
- ESMA, product intervention on CFDs (2018), 74–89%: https://www.esma.europa.eu/node/84933
- HyroTrader's own pass-rate page (a firm's unaudited claim, not research): https://www.hyrotrader.com/uk/blog/prop-firm-pass-rates/

**Data sources:**
- Binance public data README (lists spot and USD-M klines, trades and aggTrades; no funding, OI or liquidation files; start dates not stated; the terms page returned 503): https://github.com/binance/binance-public-data
- No peer-reviewed compression or squeeze breakout test turned up in a dedicated search.
