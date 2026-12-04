# CRYPTO-FLOW-IDEAS: scheduled and forced flows in crypto, from primary sources, as exact rules on our data

*Filed verbatim by the supervisor (decisions 2026-12-04), extracted from the worker's transcript with the supervisor's `tools/handback.cjs`.*

*CRYPTO-FLOW-IDEAS (Opus 5.5, xhigh), 2026-12-04, 06:55–07:25Z (`date -u`). Research only. No price file was opened, nothing was tested, and no agent was started. Nothing was fetched beyond web pages and four listing pages of Binance's public bucket (file names and sizes only). Nothing in the repository changed. Progress: `E:\coding\Claude\supervisor\polymarket-follow\workers\CRYPTO-FLOW-IDEAS\progress.md`. The harness refused a scratch copy of this report, so it exists only here.*

## Page 1, for the owner

**Crypto has flows that run on a clock.** Options expire every day at 08:00 UTC, with the big expiries on Fridays. Perpetual futures pay funding at fixed instants. **I recommend two cheap screens.** Most other crypto calendar effects in the research are real, but too small for Finotive's costs.

**1. EXPIRY-REV: Friday's options expiry.**
- **The idea:** every Friday at 08:00 UTC, the week's bitcoin and ether options expire on Deribit, the main options exchange. The dealers who sold them unwind their hedges into the settlement. That pushes the price down in the hour before, and the price comes back over the next two hours. A peer-reviewed 2026 paper found this on 2021–23 data.
- **The rule:** buy BTC and ETH at 08:00 UTC each Friday, sell at 10:00 UTC.
- **Why it should persist:** the exchange's contract rules fix the time, and the options market keeps growing.
- **How often:** about 100 trades a year, about 52 independent results (one per Friday).
- **Costs:** the paper's size in basis points was not in anything I could read. My estimate is 10–20 bps against Finotive's 12. To pass our bar it needs about 30–45 bps. **So it probably does not clear,** but it runs on data we already hold, and the screen answers in hours.

**2. FUND-SQUEEZE: funding day in the smaller coins.**
- **The idea:** funding is paid only by positions open at the exact payment instant (Binance's own rule). When a coin's rate is extreme (0.1% or more per payment), the paying side closes just before the payment and comes back just after. The receiving side does the opposite. Both push the price the same way before the payment, and it comes back after. The trade is the come-back, for one hour.
- **Evidence:** the mechanism is the exchange's written rule. **Nobody has published its size,** so the screen would be the first measurement.
- **How often:** unknown until counted. It could be hundreds of events a year across the 30 coins Finotive lists, in busy markets. The count comes from the funding files alone, before any price is read.
- **Costs:** to pass, it needs about 30–60 bps net an hour. Whether it clears is unknown.

**What you would approve:**
- EXPIRY-REV's screen. Nothing new is downloaded.
- **Binance's funding-rate history for the 30 coins:** about 2,500 tiny files, under 3 MB in all, from the Binance source you already approved. Then FUND-SQUEEZE's screen, if the count is large enough.

**Not recommended:**
- hour-of-day and session effects: 1–10 bps, below costs;
- day of the week: faded after 2017;
- the CME weekend gap: CME has traded crypto 24/7 since 2026-05-29;
- monthly expiries and Fed days: 12 a year or fewer;
- ETF flows: they follow price rather than lead it;
- stablecoin mints: not on a schedule;
- token unlocks and index rebalances: no research I could check;
- crypto's turn of the month: once a month, and a copy of TOM.

**As TOM's partner:** both crypto lines should move independently of TOM's months. But crypto's untouched years are only 2023–26, so a combined test can only include them there. It is possible, but worth planning only after a crypto line passes on its own.

**My honest odds:** about 1 in 20 that each screen passes. Both are cheap. A pass would be new knowledge: a replication of a 2026 paper (EXPIRY-REV), or a first measurement (FUND-SQUEEZE).

---

## Conventions proposed for both lines

- **The data:**
  - Binance spot klines, UTC: BTCUSDT and ETHUSDT one-minute bars to 2023-05; hourly bars for the 17 and the 13 coins to 2026-10.
  - Both rules are defined on **hourly bars**, so the explore and decide years read alike.
- **The R unit for short holds:** R = net move ÷ (2·A·√H).
  - A is the mean true range of the 20 hourly bars before entry.
  - H is the number of hours held.
- **Why this unit:**
  - **It keeps SCREEN-5's meaning:** 2·ATR(20) is a stop that the hold's own noise rarely reaches, here at the hold's own scale. A daily 2·ATR on a 2-hour hold would shrink every result and every cost about 3 times in R, and hide the cost problem.
  - **It reads the same on one-minute and hourly data.**
  - **√H is the random-walk scaling.** Crypto's 1–4 hour returns lean slightly negatively autocorrelated (Ledger 2021, seen in a listing), so √H if anything overstates the noise.
  - **What +0.10 R means:** on a random walk, an hour's mean range is about 1.6 standard deviations. So 1 R is about 3.2 standard deviations of the hold's move, and **+0.10 R is about 0.32 standard deviations a trade.**
- **In basis points** (my estimates from BTC's typical volatility, about 55–75% a year in 2020–22 and 33–47% in 2023–26, not from our files):
  - for a 2-hour hold, 1 R is about 2.7–3.6% in 2020–22 and 1.6–2.3% in 2023–26;
  - Finotive's 12 bps is 0.03–0.075 R;
  - **+0.10 R net is about 27–36 bps net in 2020–22, and 16–23 bps in 2023–26.**
- **Costs:**
  - Finotive decides: 12 bps a round trip on BTC and ETH; 20 bps on the other coins until their commission is confirmed (Q6);
  - 20 bps beside;
  - **Binance's spot taker fee beside:** 0.10% a side, 0.075% with BNB (https://www.binance.com/en/fee/schedule, read today), so 20 bps (15) a round trip. The futures fee page did not render.
- **The statistic and the pass** (SCREEN-7's form):
  - m, with the SE clustered by month of entry; by event cluster beside;
  - pass at m ≥ +0.10 R at the deciding cost, with m beating its null and n ≥ 200.
- **The split, for both lines:** explore 2020-01 → 2022-12; decide 2023-01 → 2026-10. Nothing dated 2023 or later is read for outcomes.
  - **Why:** both mechanisms start around 2020. Deribit's daily options began 2020-02-03, and Binance's funding files begin 2020-01. So 2017–19 would test a world without them.
  - One shared decide window also lets the two crypto lines be combined later.
  - The 2020+ hourly years were opened for the daily breakout only, so they are unopened for these rules.
- **Power:** these lines answer, unlike TOM.
  - EXPIRY-REV's SE is about 0.024 R on explore and 0.021 R on decide (estimates: about 0.30 R a Friday cluster).
  - So the screen can tell +0.10 R from zero (t ≈ 4), and a frozen test could give a clear answer.

## 1. EXPIRY-REV: the Friday options-expiry reversal (recommended, deciding)

**1. The hypothesis and its mechanism.**
- **When:** Deribit settles its options at 08:00 UTC on the average of its index over the last 30 minutes (07:30–08:00).
- **Who must trade:** the option market makers. Near expiry, short-gamma hedges are unwound into that window, pushing the price; after 08:00 the pressure stops and the price returns.
- **Why it persists:**
  - the contract fixes the time;
  - the venue dominates BTC options (near 90% of open interest at the June 2025 quarterly expiry, per The Block, seen in a search listing);
  - its open interest keeps growing (over $40bn in 2025, same listing).

**2. Primary sources.**
- **Weiss, Gaudiosi, Zhou and Webb, "Bitcoin option expiration, gamma exposure, and intraday price reversals"**, Finance Research Letters 107 (2026) 110340, doi 10.1016/j.frl.2026.110340.
  - ScienceDirect and ResearchGate returned 403, so I read its listing and two press write-ups: https://www.securities.io/bitcoin-options-expiration-spot-price-reversals/ and https://cryptoslate.com/bitcoins-2-24-billion-friday-options-expiry-teased-a-reversal-then-gave-it-back-within-hours/ (2026-09-11).
  - **The sample:** 1,059 Deribit expiry days, 2021-01 → 2023-12, five-minute returns.
  - **The effect:** on days of top-decile at-the-money open interest, the price falls from about an hour before expiry. It returns to its 07:00 level within about 90–120 minutes.
  - It is strongest when a reconstructed dealer-gamma proxy is negative.
  - About USD 50M a year passes between option writers and holders.
  - **The size in bps is not stated** in what I could read.
  - **Fading:** no later test exists; the paper is from 2026.
- **Deribit's knowledge base** (Settlement; Features), https://support.deribit.com/hc/en-us/articles/29734325712413-Settlement. It returned 403; the facts are as quoted in search listings of those pages:
  - daily expiries at 08:00 UTC; weekly ones on Fridays; monthly and quarterly ones on the last Friday;
  - the delivery price is a 30-minute TWAP of the index.
- **Daily BTC options began 2020-02-03:** CoinDesk 2020-01-31 and Deribit Insights, via search listings.
- **Beside: Blasco, Corredor and Satrústegui, "Is there an expiration effect in the bitcoin market?"**, IREF 85 (2023) 647–663. I read the abstract on IDEAS and EconPapers (https://ideas.repec.org/a/eee/reveco/v85y2023icp647-663.html).
  - Volume, volatility and returns change significantly around CME futures maturity, more so near expiry.
  - The abstract gives no sign for returns. The full text was refused (unavarra) or returned 403 (unizar).

**3. The exact rule.**
- **Instruments:** BTCUSD and ETHUSD, on Binance's BTCUSDT and ETHUSDT spot bars, each its own position.
- **The days:** every Friday. Fridays stand in for the paper's high-open-interest condition, which our data cannot see. This is stated before any look.
- **Entry:** long at 08:00:00 UTC, the open of the 08:00 hourly bar. There is no signal, so there is no delay: the order can be scheduled.
- **Exit:** 10:00 UTC, the close of the 09:00 bar. **No stop.** H = 2.
- **Not taken:** a Friday missing any bar from 07:00 to 10:00 (maintenance), counted.
- **The canonical version:** the paper's reversal leg, unconditional, on the proxy days.
- **Variants that exist, not tried:**
  - all days (the daily expiries);
  - last Fridays only (monthly and quarterly);
  - exit 09:30 (one-minute bars, explore only);
  - the pre-expiry short, 07:00 → 08:00;
  - long only after a falling 07:00 → 08:00;
  - BTC only (the paper's asset);
  - open-interest or gamma conditioning (needs Deribit data we do not hold).

**4. Costs.**
- **The published size:** not available to me.
- **My inference:** the paper's significance on about 106 top-decile days needs a mean move of at least about 15 bps. Averaged over all Fridays it is likely 10–20 bps gross.
- **So it clears Finotive's 12 bps barely, if at all.** The +0.10 R bar needs about 39–48 bps gross in 2020–22 volatility and 28–35 bps in 2023–26. **Plainly: probably not.**
- **Beside:** 20 bps; Binance taker 20 bps (15 with BNB).

**5. The null.**
- **Deciding:** the same long 08:00 → 10:00 on every non-Friday day within ±30 calendar days.
  - It controls the clock time (the European open sits at 07:00–08:00) and the month's drift.
  - It still holds the smaller daily expiries, so the excess is the high-open-interest Friday part.
- **Beside:** on the same Fridays, long 2-hour windows starting at the other even hours (06:00 and 08:00 excluded).

**6. Repetitions.**
- **Trades a year:** about 104 (52 Fridays, 2 coins).
- **Independent results a year:** about 52, one cluster per Friday.
- **Expected n:**
  - explore: 152 Fridays (2020-02-07 → 2022-12-30), about 304 trades;
  - decide: 200 Fridays (2023-01-06 → 2026-10-30), about 400 trades.

**7. The split.**
- **Explore:** 2020-02 → 2022-12, on Binance's one-minute and hourly bars (both held).
- **Decide:** 2023-01 → 2026-10, on hourly bars (held).
- **Beside, deciding nothing:** the Fridays of 2017-08-18 → 2020-01-31, the low-open-interest check. The mechanism predicts about 0 there.
- **Overlap with the paper:** its 2021–22 years sit in our explore years, so explore is a replication. 2023 sits in decide, and 2024–26 is outside the paper's sample.

**8. Partner fit with IDX-TOM.**
- **Month-level correlation: about 0 expected.** It is another asset, with a 2-hour Friday hold against a 4-day index hold.
- **A combined test is possible only in part:**
  - crypto's decide years are 2023-01 → 2026-10, which is 46 of TOM's 180 decide months;
  - it would be one pre-registered month-sum over 2012–26, with the crypto line adding nothing before 2023 and the weights fixed in the plan.
- **What the partner would need:** by tom-h-plan §4's arithmetic (c = 0, TOM at t 2.31), the crypto line needs t ≈ 1.8 over its 46 months. That is a Sharpe ratio of about 0.27 a month, 1.6 times TOM's.
  - A line passing +0.10 R would carry that easily; one at +0.04 R would just make it.
- **Plainly:** possible but unbalanced, and worth planning only after a pass.

**9. The data-mining risk: low to moderate.**
- There is one canonical rule from a published result. The Friday proxy and the window are the only choices, both from the paper's own description.
- **Not trend:** a fixed clock, no price signal.
- **Not TOM:** weekly and intraday.
- It is a cousin of MARKET-1 (fading a forced flow), but on a schedule, and in BTC and ETH rather than small coins.

**Its prior:** about 5% to pass.

## 2. FUND-SQUEEZE: the post-payment come-back at extreme funding (recommended, deciding, after the owner's yes for the files)

**1. The hypothesis and its mechanism.**
- **Binance's FAQ** (https://www.binance.com/en/support/faq/introduction-to-binance-futures-funding-rates-360033525031, updated 2026-03-06, read today):
  - funding is every 8 hours at 00:00, 08:00 and 16:00 UTC by default;
  - **only positions open at the funding time pay or receive it;**
  - the actual transaction time can deviate by 15 seconds;
  - the default interest part is 0.01% per 8 hours;
  - **from 2025-05-02, a contract that hits its cap or floor moves to hourly settlement.** From 2026-01-02 it reverts after 16 quiet cycles.
  - An earlier FAQ version, seen in a search listing, moved some contracts to 4-hour settlement from 2023-10-12.
- **Who trades, and why:** at an extreme rate, the payer pays the whole rate for holding through one instant.
  - Dodging (close before, reopen after) costs a taker about 0.09–0.10% a round trip (Hyperliquid's verified 0.045% a side). **So dodging pays above about 0.10% per payment.**
  - The payers dodge and the receivers harvest (open before, close after). **Both push the price against the payers before the instant, and back after it.**
  - The line trades the after-leg.
- **Why it should persist:** funding is paid at instants. Binance's own shortening of the intervals at extremes (2023, 2025) shows the flows matter. It also cuts the incentive per payment, which is a risk.

**2. Primary sources.**
- **The mechanism:** Binance's FAQ above.
- **No paper measures price around funding times:**
  - **He, Manela, Ross and von Wachter, "Fundamentals of Perpetual Futures"** (arXiv 2212.06888v7, 2026-09-17; read https://arxiv.org/html/2212.06888v7 to 200k of 226k characters): it uses Binance's 0/8/16 UTC payments but runs no event study around them.
  - **Kim and Hansen, "The Quarter-Hour Effect: Periodic Algorithmic Trading and Return Predictability in Cryptocurrency Futures"** (arXiv 2607.09426v2, 2026; read https://arxiv.org/html/2607.09426v2 to 100k characters). On six Binance perpetuals, 2021-01 → 2024-10:
    - the signal is about 0.5 bp a boundary;
    - **excluding the 00:00, 08:00 and 16:00 settlements leaves their pattern unchanged.** So, in ordinary times for large coins, the payment instant carries nothing special. That is why this line conditions on extreme rates.
  - **Ruan and Streltsov, "Perpetual Futures Contracts and Cryptocurrency Market Microstructure"** (2025), read via Cornell's blog (https://business.cornell.edu/centers/?p=5984): activity and spreads are U-shaped within the 8-hour cycle; no returns are reported.
- **The size:** none is published, and no later work exists to show fading.

**3. The exact rule.**
- **Instruments:** Finotive's crypto CFDs that map to a Binance USDT pair with a USDⓈ-M perpetual. These are the 17 and the 13 (30 coins, BTC and ETH included), each on its own Binance spot hourly bars. A coin without funding files is out.
- **The event:** a settlement at T, from Binance's file, with rate r such that **|r| ≥ 0.10% per payment,** whatever the interval.
  - Why 0.10%: it is about a taker's round trip, where dodging starts to pay. It is fixed now, before any look.
- **The side:** r ≥ +0.10% is long; r ≤ −0.10% is short. After the payment the payers return and the harvesters leave.
- **Entry:** the open of the hourly bar starting at T.
  - The rate is fixed at T, and Binance's predicted rate shows it beforehand.
  - The FAQ's 15-second deviation means dodgers return only after about T+15 s.
  - This is a stated look-ahead of seconds, like TOM's calendar look-ahead.
- **Exit:** the close of that bar (T+1h). **No stop.** H = 1.
- **One position per coin.** Back-to-back hourly settlements are taken in sequence: the exit and the next entry fall at the same instant.
- **Variants that exist, not tried:**
  - thresholds of 0.05% and 0.20%;
  - holds of 2 and 4 hours;
  - the pre-payment leg (it needs the predicted rate, from `premiumIndexKlines`);
  - 8-hour-interval events only;
  - BTC and ETH on one-minute bars with entry at T+1 min (explore, beside).

**4. Costs.**
- **Finotive on the other coins:** a spread of 1–15 bps (the 2026-12-02 snapshot) plus a commission not yet confirmed (6 bps if it matches BTC and ETH).
  - **20 bps decides; 12 beside;** Binance taker 20 bps (15 with BNB) beside.
- **Plainly:** no size is published.
  - These coins' hourly moves run about 1–2%, so +0.10 R is about 30–60 bps net.
  - I cannot say whether it clears; the screen is the first measurement.

**5. The null.**
- The same coin, side and 1-hour hold, from each hourly bar within ±12 hours of T that starts at none of that coin's settlement times and does not overlap [T−1h, T+1h].
- This separates the payment from the episode's drift: extreme funding comes with squeezes.

**6. Repetitions.**
- **Unknown before counting.** Step 0 is format-only: from the funding files alone, with no price read, count the events per year, per coin and per month.
- **The run condition:** run only if explore gives n ≥ 200 trades in at least 24 distinct months.
- **My guesses:**
  - hundreds of events a year in 2021-like markets, tens in quiet years;
  - market-wide episodes cluster, coin-specific squeezes do not;
  - about 20–60 independent results a year.

**7. The split.**
- **Explore:** each coin's first funding month (BTC 2020-01, SOL 2020-09, and so on) → 2022-12.
- **Decide:** 2023-01 → 2026-10, the same window as EXPIRY-REV.
- **The risk inside decide:** the interval changes (4-hour settlement for some contracts from 2023-10-12; hourly after a cap from 2025-05-02).
  - The per-payment rule handles them mechanically, but the incentive per payment shrinks.
  - Print the results by interval beside.

**8. Partner fit with IDX-TOM.**
- **Month-level correlation: about 0 expected.** It is crypto, trades both sides, and holds for hours.
- **A combined test:** as for EXPIRY-REV, 2023–26 only.

**9. The data-mining risk: higher than EXPIRY-REV's.**
- There is no published result, and the threshold and window are mine. Both are fixed now, from the fee arithmetic.
- It is neither trend nor TOM.
- **The overlap with MARKET-1:** extreme funding often sits inside squeezes and liquidation waves.
  - Beside, print the share of events within 3 hours of a ±5% hourly move.
  - A pass must not be MARKET-1's wave in another dress.

**Its prior:** about 5%; the honest answer is unknown.

**The files for the owner's yes** (Iron Rule 1; I did not fetch them):
- **Source and path:** Binance's public data, `https://data.binance.vision/data/futures/um/monthly/fundingRate/<SYMBOL>/<SYMBOL>-fundingRate-<YYYY>-<MM>.zip`, each with a `.CHECKSUM` beside.
- **From the bucket's listing, read today** (`https://s3-ap-northeast-1.amazonaws.com/data.binance.vision?prefix=data/futures/um/monthly/fundingRate/BTCUSDT/`):
  - BTCUSDT: 2020-01 → 2026-11, 83 zips of 0.7–1.0 KB;
  - SOLUSDT: 2020-09 → 2026-11, 75 zips of 0.55–1.6 KB.
- **For the 30 coins:** at most about 2,500 zips, under 3 MB.
- **Terms:** those of the approved Binance kline files (decisions 2026-12-02). Their terms page was unreadable then (503) and was not re-read.
- **The columns** are unknown, because the files were not opened. The fetch's format check names them.
- **Also in the bucket, not needed now:** USDⓈ-M `premiumIndexKlines`, `markPriceKlines`, `indexPriceKlines`, and the daily `metrics` and `bookDepth`. The public README lists none of these; the bucket listing does.

## 3. The ranking

| # | Idea | Evidence | Persistence | Cost fit (Finotive ~12 bps) | Independent results a year | Data | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | **EXPIRY-REV** | peer-reviewed 2026 (FRL); mechanism in Deribit's rules | contract-fixed; open interest growing | unknown; my estimate 10–20 bps gross, so marginal | ~52 | held | **screen** |
| 2 | **FUND-SQUEEZE** | exchange's own rule; no published size | as long as funding is paid at instants; Binance shortens intervals at extremes | unknown | ~20–60 (guess; counted first) | ~3 MB to approve | **screen after count** |
| 3 | hour of day / US session | working papers, a thesis, practitioners | not shown to persist | **fails:** ~5–10 bps | 250–365 | held | no |
| 4 | turn of the candle / quarter-hour | Heliyon 2023; arXiv 2026 | from mid-2020 | **fails:** about 0.5 bp | thousands | held | no |
| 5 | CME weekend gap | none peer-reviewed | **ended:** CME 24/7 since 2026-05-29 | — | 52 (until 2026-05) | held | no |
| 6 | monthly CME / Deribit expiry | IREF 2023 (no sign stated) | — | — | 12 | held | no |
| 7 | crypto TOM | Managerial Finance 2022 (2015–21) | unknown | clears easily (multi-day) | 12 | held | no (count; a copy of TOM) |
| 8 | ETF flows | contested SSRN papers and a thesis | 2024+ | — | 250 | not held | no |
| 9 | stablecoin mints | FRL 2021 (event study) | not scheduled | — | — | not held | no |
| 10 | token unlocks, index rebalances | industry only / none | — | — | — | not held | no |
| 11 | FOMC/CPI in crypto | FRL 2026 (volatility only), a thesis | no consistent drift | — | 8–20 | calendar held | no |

## 4. Not recommended, and why

- **Hour of day / the US session.**
  - Padyšák and Vojtko, "Seasonality, Trend-following, and Mean Reversion in Bitcoin" (SSRN 4081000, 2022; the SSRN page returned 403, so I read Quantpedia's summary, https://quantpedia.com/strategies/intraday-seasonality-in-bitcoin): long 22:00–24:00 UTC, about 33% a year on Gemini 2015–21. That is about 8 bps gross for one trade a day, **below 12 bps.**
  - Quantpedia's 2024 revisit tested days of the week only and found none (https://quantpedia.com/revisiting-trend-following-and-mean-reversion-strategies-in-bitcoin/).
  - Baur, Cahill, Godfrey and Liu (UWA working paper, 2017; later Finance Research Letters): no lasting time-of-day or day-of-week regularity; markets efficient (https://research-repository.uwa.edu.au/en/publications/bitcoin-time-of-day-day-of-week-and-month-of-year-effects-in-retu/).
  - Overnight against US-hours splits (an Aalto thesis, 2017-08 → 2026-03, seen in a listing; practitioner figures) give about a 10 bps a day difference. **Below costs,** and long-biased.
- **The turn of the candle and the quarter-hour.**
  - Shanaev, Vasenin and Stepanov, Heliyon 2023 (doi 10.1016/j.heliyon.2023.e14236; PMC sat behind a CAPTCHA, so I skipped it and used the listing): about 0.58 bps a minute at :00, :15, :30 and :45, from mid-to-late 2020.
  - Kim and Hansen 2026: about 0.5 bp a boundary.
  - **Far below costs.**
- **Day of week and weekends.**
  - Caporale and Plastun, FRL 31 (2019): a BTC Monday effect, 2013–17. Aharon and Qadan, FRL (2019): Monday too.
  - Later work finds none in returns: Kinateder and Papavassiliou, FRL (2021), 2013–19; an FRL 2026 study, seen via a securities.io listing.
  - No flow is forced.
- **The CME weekend gap.**
  - Only vendor tests exist.
  - **CME moved its crypto futures and options to 24/7 trading on 2026-05-29** (CME's own releases of 2026-02-19 and 2026-06-01, seen in search listings; the page timed out). So the gap no longer forms.
- **Monthly CME / Deribit expiry.**
  - The Blasco et al. (2023) abstract states no sign for returns, and 12 events a year is too few.
  - The monthly Fridays stay as a variant inside EXPIRY-REV.
- **Crypto's turn of the month.**
  - Kumar, "Turn-of-the-month effect in cryptocurrencies", Managerial Finance 48(5) 2022, 821–829 (read the Emerald abstract): BTC, ETH and LTC, 2015-08 → 2021-08; TOM returns are significantly higher, and the TOM strategy beat buy-and-hold by about 22% a year on BTC. Vasileiou (IJBAF 2023) is mixed (seen in a listing).
  - **Against it:**
    - 12 a year, with the coins forming one cluster;
    - it is a version of TOM, and crypto has moved with stocks since 2020, so its month result likely correlates with IDX-TOM's;
    - its decide years (2022–26) hold about 58 months, so it would be held by the same gate as TOM-H.
  - Costs are not the problem: on a 4-day hold, 12 bps is about 0.015 R.
- **ETF flows.** Lim (SSRN 6592830), Fabus et al. (SSRN 7545019) and a Concordia thesis (seen in listings) disagree.
  - Returns predict flows better than flows predict returns.
  - Flows are known only after the US close.
  - The history starts in 2024-01.
  - No single primary file holds the flows.
- **Stablecoin mints.** Ante, Fiedler and Strehle, FRL 41 (2021) (the BRL working paper's abstract via listing): positive abnormal returns in the 24 hours before and after issuances of $1M or more, 2019-04 → 2020-03.
  - The "before" part cannot be traded, and issuance answers demand.
  - A VoxEU column finds no systematic effect.
  - Mints are not scheduled, and the on-chain data is not held.
- **Token unlocks.**
  - A real scheduled supply flow, but only industry studies exist (Keyrock and others, seen in listings), and the calendars are paid data.
  - Revisit it if a primary study appears.
- **Index rebalances:** no crypto study found; quarterly; small assets.
- **FOMC and CPI in crypto.**
  - FRL 2026 ("Scheduled FOMC statements and intraday macro event risk in cryptocurrency markets", seen in a listing) finds volatility, not drift, and a KSE thesis finds no consistent drift.
  - 8–20 a year. The Fed calendar is already held if ever wanted.
- **BTC and ETH funding windows as such:** Kim and Hansen show the plain 8-hour instants carry nothing extra. BTC's rate rarely reaches the level where dodging pays, so the BTC and ETH cases sit inside FUND-SQUEEZE's rule.
- **Extreme funding → the next 24 hours.**
  - One working paper, seen only on an aggregator, reports +0.506% after extreme negative funding. I cannot verify it.
  - EDGE-RESEARCH already ranked this FUNDING-FADE, 7th.
- **Leveraged-ETF / close hedging.**
  - The equity evidence is strong (end-of-day momentum from leveraged-ETF rebalancing and option hedging; seen in listings).
  - I found no crypto test. BTC leveraged ETFs exist only since 2023 and are small against BTC's volume.

## 5. Questions, each with my recommendation

1. **Screen EXPIRY-REV now, on held data?** **Yes:** an answer in hours, on data already held.
2. **Ask the owner for Binance's funding files (under 3 MB, the same source as the approved klines)?**
   - **Yes.** Then run the format-only event count.
   - FUND-SQUEEZE runs only if explore gives n ≥ 200 in at least 24 months.
3. **The R unit for short holds,** 2·ATR(20) of hourly bars × √H? **Yes;** print the bps equivalents beside.
4. **The pass bar.**
   - **Keep +0.10 R:** it is what Finotive's arithmetic needs, and it protects against a cost misjudged by 1–2 bps.
   - Print t ÷ √months beside.
   - Note that on this unit it means about 0.3 standard deviations a trade.
5. **The split:** explore 2020–22, decide 2023-01 → 2026-10, with EXPIRY-REV's 2017–20 beside? **Yes.**
6. **Finotive's commission on the other coins' CFDs.** **The owner reads one MT5 specification (for example SOLUSD).** Until then, 20 bps decides.
7. **The z register.** **Count these two in a crypto register of their own,** not on top of the index lines' 7: their data are separate. This is the supervisor's call.
8. **A combined test with TOM.** **Not before a crypto line passes.** Then the plan decides, with crypto in 2023–26 only.
9. **Binance one-minute BTC and ETH files for 2023-06 → 2026-10?** **No:** both rules live on hourly bars.

## 6. Could not read (skipped, as the brief says)

- PMC (a CAPTCHA);
- SSRN 4081000 (403);
- ScienceDirect and ResearchGate for Weiss et al. (403);
- Deribit's support pages (403);
- the unavarra repository (connection refused);
- unizar (403);
- CME's press page (timed out);
- Binance's futures fee page (did not render).

Facts marked "seen in a listing" come from search-result text, not the page itself.

## 7. A note on the progress file

`progress.md` first carried three estimated stamps that ran later than the clock. They are corrected there: the work ran 06:55–07:25Z by `date -u`.
