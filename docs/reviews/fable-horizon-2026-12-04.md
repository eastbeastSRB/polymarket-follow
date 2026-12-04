# FABLE-HORIZON — the look forward: what moves markets, deeper levels, other markets, unused data, the next directions, and my own view

*Filed verbatim by the supervisor (decisions 2026-12-04), extracted from the worker's transcript with `tools/handback.cjs`. The supervisor checked the load-bearing facts: Finotive's terms 7.10, 7.12, 8.2 and 8.8.3 read again at the source by a separate fetch (equal; 12.2 only as a summary); TOM's +0.261% a month and the gate table's z 2.33 cells against SCREEN-6's and TOM-H-PLAN's reports (equal).*

---

FABLE-HORIZON (Fable 5.2, max), 2026-12-04, 12:26Z – 12:52Z by `date -u`. One of the two cold reviews of decisions 2026-12-04 ("FABLE-REVIEW-2 APPROVED"). A review decides nothing. It ranks research; what to trade stays the owner's decision.

**The limits held.**
- Nothing in the repository changed (`git status` clean at 12:52Z). I wrote only `progress.md` in my worker folder and my scratch folder.
- No price file was opened. On F: I listed folder and file names only.
- No 2012+ Dukascopy outcome and no SCREEN-9 line on 2023+ was read or computed.
- No agent, no browser, no download, no account. FABLE-AUDIT's folder was not opened.
- The web was read for primary sources. Each is listed at the end with how much of it I read.
- My own sums use numbers already on record. They are marked "my arithmetic" and sit in scratch: `C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\FABLE-HORIZON\arith.cjs` and `C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\FABLE-HORIZON\arith.out`.

One bps is 0.01%. R is a trade's result in units of its own risk, as in the record.

---

## Page 1 — for the owner, in plain words

**Three facts first. They change the picture more than any new idea.**

1. **Finotive's own terms put a limit on your "no swap" account, and the record never weighed it.**
   - I read the terms at their source today (finotivefunding.com, terms and conditions, no date shown). Section 7.12 says a Swap-Free account "must not be used primarily to benefit from the absence of overnight financing costs".
   - It counts as misuse when more than half of a payout cycle's profit comes from trades that won only because no swap was charged. Its two examples are trades placed around the 22:00 UTC rollover, and holding a strongly trending instrument for more than a calendar week. The firm may then close the account and reject the payout.
   - **Good news for the turn of the month:** its trades last about 6 calendar days, and a normal swap would take only about a third of its gain (my arithmetic, below). So it does not live on the missing swap.
   - **Bad news for the 30-day trend line:** it is the rule's own example.
   - Every test so far assumed "no swap" costs nothing and risks nothing. That needs one written answer from Finotive.
2. **The turn of the month (IDX-TOM) is the one line still standing, and alone it is small.**
   - At the size its own past drawdown allows, it made about +0.26% a month on paper (SCREEN-6, 2026-12-04).
   - Finotive's two phases ask for +7.5% and then +5.0% (terms 8.2). At that pace both phases take about 40 months (my arithmetic, section E1).
   - Three or four lines of TOM's quality that do not move together would pass in under a year. So the real task is "two or three more lines like TOM", or one larger one.
3. **I went through 33 kinds of force that move your markets (the map, section A). None of the untested ones clears our seven points today.**
   - The reason is plain once the numbers sit side by side. Every pattern that lasts hours was real but about the size of your cost: the currency hand-off moved 2 bps against 1.5; the two crypto clocks moved 12–13 bps against 12–20.
   - Everything that survived costs holds for days: the turn of the month, the crash bounce, the crypto trend.
   - So the hunting ground is narrow and known: **holds of days, on index CFDs where your cost is about 1 bp, where someone is forced to trade on a known date.**

**What moves markets that we have not used yet:**
- **Positioning:** who holds what. Free weekly files exist from 1986 (the CFTC's), Binance publishes open interest and long/short ratios from 2020-09, and our own Polymarket recordings hold a long/short head count for 90 markets every minute. The published evidence that positioning predicts prices is weak, so this is a low-odds family.
- **The bond market's month-end cycle.** The same cash cycle that causes TOM also moves bonds (Etula and co-authors, 2020). It would be TOM's natural partner, but Finotive lists no bonds.
- **Trades of one thing against another** (one coin against another, for example). They cancel "everything moves together", which is what starved TREND-H and TOM of independent months.
- **Rule changes as experiments.** Europe and the UK move to next-day settlement on 2027-10-11. TOM's cause depends on the settlement delay, so its timing in European indices should shift. We can write that prediction down now.
- **The firm's own rules:** the challenge's arithmetic and the swap clause.
- **Your own trading record.** We measured 120,027 other traders and never you.

**The deeper levels, in a few lines:**
- Level 1 is the chart (patterns, indicators). Level 2 is a published tendency. Level 3 is the cause: someone who must trade, when, and how much. Level 4 is positioning: who is trapped right now. Level 5 is the order book. Level 6 is the rulebook of the venue itself.
- Our work found nothing at level 1, one survivor in fourteen at level 2, and both of its real leads at level 3 (the liquidation wave and the month's cash cycle).
- **A deeper edge is recognised by five questions:** who pays and why they keep paying; whether you can see the flow in public data; whether a bigger flow gives a bigger move; why cheaper traders have not removed it; and whether the pattern moved when the rule behind it changed.

**My first pick: work the goal backwards, in one afternoon (SYSTEM-MATH).**
- **What:** take the trades the screens already produced and Finotive's actual rules, and compute what a system must look like to pass the challenge and pay: how steady, how many lines, what each line is worth in months-to-pass and percent a month, and how much of each line's profit a normal swap would take.
- **Why first:** every later choice hangs on it: whether TOM alone is worth automating, how many partners to hunt for, which bar a line must clear, and whether Finotive is the right place for slow lines. It needs no new data, it takes hours, and it cannot fail to answer.
- **Then:** TOM's one frozen test, at the bar that fits a single line (E2); and your own MT5 history and live spreads (E3).

---

## A. What moves markets: the map

Status words: **tested** (where, verdict), **ruled out** (the record's reason, and whether I agree), **untested**. Sources are the record's files of 2026-12-02 to 12-04 unless a web source is named.

| # | Family | Examples | Status | Free data | Testable for the owner |
|---|---|---|---|---|---|
| | **Scheduled events** | | | | |
| 1 | The Fed's decision days | the rise before the announcement | **Tested beside** (SCREEN-7, FOMC-DAY: +0.079 R, t 4.05, 1994–2011; 2010–11 −0.017). The fade is confirmed in print: +0.49% a meeting (t 4.6) in 1994-09 → 2011-03, +0.16% (t 1.5) in 2011-04 → 2023-12 (Knox and Vissing-Jorgensen 2025, Table 4). I agree it decides nothing | the Fed's calendar, held | 8 a year: too few alone |
| 2 | The Fed's two-week cycle | even weeks after a meeting | **Tested, FAIL** (FOMC-WK +0.094 R, its gain on TOM's days). Since then the same survey reports a significant opposite cycle in 2017–21. Closed; I agree | held | no |
| 3 | Other central banks | ECB, BoE, BoJ days | **Ruled out by the literature:** no abnormal stock returns around other central banks' meetings, 1998–2016 (Brusa, Savor and Wilson 2020, as cited in the same survey). Not tested here; I would not | public calendars | no |
| 4 | Macro releases | jobs, inflation days | **Ruled out** (FLOW-IDEAS: about 10 bps a day, quoted there from memory). I agree: 10 bps is about 0.05 R on a daily index hold | public calendars | no |
| 5 | The month's turn | the payment cycle | **Tested, PASS on the screen** (IDX-TOM +0.121 R, t 3.48, +0.107 over its null); held by its plan gate | held | yes: the base line |
| 6 | Month-end rebalancing | pensions' fixed stock/bond mix | **Tested, FAIL** (REBAL-ME +0.023 R; a mid-month placebo earned the same) | held | no |
| 7 | Quarter and year ends, holidays | window dressing, pre-holiday days | Pre-holiday **ruled out** (faded after 1990; FLOW-IDEAS). Quarter and year ends are untested apart from TOM; they would be variations of TOM's days, 4 and 1 a year | held | no: too few |
| 8 | Option expiries | the stock "expiry week"; Deribit's Friday | Stocks: **ruled out** (single stocks only). I re-read the abstract today: no index result and no size. Crypto: **tested, FAIL** (EXPIRY-REV, gross 12 bps against 12 bps of cost) | held | no |
| 9 | Index changes and single-stock events | index additions, earnings days | **Untested.** Stock-level. A paper titled "The Disappearing Earnings Announcement Premium" reports the US effect gone (search summary only). Dukascopy's stock candles start in 2017 | partial | later at most |
| 10 | Government bond auctions | yields rising into supply | **Untested.** Bonds are not on Finotive's list (MKT-DATA's symbol table) | the Treasury's site | not at Finotive |
| 11 | Session opens, closes and fixes | the currency hand-off, London and New York opens, the last hour, the Tokyo fix | FX-SESSION **tested, FAIL after costs** (real before costs, +2 bps). The rest **ruled out** by INTRADAY-IDEAS (the overnight hour gone since 2021, the opening hour faded, no source for opening-range breakouts, the Tokyo fix faded). IDX-LASTHOUR **held**. I agree with each | hourly files | only where a round trip costs well under 1 bp |
| 12 | Crypto clocks | funding instants, hour of day, day of week, the CME gap | FUND-SQUEEZE **tested, FAIL** (gross 13 bps). Others **ruled out** (below costs, faded, or ended: CME trades 24/7 since 2026-05-29). I agree | held | no |
| | **Forced or mechanical flows** | | | | |
| 13 | Liquidations | the crypto wave | **Tested:** WAVE-H +82.6 ± 40.9 bps, NOT SETTLED; the polished rule on fresh months +4.5 ± 91.7, WITHHELD; MARKET-1 runs. The forced-sell side is the open lead | Hyperliquid, held | crypto only; slow to prove |
| 14 | Dealers' option hedging, leveraged funds | the last hour follows the day | **Held** (IDX-LASTHOUR): 2.5–2.7 bps a day in print against 1.1 bps of cost; no years to screen it on | 183 files to fetch | weak (section E, "stop") |
| 15 | Volatility-targeting and trend funds | selling after volatility jumps | **Untested.** Nobody in the record, and not I, read a primary source with a size. I do not propose it | — | unknown |
| 16 | Dividends and buybacks | payment dates, blackout windows | Dividend and pension payments are TOM's own cause (Etula et al.). Buybacks: untested, no source | — | no |
| 17 | Carry and funding | currency carry, the hedged funding carry | CARRY-H **shelved** (+18 bps a hold). Currency carry "earns nothing at Finotive". I agree, and section 7.12 now forbids leaning on the missing swap in either direction | — | no |
| 18 | New listings | listing pops and dumps | **Closed:** a test would answer about 2% of the time | held | no |
| | **Behaviour** | | | | |
| 19 | Slow reaction (trend) | 20-, 50-, 100-day breakouts | **Tested:** FAIL on 43 markets (+0.016 R; +0.22 in the 1980s fading to −0.07); TREND-50 and TREND-100 FAIL; crypto's TREND-H +0.168 ± 0.074 R, too few to tell | held | crypto only, unproven |
| 20 | Overreaction (bounce) | a dip in an uptrend, the sweep, the flush | **Tested:** IDX-DIP FAIL (+0.060 R, only +0.024 over its null); SWEEP FAIL (+0.02 R before costs); FLUSH FAIL as written, though +0.23 R before costs on 73 events | held | no, as written |
| 21 | Chart patterns | the compression box, zones, indicators | **Tested:** COMP-H DROP (−0.022 ± 0.038 R); the guides' extra rules added nothing (SCREEN-2) | held | no |
| 22 | Following skilled traders | leaderboards, slow traders, several at once | **Tested, NO on both venues** (COPY-H −39.1 ± 5.1 bps a copy; R8; the FIND studies) | held | closed |
| 23 | Positioning | the CFTC's weekly report, open interest, long/short ratios, crowd counts | **Untested as a signal** (only funding extremes were looked at, and showed nothing). The published evidence I could find is weak: positions follow returns more than they lead them (search summary; no currency or index study found) | CFTC from 1986; Binance from 2020-09; our recordings | weekly tests are possible; low odds |
| 24 | Attention and news | headlines, an AI reading news | **Ruled out** for now (AI-RESEARCH, 2026-11-20): no study shows it after costs, and back-tests on our months are contaminated. I agree | — | no |
| | **Cross-asset links** | | | | |
| 25 | One market leading another | the US day → Japan; stocks → the yen | **Ruled out** (FLOW-IDEAS): the "prediction" is the gap at the next open, and the CFDs trade about 23 hours. I agree | held | no |
| 26 | Rates, the dollar, oil, gold, volatility as signals | yields → stocks, the volatility index | **Untested.** The links are mostly same-day; the slow ones give about 12 results a year and cannot be decided | FRED, CBOE | no |
| 27 | The bond market's month-end cycle | Treasury yields high until two days before month-end | **Untested.** The same cause as TOM (Etula et al.) | FRED yields (close only); Bund candles from 2016-05 | not at Finotive |
| | **Regimes** | | | | |
| 28 | Volatility and crisis regimes | crash days, a "bull market only" filter | Seen in every wave number (a few cascade days carry all of it). The BTC regime filter hurt (SCREEN-4). A filter picked after a result is a new rule that needs new months | held | for sizing, not for entries |
| 29 | Decay over time | patterns shrinking after they are published | **Measured here four times:** trend by decade; the currency hand-off at half to two-thirds of print; the Fed day at a third after 2011; the Fed cycle reversed | — | use it: halve any published size |
| | **The structure itself** (added by me) | | | | |
| 30 | Rule changes | next-day settlement, 24/7 trading, shorter funding intervals | **Untested as experiments.** The EU and the UK move to next-day settlement on 2027-10-11 (ESMA, FCA); the US moved in May 2024 | public | yes, as a prediction written now |
| 31 | The firm's own rules | targets, drawdown, the swap clause, the payout review | **Never worked through** (E1) | the terms page | yes |
| 32 | Supplying liquidity | earning the spread | Not ours: on Hyperliquid the market makers gained about $208 million and front-end traders lost about $1.11 billion (Jia et al., as read by NEXT-IDEAS). A CFD account always pays the firm's spread | — | no at Finotive |
| 33 | The owner's own decisions | discretionary calls | **Never measured** (the journal is "liked, not now") | the owner's MT5 history | yes |

**How the map reads.** The record's rulings hold up: I disagree with none of the "ruled out" rows. What is left untested is either weak in print (23), not tradeable at Finotive (10, 27), stock-level with missing data (9), or not a market pattern at all (30, 31, 33). That last group is where I would look next.

---

## B. Deeper levels

**The levels at which an edge can live, and what each gave us.**

| Level | What it looks at | Where our work has been | What it gave |
|---|---|---|---|
| 1. The chart | patterns and indicators: what price just did | SWEEP, the compression breakout, the guides' checklists | Nothing: +0.02 R before costs for the sweep; −0.022 R for COMP-H over 1,469 trades. Its one lasting lesson is EDGE-RESEARCH's: a risk–reward ratio is not an edge |
| 2. The published tendency | what price tends to do on a date or after a signal | TREND-D, TREND-50/100, IDX-DIP, FOMC-WK, FX-SESSION, IDX-TOM | One survivor of fourteen deciding lines. Sizes arrive at a third to two-thirds of print |
| 3. The cause | who must trade, when, why and how much | the liquidation wave, REBAL-ME, EXPIRY-REV, FUND-SQUEEZE, and TOM once its cause is read | Both real leads (the wave, TOM), and the cleanest "no"s: a real flow whose size equals the cost |
| 4. Positioning | who holds what now, who is trapped | the 715-accounts cut, funding extremes, COPY-H's map of who trades | Copying: no. The crowd as a group loses 11.8 bps to the market, which is less than a taker's cost, so fading it pays nothing either |
| 5. The order book | who supplies liquidity, how deep, how fast | only for pricing our fills | Costs, not edges. The money at this level goes to makers and to speed |
| 6. The rulebook | the venue's and the product's own rules | hyperps' built-in premium (CARRY-H), funding paid at instants, Deribit's settlement window, and today the swap clause | Explanations and warnings. Rule changes are the cleanest tests there are |

**How to recognise a deeper-level edge: five questions.**
1. **Who is on the other side, and why do they keep paying?** A mandate, a margin call, a payment date, or a price paid for insurance or for immediacy. "Other traders are wrong" is not an answer.
2. **Can you see the flow in public data before or as it happens?** A calendar, a liquidation flag, a funding print.
3. **Does a bigger flow give a bigger move?** This is the strongest sign of a cause. Month-end reversals are two to three times larger when the month ends on a Friday, when pension and salary payments coincide (Etula et al.). Doubling the wave's size threshold raised its gain (WAVE-H's look).
4. **Why has cheaper money not removed it?** Good answers: it means holding risk at a bad moment; it is too small for large funds; the payer does not care about price and keeps growing. A bad sign: the move is about the size of a professional's cost. Then nothing is left for you.
5. **Did the pattern move when the rule moved?** The CME's weekend gap ended when CME went 24/7. The month-end selling window is set by the settlement delay (Etula et al.).

**How to use one.**
- **Hold long enough that the move is many times your cost.** From the record's own numbers (my arithmetic): the currency hand-off is 1.3 times its cost, Friday's expiry 1.0, the Fed day about 5, TOM about 7 at the deciding 5 bps (near 30 at your snapshot spread), the trend line about 10.
- **Expect half the published size** (row 29), and check the gross size against costs at that half.
- **Size by the worst cluster, not the average trade.** TREND-H's 17 coins lost together (an 80 R drawdown); TOM's five indices count as little more than one.
- **Judge a line by the month, not the trade.** The Fed-day line failed the +0.10 R bar at +0.079 R, yet SCREEN-7's own table gave it a paper return a month of the same order as TOM's.

**At what cost, and for whom.**
- **By hand at Finotive:** levels 2, 3 and 6 are reachable with a calendar and daily bars. Level 4 needs weekly or minute data read by a program. Level 5 is out of reach: a CFD account has no book to join.
- **An automated system:** the same levels, with exact timing. Finotive allows only an expert advisor that the trader has developed, owns and controls (terms 7.10), and its "2-Step Solo" account forbids them (8.8.3). On Hyperliquid a program could work at level 5, but that means competing with professional market makers.

**Three worked examples.**

1. **Two calendar effects that looked alike, and why only one lasted.**
   - The Fed's two-week cycle came from a top journal, held in three sub-periods, and nearly passed our screen (+0.094 R). It then reversed in 2017–21. The Fed's own survey explains why it was fragile: nobody had been aware of it, so nobody was being paid to bear a risk, and option prices show no extra premium in those weeks.
   - The month's turn has payers you can name. Pensions and dividends are paid at the month's turn; institutions sell beforehand to raise the cash and buy back after. The paper measures that selling in institutions' own trade records, finds the pattern in 20 of 23 countries, and shows it growing with the size of the payments.
   - **The lesson:** statistics alone could not tell these two apart. The five questions could.
2. **The liquidation wave: a true cause that is hard to bank.**
   - Level 3 gave +82.6 bps on Hyperliquid's ten months: the data names the forced seller. Level 4 sharpened it (enter only when at least 715 accounts are liquidated in the hour) and the practice months looked better still.
   - Fresh months then gave about zero, because a handful of crash days carry the whole number.
   - **The lesson:** this edge is payment for buying in a crash. It is real in kind, it arrives a few days a year, and those who collect most of it are at the scene within a second. It cannot be proven quickly, which FABLE-REVIEW's arithmetic already showed.
3. **Friday's option expiry and the currency hand-off: real flows priced at the fastest trader's cost.**
   - Both are caused by rules and working hours, both showed up in our data, and both moved about as much as a round trip costs.
   - **The lesson:** a known, forced, frequent flow is traded down until only the cheapest participant earns from it. For anyone else such a pattern is a timing aid at most: worth about 2 bps on the euro and the pound, by SCREEN-8's print.

---

## C. Other markets and assets

Costs are from the record (MKT-DATA's spread snapshot of 2026-12-02; decisions 2026-12-02/03; PROP-FIRM-FACTS and HL-FOLLOW-FACTS of 2026-11-25).

| Market or venue | Which finding or method fits, and why | Data | Costs | Now or later |
|---|---|---|---|---|
| **Finotive's 5 screened indices** | TOM. Zero commission, a spread near 1 bp and no financing: the best home for a 4-day long hold | held, 1980+ | about 1 bp | now (E2) |
| **Finotive's 7 other indices** (US30, GER40, EU50, ESP35, HK50, AUS200, CHINA50) | TOM, but only to trade it more widely after a pass. They add almost no proof: they move with the first five (TOM-H-PLAN) | downloading, 2013+ | 0.1–3.5 bps | later, beside |
| **Bonds** (Bund, Treasury notes; futures or another firm's CFDs) | The month-end cash cycle exists in bonds too (Etula et al.). It is the one candidate partner for TOM that comes from another asset class | FRED daily yields (close only, long); Dukascopy's Bund candles from 2016-05 | not read | later; not listed at Finotive |
| **Gold and silver** | Nothing found of size (FLOW-IDEAS). Trend failed there (+0.02 R) | held | 0.8 and 4.9 bps | none now |
| **Major and minor currencies** | The session hand-off is real but needs a cost well under 1 bp: at 0.8 bps my straight line on SCREEN-8's numbers gives a monthly t near 2.5, at 0.5 near 3.1, with 2008–11 still thin | hourly, held for 2 pairs to 2011 | 1.06–1.5 bps at Finotive | later, only at a cheaper venue whose costs are read first |
| **High-interest currencies** (TRY, ZAR, HUF pairs) | None. Their long drift is what a swap normally pays for, and terms 7.12 forbids living on its absence | held | 1–10 bps | no |
| **Oil and gas** | None. Dukascopy's series switch contract monthly, and spreads are 15–25 bps | flawed | high | no |
| **Finotive's 120 single stocks** | Many separate events a year (earnings), so tests could answer. But the known effects are reported gone for large US stocks, and the commission is unread | Dukascopy from 2017; dates would need a source | unread | later, low odds |
| **Crypto CFDs at Finotive** | The wave (14 of MARKET-1's 38 coins are listed) and the trend line. The trend line's 30-day holds are section 7.12's example | held | 11–13 bps on BTC and ETH | after MARKET-1's looks; trend only with Finotive's written answer |
| **Hyperliquid perps** (directly, or through Propr) | The wave's home venue; trend with hourly funding paid instead of a swap; relative trades of coin against coin. Propr's terms permit bots, weekends and news | held, complete | 9 bps a taker round trip | later; the funding cost on trend trades first (E5) |
| **Spot crypto with own money** | The trend line exactly as TREND-H measured it: spot prices, 20 bps, no funding and no swap | held | 20 bps (15 with BNB) | later; unproven (+0.17 R, too few to tell) |
| **Index and currency futures** (a futures account or a futures prop firm) | Same-day lines only (the last hour, the hand-off). Multi-day holds pay financing inside the futures price, so TOM is better at Finotive | — | not read today | later |
| **Polymarket Perps' stock, index and commodity markets** | None for now: a taker pays 0.04% a side. Their value is as data (section D) | our recordings | 8 bps a round trip | data only |

**In one line:** TOM belongs where it is. The findings that failed on cost (the hand-off) would need a cheaper venue. The findings that are unproven (the wave, the crypto trend) belong on Hyperliquid or on spot, where their costs are the ones we measured.

---

## D. Blind spots and unused data

**What the evidence points to that we have not considered.**

1. **The swap clause** (page 1). Every multi-day result should carry one more line: its mean net of a normal swap, and the share of its profit that exists only because no swap was charged.
   - TOM (my arithmetic): 6 to 8 nights at 5% a year is 8–11 bps, against about 32 bps net a trade. About two-thirds remains.
   - TREND-H: a 30-day hold at 10, 20 or 30% a year costs 0.06, 0.12 or 0.18 R against a mean of +0.168 R.
   - The price of the add-on itself is in no arithmetic either.
2. **The goal was never worked backwards.** The record prints "Finotive's arithmetic" line by line, but never asks what a system needs in total (E1).
3. **One bar for every line.** +0.10 R a trade and a z near 2.9 were born when the project hunted large crypto effects. Two things follow:
   - A line with few trades a month and a line with eighty should be judged by the month. INTRADAY-IDEAS said so for SCREEN-8.
   - The bar should match what a mistake costs. A false "yes" on TOM costs five 1-bp round trips a month. A false "yes" on a 30-position crypto system costs far more.
4. **A doubt, in one line, for FABLE-AUDIT:** TOM's frozen test is set at z 2.88 for "5 lines tried", but only lines that pass a screen ever meet the sealed years, and so far that is one line. For one line the 1% bar is z 2.33, where TOM-H-PLAN's own table gives KEEP 49% and DROP 52% at the two ends.
5. **Everything that passed or nearly passed is "long stocks at chosen times"** (TOM, the Fed day, the Fed weeks). They share one risk, so they cannot be partners for each other. FOMC-WK's gain sitting on TOM's days was this, seen once. A partner has to come from another asset class or from a relative trade.
6. **Decay is the rule, not the exception** (map row 29). The gross-size check should halve the published size first.
7. **Your real costs were never measured.** The spreads are one snapshot at an unknown moment. Three of nine screens were decided by costs.
8. **The final goal and Iron Rule 1 point in different directions.** The goal is an automated trading system; this repository may never hold code that can move money. When a line is confirmed, its expert advisor needs its own small project, with its own rules. Finotive's terms also require that you developed, own and control it.
9. **The venue is a larger risk than the model.** Finotive may reduce or reject a payout on review (terms 12.2), its public reviews show such cuts (PROP-FIRM-FACTS), and the swap clause can be read against exactly the slow lines that work. A second venue belongs in the plan.
10. **The paper behind TOM names a second leg we did not test:** selling pressure on days T−8 to T−4, then a rise over T−3 to T−1. The record's nearest print is weak (REBAL-ME's long side on those three days, +0.093 R, t 1.70), and the cause is TOM's own, so it would not be an independent partner. I rank it low (E6).

**What data we hold and do not use.**

| Data | What it holds | Used for | Not used | Ripe? |
|---|---|---|---|---|
| **Polymarket recordings** (since 2026-11-10; one copy) | Top-20 books each second and every trade of 90 markets: 41 crypto, 38 stocks, 6 indices, 4 commodities, 1 pre-IPO. Each minute: funding, and how many accounts are long and short per market | MARKET-1's prices | The stock, index and commodity markets, which trade overnight and at weekends; the long/short head counts; the 16 daily leaderboards | Not yet: 24 days. It is the one dataset nobody else has. A second copy matters more than any use today |
| **Hyperliquid, 2025-05 → 2026-11** (WAVE-H 210 GiB, FRESH 151, E's store 115, the analyzer 60) | Every account's every fill, liquidation flags, books, funding | WAVE-H, the polishing, COPY-H, the counting step | Who moves a coin ("one coin taken apart", NEXT-IDEAS); the venue-wide liquidation count as a stress signal for BTC and ETH (FLUSH's stand-in missed 210 of 244 such hours); the builder markets (17% of E's records, never parsed); S's months for any non-copy question | Only after MARKET-1's look says something |
| **Hyperliquid's early months** (EARLY, 2023-05 → 2025-05) | Price, funding and open interest each minute for 197 coins | Funding counts; BTC and ETH prices for COMP-H | Every other coin's prices; open interest as positioning | Yes, but no idea in hand clears the gate |
| **Binance** (1-minute BTC and ETH to 2023-05; hourly for 17 + 13 coins; funding for 30 coins, 2020 → 2026-11) | Prices and funding | COMP-H, TREND-H, SCREEN-3/4/9 | The 13 new coins (never opened); the funding files as a cost for TREND-H's trades; 2023+ for SCREEN-9's lines (closed) | The funding cost: yes, hours (E5) |
| **Binance, obtainable from the approved source** | Daily `metrics` files from 2020-09-01 (by the bucket's listing today; open interest and long/short ratios, columns not checked). No liquidation files are listed | — | — | Only if a positioning line is ever ordered |
| **Dukascopy daily** (44 instruments, explore years; decide years downloading, sealed) | Daily bars from 1980 | SCREENs 5–7 | For calendar lines, only the 5 indices were used; the 37 currency pairs and 2 metals have no line that clears the seven points | No idea in hand |
| **Dukascopy hourly** (EURUSD, GBPUSD, 2003-05 → 2011) | Hourly bars | SCREEN-8 | The off-hours pattern seen after the look (noted, correctly not chased) | No: cost |
| **The Fed's calendar** | 497 meetings, 1980 → 2026 | SCREEN-7 | The 2012+ dates | No line needs it |
| **The screens' own trade lists** | Every trade of every line | Each verdict | Read together: correlations between lines, month by month. This is E1's input | Yes, now |
| **The owner's MT5 history** (not held; the owner's) | Every trade you took, with real fills | — | Everything | Yes, on your word (E3) |

---

## E. The next directions, ranked

For each: the seven points of the brief, the chance of a clear answer, the cost, and what it would mean for an automated system at Finotive.

### 1. SYSTEM-MATH: the goal worked backwards (my first pick)

1. **The record:** not done. Each screen prints one line's arithmetic. EDGE-RESEARCH showed a method with no edge passes a challenge about half the time. FABLE-REVIEW's M4 said no result's worth was ever sized.
2. **The mechanism:** none to find. It is arithmetic on Finotive's rules: +7.5% then +5.0%; a fixed 9% maximum loss; 4.5% a day; a minimum payout of 1%; the swap clause; the payout review (terms 7.4, 7.5, 7.12, 8.2, 12.2, 12.3, read 2026-12-04).
3. **The size, from my first pass** (monthly steps, the daily limit and fees left out; `arith.out`):

   | What runs | Average month | Usual swing | Both phases passed | Months it takes |
   |---|---|---|---|---|
   | No edge at all | 0 | any | 35% | — |
   | TOM alone, at the size its 20.6 R drawdown allows | +0.26% | 1.37% | 87% | about 40 |
   | TOM alone, at three times that size | +0.78% | 4.1% | 56% | about 6, and its worst day (−6.0 R) would then break the 4.5% daily limit |
   | A system 1.5 times as steady as TOM (about 2.5 lines like it) | +0.90% | 3.0% | 77% | about 10 |
   | A system 2.5 times as steady (about 7 lines like it) | +1.50% | 3.0% | 92% | about 7 |

   "Steady" is the average month divided by its usual swing: 0.19 for TOM, from SCREEN-6's and TOM-H-PLAN's numbers.
4. **Units and the gate:** it is a calculation. It answers with certainty.
5. **The data:** the screens' trade lists (explore years, already opened) and the terms page. Nothing new.
6. **Tradeable:** it tells what would be, and at which size.
7. **What I expect it to say:** a system worth automating needs about 3 lines of TOM's quality that do not move together, or one line twice as strong; TOM alone is a base, not a system.

- **Cost:** 2–4 hours for one worker. The full version replaces my smooth model with the real monthly results in random order, adds the daily limit, the per-symbol loss limit, the payout rules, the add-on's price and the swap line.
- **For an automated system:** it sets the bar every later line must clear (per month, not per trade), the size to run each line at, and whether a first expert advisor for TOM alone is worth writing.

### 2. IDX-TOM: its place, and one frozen test at the bar for a single line

1. **The record:** PASS on the screen; held by the gate at z 2.88 (KEEP 28% if true). Three partner hunts failed. The supervisor's own list already names "TOM-H at a lower bar, knowingly".
2. **The mechanism:** the month's payment cycle. Pensions and dividends are paid at the turn; institutions sell before it and the new money buys after it (Etula, Rinne, Suominen and Vaittinen, Review of Financial Studies 2020; I read the abstract and introduction). Over 2003–13 the seven days around the turn held 73% of the US market's whole excess return. Twenty of 23 countries show it.
3. **The gross size:** about 37 bps a trade before costs, 32 bps after 5 bps (my arithmetic from SCREEN-6's 5 and 10 bps means), on a 4-day hold. The cost is about 1 bp.
4. **Units and the gate:** 180 month turns in 2012–26. On the excess over the null at z 2.33, TOM-H-PLAN's table gives KEEP 49% at the screen's size, 36% at the 1990–2011 size, and DROP 52% if there is nothing. With my own weights for those cases the chance of a clear word is about 4 in 10: KEEP about 1 in 4, DROP about 1 in 5.
5. **The data:** downloading, sealed.
6. **Tradeable:** yes. Five orders a month, on index CFDs with no commission; inside the swap clause as written (about 6 calendar days), subject to Finotive's written answer.
7. **My honest prior:** about 6 in 10 that the effect is at least half the screen's size in 2012–26. Against it: two search summaries report weaker US results around 2010–13, and the settlement delay it depends on has shortened since 2014.

- **A design that always answers** (for FABLE-AUDIT and the supervisor to judge; my arithmetic). Beside the KEEP and DROP ladder, write one decision line before the look: "an excess above +0.05 R keeps TOM as the base line at half size; below, it is closed". With the plan's error of 0.046 this says yes 89% of the time if TOM is as large as the screen, 82% at the 1990–2011 size, and 14% if it is nothing. Pooled with the explore years, an estimate of just +0.05 would still leave the combined excess near +0.087 with t about 3.2.
- **Its place:** the base line of a small system and the proof that the bench can confirm something. Alone it earns about +0.26% a month at full size.
- **When:** after E1, which says whether a TOM-sized line is worth confirming. The build is 3½–4 hours (TOM-H-PLAN).
- **For an automated system:** the first rule an expert advisor could run, and the simplest one possible.

### 3. OWNER-LOG: your own history and your real costs

1. **The record:** the forward journal is "liked, not now"; a spread check at the entry hours was proposed and dropped with FX-SESSION; MKT-DATA proposed a hand export of daily bars. Nobody proposed the trade history itself. The new reason: costs decided three screens, and the system is being built for a trader we have never measured.
2. **The mechanism:** not applicable.
3. **The size:** not applicable. It measures your spread at your hours, and your own results in R against the no-edge yardstick (33% wins at 1:2, 25% at 1:3).
4. **Units:** your trade count, unknown to me. It describes; it cannot prove skill after the fact.
5. **The data:** MT5's own history export and a week of spread readings at fixed hours, made by you. Nothing leaves your PC, and no key or account is touched.
6. **Tradeable:** it is your trading.
7. **My honest prior:** most hand traders' records show no edge (74–89% of EU retail CFD accounts lose; ESMA 2018, via EDGE-RESEARCH). What it shows for you is unknown, and worth knowing either way.

- **Chance of a clear answer:** certain for costs; descriptive for the rest.
- **Cost:** an hour of yours, a few of a worker's.
- **Beside it:** the forward journal can start the same day at no cost. Each call is written with entry, stop and target before the outcome. It is the only honest test of discretionary skill, and it needs about 200 calls (EDGE-RESEARCH).
- **For an automated system:** real costs for every bar, and a view of which hours and habits a program should and should not copy from you.

### 4. The two forward tests, first look 2026-12-19

- **Expect "too few to tell" from both, and say so now.** By FABLE-REVIEW's arithmetic of 2026-11-25, MARKET-1 says KEEP on 12-19 only above about +254 bps (about a 3% chance if the truth is near WAVE-H's +83), and the paper experiment's main line can see an edge of about 54 bps.
- **Before the look:** one line confirming that the split days still touch about 0.34% of the main line's copies and that no third refused day has come (decisions 2026-11-25).
- **They cost nothing to run.** MARKET-1 remains the only test that can show Polymarket behaves differently from Hyperliquid. The crash-side page is looked at again on 2027-05-08, as ruled.
- **For an automated system:** nothing before February at the earliest.

### 5. The crypto trend: its real cost first, then its better test

1. **The record:** TREND-H +0.168 ± 0.074 R, too few to tell; TREND-N not run because coins share months; the trend family failed on other markets.
2. **The mechanism:** slow reaction and retail momentum-chasing in crypto (the literature in EDGE-RESEARCH). A premium, not a forced flow.
3. **The size:** roughly 170–235 bps a trade after 20 bps, on stops near 14% (SCREEN-3, TREND-H). That is on spot, with no funding and no swap.
4. **Units:** 81 months gave an error of 0.074. Waiting cannot settle it; that would take more than a decade.
5. **The data:** held: the 30 coins' hourly prices and Binance's funding files.
6. **Tradeable:** on spot, as measured. At Finotive its 30-day holds are the swap clause's example. On perps it pays funding, which runs high exactly in up-trends.
7. **My honest prior:** about 4 in 10 that something real is there on the long side; about 1 in 10 that a re-designed test confirms it within a year.

- **Step one, hours, certain:** price TREND-H's own 1,969 trades net of the real funding a perp holder would have paid, from the funding files we hold, and net of a 10, 20 and 30% swap. No new price is read. It says whether the line is usable anywhere but spot.
- **Step two, a plan gate only:** the same idea as coin against coin, which removes the shared market move and turns 81 months into several hundred weeks. A 2025 paper in the Journal of Financial and Quantitative Analysis reports a crypto trend factor that survives costs among large coins (Fieberg and co-authors; abstract only). The 13 unopened coins are the clean sample. I do not know that the gate passes; my guess is under one half.
- **For an automated system:** a second engine of a different kind, but not at Finotive as its rules stand.

### 6. The month-end cash cycle elsewhere (low, later)

- **Bonds:** the same cause as TOM, in another asset class, so its months may move apart from TOM's. A first look could use FRED's daily yields before 2012. It cannot be traded at Finotive, so it matters only with a second venue. Prior about 15%.
- **The days before TOM** (blind spot 10): the same cause, a weak nearest print, likely tied to TOM's own months. Prior about 10%. Not now.

### Stop

- **Hour-scale scheduled flows at a taker's cost,** in currencies and in crypto. Three measured, three at about the cost.
- **The partner search among "long stocks on chosen days".** They share one risk (blind spot 5).
- **IDX-LASTHOUR stays held.** Halve its published 2.5–2.7 bps and it is about the cost; it has no years to screen it on, and its cause may have weakened since 2022 (INTRADAY-IDEAS).
- **More trend variants on currencies, metals and indices; chart patterns; copying; new coins.** The record's verdicts are clear.
- **Positioning lines** until a primary source gives a size. Mine found none.

### Change the approach

1. **Size a "yes" before testing for it.** Beside the plan gate's "can it answer?", one more line on every plan's first page: what a yes would be worth at Finotive, in months-to-pass and percent a month.
2. **Judge lines by the month,** and set the bar by what a mistake would cost.
3. **Halve published sizes** in the gross-size check.
4. **Print a swap line** beside every multi-day result.
5. **Keep a one-page scoreboard:** every line tried, its gross size, its cost, its monthly steadiness and its verdict. It is the map of this review, kept current.
6. **Write predictions for rule changes now.** For example: after 2027-10-11 the month-end timing in European indices shifts a day. It costs a paragraph, and it tests the cause itself.

---

## F. The next Fable review

**When.**
- **After the second look of the forward tests, 2027-02-06.** By then E1 is done, TOM's test is run or ruled on, Finotive has answered in writing, your history is in, and the recordings hold three months.
- **Sooner if** a frozen test says KEEP (review the road to automation before any expert advisor is written), if Finotive's answer changes the venue, or if you want to change markets.
- **Not before there is something new to judge.** A review with no new result mostly re-reads.

**What to gather or build before it.**
1. E1's table.
2. Finotive's written answer on section 7.12 for 4–6 day index holds and for longer ones; the add-on's exact name and price; which account type you hold (the "Solo" type forbids expert advisors); MT5's swap figures as they would be without the add-on.
3. Your MT5 history export and two weeks of spread readings at fixed hours.
4. A second copy of the recordings. They are still the one thing that cannot be had again.
5. The scoreboard page, and a short "rulings in force" list (asked for by FABLE-REVIEW on 2026-11-25).
6. The full texts of papers that workers could read only as abstracts, saved as PDFs in one folder: Stivers and Sun (2013); Fieberg et al. (2025); Weiss et al. (2026); Kurov et al. (2021). A reviewer can turn a PDF into text locally, as I did today for two papers.
7. The decide-year downloads finished, with their manifests.

**How a review like this helps most.**
- **Give it a decision,** not only a record: "which of these three designs", "is this plan's bar right".
- **Let it red-team one frozen plan before its freeze.** That is where a cold reader is cheapest and worth most.
- **Ask it for the expected word of every pending look,** written before the look.
- **Keep the split.** Two narrow briefs gave this one room to read primary sources.
- **Hand it the scoreboard,** so its reading goes into thinking rather than into 600 KB of decisions.

---

## Questions, each with my recommendation

1. **Run SYSTEM-MATH now?** Recommended: yes, first. Hours, no new data.
2. **The swap clause.** Will the owner (a) say which add-on the "nightly fee" is and what it costs, and (b) ask Finotive in writing whether 4–6 day index holds, and holds over a week, fall under section 7.12? Recommended: yes, before any line is automated. Meanwhile every multi-day result carries a swap line.
3. **TOM's test.** After E1: one frozen test at the bar for one line, with a decision line written beside the ladder; or hold? Recommended: the test, if E1 shows a TOM-sized line is worth collecting. FABLE-AUDIT's reading of the bar decides the design.
4. **OWNER-LOG and the journal.** Recommended: yes, on the owner's word. Read-only, local.
5. **TREND-H's funding and swap line** (hours, on trades already opened). Recommended: yes.
6. **The stop list** above. Recommended: confirm it in decisions, so these are not re-raised without a new reason.
7. **The gross-size check gains "halve the published size".** Recommended: yes.
8. **A separate small project for any expert advisor,** recorded now and founded only when a line is confirmed. Recommended: yes. It keeps Iron Rule 1 whole.
9. **The recordings' second copy before the next review.** Recommended: yes.
10. **A crypto coin-against-coin plan gate (E5, step two).** Recommended: only after question 5's answer, and only if the owner would trade crypto away from Finotive.

---

## Sources, and what I did not do

**The record, read in full:** CLAUDE.md; current-task; the plan page's "Where it stands", "The plan" and the backlog; decisions 2026-12-01 → 12-04, and the rulings of 2026-11-25; the nine research reports the brief names; page 1 of screens 1 and 3–9, of TREND-N-PLAN, COPY-H's look 1 and CARRY-H-PLAN; SCREEN-6's and SCREEN-7's tables; external-apis' sections on other venues, Binance, Dukascopy and the Fed; architecture's collector section.

**Read only in part or by search:** decisions before 2026-11-25 and COPY-H's build entries (by search); the rest of architecture (headings); code-rules (not read); SCREEN-2, COMP-H and TREND-H through their decisions entries.

**Web, 2026-12-04, with titles checked:**
- **Read at the source:** Finotive's terms and conditions (no date shown; all of it, in two parts). The CFTC's "Historical Compressed" page. Binance's public bucket listing: names and sizes only.
- **Papers read in part:**
  - Etula, Rinne, Suominen and Vaittinen, "Dash for Cash: Monthly Market Impact of Institutional Liquidity Needs", Review of Financial Studies 33(1), 2020, 75–111 (the publisher's open-access PDF from Aalto's repository): abstract and introduction.
  - Knox and Vissing-Jorgensen, "The Effect of the Federal Reserve on the Stock Market: Magnitudes, Channels and Shocks", FEDS 2026-023, dated 2025-08-25: sections 5.2, 5.4, 6 and Table 4.
- **Abstract only:** Stivers and Sun, Journal of Banking & Finance 37(11), 2013; Fieberg, Liedtke, Poddig, Walker and Zaremba, Journal of Financial and Quantitative Analysis 60(7), 2025.
- **Search summaries only, so weak:** the positioning literature; token unlocks (industry studies only); the last-hour effect after 2020 (no paper found); the earnings premium (title seen); retail positioning (none found); TOM after 2010 (mixed); the settlement date 2027-10-11 (ESMA's and the FCA's pages in the results).
- **Could not read:** the JFQA manuscript link (404); one repository copy of "Dash for Cash" (a certificate error; another copy worked).

**Not done:** no count or measurement on any data file; no check of the collector, the run folders or the PC; no reading of any venue's futures costs, so section C gives none.

---

## G. My own view, in plain words for the owner

**What you are doing.** In four weeks you built a small research lab that tells the truth. Rules are fixed before anyone looks. Years are sealed. A second program recomputes every result. A gate asks "can this even answer?" before anything is built, and since this week a screen costs hours instead of days. Very few people who trade for themselves ever build this. Most pay the market for years to learn what you learned in days.

**What you have achieved.**
- **Knowledge that saves money.** Copying good traders loses, on two venues, over 1.7 million copies. The sweep and the compression breakout have no edge once written as rules. Trend-following stopped paying on currencies, metals and indices around 2000. Clock patterns in currencies and crypto are real and about the size of your cost. Each of these is something you might otherwise have traded.
- **One line standing, with a cause behind it.** The turn of the month passed on 32 years you never tuned it on, and the cash cycle behind it is documented in institutions' own trades.
- **Two open leads:** buying after forced selling in crypto, and the crypto trend on the long side. Both are positive, and neither is proven.
- **Data:** recordings of a young exchange that nobody else holds, every fill on Hyperliquid for 18 months, and decades of daily prices with 15 years still sealed.
- **A method** that has now caught its own mistakes several times: the null that carried hindsight, the coins that shared months, the flipped bits in memory.

**How satisfied I am.** With the honesty, the speed and the record: very. With the direction of the last three days: mostly. Three things I would change.
1. **Start from the goal.** We kept asking "is there an edge?" and never asked "how big must it be for this account?". The answer is sobering and useful: TOM alone would take about three years to pass the challenge at a safe size. Knowing that changes what is worth hunting.
2. **Stop looking where your costs are the size of the prize.** Nine screens taught it: hours, no; days, sometimes. The remaining ground is narrow, and that saves you from a hundred more "no"s.
3. **Let the bar fit the question.** A bar strict enough never to be fooled also says "too few to tell" most of the time. For a line that is cheap to be wrong about, a decision with stated error rates is more honest than no decision.

**How I see the future, with numbers.**
- **That the work ends in true answers, whichever way they fall:** nearly certain. That is what the lab guarantees, and it has real value.
- **A first confirmed line by the next review:** about 1 in 4 (TOM, at the single-line bar, by my own weights).
- **A system steady enough to pass a challenge in about a year,** about three lines like TOM: perhaps 1 in 10 within twelve months. So far one of fourteen lines passed a screen, and none has passed a frozen test.
- **A system that makes "much more" through a prop account:** unlikely from published patterns alone, under 1 in 20. The patterns that are real are small, and the firm's rules (the swap clause, the payout review) lean against exactly the slow, steady lines that work.

**What grounds hope.**
- You are no longer guessing. Every idea you have from here on, your own setups included, can be tested in hours before it costs you anything.
- The one survivor is of the right kind: slow, cheap to trade, with a cause that does not depend on anyone being foolish.
- A modest, real, automated system is a reachable thing: a handful of calendar and flow lines, a few trades a week, something like half a percent to one percent a month at a controlled drawdown. That is not a fortune. It is real, and it is far more than most traders ever get to hold with proof.
- The part of the goal no screen can rule out is your own judgement. The journal would test it honestly, and it is free to start.

**My honest summary.** The process deserves confidence. The final goal deserves patience and a smaller first target: one confirmed line, then a second of a different kind, at a venue whose rules you hold in writing. If the numbers in a year still say no, you will know it for certain, and you will have paid almost nothing to find out.
