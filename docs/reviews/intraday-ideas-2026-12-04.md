# INTRADAY-IDEAS: intraday, session and overnight flows on indices, currencies and gold, from primary sources

*INTRADAY-IDEAS (Opus 5.5, xhigh), 2026-12-04, 06:55–07:14Z (`date -u`). Its final report, verbatim, filed by
the supervisor. Research only: no price file opened, nothing tested, nothing downloaded beyond the pages read.
The supervisor's addendum (~07:00Z, the owner's sessions) is answered in each idea and in §4.*

## Page 1, for the owner

**I recommend one line firmly, and a second only if you accept a test with no screen of our own.**

1. **FX-SESSION, the currency session hand-off. Recommended: it can be screened cheaply, and it fits TOM.**
   - **The idea:** a currency tends to weaken while its own country is at work and to recover while the other side works. Europeans buy dollars in their morning; Americans buy euros and pounds in theirs.
   - **The rule:** on EURUSD and GBPUSD, two trades a day, no overnight hold:
     - sell at the London open (07:00 London) and buy back at the New York open (08:00 New York);
     - then buy at 08:00 New York and sell at 16:00 New York.
   - **Why it should persist:** it comes from where people work and when they buy foreign currency, not from a price pattern. Papers found it in four separate samples from 1977 to 2019: bank quotes, traded futures and firm electronic prices.
   - **How often:** about 1,000 trades a year on the two pairs.
   - **Costs:** the published move is about 3 bps a trade. Finotive's EURUSD round trip is about 1.1 bps, so **it clears costs about three times at the published size.**
     - In 2014–2019 the effect was about half to three quarters as large. At half size it only just clears.
   - **The data:** Dukascopy's hourly files for the 2 pairs, 2003-05 → 2011-12. That is **208 small files, about 3–8 hours** at our polite pace.
     - The years 2012–2026 stay unopened for the deciding test. They are the same years as TOM's, so a combined test with TOM is possible.
2. **IDX-LASTHOUR, the last hour before the New York close. Optional; only as a pre-registered test.**
   - **The idea:** when stocks have moved during the day, option dealers and leveraged ETFs must trade in the same direction near the close. So US500's last hour tends to follow the day's move.
   - **The rule:** at 15:00 New York, buy US500 if it is above yesterday's 16:00 close and sell if below. Close at 16:00. One trade a day.
   - **Costs:** about 2.5 bps a trade published, against 1.1 bps. Hourly bars dilute it, and its cause may have weakened since 2022 (the boom in one-day options).
   - **The catch:** Dukascopy's hourly index data start in 2011-09. So **it cannot be screened** without opening TOM's sealed years. It could only enter a frozen test with its rule taken from the papers.
   - **The data:** 183 files for US500, about 3–7 hours.

**Your session question, answered plainly:**
- **The currencies' session hand-offs (Tokyo → London → New York) are real and documented.** Idea 1 is exactly that.
- **For the index CFDs at the London, New York and Frankfurt opens, the literature has nothing solid that survives:**
  - **The London open:** the one documented effect on indices is US futures rising in the hour before London opens. It was strong in 1998–2020, but its own authors report it **near zero since 2021.** It lost money after the bid-ask spread even before that.
  - **The New York open:** the opening hour's weakness was significant only in 1998–2010.
  - **Opening-range breakouts:** I found no solid peer-reviewed evidence on indices, and they are a trend version.
  - **The UK100, GER40 and FRA40 cash opens:** I found no primary source on a direction.
- **The last hour before the New York cash close** is the one index session pattern with good evidence (idea 2).

**What you would approve now:** 208 hourly files (EURUSD and GBPUSD, 2003-05 → 2011-12). Nothing else is needed for the screen.

---

## The common rules for every idea (proposed)

**The bars:** Dukascopy's hourly BID candles. A bar labelled HH:00Z covers [HH:00, HH+1:00) UTC.
- "Enter at hour H" = the open of the bar that starts at H.
- "Exit at hour H" = the close of the bar that ends at H.
- **The hole rule:** a window with a missing or flat bar (O = H = L = C) is not traded.

**Time zones:** every rule is written in the exchange's local clock and converted with the IANA database (`America/New_York`, `Europe/London`, `Asia/Tokyo`), never with a hand-made table.
- **US summer time:** since 2007, from the 2nd Sunday of March to the 1st Sunday of November. In 2003–2006, from the 1st Sunday of April to the last Sunday of October.
- **UK and EU summer time** (since 1996): from the last Sunday of March to the last Sunday of October.
- **Japan:** no summer time.
- **The US–UK gap:** since 2007, 4 hours instead of 5 for about 2–3 weeks in March and about 1 week around the turn of October; in 2003–2006, 6 hours for about 1 week in early April.

**The cash sessions in UTC:**

| Session | Local hours | Winter (UTC) | Summer (UTC) |
|---|---|---|---|
| New York (NYSE) | 09:30–16:00 ET | 14:30–21:00Z | 13:30–20:00Z |
| London (LSE) | 08:00–16:30 | 08:00–16:30Z | 07:00–15:30Z |
| Frankfurt (Xetra) and Paris | 09:00–17:30 CET | 08:00–16:30Z | 07:00–15:30Z |
| Tokyo (TSE) | 09:00–15:00 JST; 15:30 from 2024-11-05 | 00:00–06:00Z (06:30Z) | the same |

- **Hourly bars cannot isolate** the New York open or the London and European closes: they fall on the half hour.
- The New York close, the London and European opens, and the Tokyo open and close are on whole hours.

**The R unit for intraday holds (proposed): R = 2 × ATR20 of the hold's own window.**
- **The window's ATR20 on day d:** the mean, over the 20 prior valid days, of (the highest high − the lowest low) across that window's hourly bars.
- **Why:** intraday volatility follows the clock: quiet Asian hours, busy opens and data releases. A daily ATR would mis-scale a 1-hour or 6-hour hold. The window's own range is the stop a trader would need for that hold. It uses only past bars, and it shows costs on a visible scale (the cost in bps ÷ R in bps). The daily 2·ATR(20) goes beside.
- **The consequence:** per-trade means will be about +0.02 to +0.04 R, because the edges are a few bps against window ranges of 40–100 bps. **The bench's +0.10 R a trade cannot be the bar for lines that trade 40–80 times a month** (Q4).

**Costs at Finotive** (a round trip = the spread + the commission):
- **The spreads:** a snapshot of 2026-12-02 taken at an unknown moment (MKT-DATA), in bps:

  | EURUSD | GBPUSD | USDJPY | USDCHF | XAUUSD | US500 | US100 | UK100 | FRA40 | GER40 | JPN225 |
  |---|---|---|---|---|---|---|---|---|---|---|
  | 0.6 | 0.7 | 0.1 | 0.2 | 0.8 | 1.1 | 0.4 | 0.7 | 1.2 | 0.1 | 0.8 |

- **The commission** (decisions 2026-12-03): EURUSD 0.46 bps, XAUUSD 0.16, the indices 0. For GBPUSD I assumed the same 2.5 USD a lot a side, about 0.39 bps. That is not verified on MT5.
- **So a round trip is about 1.06 bps on EURUSD, 1.1 on GBPUSD and 1.1 on US500.**
- **No swap matters:** neither recommended line holds overnight.
- **The bench's 5 bps would kill every intraday idea,** because their gross edges are 1.5–3.5 bps. The deciding cost must come from the spreads at the exact hours traded (Q6).

---

## 1. FX-SESSION: currencies weaken in their own working hours (recommended, deciding)

### The hypothesis and its mechanism

- **Who must trade at that hour:** residents of each region buy foreign currency during their own working hours. They are importers, investors buying foreign assets and corporate hedgers, with their banks. So European currencies weaken in the European morning, and the dollar weakens in American hours.
- **The dealers' side** (Krohn, Mueller and Whelan): dealers face a steady demand for dollars at the benchmark fixes (Tokyo 09:55 JST, the ECB 14:15 CET, London 16:00); they hedge it before each fix, so the dollar rises before the fixes and falls after.
- **Why it should persist:** working hours, fixing times and non-US dollar demand are structural. It is not a pattern traders chase. It is pay to dealers for holding inventory, which is why the papers find it hard to capture at wide costs.

### Primary sources

1. **Francis Breedon and Angelo Ranaldo, "Intraday Patterns in FX Returns and Order Flow",** Journal of Money, Credit and Banking 45(5), 2013, 953–965.
   - **What I read:** the SNB working paper 2011-04, in full: https://www.snb.ch/public/asset/en/www-snb-ch/publications/research/working-papers/2011/working_paper_2011_04/publications0_en/working_paper_2011_04.n.pdf
   - **The data:** EBS transactions, 1997-01 → 2007-06, aggregated to hours.
   - **The sessions** (their Table 1): Europe 07:00–15:00 London; the US 08:00–16:00 New York. For EUR/USD, the euro session runs from the European open to the US open.
   - **The size, annualised:** EUR/USD −8.4% in the euro session and +10.0% in the US session; GBP/USD −7.1% and +9.2%; USD/CHF +9.5% and −8.8% (the franc weakens in its own hours). All are significant at 1%.
   - **Net of EBS's bid-ask:** on EUR/USD, "Sharpe Ratios of 1.3 and 0.9" for the morning short and the afternoon long. Most other pairs lost after their spreads, which were wide then.
   - **Stability:** the gap between the sessions was significant in almost every year 1997–2007, except 2004.
   - **Earlier samples, cited there and not read by me:** Cornett, Schwarz and Szakmary (Journal of Banking & Finance 1995) on currency futures 1977–1991; Ranaldo (Journal of Banking & Finance 2009) on 1993–2005.
2. **Ingomar Krohn, Philippe Mueller and Paul Whelan, "Foreign Exchange Fixings and Returns Around the Clock",** Journal of Finance 79(1), 2024, 541–578 (KMW below).
   - **What I read:** the Bank of Canada working paper 2021-48, in full: https://www.bankofcanada.ca/wp-content/uploads/2021/10/swp2021-48.pdf
   - **The data:** G9 currencies against the dollar, 5-minute quotes, 1999-01 → 2019-12. Also CME futures, ICE dollar-index futures and firm VWAPs.
   - **The windows (ET):**

     | pre-Tokyo | post-Tokyo | pre-ECB | ECB → London | post-London |
     |---|---|---|---|---|
     | 17:00–20:55 | 20:55–02:00 | 02:00–08:15 | 08:15–11:00 | 11:00–17:00 |

   - **The sizes, 1999–2019, annualised:** the euro −8.87% before the ECB fix (t −7.2) and +6.87% after the London fix (t 6.8); the pound −5.78% and +6.67%.
   - **In traded prices:** CME futures (2006–19) −5.06% (t −5.8) and +1.88% (t 2.6); firm VWAPs −6.87% and +4.18%.
   - **Costs:** at the full indicative bid-ask, most of the profit disappears; at half of it, the euro earns "8.64% and 5.46%" a year in the pre-ECB and post-London windows.

### Fading

- **Through 2019, the sign held in each subperiod.** KMW Table II, the dollar portfolio, foreign currencies against the USD:

  | Years | pre-ECB | post-London |
  |---|---|---|
  | 1999–2004 | −8.57% (t −4.8) | +7.05% (t 4.6) |
  | 2004–2009 | −4.68% (t −2.3) | +4.54% (t 2.5) |
  | 2009–2014 | −0.92% (t −0.4) | +5.20% (t 2.5) |
  | 2014–2019 | −3.14% (t −2.3) | +2.16% (t 1.6) |

- **So in 2014–2019 the two legs ran at about 75% and 47% of their full-sample size.** The morning leg vanished once (2009–14) and came back.
- **The Tokyo legs,** which are not in the rule, faded more (§3).
- **After 2019:** I found no test.
- **In nearly-24-hour instruments:** FX trades around the clock, and the pattern is present in CME futures and in firm electronic prices. So it is not an artefact of quotes.

### The exact rule (canonical: Breedon and Ranaldo's own sessions, verbatim)

- **Instruments:** EURUSD and GBPUSD, each on its own bars, both deciding, pooled.
- **Leg A, short the euro or the pound:** enter short at **07:00 London** and exit at **08:00 New York.** In UTC: both on summer time **06:00Z → 12:00Z** (6 h); both on winter time **07:00Z → 13:00Z** (6 h); US summer with UK winter (the March and late-October weeks, 2007 on) 07:00Z → 12:00Z (5 h); UK summer with US winter (about a week in early April, 2003–06) 06:00Z → 13:00Z (7 h).
- **Leg B, long the euro or the pound:** enter long at **08:00 New York** and exit at **16:00 New York.** In UTC: summer **12:00Z → 20:00Z**; winter **13:00Z → 21:00Z** (8 h). It ends an hour before the 17:00 New York rollover, when spreads widen.
- **Days:** every weekday, holidays included as the paper did, under the hole rule.
- **Stop:** none. A 2·ATR-of-window stop goes beside.
- **R:** 2 × the ATR20 of each leg's own window.
- **Executability:** every entry and exit is at a whole hour in a liquid session; FX trades continuously, so the hour's open is a price a trader could get. There is no stale-open trap. An MT5 expert advisor can act at the exact hour. By hand, it is three actions a day.
- **Variants that exist and are not tried:** KMW's windows (02:00–08:00 ET and 11:00–16:00 ET); each leg alone; EURUSD alone; other pairs (USDCHF, inverted, holding the franc shock of 2015-01-15; AUDUSD; USDJPY); the Tokyo legs; holidays excluded; the dollar portfolio; a stop.

### Costs

- **Per leg, gross, as published:** 2.7–4.0 bps a day, from annual rates of about 7–10% divided by about 252 days: the morning short about 3.3–3.5 bps; the afternoon long about 2.7–4.0 bps.
- **Finotive:** about 1.06 bps a round trip on EURUSD and 1.1 on GBPUSD, at the snapshot spread.
- **Plainly:** at the published size, it clears costs about three times; at the 2014–19 size (about half to three quarters), about 1.5–2 times; at half size with a 1.5 bps cost, it about breaks even.
- **The hours traded** (the London open, the New York morning and afternoon) are when EURUSD and GBPUSD are most liquid. The snapshot's moment is unknown, so record the real spreads at these hours (Q6).

### The null

- **Deciding:** the same pair, side and length, started at a random whole hour of the same day whose window overlaps neither canonical window. The rule must beat it.
- **Beside:** each leg alone; and "zero", since FX's daily drift is about 0 and the line goes short, then long, within each day.

### Repetitions

- **Trades:** 2 legs × 2 pairs × about 250 days, so **about 1,000 a year.**
- **Independent results:** EURUSD and GBPUSD move together against the dollar (an intraday correlation of perhaps 0.6–0.7), so the two pairs count as about 1.2–1.3; the two legs sit in separate hours; so **about 500–650 effective results a year,** or 40–55 a month.
- **Expected n:** explore, 2003-05 → 2011-12, about **8,800 trades on 104 month clusters;** decide, 2012-01 → 2026-11, about **14,900 trades on 179 months.**
- **Rough monthly strength** (my arithmetic, from Breedon and Ranaldo's net Sharpe ratios): at the published size, a monthly Sharpe of about 0.5 net, so t ≈ 7 over 179 months; at half the gross size, about 0.14, so t ≈ 1.9; at half size with a 1.5 bps cost, about 0.

### The data

- **The file path:** one file per instrument and month: `https://datafeed.dukascopy.com/datafeed/<ID>/<YYYY>/<MM>/BID_candles_hour_1.bi5`. **MM counts the month from 00 (January) to 11.** Verified in the source of dukascopy-node v1.40.0: `src/url-generator/index.ts` notes "hourly data per month", and `src/utils/date.ts` passes `getUTCMonth()` unchanged.
- **The format:** presumably the daily files' 24-byte records, with seconds counted from the month's start. **Check this on the first file** (format only).
- **The size:** at most about 744 rows × 24 bytes ≈ 18 KB uncompressed, probably 6–9 KB compressed. That is my estimate from the daily files; it is unverified.
- **Hourly starts** (`duka-meta.json`): EURUSD, GBPUSD, USDJPY, USDCHF and XAUUSD 2003-05; AUDUSD and USDCAD 2003-08; the index CFDs 2011-09-18; GER40 and US30 2013-09.
- **The split:** explore, 2003-05-05 → 2011-12-30: 104 months a pair; the first 20 days only warm up the ATR. Decide, 2012-01 → 2026-11: 179 months, unopened. **These are TOM's decide months.**
- **The minimal set for the screen:** EURUSD and GBPUSD, 2003-05 → 2011-12, **208 files, about 2 MB.** At our measured pace (25–68 files an hour at one request every 30 s, from external-apis), **about 3–8 hours.** The current script fetches daily files; an hourly fetch only adds the month folder to the path.
- **Later, and only after a pass:** the same pairs 2012-01 → 2026-11 for the frozen test. That is 358 files, about 5–14 hours, kept sealed.
- **Optional, beside:** the explore years of USDCHF, USDJPY or XAUUSD, +104 files each.

### Partner fit with IDX-TOM

- **The month-level correlation with TOM's 4-day window: expected near 0.** It is another asset class, and it goes short then long within each day, so a month's dollar trend cancels. One small channel: month-end hedging flows at the London 4 pm fix (Melvin and Prins) fall in leg B on TOM's day 0. Measurable on the 104 explore months that overlap TOM's explore trades (2003-05 → 2011-11).
- **A combined test is possible,** because its decide months, 2012-01 → 2026-11, are TOM's. The bar: TOM-H-PLAN §4 requires a single partner at c ≈ 0 to reach t ≥ 1.77 over 180 months (a monthly Sharpe of about 0.13). That gives KEEP 65% / DROP 69%. **FX-SESSION clears that bar if 2012–2026 kept more than about half of the published size.**
- **A design note:** FX-SESSION makes 40–80 trades a month against TOM's 5. In a sum weighted by R, its month sums would swamp TOM's. So scale each line's month sum by its explore-period standard deviation, fixed before the decide look (Q8).

### The data-mining risk

- **Low to moderate.**
- **For:** trading-hour conventions set the hours; they were not fitted; the pattern appears in at least four samples (1977–91, 1993–2005, 1997–2007, 1999–2019); it shows in quotes, futures and firm prices, and order flow lies behind it.
- **Against:** two published window sets exist; I take Breedon and Ranaldo's verbatim and name KMW's as a variant; the explore years 2003–11 sit in the strong era, so **a pass there is likely, and the decide years are where it could fail.** The screen should print 2003–07 and 2008–11 separately.
- **Is it TOM or trend?** Neither. It is a daily seasonal that changes side within the day.

---

## 2. IDX-LASTHOUR: the last hour before the New York close follows the day (optional; decide-only)

### The hypothesis and its mechanism

- **Who must trade:** option market makers who are short gamma, and leveraged and inverse ETFs, must buy after rises and sell after falls; they do most of it near the close, to end the day hedged or at their target leverage; late, infrequent traders add to it.
- **Persistence:** it depends on dealers being net short gamma. Since 2022 the boom in options that expire the same day ("0DTE") may have changed that. Industry and working-paper evidence suggests dealers' net gamma is now near zero or long, which damps moves. That evidence comes from search summaries only: Cboe; Adams et al.; Dim, Eraker and Vilkov (SSRN 4692190).

### Primary sources

1. **Guido Baltussen, Zhi Da, Sten Lammers and Martin Martens, "Hedging Demand and Market Intraday Momentum",** Journal of Financial Economics 142(1), 2021, 377–403 (BDLM below). **What I read:** the full paper, https://academicweb.nd.edu/~zda/intramom.pdf. **The data:** more than 60 futures, 1974-12 → 2020-05. **The finding:** the return from the previous close to 30 minutes before the close predicts the last 30 minutes; the effect reverts over the following days. **The size,** for an equal-weight portfolio of equity index futures, before costs: **6.86% a year, Sharpe 1.73,** about 2.7 bps a day. **Stability:** present in both 1974–1999 and 2000–2020. **Costs:** not modelled; they report a positive net Sharpe ratio on S&P 500 futures at a cost of one tick.
2. **Lei Gao, Yufeng Han, Sophia Zhengzi Li and Guofu Zhou, "Market Intraday Momentum",** Journal of Financial Economics 129(2), 2018, 394–414. **What I read:** the abstract only, via a search summary and IDEAS. **The finding:** on SPY, 1993–2013, the first half hour predicts the last half hour; present in ten other ETFs.
3. **Zhuo Li, Athanasios Sakkas and Andrew Urquhart, "Intraday Time Series Momentum: Global Evidence and Links to Market Characteristics",** Journal of Financial Markets 57, 2022, 100619. **What I read:** the abstract only, https://ideas.repec.org/a/eee/finmar/v57y2022ics138641812100001x.html. **The finding:** 16 developed markets, significant "both in- and out-of-sample in most countries".

### Fading

- **Against:** Carlo Rosa, "Understanding Intraday Momentum Strategies", Journal of Futures Markets 42(12), 2022, 2218–2234 (abstract on IDEAS): a sibling rule, where the overnight return predicts the last half hour, "disappears in the out-of-sample period".
- **The 0DTE era:** the mechanism may be weaker since 2022. **I found no direct test after 2020.**
- **In nearly-24-hour instruments:** the evidence comes from futures that trade nearly 24 hours. The pattern is about the cash close, which the CFD still has.

### The exact rule (canonical)

- **The instrument:** US500 decides. US100 goes beside. Its snapshot spread is lower (0.4 bps), but the papers' market is the S&P 500.
- **The signal:** the close at 15:00 New York ÷ the close at 16:00 New York on the previous US trading day − 1. Positive: long. Negative: short. Zero: no trade.
- **Entry:** 15:00 New York = **19:00Z in summer, 20:00Z in winter.**
- **Exit:** 16:00 New York = **20:00Z or 21:00Z.** The CFD trades on to about 16:15 New York, so the exit is a live price.
- **Clock:** only US summer time matters (`America/New_York`).
- **Days:** a day with either bar missing or flat is not traded; early-close days (about 3 a year) stay in, as noise; leaving them out is a variant.
- **Stop:** none.
- **R:** 2 × the ATR20 of the 15:00–16:00 New York bar.
- **Executability:** the signal uses two CFD prices seen before entry, and the CFD trades continuously at 15:00. There is no stale-open trap.
- **The hourly compromise:** the papers trade the last 30 minutes, but hourly bars force the last 60. The extra half hour (15:00–15:30) adds noise, which cuts the per-trade Sharpe by about √2.
- **Variants not tried:** the last 30 minutes (Dukascopy's minute candles start 2011-09-18, but at one file a day that is about 3,800 files); the first half hour as the signal (Gao et al.); a threshold on the signal (Rosa); US100; the TOM-free version; the European closes, which fall on the half hour.

### Costs

- **As published:** about 2.5–2.7 bps a trade gross. That is BDLM's portfolio figure; a single index should be similar or a little less.
- **Finotive:** about 1.1 bps on US500, 0.4 on US100.
- **Plainly:** at the published size, it clears costs about twice; after the hourly dilution, my rough arithmetic gives a monthly Sharpe of about 0.17 net, just above the partner bar of about 0.13; **below the full published size, it does not clear the partner bar.**

### The null

- **Deciding:** a random side in the same hour; its mean is about 0 less costs. The rule must beat it.
- **Beside:** always long in the last hour (BDLM's "Always Long").

### Repetitions

- **Trades:** about 250 a year on US500. US100 adds little (correlation about 0.9).
- **Expected n:** decide 2012-01 → 2026-11, about **3,750 trades on 179 months.**

### The data

- **The files:** US500 hourly, 2011-09 → 2026-11, **183 files, about 3–7 hours.**
- **No explore/decide split is possible inside the rules.** The index hourly data start 2011-09-18. So before TOM's sealed decide years there is only a stub of about 75 trading days (2011-09-18 → 2011-12-30), which serves **a format check only.** Exploring on 2012 or later would open TOM's decide years: it reveals the market's drift, which TOM's null depends on. I recommend against it.
- **A caution on quality:** Dukascopy's index candles from before its tick history began may come from another source. The tick history starts 2012-01-16 for US500 and 2013-01-01 for the others. Check the stub's format.
- **So IDX-LASTHOUR can enter a frozen test only with its rule fixed now from the papers.**

### Partner fit with IDX-TOM

- **The correlation:** about 4 of its ~21 trades a month fall on TOM's days. Those days are more often up, so the line is more often long there. My arithmetic, assuming independent hours, gives a correlation of about 0.05–0.1. A TOM-free version (skip TOM's 4 days) gives about 0 and loses 19% of the trades.
- **A combined test** is possible on the same 2012–26 months. With FX-SESSION as a second partner, each would need t ≥ 1.34. TOM-H-PLAN §4 gives KEEP 87% / DROP 89% if both are as strong as assumed.

### The data-mining risk

- **Moderate.** Against: the half-hour windows were chosen after scans (Gao et al.). For: it was replicated across 60 futures, 16 countries and two subperiods.
- **Is it trend?** **Yes, in form:** time-series momentum at the one-day scale, and the bench's daily trend lines faded. But its stated cause is a flow, and its horizon is one hour.
- **Is it TOM?** No.

---

## 3. Not recommended, and why

### The overnight drift at the European open

- **The rule:** long US500 from 07:00 to 08:00 London. This is the owner's "London open for indices".
- **The sources:** Nina Boyarchenko, Lars C. Larsen and Paul Whelan, "The Overnight Drift", Review of Financial Studies 36(9), 2023, 3502–3547 (NY Fed Staff Report 917, read in full: https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr917.pdf); the authors' update, Liberty Street Economics, 2026-07-01: https://libertystreeteconomics.newyorkfed.org/2026/07/the-disappearing-overnight-drift/
- **What they found:** on the E-mini, 1998–2020, **1.48 bps a day** in the hour 02:00–03:00 ET (3.7% a year). It was significant in both halves of the sample. It followed Europe's clock in the weeks when the gap was 4 hours.
- **Why not: it is gone, by its own authors.** Even in-sample, its Sharpe of 1.1 fell to **−0.5 after the bid-ask spread.** Since 2021 it "has averaged close to zero", in the Nasdaq and Dow futures too. At Finotive it would be 1.48 bps gross against 1.1 bps of cost.

### The US opening hour (short 09:30–10:30 ET)

- **The source:** the same paper, its Table I and §C. **What they found:** −1.2 bps (t 2.6) over 1998–2020.
- **Why not:** the effect was large only in 1998–2010 and in recessions, and **slightly positive and insignificant in 2011–2020;** the hour starts on the half hour, so hourly bars cannot isolate it.

### The overnight/intraday split (long US500 from the cash close to the cash open)

- **The sources:** Boyarchenko et al. above. Cliff, Cooper and Gulen (2008) and Kelly and Clark (2011) I know only from memory; I did not read them.
- **Why not:** it is the equity premium moved to the night, and its core hour is gone since 2021; it earns about 2–3 bps a night against 1.1 bps of cost; it is long-only, and it holds TOM's nights, so it is correlated with TOM.

### Opening-range breakouts on index CFDs at the London or New York open

- **The sources:** none solid. Tsai et al. (IEEE Access 2019) and Holmberg et al. (2013, on crude oil) I saw only in search summaries. A practitioner's replication on five index CFDs, 2015–2026, reports the gross result reproduced and the net zero. It is a blog, not evidence.
- **Why not:** I could read no peer-reviewed index evidence; a breakout is a **trend version,** and the trend family faded on these markets.

### A direction at the UK100, GER40 or FRA40 cash open

- **The sources:** none found. **The literature has nothing solid.** GER40's hourly data start only in 2013-09 in any case.

### The London–New York overlap

- **The source:** KMW, the window from the ECB fix to the London fix (08:15–11:00 ET).
- **Why not:** the overlap is known for volume and volatility, not a direction. The dollar portfolio there moved +0.34% a year (t 0.37).

### The Tokyo-fix legs (USDJPY up before 09:55 JST, down after)

- **The source:** KMW above. **What they found:** real. After the Tokyo fix the yen rose +7.94% a year, 1999–2019.
- **Why not:** the dollar portfolio's Tokyo legs fell to about a third to 40% of their size in 2014–19; after half the bid-ask spread, the Tokyo trade lost on EUR and GBP after about 2013 and was flat on the yen. **Beside at most** (+104 files).

### Gold by session (up overnight, down in the New York day)

- **The sources:** abstracts only, from IDEAS (Springer's page needs a sign-in): L. E. Blose and V. Gondhalekar, "Overnight Gold Returns", Applied Economics Letters 21(18), 2014, 1269–1272; Blose, Gondhalekar and Kort, Journal of Economics and Finance 42(3), 2018, 526–549.
- **What they found:** on COMEX gold, 1985–2012, overnight returns were positive and day returns negative. But the effect "weakened substantially over the years".
- **Why not:** the abstracts give no sizes. Too thin to spend a z on.

### Intraday momentum in currencies

- **The source:** BDLM, Table 6 (currency futures). **Why not:** about 0.85% a year gross, about 0.3 bps a day. That is far below Finotive's costs.

### The end-of-day reversal

- **The source:** Baltussen, Da and Soebhag (Notre Dame working paper "EOD"), seen only in a search summary. **Why not:** it is about single stocks, not indices.

### Month-end hedging at the 4 pm fix; the pre-FOMC drift

- **The sources:** FLOW-IDEAS (Melvin and Prins; Lucca and Moench; Kurov et al.). **Why not:** already ruled out there. The first is tiny and reverses; the second faded after 2015.

---

## 4. The ranking

| # | Line | Evidence | After publication; in 24-hour instruments | Cost fit at Finotive | Trades a year | Data | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | **FX-SESSION** | JMCB 2013 and JF 2024, plus 1995 and 2009 via them | held through 2019 in quotes, CME futures and firm prices; 2014–19 at about ½–¾ | about 3 bps vs about 1.1: **×3 published, ×1.5–2 recently** | about 1,000 (about 550 effective) | **208 files, 3–8 h**; its decide years are TOM's | **decides; a clean partner** |
| 2 | **IDX-LASTHOUR** | JFE 2021, JFE 2018, JFM 2022 | held to 2020 in futures; its cause may be weaker since 2022; a sibling faded | about 2.5 vs 1.1: ×2, less on hourly bars | about 250 | 183 files, 3–7 h; **no explore years** | **optional, decide-only** |
| 3 | The Tokyo fix (USDJPY) | JF 2024 | faded after about 2013, net | about 0.8 vs about 0.6 bps | about 250 | +104 files | beside at most |
| — | The overnight drift, the US opening hour, the overnight split, opening-range breakouts, the European opens, the overlap, gold, FX momentum | — | gone, insignificant or without a source | — | — | — | no |

**Session ideas against the owner's list:**
- **The London open:** for currencies, yes: FX-SESSION's leg A starts there; for indices, the documented effect is gone.
- **The New York open:** for currencies, yes: the hand-off at 08:00 New York; for indices, the opening hour faded, and hourly bars cannot isolate 09:30.
- **The overlap:** it has no direction.
- **The Tokyo–London–New York hand-offs:** yes, for currencies. That is FX-SESSION.
- **The cash close against the CFD:** the New York close, yes (IDX-LASTHOUR); the European closes fall on the half hour.

---

## 5. Questions, each with my recommendation

1. **Approve the FX hourly download for the screen?** EURUSD and GBPUSD, 2003-05 → 2011-12: 208 files, about 3–8 hours, at the approved pace with the 503/429 rules. **My recommendation: yes.**
2. **Add USDCHF, USDJPY or XAUUSD beside, at +104 files each?** **My recommendation: not now.** None of them adds a deciding line, and the screen should stay cheap.
3. **IDX-LASTHOUR: a decide-only line, or held?** It cannot be screened without opening TOM's sealed years. **My recommendation: hold it until FX-SESSION's screen reports.** If a combined test with TOM is then planned, add it only if you accept a rule fixed now from the papers. In that case, download US500 2011-09 → 2026-11 (183 files) and open only the 2011 stub, for its format.
4. **The pass bar for intraday lines.** +0.10 R a trade assumes about 5 trades a month. These lines trade 40–80 times a month at about +0.02–0.04 R. **My recommendation: judge them by the month:** t ≥ 2.0 over the explore months (a monthly Sharpe of about 0.2, above TOM's 0.18 on its own explore years); the mean still above 0 at twice the deciding cost; beating its null, with n ≥ 200. Finotive's arithmetic is printed beside, as the bench does.
5. **The R unit: 2 × the ATR20 of the hold's own window?** **My recommendation: yes,** with the daily 2·ATR printed beside.
6. **The deciding cost.** The spreads are a snapshot at an unknown moment, and these edges are only 2–3 times the cost. **My recommendation:** you note MT5's live spread on EURUSD, GBPUSD and US500 at the entry and exit hours on 5 weekdays, a screenshot each. The hours are 06:00/07:00Z, 12:00/13:00Z and 19:00–21:00Z. The deciding cost is then the larger of 1.5 bps and the worst round trip seen, with 3 bps printed beside. Until then, 1.5 bps decides.
7. **Finotive's news rules.** Leg B holds through the 08:30 ET US data releases and the 14:00 ET Fed announcements. Many prop firms restrict trading around high-impact news, and I have not seen Finotive's rule. **My recommendation:** you check it. If holding through news is restricted, a variant that skips those days is fixed before any look.
8. **The combined test's weights.** **My recommendation:** scale each line's month sum by its explore-period standard deviation, fixed before the decide look, so FX-SESSION's many trades do not swamp TOM.
9. **Carve index explore years out of 2012–2026?** **My recommendation: no.** It would spend TOM's sealed years.

---

## Sources read this session (2026-12-04)

- **Read in full** (working papers or drafts): Breedon and Ranaldo (SNB WP 2011-04); Krohn, Mueller and Whelan (Bank of Canada SWP 2021-48); Baltussen, Da, Lammers and Martens (the JFE PDF on Zhi Da's page); Boyarchenko, Larsen and Whelan (NY Fed SR 917), and their Liberty Street update of 2026-07-01.
- **Abstract only:** Gao, Han, Li and Zhou (via a search summary); Li, Sakkas and Urquhart (IDEAS); Rosa (IDEAS); Blose and Gondhalekar, and Blose, Gondhalekar and Kort (IDEAS).
- **Search summaries only:** the 0DTE studies (Cboe; Adams et al.; Dim, Eraker and Vilkov); Tsai et al.; Holmberg et al.; the EOD paper.
- **Code read:** dukascopy-node v1.40.0 on GitHub (`src/url-generator/index.ts`, `src/utils/date.ts`), for the hourly path. Its current master builds a different URL.
- **Skipped or failed:** Springer's article page (it redirects to a sign-in); the University of Reading repository (a bot wall); Nottingham's repository and STOXX's page (403 each); two Dukascopy forum threads (410 each).
- **Local files read:** the brief's list, and `duka-meta.json` for the hourly start dates only. No price file was opened.
- **Paper PDFs:** WebFetch saved them in this session's `tool-results` folder; converted to text, for reading only, in the worker's scratch folder.
