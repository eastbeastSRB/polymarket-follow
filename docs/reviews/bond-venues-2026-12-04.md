# BOND-VENUES: report (2026-12-04, 15:25Z to 15:42Z by `date -u`)

*Filed verbatim by the supervisor (decisions 2026-12-04), extracted from the worker's transcript with `tools/handback.cjs`. Facts about venues, read 2026-12-04, each marked read or weak; nothing here is advice. **The hold, corrected by the supervisor:** TREASURY-EOM enters at the close of T−3, the month's fourth-last trading day, and exits at the close of T, so it holds 3 nights (the brief's "third-last" was the supervisor's slip; the report prices the 3-night case).*

---

Method: WebSearch and WebFetch only. No account, sign-up, download, key or browser. Nothing about the owner was sent anywhere. Each fact is marked **read** (I read the venue's own page and it shows a date or was fetched 2026-12-04) or **weak** (a search summary of the venue's page, or a review site). "undated" means the page shows no date; its footer is only "© 2026". Several pages (IBKR, Apex, Take Profit Trader, CME, E8's docs) refused or timed out, so their figures are weak.

## What the project's earlier survey already holds

`prop-firm-facts-2026-11-25.md` covers 12 firms (Propr, Finotive, FTMO, FundedNext, The5ers, Breakout, HyroTrader, CFT, BrightFunded, E8, HyperPnL, MyFundedPerps). Its subject was crypto and copying rules.
- It holds nothing on bonds or Treasury futures.
- Two items carry over: every funded account at those firms is simulated, and FTMO's futures page was read for its copying ban only.
- It listed Topstep, Alpha Capital, Funding Pips, Blue Guardian, Fintokei and OANDA Prop Trader as "not read". I read Topstep, Funding Pips and Alpha (weak) below. Blue Guardian and Fintokei I did not reach.

## Page 1, in plain words for the owner

**Two facts shape everything.**
1. The trade has to be held through the night, and some months across a weekend.
   - Entry at the third-last day's close and exit at the last day's close is 2 nights.
   - A weekend falls inside when the month's last trading day is a Monday or a Tuesday: about 2 months in 7 (my arithmetic).
   - If the line really needs 3 returns, entry is at the fourth-last close, which is 3 nights. The brief says "3 nights"; the cause-test text says "third-last close". Please say which one is meant. I priced the longer one where a nightly charge exists.
2. Most places that offer Treasuries do not allow that hold.

**Kinds of venue, and what they offer**

1. **Futures prop firms** (CME ZN, the 10-year note future).
   - Nearly all of them make you flat every day, so the hold is impossible. **Read:**
     - Topstep: flat by 3:10 pm CT, "does not permit holding positions from one session to the next" (2026-10-28).
     - Earn2Trade: "You cannot hold open positions or working orders overnight", flat by 3:50 pm CT.
     - The Trading Pit's Prime and Instant accounts.
     - Top One Futures (2026-10-01) and MilTraders (2026-09-16).
   - **Weak:** Apex (4:59 pm ET), Take Profit Trader (4:55 pm ET auto-close), FTMO Futures, Alpha Futures sim accounts.
   - **Two firms allow overnight and weekend holds, and both list ZN:**
     - Phidias, Premium account.
     - Elite Trader Funding, Diamond Hands and Direct-To-Funded (DTF).
   - Both restrict automation (see the table).
   - Two other futures firms have no Treasuries at all: FundedNext Futures (2026-09-30) and The5ers futures (2026-10-12).
2. **CFD prop firms.**
   - I found none that lists a bond CFD. The lists I could read are FX, metals, indices, energy, crypto and stocks.
   - Read: FundedNext CFD (2026-11-26), Funding Pips, FTMO US (42 FX pairs plus 7 instruments).
   - Not readable or not found: FTMO's own symbol page (JavaScript), E8, Blueberry Funded, Moneta Funded, Alpha Capital.
3. **CFD brokers, your own money.**
   - A 10-year note CFD exists at IC Markets EU, IG, Saxo, OANDA, Pepperstone and XTB.
   - The spread is about 2.9 to 6 bps of price, a full round trip.
   - IC Markets EU lists no overnight charge, and EU retail leverage is up to 1:5.
   - Small sizes are possible (IG minimum 0.01).
   - Automation: EAs are allowed at IC Markets EU; IG has a REST API for retail clients.
4. **Futures brokers, your own money** (ZN, or the micro 10-year yield future).
   - ZN's quoted spread is 1 tick, 1.47 bps of price, and the commission adds about 0.3 bps: about 1.7 to 2 bps in all. This is the cheapest and matches the cause-test's 2 bps.
   - Open to a European retail trader: IBKR (weak), NinjaTrader EU (Germany, Netherlands, Austria; read), Topstep Brokerage (listed products read; eligibility not stated).

**The cheapest few by cost**
1. CME ZN, about 1.7 to 2 bps.
2. IC Markets EU's UST10Y CFD, about 2.9 bps and no swap.
3. IG's CFD, about 3.8 bps, with funding built into the spread.
4. Saxo, about 6 bps (weak).

**What it means for a $10K account**
- One ZN contract is about $106K of notional, which is 10.6 times a $10K account (my arithmetic).
  - Initial margin is about $2,060 (weak, undated broker tables).
  - The cause-test's monthly swing (sd 71.8 bps, using the par-bond series as a proxy) is about $760 per trade, or 7.6% of $10K.
  - Its worst month in 2019-26 (−112 bps) is about −$1,190, or 12% of $10K.
  - On $100K those are 0.8% and 1.2%.
- The micro 10-year yield future is worth $10 per basis point of yield (CFTC filing, weak). That is about $12K of 10-year-note exposure, by my estimate. On those terms one trade swings about $90 and the worst month is about −$140.
- The line's mean after a 2 bps cost is about $175 a month per ZN contract, or about $20 per micro contract. At a 4 bps cost it is +14.5 bps, and each extra bp of cost takes off 1 bp.
- CFD sizes scale smoothly. IG's minimum 0.01 is about $106 of notional on the global page's terms.

**What it means for automation**
- Fully automated entry and exit is allowed on a broker account (MT5 EA, IG API, IBKR API, a futures-broker API).
- Both overnight prop firms restrict it.
  - Phidias forbids "fully automated trading algorithms", but allows semi-automated use if the trader "actively monitors and manually adjusts all trades".
  - ETF requires "ETF's written authorization" for bots, EAs and algos, and authorises only named trade copiers.
- With one trade a month, an alert plus a hand-placed order fits the semi-automated wording. That is my reading, and only the firm's support can answer it in writing.

**Which venues fit the line's mechanics.** I state fit, not a recommendation.

| Mechanic | Fits | Does not fit |
|---|---|---|
| Overnight hold | Phidias Premium, ETF DH and DTF, all brokers | Topstep, Earn2Trade, The Trading Pit Prime and Instant, Apex, TPT, FTMO Futures, Alpha sim |
| Weekend inside the hold | Same as above; the Trading Pit Classic does not (weak) | The Trading Pit Classic |
| Fully automated | Brokers | Both overnight prop firms (restricted) |
| Bond instrument exists | See table | CFD prop firms read |

## The comparison table

Costs are a full round trip in bps of price unless noted. Prices used: ZN Mar-2027 105.984 (bid 105.969, ask 105.984; Yahoo delayed quote "as of 10:20:19 AM EST", date not shown, fetched 2026-12-04); IG's 10599 index points (about 105.99).

| Venue | Instrument | Costs | Minimum size and risk | Rules | EA or API | Price | Sources |
|---|---|---|---|---|---|---|---|
| **Phidias, Premium** (futures prop) | ZN (also ZT, ZF, ZB, UB); needs CBOT data activated | ZN spread 1 tick = 1.5 bps; commission not read; no news restriction; one-tick Treasury arbitrage banned | Max 14 minis / 140 micros on the $100K; 1 ZN = $106K notional | Overnight and over-week **allowed** (Section 5). Profit target $6,000 (100K). End-of-day trailing drawdown $3,000. **No daily loss limit.** 1 minimum day. 30% consistency on the funded account. Profit split 75% rising to 100% by the fifth payout | **Fully automated not permitted.** Semi-automated only if the trader "actively monitors and manually adjusts all trades" | $450 list, $180 with a promo code (100K Premium); activation $149 | phidiaspropfirm.com/rules (undated, read 2026-12-04); /swing-allowed (undated, "as of March 2026") |
| **Elite Trader Funding, Diamond Hands** | ZN enabled, commission $1.51 a side = 0.29 bps round trip; the micro 10Y yield "Not Enabled" | Spread 1.5 bps plus the commission | DH 100K evaluation: 2 contracts | Overnight and weekend **allowed** ("Only Diamond Hands and Direct To Funded..."). Drawdown trails the highest end-of-day balance; daily loss limit applies. 10 minimum trading days to pass, 8 active days to the first reward | Bots, EAs and algos need "ETF's written authorization"; only approved trade copiers are authorised | $307 one-time, or $47 once plus $87 a month (the page does not say per size) | elitetraderfunding.app help pages and plan table (all undated; the legacy plan applies to purchases before 2025-09-17) |
| **Elite Trader Funding, DTF** | Same | Same | 10K: 2 minis; 50K: 5; 100K: 3 | Overnight allowed. Drawdown $1,500 trailing (10K), $5,000 trailing (50K), $5,000 static (100K). No daily loss limit stated. Rewards are for "simulation profits" | Same | Price not read | same pages |
| **Topstep** (Combine) | ZN listed (2026-10-28); no micro yield | n/a | $50K: max loss limit $2,000 trailing; daily limit $1,000 optional | **No overnight or weekend hold** | Said to allow automation under conditions (weak) | Not read | help.topstep.com 8284206 (2026-10-28); 8284197 (undated) |
| **Earn2Trade** | n/a | n/a | n/a | No overnight; flat by 3:50 pm CT | Trade copiers forbidden | Not read | help.earn2trade.com 2090496 ("Updated yesterday") |
| **The Trading Pit, Futures** | ZN not confirmed on the pages read | n/a | Prime $100K: €189, target $6,000, end-of-day trailing $3,000, daily pause $2,000 | Prime: no overnight, force-closed 14:55 CT. Instant: not allowed. **Classic: overnight allowed, not over the weekend (weak)** | EA not mentioned | Prime $100K €189; Instant $100K €699 | support.thetradingpit.com/en/articles/836071 and /futures (undated, © 2026) |
| **Apex, Take Profit Trader, FTMO Futures, Top One, MilTraders, Alpha sim** | n/a | n/a | n/a | Daily flat at 4:59 pm ET, 4:55 pm ET, session end, 4:10 pm ET, 4:55 pm ET, 4:20 pm ET. Top One and MilTraders read; the rest weak | FTMO Futures allows EAs (2026-10-30); the others not read | Not read | Top One 2026-10-01; MilTraders 2026-09-16 |
| **FTMO CFD and FTMO US** | No bond found; the symbol page is JavaScript; FTMO US = 42 FX + 7 instruments | n/a | n/a | n/a | EAs allowed (2026-10-30) | n/a | ftmo.oanda.com/simulated-assets (2026-02-24) |
| **The5ers, FundedNext, Funding Pips, Alpha Capital, Blueberry Funded** | No bond in the lists read | n/a | n/a | n/a | n/a | n/a | the5ers.com futures list (2026-10-12); FundedNext CFD (2026-11-26) and futures (2026-09-30); Funding Pips 8535864 (undated); Blueberry (2026-08-17) |
| **CME ZN via a futures broker** | $100K face; tick 1/64 = $15.625; trading ends 7 business days before the last business day of March, June, September and December (weak, CME extract) | Spread 1.5 bps; round-trip commission 0.3 to 0.5 bps; no financing charge | 1 contract = $106K notional; margin about $2,062 initial, $1,875 maintenance (weak) | Roll: the March contract's CFD expiries read at IG (24/02/27) and IC EU (23/02/27) fall inside the late-February month-end window. The same likely holds for May, August and November, so those trades sit in the next contract (my reading) | Any broker API | Per broker | Yahoo quote; NinjaTrader page (undated); search extracts |
| **IBKR** (Ireland) | ZN; micro 10Y yield, code 10Y | Commission $0.25 to $0.85 a contract plus exchange fees (weak) | Margin account minimum EUR 2,000 (weak) | CME futures need a permission request in the Client Portal | TWS and REST API for retail; non-commercial licence (weak) | None | Search extracts only; IBKR's own pages refused |
| **NinjaTrader EU** | Futures on US and European venues | $1.29 a side standard, $0.39 micro on the Free plan, plus $0.19 clearing and exchange fees | "No Deposit Minimum Required" in the page title; the body gives no figure | Payward Europe Digital Solutions (CY), CySEC 342/17. Germany, Netherlands, Austria; France and Italy planned | API not stated | Free, $99 a month, or $1,499 lifetime | ninjatrader.com/eu/pricing (margins "as of 2026-06-05"); news 2026-01-30 |
| **Topstep Brokerage** | ZN and the micro 10Y yield (effective August 2026) | Not read | Not read | Eligibility, overnight rule and minimum deposit are not on the page. A help notice of 2026-11-17 says new accounts are closed in some countries | Not read | Not read | help.topstepbrokerage.com (2026-09-11) |
| **Micro 10-Year Yield future (CME)** | $10 per bp, tick 0.001 = $1, cash-settled to a BrokerTec benchmark, 2 nearest months (weak) | Spread not read; commission on NinjaTrader $0.39 a side | About $12K of note exposure (my estimate). A long Treasury is a short of this future | Product in IBKR, Topstep Brokerage, ETF (not enabled) | n/a | n/a | CFTC filing and CME search extracts |
| **IC Markets EU** | UST10Y CFD (futures-based) | Spread 0.030 to 0.031 (units not shown): about 2.9 bps. "No interest debited or credited" | Minimum lot and contract size not stated. The page's only worked example is a 5-year note CFD (contract size 200) | IC Markets (EU) Ltd, CySEC 362/18. Leverage up to 1:5 for retail. The position expires 2 working days before the future and does not roll: the symbol carries the expiry (e.g. UST10Y_H7) | EAs allowed within the terms (weak); MT5 and cTrader; FIX only on cTrader (weak, old page) | Minimum deposit: EUR 200 / USD 200 / none (conflicting) | icmarkets.eu/en/trading-markets/bonds (undated); ic.com global page (undated) |
| **IG** | 10-Year T-Note Decimalised CFD | Spread 4.0 points on 10,599 = 3.8 bps. Funding built into the spread for futures and forwards (the page does not name bond CFDs). Rollover adds a closing and an opening spread | Minimum 0.01; $1 a point on the global page, $2 on Switzerland's, $10 on the help page (conflicting). Margin 2% on the global page, 0.5% on the help page | Expiry 24/02/27, last dealing 25/02/27. IG Europe's own page not read | REST API for retail clients (weak: labs.ig.com extract) | None stated | ig.com 10-year-t-note-decimalised (snapshot); help 840302 (2026-09-20) |
| **Saxo** | US 10 Year T-Note CFD | Minimum spread 0.0620% = 6.2 bps (weak). The pricing table did not load. Commission-free (weak) | Minimum 50 CFDs; cash-settled at expiry | Financing for bond CFDs not stated | OpenAPI; retail access unclear (review sites) | Classic: no minimum in most countries (weak) | home.saxo trading-conditions (undated) |
| **OANDA EU** | US 10Y T-Note CFD | Financing = basis rate plus a 2.5% admin fee on longs. The admin fee alone is 2.05 bps over 3 nights (my arithmetic). Spread "dynamic", not read | Not read | Own pages unreadable | Not read | Not read | Search extracts (weak) |
| **Pepperstone** | US T-Note 10Y, 5Y, 2Y, 30Y, UK Gilt | Not read | Free lot size | Article about 1,000 days old; no spec read | Not read | Not read | Search extract (weak) |
| **XTB** | "US 10 Year" CFD on the CBOT future, USD 1,000; the IEF.US ETF CFD | IEF.US CFD: "markup included in the price" 0.30%, commission 0. Whether per side is not stated (60 bps if so) | IEF.US: minimum order $50, leverage 5 | Swap table does not show bonds | Not read | Not read | xtb.com IEF.US page (undated); spec table (weak) |
| **Kalshi US10YPERP** | 10-year yield perpetual | n/a | n/a | **Not live.** CFTC filings 2026-08-31 and 2026-11-19; Bloomberg 2026-11-20 reports delay | n/a | n/a | Search extracts only (weak) |

## What I could not find
- CME's own spec pages timed out. The tick, contract unit and termination rule come from a search summary of its page and agree with NinjaTrader's page. ZN's first notice date was not read.
- ZN's margin, only as undated broker-table extracts. CME's own figure was $3,300 and dated November 2021.
- IBKR's own pages (403): commissions and minimum deposit are search extracts, and the Irish retail API terms are not read.
- Apex, Take Profit Trader, E8's docs, Moneta Funded and FTMO's symbol list could not be read. Blue Guardian, Fintokei, FundingTraders and Blueberry Funded's own lists were not read.
- IC UST10Y contract size, minimum lot and commission. IG Europe's own page. Saxo's bond spread table. OANDA's and Pepperstone's specifications.
- The micro 10-year yield future's spread and volume.
- Restricted-country lists for Phidias, ETF and Topstep, and each firm's reward terms (ETF says "simulation profits"; Phidias not read).
- Whether any broker has an inactivity or minimum-trade rule that hits a one-trade-a-month line. TPT's Instant account has a 14-day inactivity breach; ETF's plan page shows 10 minimum trade days and 8 active days to the first reward.

## Questions, each with my recommendation
1. **Is the hold 2 nights or 3?** Recommendation: the cause-test owner confirms. It changes the CFD swap cost and the weekend share.
2. **Should the owner ask the two overnight-capable firms the same question in writing?** Question: "May I place one ZN long by hand from an alert, with an end-of-day script computing the entry and exit, held 2 to 4 nights?" Recommendation: yes, to Phidias and ETF (support), since the wording is "semi-automated allowed" versus "written authorization". This needs no account.
3. **Should I do a second read of the pages I could not open (IBKR, CME, Apex, TPT, E8) later?** Recommendation: only the IBKR and CME pages, if the owner wants the broker route; the prop firms are already ruled out by their overnight rules.
4. **Should I read the cost at a live demo?** The spreads above are quoted, not live. Recommendation: the owner's own free demo at IC Markets EU or IG would show the real UST10Y contract size and spread, and so would a NinjaTrader EU simulator. That is the owner's decision.
5. **Add the 5-year and the Bund?** The cause-test passed the 5-year (+9.95 bps net at 2 bps). IC Markets EU's Euro Bund and 5-year T-Note CFDs have spreads of 0.010 and 0.014. Recommendation: only if the 10-year venues fail.
6. **Check Kalshi's US10YPERP again in January.** Recommendation: yes; a regulated perpetual would be the closest to this project's own Hyperliquid and Polymarket world, but nothing is live.

Files: scratch `C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\BOND-VENUES\` (empty); progress `E:\coding\Claude\supervisor\polymarket-follow\workers\BOND-VENUES\progress.md`. Nothing else was written.
