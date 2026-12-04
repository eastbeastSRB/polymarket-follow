# FLOW-IDEAS: flow and calendar ideas for SCREEN-7, with sources, exact rules and fit as TOM's partner

*FLOW-IDEAS (Opus 5.5, xhigh), 2026-12-04, 05:53–06:13Z (`date -u`). Its final report, verbatim, filed by
the supervisor (decisions 2026-12-04). Research only: no price file opened, nothing tested. Both of the
supervisor's addenda are covered: lead-lag (the owner's idea) in §5, and partner fit for TOM in each idea and §7.*

## Page 1, for the owner

**I recommend two lines that decide, and one printed beside.**

1. **REBAL-ME: month-end pension rebalancing. Decides, and is the best partner for TOM.**
   - **The idea:** Big pension and balanced funds keep a fixed stock/bond mix, for example 60/40. After stocks rise in a month, they must sell stocks in the last days of the month. After stocks fall, they must buy.
   - **The rule:** On each index, in the 3 days before the month's last trading day, go short if the index is up for the month so far, long if it is down.
   - **Why it should persist:** these funds rebalance by written policy, on the calendar, whatever the price. The money involved is in the trillions and grew through the 2000s.
   - **How often:** 12 trades a year per index, about 860 in the test years.
   - **As TOM's partner:** it never holds TOM's days and trades both sides, so its monthly result should be close to uncorrelated with TOM's.
2. **FOMC-WK: the Fed's two-week rhythm. Decides; a fair partner.**
   - **The idea:** Since 1994, US stocks have earned their premium in the "even" weeks after each Fed meeting (weeks 2, 4 and 6) and nothing in the odd weeks. That is the Journal of Finance, 2019.
   - **The rule:** Buy US500 at the open of the 9th, 19th and 29th trading day after a Fed decision. Sell at the close of the 13th, 23rd and 33rd.
   - **How often:** about 19 trades a year, about 340 in the test years.
   - **As TOM's partner:** some of its weeks land on TOM's days, so I propose dropping those weeks if the calendar leaves enough (Q3).
3. **FOMC-DAY: the day of a Fed decision. Beside only.**
   - **The evidence:** the best-proven effect of all. US500 rose about a third of a percent on decision days, 1994–2011.
   - **Why only beside:** a 2021 paper shows it disappeared after 2015, and our test years are the original authors' own sample.
   - **Its cost:** none, because it uses the same calendar as FOMC-WK.

**What you would approve:**
- **One small public calendar:** the Fed's own list of its scheduled meetings. That is about 256 dates for 1980–2011. The dates were always published ahead.
- **The lines as written.**

**Not recommended:**
- **The pre-holiday effect:** it faded in large indices after 1990.
- **Currency hedging flows at the London 4 pm fix:** too small, and mostly reversed by the next day.
- **Currencies on Fed days:** real but too small.
- **Options-expiry week:** the evidence is on single stocks only.
- **"Sell in May":** about 1 trade a year.
- **Carry:** it earns nothing at Finotive, and no price-only version exists.

**Your lead-lag idea** (one market moves, another follows) is real in the published daily data. But the documented part is the gap at the lagging market's next open. Nobody can buy before that gap, and today's CFDs trade about 23 hours, so the lag is gone. I recommend none of the lead-lag lines (§5).

## Fixed conventions (SCREEN-5/6's bench, unchanged)

- **The bars:** Dukascopy's UTC daily BID bars, with the cleaning rule, the Sunday fold and the hole rule.
- **The period:** explore years only (before 2012-01-01). Nothing dated 2012 or later is read for outcomes.
- **R** = the net move ÷ 2·ATR(20) at the bar before entry.
- **Costs:** 5 bps deciding, 10 bps beside.
- **The statistic:** m, the SE clustered by month of entry, and t.
- **Pass:** m ≥ +0.10 R **and** m beats its null, with n ≥ 200.
- **The rest:** one position per instrument; no stop, with a 2·ATR stop beside; the path and Finotive's arithmetic beside.

**The bar for short holds** (from the ATRs in SCREEN-6's 2011 example trades, not from any price file):
- 2·ATR was about 1.8% on US500, 2.4% on US100, 2.6% on UK100, 2.7% on FRA40 and 2.0% on JPN225.
- So +0.10 R net needs about **0.23–0.33% gross a trade.**
- One-day effects of about 10 bps cannot pass. That screened out several candidates from the literature's own sizes.

**The partner yardstick** (my translation of the supervisor's numbers; Q6):
- The bar scales as a Sharpe ratio a month, t ÷ √months.
- One partner at t ≥ 2.6 on 383 months is **0.133 a month.** Two partners at t ≥ 2 each is **0.102 a month.**

## 1. REBAL-ME: month-end rebalancing, signed by the month's equity move (recommended, deciding)

**The mechanism:**
- Balanced funds hold fixed equity/bond weights. A month in which stocks outperform bonds leaves them overweight in equities.
- **Who must trade:** pensions, balanced and target-date funds, and the overlay managers who use futures. They trade back near month-end, and mature pensions also raise cash then for benefit payments.
- **Why it should persist:** the trades are set by mandate, not by price. Pensions told the authors they know about it and find their committees hard to move.

**Primary source, read in full:** Campbell R. Harvey, Michele G. Mazzoleni and Alessandro Melone, "The Unintended Consequences of Rebalancing". It is Fisher College WP 2025-03-001 / Dice Center WP 2025-01, version of 2026-01-14 (SSRN 5122748; AFA 2026, NBER AP Spring 2025). I read https://www.edhec.edu/sites/default/files/2026-03/Scientific%20paper.%20ssrn-5122748.pdf.
- **The size:** one standard deviation of overweight-in-stocks means equity returns about **17 bps lower over the next day.** That is the Calendar signal; the Threshold signal gives 16 bps.
- **The pressure reverts** within about two weeks.
- **The sample:** 1997-09-10 → 2023-03-17, S&P 500 and 10-year T-note futures.
- **Where it sits:** the Calendar signal's predictive power is concentrated in the last days of the month. It peaks around the last four, and funds seem to avoid the very last day. It is absent at other times of the month.
- **When it appears:** it became significant in the early 2000s (pension allocations, cash needs, the 2006 target-date rules).
- **International:** the same signals, lagged one day, predict international indices.
- **A front-running strategy** (S&P futures against T-note futures) had a Sharpe ratio above 1, 1997–2023.

**Fading after publication:** unknown. The paper went public in early 2025, so all our years are inside its sample.
- **For:** a forced flow that grew over time.
- **Against:** publication invites front-running.

**Related but excluded:** Etula, Rinne, Suominen and Vaittinen, "Dash for Cash", Review of Financial Studies 33(1), 2020. It explains TOM by payment needs, and its unconditional pre-turn pattern is a TOM version. I did not read it.

**The exact rule:**
- **Instruments:** the 5 indices (US500, US100, UK100, FRA40, JPN225), each on its own bars.
- **The days:** day 0 is the last bar dated in the month (TOM's calendar look-ahead, stated as such). Day −k is the k-th bar before it.
- **The signal**, at the close of day −4: MTD = close(−4) ÷ close(the previous month's day 0) − 1, for the index itself.
  - MTD > 0: short. MTD < 0: long. MTD = 0: no trade.
- **Entry:** the open of day −3.
- **Exit:** the close of day −1, a 3-bar hold. It never touches TOM's window.
- **No stop.**
- **The deciding window:** 1997-09 → 2011-12, the paper's start. 1980 → 1997-08 is printed beside as a check in time: the mechanism predicts it weaker.
- **Deviations from the paper, stated before any look:**
  - the index's own month-to-date return replaces "S&P minus the 10-year T-note", because the data hold no bonds;
  - only the sign is used;
  - the hold stops at day −1, where the paper's last week reaches day 0 and day +1, which are TOM's.
  - The own-index signal also avoids the cross-market time-zone trap (§5).
- **Variants that exist and are not tried:** the Threshold signal; the signal's size; the US signal for all the indices; 4- or 5-day holds, or holding through day 0; the day +1 reversal leg; stocks minus bonds.

**The null:**
- R8: the same side and the same 3-bar hold, from a random day within 30 calendar days.
- **Excluding candidates whose hold touches days −4 … 0 or the next month's days 1–3.** Without that exclusion, the shorts' null lands on TOM's strong days and flatters the shorts.
- **Beside:** a mid-month placebo, the same rule signalled at the close of the month's 7th bar. It asks whether the reversal is specific to month-end.

**Expected trades, from the calendar:**
- **Deciding:** at most about **860** (172 months × 5), less holes and zero signals. About 172 month clusters.
- **Beside, 1980 → 1997-08:** about 654 (US500 212, US100 about 81, UK100 about 113, FRA40 about 117, JPN225 about 131).
- **A year:** 60.

**The expected size (rough arithmetic from the paper):** about 0.1–0.2 R in the years it works. That is a few tenths of a percent over 3 days at typical signals. It should be near 0 before about 2000.

**The data-mining risk:** moderate.
- The authors scanned 1–10 month-end days and the Threshold band, and chose 5 days and 2 points.
- Ours takes the paper's own window, cut to stay clear of TOM, and only the sign.
- **Is it trend?** No. It is a reversal of the month's move, only at month-end.
- **Is it TOM?** No. It holds other days, has a sign rule and a different flow. It is TOM's neighbour (Q4).

**Fit for the owner:**
- Index CFDs have no commission.
- Five correlated positions sit in the same 3 days, so the 4.5% daily limit binds on the sum.
- Easy to automate: the month-to-date sign and the bar calendar.

**As TOM's partner: the best of the set.**
- **Correlation:** it shares no day with TOM's 4 days. Its side follows the month's sign while TOM is always long. Index returns in adjacent windows are close to uncorrelated. So the expected monthly correlation with TOM is **near 0**.
  - The paper's day +1 reversal leg could add a small positive link: when MTD > 0, both a winning REBAL short and a TOM bounce.
- **Strength needed:** on its 172 deciding months, **t ≥ 1.74** as the single partner, **t ≥ 1.34** as one of two.
- **Trades a month:** about one independent result a month, as with TOM (the indices co-move).
- **The decide years 2012–23** fall in the paper's strong sample.

## 2. FOMC-WK: the even weeks of the FOMC cycle, weeks 2, 4 and 6 (recommended, deciding)

**The mechanism:**
- Since 1994, the US equity premium has been earned in weeks 0, 2, 4 and 6 of "FOMC cycle time".
- **The authors' reading:** a premium for news from the Fed, which processes information every two weeks:
  - before 1994, intermeeting rate changes clustered in even weeks;
  - after 2001, the Board's discount-rate meetings fell every two weeks;
  - fed funds futures volatility peaks in even weeks.
- **Who pays:** investors, through a risk premium, not a forced flow. **Its persistence depends on the Fed's rhythm and its communication.**

**Primary source, read in full (NBER conference draft):** Anna Cieslak, Adair Morse and Annette Vissing-Jorgensen, "Stock Returns over the FOMC Cycle", Journal of Finance 74(5), 2019, 2201–2248. I read https://conference.nber.org/conf_papers/f74573/f74573.pdf. The published sample is 1994–2016; the draft's is 1994–2013.
- **The weeks:** week 0 is days −1 … 3, where day 0 is the announcement. Week 2 is days 9–13, week 4 is days 19–23 and week 6 is days 29–33.
- **The size:** against the odd weeks, the average excess return a day is **+13.6 bps in week 0 and +10.1 bps in weeks 2, 4 and 6.** Both are significant at 1%.
- **It holds in each of** 1994–2000, 2001–07 and 2008–13.
- **It does not hold before 1994:** 1981–93 shows peaks in weeks 0 and 6 only.
- **International:** present, mostly with a one-day time-zone lag, and strongest in emerging markets.

**Fading after publication:**
- **For:** the published version says the pattern held in 2014–16, after the first draft.
- **No test after 2016 was found.**
- Its sibling, the pre-FOMC day, faded after 2015 (§3), which is a warning.

**The exact rule:**
- **Instrument:** US500 only. US100 is beside, and UK100, FRA40 and JPN225 with a one-day lag are beside.
- **The calendar:** scheduled meetings. Day 0 is the announcement day's US500 bar (the meeting's last day). Day k is the k-th US500 bar after it.
- **Week 0 is left out on purpose.** It holds FOMC-DAY's day and is the paper's own separate dummy.
- **Entry:** the open of day 9, 19 or 29.
- **Exit:** the close of day 13, 23 or 33. A 5-bar hold, long, no stop.
- **A week is taken only if** all 5 bars come before the next meeting's day −1. Otherwise it is counted, not taken.
- **The deciding window:** 1994-02 → 2011-12. 1981–1993 is printed beside.
- **Variants that exist and are not tried:** week 0 included or alone; each week separately; another US index; the international lag; short in odd weeks; the paper's later conditioning on prior declines.

**The null:**
- R8: long, a 5-bar hold, from a random day within 30 days. That is a random week, roughly half even and half odd.
- **Beside:** long in odd weeks 1, 3 and 5; the always-long 5-bar drift.

**Expected trades, from the calendar:**
- 8 meetings a year, with gaps of 30–35 trading days.
- Weeks 2 and 4 always fit; week 6 fits after about 4 gaps in 10.
- So about 2.4 weeks a cycle, **about 19 a year.** On 1994-02 → 2011-12: about 143 cycles, so **about 300–380 trades.**

**The expected size:**
- About +0.5% a week against an odd week, about +0.25% against a random week.
- That is about 0.1–0.15 R of excess at 2011's ATR. **It is near the bar.**

**The data-mining risk:** moderate to high.
- **Against it:** the pattern was found by looking at the data, and the week boundaries are the authors' choice.
- **For it:** it holds in three subperiods and after the draft, and its days follow the irregular Fed calendar, not the month.
- **Is it TOM or trend?** Neither.

**Fit for the owner:** one US500 position, about 19 weeks a year, easy to automate. Long-only, so a crash week hurts.

**As TOM's partner: a fair one, with an overlap to fix now.**
- **The overlap:** a 5-bar week meets TOM's 4-bar window in about 8 of 21 placements. So roughly **4 in 10 weeks touch TOM's days.**
  - The overlap may be systematic: the Fed often meets near a month's turn, so week 4 (days 19–23) can land on the next month's turn.
- **The correlation:** about 19% of its day-exposure would sit inside TOM's window. With both long, the expected monthly correlation is **about 0.25** (iid-day arithmetic). That is below 0.64, but it costs part of the benefit.
- **A TOM-free version** (weeks touching TOM's window not taken) brings the correlation near 0. But n falls to maybe 190–240.
- **Strength needed:** on 215 deciding months, **t ≥ 1.95** as the single partner, **t ≥ 1.50** as one of two.
- **Trades a month:** about 1.6 a month, more than TOM's one cluster.

## 3. FOMC-DAY: the pre-FOMC announcement drift (recommended beside only)

**The mechanism:**
- Stocks rise in the hours before scheduled announcements, and the rise does not reverse.
- It reads as a premium tied to policy uncertainty, paid by investors who want to be in stocks for the announcement.

**Primary source, read in full:** David O. Lucca and Emanuel Moench, "The Pre-FOMC Announcement Drift", Journal of Finance 70(1), 2015, 329–371. I read NY Fed SR 512 (revised August 2013), https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr512.pdf.
- **The size:** the S&P 500 rose **49 bps** in the 24 hours before the 131 announcements of 1994-09 → 2011-03 (t above 4.5).
- **Close to close on the announcement day:** about **33 bps**, with a Sharpe ratio of 0.84. Other days averaged under 1 bp.
- **1980–93:** 20 bps on meeting days. 1980–2011 together: 36 bps (t 4.86). 1960–79: about 0.
- **Abroad, close to close:** 29 bps (SMI) to 52 bps (CAC), with DAX, FTSE and IBEX significant. **The Nikkei shows no effect.**
- **The calendar:** 8 scheduled meetings a year from 1981. The authors exclude 4 days with discount-rate decisions.

**Fading: gone.** Alexander Kurov, Marketa Halova Wolfe and Thomas Gilbert, "The Disappearing Pre-FOMC Announcement Drift", Finance Research Letters 40, 2021, article 101781.
- **What I read:** the abstract only, at https://ideas.repec.org/a/eee/finlet/v40y2021ics1544612320315956.html. The authors' Skidmore PDF returned 404.
- **What it says:** through 2019, the drift was tied to press-conference meetings and "essentially disappeared" after 2015.
- **Another study:** a search summary also reports Ben Dor and Rosa finding none in 2011-04 → 2017-12. I did not read it.

**Why beside only:**
- Our explore years are the paper's own sample, so a pass would only reproduce it.
- Our decide years are the published fade.
- It would cost a z for a likely fail.

**The rule, if printed:**
- **Instruments:** US500, UK100 and FRA40. US100 and JPN225 beside.
- **Entry:** the open of the announcement-day bar (from 1994) or the meeting's last day (before 1994). It is a calendar signal, so there is no trap.
- **Exit:** that bar's close. Long, a 1-bar hold.
- **The 4 discount-rate days are kept:** excluding them needs hindsight.
- **The null:** R8, a 1-bar hold.
- **Expected trades:**
  - about 256 meetings, so about **637 trades:** US500 about 256, UK100 about 189, FRA40 about 192;
  - US100 about 168 and JPN225 about 203 beside;
  - 8 a year per index.
- **Timing:** the US500 bar closes after the 2:15 pm ET announcement. The paper finds the reaction after the announcement averages about 0, so it adds noise only.

**As TOM's partner: poor.**
- The Fed often meets at a month's turn, so in those months FOMC-DAY's day is one of TOM's 4 days.
- It is 1 day a meeting, and the fade is published.

## 4. The calendar for the owner's yes (I did not open it)

- **The source:** the Federal Reserve Board's FOMC calendars and its historical materials:
  - https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm, as cited by Lucca and Moench (footnote 4);
  - https://www.federalreserve.gov/monetarypolicy/fomc_historical_year.htm.
- **What it holds:**
  - **about 256 scheduled meetings for 1980–2011** (8 a year from 1981; 1980 assumed 8, unchecked);
  - **about 120 for 2012–26,** only if a line reaches a frozen test.
  - Per row: the meeting dates, and whether it was scheduled. Conference calls are marked as unscheduled.
- **Known in advance: yes, for scheduled meetings.** Before 2001-09 the Board gave the press information sheets with the dates; after that it posted them on its website.
  - Unscheduled meetings and calls were not known ahead and are excluded.
- **REBAL-ME needs no outside calendar.**

## 5. The lead-lag idea (the addendum), weighed: none recommended

**The trap, named:**
- A "prediction" that market A's day forecasts market B's next session is mostly **B's gap at its next open.** A trader acts only at or after that open, so the gap cannot be traded.
- **Two facts make it worse here:**
  - **The old index bars often open at the previous close** (SCREEN-6). An entry "at the open" there would book the gap at a stale price no one could get, which would fake an edge.
  - **The CFDs trade about 23 hours,** so the owner's JPN225 and UK100 move during US hours. The lag that cash indices show does not exist for the instrument traded.

**LL-TZ: the US day → the next Japanese (or European) session.**
- **The source:** Becker, Finnerty and Gupta, "The Intertemporal Relation between the U.S. and Japanese Stock Markets", Journal of Finance 45(4), 1990, 1297–1306. Abstract only, via IDEAS and a search summary: https://ideas.repec.org/a/bla/jfinan/v45y1990i4p1297-1306.html.
  - The US open-to-close return strongly predicts Japan's next session (1985-10 → 1988-12).
  - **Costs and transfer taxes erased the trading profits.**
  - The classic companions, not read: Hamao, Masulis and Ng (RFS 1990), and Eun and Shim (JFQA 1989).
- **The mechanism:** time zones.
- **An executable timing:** the signal is US500's UTC bar d. JPN225's first real price after it is the 00:00Z cash open of d+1, which is the predicted gap itself. The first price in our bars surely after the gap is the close of d+1, which tests an undocumented 2-day lag.
- **Variants:** 20 directed pairs × lags × open or close definitions, a scan.
- **Fade:** unprofitable after costs in the original.

**LL-US-M: the US month → other indices next month.**
- **The source:** Rapach, Strauss and Zhou, "International Stock Return Predictability: What Is the Role of the United States?", Journal of Finance 68(4), 2013, 1633–1662. Abstract via a search summary: https://econpapers.repec.org/RePEc:bla:jfinan:v:68:y:2013:i:4:p:1633-1662.
  - Lagged US monthly returns predict many markets; the mechanism is slow information diffusion.
- **Fade:** Aye, Balcilar and Gupta (Empirica 2017; abstract via search) find it time-varying. A 2022 Applied Economics follow-up (search summary) finds it much weaker in the COVID years.
- **Why not:** "US up → long the others" is cross-market momentum, a **trend version.** The month-end time-zone gap also flatters it.

**LL-YEN: stocks risk-on/off → USDJPY or AUDJPY the next day.**
- **No peer-reviewed primary source** was found, only a student thesis.
- The stocks–yen link is same-day, and FX trades 24 hours. Ranaldo and Söderlind, "Safe Haven Currencies", Review of Finance 2010, is from memory, not read.

**If the owner still wants one:** first a format-only count of stale opens (open = previous close) by index and year, which uses no outcomes. Then enter only at prices surely after the gap.

## 6. Not recommended

| Idea | Primary source | Why not |
|---|---|---|
| **Pre-holiday** | Ko and Yang, "The Pre-Holiday Premium of Ariel (1990) Has Largely Become a Small-Firm Effect Out of Sample", Critical Finance Review (2021), read: https://cfr.ivo-welch.org/published/papers/ko2021pre.pdf. Ariel, JF 45(5) 1990, via Ko–Yang. Chong, Hudson, Keasey and Littler, JIMF 24(8) 2005, 1226–1236, abstract via search. | **It faded.** On the CRSP value-weighted index, pre-holiday days returned 0.37% (1963–82) against 0.14% (1983–2019) and 0.11% (1990–2019, t 1.19). It is gone for large caps after 1990, with none in the S&P 500 after controls. Chong et al.: it declined in the US, UK and Hong Kong, turned negative in 1991–97 and was gone in 1997–2003. Below the 1-bar bar, and it needs 4 holiday calendars. |
| **4 pm fix hedge flows (FX)** | Melvin and Prins, Journal of Financial Markets 22, 2015, 50–72; ECB draft read: https://www.ecb.europa.eu/events/pdf/conferences/131216/Third_FX_Workshop_MELVIN_PRINS_Equity%20hedging%20and%20exchange%20rates%20Nov%202013.pdf | **A scheduled flow, but tiny.** A 10% relative rise in a country's equities brings about 14 bps of currency depreciation in the hour before the last fix (G10, 2004–12). 72% of it reverses by the next noon. A typical month gives 4–7 bps, about 0.02–0.03 R, below the costs. It also sits on TOM's day 0. |
| **FX on Fed days** | Mueller, Tahbaz-Salehi and Vedolin, "Exchange Rates and Monetary Policy Uncertainty", Journal of Finance 72(3), 2017, 1213–1252; SRC DP 54 read: https://www.fmg.ac.uk/sites/default/files/publications/dp-54.pdf | Short USD against G10 earned **+12.45 bps** on announcement days (t 2.43), AUD about 21.8 bps (1994–2010). That is about 0.04–0.08 R net at 5 bps, below the bar. It leans on carry, and it shares the stocks' direction on Fed days, so it is a weak partner despite being a currency line. |
| **Options-expiry week** | Stivers and Sun, Journal of Banking & Finance 37(11), 2013, 4226–4240; abstract read: https://ideas.repec.org/a/eee/jbfina/v37y2013i11p4226-4240.html | Stock-level and conditioned on option volume. I found no primary index result. |
| **Sell in May** | Andrade, Chhaochharia and Fuerst, Financial Analysts Journal 69(4), 2013, 94–105; abstract via search: https://ideas.repec.org/a/taf/ufajxx/v69y2013i4p94-105.html | It **persisted** (about 10 points a year in 37 markets over 14 new years). But it is 1 trade a year per index (about 140), a 6-month hold is ±5 R of noise, and it is not a flow. |
| **FX carry** | none needed | Zero at Finotive (swap 0). **No price-only version exists in our data:** the signal is the rate gap, which spot bars lack. FX momentum is a trend version. The forward-premium puzzle (Fama 1984) is from memory. |
| **Macro announcement days** | not read | About 10 bps a day (Savor and Wilson, JFQA 2013, from memory). Below the bar, and it needs the BLS calendar. |

## 7. The ranking, with partner fit

| # | Line | Evidence | After publication | Data fit | Trades a year (explore n) | Expected correlation with TOM | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | **REBAL-ME** | recent working paper, AFA 2026; quantities corroborated by CFTC, ANcerno and ICI data | unknown; a forced flow | own-index sign stands in for stocks minus bonds | 60 (~860; 654 beside) | **≈ 0** (no shared day; trades both sides) | **decides; the best partner** |
| 2 | **FOMC-WK** | JF 2019, three subperiods | not tested after 2016 | the Fed calendar; US500 | ~19 (~300–380) | **~0.25** (≈ 0 TOM-free) | **decides; a fair partner** |
| 3 | **FOMC-DAY** | JF 2015, t > 4.5 | **gone after 2015** | the same calendar | 24 (~637) | high in month-turn meeting months | **beside** |
| 4+ | pre-holiday, 4 pm fix, FX on Fed days, opex, Halloween, carry, macro days, lead-lag | — | — | — | — | — | no |

**Nothing found trades currencies or gold strongly enough.** The two FX flow papers (the 4 pm fix and FX on Fed days) are real but below +0.10 R at 5 bps. So the partners on offer are index lines; REBAL-ME diversifies by days and by side, not by asset class.

## 8. Questions, each with my recommendation

1. **Fetch the Fed's calendar?** About 256 dates for 1980–2011, from the Board's own pages, known ahead. The 2012–26 part (about 120) only for a frozen test. **My recommendation: yes.**
2. **FOMC-DAY: deciding or beside?** **My recommendation: beside.** Its fade is published and it partners poorly with TOM.
3. **FOMC-WK's overlap with TOM.** **My recommendation:** once the calendar is in, count from the calendar alone, before any look, the weeks that touch TOM's window. If the TOM-free weeks number **≥ 250**, the TOM-free version decides. Otherwise the canonical version decides, with the TOM-free subset beside. That fixes the choice by rule, before any price.
4. **Is REBAL-ME a TOM variation?** **My recommendation: no.** It holds other days, takes its side from the month's sign, comes from another flow, and its null excludes TOM's days. If judged too close, drop it whole rather than alter it.
5. **REBAL-ME's null.** **My recommendation:** R8 with the month-end/TOM exclusion decides, and the mid-month placebo is printed. A pass with a negative placebo excess reads as generic reversal. A stricter option: require both above 0, fixed now.
6. **The partner yardstick.** **My recommendation:** SCREEN-7 prints, beside, each line's month-level correlation with IDX-TOM's monthly result on the explore years, and its t ÷ √months. Confirm that the supervisor's bar (t 2.6, or 2 and 2, on 383 months) is meant as a per-month Sharpe ratio. Then REBAL-ME needs t ≥ 1.74 (single) or 1.34 (one of two) on 172 months, and FOMC-WK t ≥ 1.95 or 1.50 on 215 months.
7. **Each line's window from the literature** (REBAL-ME 1997-09+, FOMC-WK 1994-02+, the earlier years beside). **My recommendation: yes.** Both papers say the effect is absent earlier.
8. **The pass bar for short holds.** **My recommendation: keep +0.10 R.** It is what Finotive's arithmetic needs.
9. **Lead-lag.** **My recommendation: no line.** If wanted, first the format-only stale-open count.
10. **The z count.** SCREEN-7 adds 2 deciding lines (3 if Q2 goes the other way). **My recommendation:** fix it in the decisions entry before any look.

## Sources read this session (2026-12-04)

- **Read in full (working paper or draft):** Lucca and Moench (SR 512); Cieslak, Morse and Vissing-Jorgensen (NBER draft); Harvey, Mazzoleni and Melone (2026-01-14); Melvin and Prins (ECB draft); Ko and Yang (CFR); Mueller, Tahbaz-Salehi and Vedolin (SRC DP 54).
- **Abstract only:** Kurov et al. (IDEAS) and Stivers and Sun (IDEAS); Chong et al., Andrade et al., Becker et al., Rapach et al. and Aye et al. (search summaries of the abstracts).
- **Failed or skipped:** the Skidmore PDF of Kurov et al. (404); the NYU Stern PDF of Cieslak et al. (404); the journals' full texts (ScienceDirect, Wiley, JSTOR), paywalled and not attempted.
- **Not opened, as the brief requires:** the Fed's calendar pages.
