# NEXT-IDEAS: which research comes after COPY-H? (the full report, returned as text)

The harness refused to let me write `report.md` ("Subagents should return findings as text"), so the report is below. Please save it from this message into `workers\NEXT-IDEAS\report.md`, as for earlier reviews. `gate.cjs` (the gate arithmetic) and `progress.md` are in my folder.

NEXT-IDEAS (Sonnet 5.5, xhigh), 2026-12-01 13:28Z to 13:46Z, times from `date -u`. Read-only: the docs the brief lists and the public web. Nothing on F: was read. No API or data endpoint was called, nothing was downloaded, and nothing in the repository changed. The report weighs research questions and never what to trade (Iron Rule 6). One bps is 0.01%.

---

## Page 1: for the owner, in plain words

**The short answer.** By my arithmetic, none of the five ideas passes the plan gate (a clear yes or no more likely than not) on the months we have already seen. The best, new coins, gets a clear answer about one time in six, and only if the true effect is large. That is not a reason to drop them. It tells us what to do first: **count before building.** A counting step reads no price outcomes and gives the numbers the gate needs: how many listings, how many independent consensus events, how many funding extremes. With real counts instead of my placeholders, the gate can be redone in an afternoon.

**Both cases.** The owner said on 2026-12-01: "we will complete this what we started, once that done, we will see what later". The stop rule binds after COPY-H's step 2, and the owner may change it. So the ranking is what to ask for if the rule is lifted. The last column says what changes if COPY-H says a clear yes.

| Rank | Idea | In one line | Chance of a clear answer (my arithmetic, seen months) | Prior that a hand-catchable edge exists (my judgement) | Confirmation window | If COPY-H says a clear yes |
|---|---|---|---|---|---|---|
| 1 | **New coins** | The only idea where a large effect is plausible (published listing pops of 14–33%). Never tested here. Has a free unseen sample. | about 16–20%, nearly all "yes"; 3% on E's ~27 listings alone | 10–15% | ~150 listings of 2023-05 → 2025-07 (never opened by any test, available now); S's few after step 2; FRESH-2 after 2027-05-17 | unchanged |
| 2 | **One coin taken apart** | Not a test. A bounded description whose **first output is understanding, not a verdict**. It sets the gate for 1, 3, 4 and 5. | not applicable | not applicable | any hypothesis it yields goes to S after step 2 | unchanged |
| 3 | **Crowd at an extreme** | Reframed to what a follower can see (funding, premium, open interest). Cheap data, and 24 unseen months exist. | 5–9% | 8–10% | 2023-05 → 2025-05 archive months; S after step 2 | unchanged |
| 4 | **Market makers as a signal** | Best theory, no test on perps in the literature. Overlaps the liquidation wave. | 3–7% | about 5% | S is partly used (the wave's lines were printed on FRESH); FRESH-2 after 2027-05-17 | unchanged |
| 5 | **Several good traders at once** | Strongest statistics, weakest prior. Collides with COPY-H's own ruling C14. | 6% / 16% / 43% at 700 / 2,000 / 5,000 independent events (nearly all "no") | about 5% | **Not on E, S or FRESH-2** (C14). Only months after 2027-05-17; first answer about 2027-11 or later | **rises to rank 1** |

**Recommendation: plan two things first, in this order.**
1. **The counting step** (idea 2's honest form, plus the listing table of idea 1 and the event counts of ideas 4 and 5). It prints:
   - a dated list of every main-dex listing and delisting;
   - the number of independent coin-days with at least three MAIN accounts entering one side;
   - the number of independent funding extremes;
   - the coverage of the early archive files.
2. **New coins (idea 1) as the first frozen test.** Build it only if the counts give a clear answer more than 50% of the time, or if the owner accepts a test that can only say "a large effect, or too few to tell". It needs the owner's yes to download the archive's `asset_ctxs` for 2023-05-20 → 2025-05-24 (public bucket, keyless, a few GB). That gives the project its first unseen months for any idea built on prices, funding and open interest.

**If COPY-H says DROP:** consensus as a copy rule is already closed by the owner's own ruling (C14: "A DROP closes copying MAIN's way"). The other four are market-structure questions, not copying, so they stay open if the stop rule is lifted. **If COPY-H says a clear yes:** consensus becomes the natural next test and rises to rank 1.

---

## 1. How I scored

- **The gate first** (WORKFLOW).
  - A clear yes means mean (net of costs) minus 2.58 standard errors is above zero (WAVE-H's z).
  - A clear no means mean plus 2.58 errors is below **B = +30 bps**. That is my assumption, about three taker round trips of 9.0 bps. The wave's line was +50 and COPY-H's DROP line is +10.
- **Arithmetic** (`gate.cjs`): SE = sd ÷ √n. At a true effect μ, a clear yes has chance Φ(μ/SE − 2.58) and a clear no has chance Φ((B − μ)/SE − 2.58). I mix three worlds (no effect, a small real effect, a large real effect) with **my own priors**, written beside each idea.
- **The placeholder spreads are the weak point.** The sd per unit comes from the project's record, and no outcome of any new unit was read:
  - the wave's 24-hour trades, about 1,470 bps (40.9 × √1,289, WAVE-H look);
  - MARKET-FIND's entries, about 840 bps (67.7 × √153);
  - FIND-9's moments, about 240 bps (SE 21 bps over 130 moments).
- **Break-even.** A clear no at μ = 0 needs SE ≤ 11.6 bps. That is about 670 independent units at sd 300, 2,700 at sd 600, and 7,400 at sd 1,000. If the printed error understates the real spread three-fold (COPY-H-PLAN-REVIEW's H1 for MAIN's copies), multiply by nine.
- **Then:** the prior from the literature and our record, overlap with what failed or runs, the data and confirmation window, and size and reuse.

---

## 2. The five ideas

### 2.1 New coins

**The question.** After a main-dex perpetual's first trade, does a position taken 5 minutes later (long or short) and held 24 hours or 7 days earn more than +30 bps net? Net means after the 9.0 bps taker round trip, funding and the real spread, and measured against the market's move over the same hours.

**Evidence for.**
- **Listing returns are large in published work.**
  - Li, Luo, Wang and Wei, "Cryptocurrency Exchange Listings" (AFT 2025, two-page extended abstract, LIPIcs 354, 11:1–11:2). Listings on Coinbase and Binance give significantly positive short-term returns, Coinbase's larger. Sample, period and window are not in the extended abstract. Costs not mentioned. The full paper (SSRN 4715718) was not read. These are spot listings.
  - Benedetti and Kostovetsky, "Digital Tulips? Returns to Investors in Initial Coin Offerings" (J. Corporate Finance 66, 2021). The 2018 draft gave first-day abnormal returns of 14–16% and 30-day returns of 41–67%. The published version differs and I did not read it in full. These are returns to token-sale buyers, not to a post-listing follower. Costs not counted.
  - Li, Shin and Wang, "Cryptocurrency Pump-and-Dump Schemes" (JFQA 60(8), 2025). Sharp short-term spikes with rapid reversals. I read the abstract only. Sample and costs not seen. Effects like this end within minutes to an hour, which a delayed follower mostly misses.
  - Ritter, "The Long-Run Performance of Initial Public Offerings" (J. Finance 46(1), 1991). 1975–84 US IPOs underperform matched firms from the first trading day to the third anniversary. Abstract only. It is the equity analogue and says nothing about perps.
- **Hyperliquid's own docs** (read 2026-12-01). New markets are often **hyperps**: no spot oracle, priced from a moving average of their own marks, the oracle capped at 4× the initial mark. They convert to normal perps after the spot pair lists on Binance, OKX or Bybit. Until 480 mark samples exist, the initial mark pads the average. So the first days have a mechanical shape that other venues' listings do not share.
- **I found no peer-reviewed study of the early returns of newly listed perpetuals** (searches of 2026-12-01).

**Evidence against, including our record.**
- Nothing here has tested it. MARKET-FIND listed "a newly listed market's first weeks" as untried (two listing dates on Polymarket).
- ONCHAIN-SCOUT advised keeping on-chain token launches out (scams, no price a follower can get). That is only partly relevant to Hyperliquid's curated listings, but **delisted coins must stay in any sample** (56 of 235; survivorship).
- The pop and the dump are fast. A follower arrives after a minute or more and pays the thin early book. I found no measurement of early spreads on Hyperliquid's new coins.
- The units are few and heavy-tailed. Single-venue effects of this size are the kind that shrank each time the wave met new data (+310, +83, about 0).

**Our data.**
- **Main-dex listings on E and S.**
  - `meta` shows 235 coins, 56 delisted, in listing order.
  - COPY-H's funding fetch found 270 empty windows for the last 34 coins (PROVE to XTEN). With 17 windows in E and 9 in S, this bounds the count: at least 20 of the 34 were listed inside E, and at most 14 inside S.
  - I use about 27 in E and 7 in S. This is arithmetic from the docs, not a count. The first-Settlement table in `copyh/rehearsal.json` would give delistings exactly; I did not open it because it is not on my list.
- **Earlier listings.**
  - 201 coins existed by 2025-07-19. The archive's `asset_ctxs` files (minute rows of mark, oracle, mid, funding, open interest and volume per coin) run **from 2023-05-20**. There are 1,272 files, about 10.3 GB for the whole run to 2026-11-12. The `l2Book` files start 2023-04-15, with holes.
  - Coins listed from 2023-05-20 to 2025-07 are perhaps **~150**. This is a guess; it depends on how many of the 201 existed on 2023-05-20.
  - No test has opened these months. They have no fills (the fills archive starts 2025-05-25), so they say nothing about who traded.
- **HIP-3 (builder-dex) listings, counted separately.**
  - They are not in the store. COPY-H counts them by their `dex:COIN` form and never parses them.
  - E's store left out **453,099,730 builder records, 17.0% of the 2,658,921,516** it read (decisions 2026-11-26; manifest check of 2026-12-01). They were 29–53% of S's raw bytes (decisions 2026-11-30).
  - No doc gives a count of HIP-3 markets. `perpDexs` showed 10 builder dexes on 2026-11-13.
  - HIP-3 listings are largely permissionless: the first three assets of a dex skip the auction, and the deployer stakes 500k HYPE.
  - **What reading them would take:**
    - One `meta` read per dex (about 10 keyless info reads) for coin lists and each dex's funding and fee parameters.
    - Their records are already in the same archive files, so no new download. But the coin list would be widened (COPY-H's `coins.json` is append-only and frozen) and the pass and merge rerun as a **new program with its own freeze**, since the COPY-H store closure must not change.
    - E's last build took about 8 hours at three workers (2026-11-30 17:00Z to 12-01 01:09Z). The store would grow by about a fifth on E and by more than half on S.
    - HIP-3 markets have their own fees (higher), funding multipliers and deployer-set oracles, so costs and funding need their own check before any price.
  - I would leave HIP-3 out of the first test and name it as a second, separate one.

**The plan gate.** Assumed 24-hour sd of 1,000 bps per listing, market-adjusted. Priors: no effect 70%, small +60 bps 15%, large +300 bps 15%.

| Sample | n | SE | Clear yes | Clear no | Clear answer | Most likely result |
|---|---|---|---|---|---|---|
| E's listings alone | 27 | 192 bps | 2.8% | 0.6% | 3% | too few to tell, 97% |
| E + 2023-05 → 2025-07 | ~175 | 76 bps | 14.7% | 1.0% | 16% | too few to tell, 84% |
| same, first 4 hours, sd 500 | ~175 | 38 bps | 17.8% | 2.6% | 20% | too few to tell, 80% |
| S alone (confirmation) | 7 | 378 bps | under 1% | under 1% | about 1% | useless alone |

If the true effect is large (+300), the 175-listing test says yes 92% of the time. So the design is "a large effect, or too few to tell". The no side stays closed: a clear no needs about 7,400 listings at sd 1,000.

**How a hand-follower acts.** The owner would learn of a new coin by reading `meta` (one keyless read, a few tokens of the 1,200 a minute) or the venue's announcements. They would act minutes to hours later. A multi-day effect allows that delay; a first-hour effect does not. Costs are the base-tier taker round trip of 9.0 bps, an unmeasured early spread, and funding, which on a hyperp follows its own moving average. The tool shows and never trades.

**Size and reuse.** Medium.
- New: the listing table, the `asset_ctxs` download for 2023–25 (the download tool `tools/waveh-fetch.cjs` and its gate and budget exist, so a new range is a small change), and a pass over those files.
- Reused: `meta` and the funding store, E's per-minute taker bars for all coins from 2025-06-30, the kit's cost and pricing code.
- My estimate: about the size of WAVE-H's data part, not COPY-H's.

**Confirmation window.**
- Explore on E's ~27 listings (seen).
- Confirm on the 2023-05 → 2025-07 listings (unseen by any test, available at once) once the counting step shows the count.
- S's ≤14 and FRESH-2's listings are too few alone; they are a third check after step 2 and after 2027-05-17.

---

### 2.2 One coin taken apart (descriptive first)

**Its first output is understanding, not a verdict.** It has no bar and no gate of its own. It is ranked second because it is cheap and because it produces the counts and spreads the gate for ideas 1, 3, 4 and 5 needs. Any pattern it shows is a hypothesis, never a finding.

**The question, as a description.** For a few lively main-dex coins on the seen months, who trades the coin, who holds it, who is liquidated, what funding does, and does any group's flow lead the coin's moves? Does that lead persist?

**(a) What "taken apart" would measure.** All per coin, per hour and per day, on E:
1. **Who trades.** Shares of taker volume, maker volume and fills by Monday label: market maker, algorithm, directional (P1), churner. Also by size class (the top 10 accounts by notional, and accounts holding above a fixed position size, "whales"), and the vault addresses (`copyh/vaults.json`) apart. Labels are fixed at the account's Monday, so there is no look-ahead.
2. **Who holds.** Each group's share of open interest by side, rebuilt from each fill's `startPosition` chains. The reconstructed total is checked against `asset_ctxs` open interest, which also tests the store's completeness.
3. **Each group's net position and net flow** over hours and days, in signed notional.
4. **Beside them:** liquidations (the store's own, other and backstop flags), settled funding and premium.
5. **Lead–lag.** Each group's net flow in hour t against the coin's market-adjusted return over the next 1 to 24 hours, with day-clustered errors. Persistence is measured the way FIND-1 did, first half against second half of E. Plus one price-impact number per class: the two-hour markout of Jia et al.
6. **A cost map.** Spread and depth by hour from the books. It is cost only and reads no outcome.

At most ten outputs, fixed in one dated file before anything is opened.

**(b) Which coins, and why.** At most five, chosen by a rule fixed before looking, not by outcomes:
- **BTC and ETH as references.** They are the deepest, with quoted spreads of 0.2–0.6 bps (Zhai, Table 1), so the 9.0 bps taker fee, not the spread, is the cost there.
- **The two next coins by E's taker notional.** I expect SOL and HYPE but have not checked. HYPE matters because it is the venue's own token and the vault's world.
- **One small coin from MARKET-1's 38,** the median by notional, as a contrast with the wave's territory.

**(c) What a hand-follower could ever use from it, and which hypotheses would go through the plan gate.** Nothing is usable as a rule from the description itself. Hypotheses it could yield, each of which would then need its own frozen test and its own gate:

| Hypothesis from the map | Goes to |
|---|---|
| a class's net position at an extreme reverts | idea 3's gate (2.4) |
| funding or premium extremes coincide with one-sided class positions | idea 5's gate (2.5) |
| one class's flow in hour t leads the next hours' return and persists first half to second half | its own test on S after step 2 or later months. If the class is named accounts, it is a MAIN variant and C14 reserves E, S and FRESH-2 |
| who trades a new coin first | idea 1's design (2.1) |
| depth or spread is worse in some states (after cascades, near vault inventory limits) | no gate: it is a cost measurement, usable as information on every test's cost line |

What the owner could see in the tool, as information and never advice: a live board of which classes are net buying, a flag for crowded coins, and a cost-timing note.

**(d) Literature on who moves crypto prices.**
- **Kirilenko, Kyle, Samadi and Tuzun,** "The Flash Crash: High-Frequency Trading in an Electronic Market" (J. Finance 72(3), 967–998, 2017). E-mini audit-trail data of 2010-05-06 and the three days before. It classifies traders by behaviour. The abstract page shows the most active intermediaries' pattern did not change as prices fell. I did not read its inventory treatment. Equity-index futures; costs not the question.
- **Makarov and Schoar,** "Trading and Arbitrage in Cryptocurrency Markets" (J. Financial Economics 135(2), 293–319, 2020). Tick data for bitcoin, Ethereum and Ripple across 34 exchanges. A common component explains 80% of bitcoin returns, and idiosyncratic components explain arbitrage spreads. For us: a coin's own class-level lead–lag must be measured on market-adjusted returns, or the common factor will fake it. Costs are not the point.
- **Hyperliquid, 2025–26:**
  - Jia, Moallemi, Wang and Zeng, "Who Loses and Why?" (AFT 2026 extended abstract; full paper on SSRN 7270041 returned 403). Hyperliquid's complete on-chain record, 2025-03-27 to 2026-06-30, the ten most active contracts, three groups (algorithmic market makers, front-end traders treated as retail, algorithmic takers), each trade scored against the midprice two hours later minus fees. Front-end traders lose about $1.11 billion, market makers gain about $208 million, algorithmic takers roughly break even. Losses are immediacy costs, forced liquidations and fees.
  - Barone and Lillo, arXiv 2606.15715 (14 June 2026). 4.3 million hidden metaorders against 465,000 visible TWAP executions. No return predictability; period not in the abstract.
  - Lim, J. FinTech and Digital Assets 1(2), 54–68 (2026). The 2025-10-10 cascade, five coins, a 92-day minute panel. Spreads return to within 1.2× of normal in 23 days, depth stays at 66–79% for four of five coins.
  - Zhai, arXiv 2608.04373 v3 (23 Aug 2026), read as HTML to character 100,000 of 121,425. Hyperliquid, 2026-07-01 to 07-27, with a December 2025 replication. 147,113 wallets, 14.3 million aggressive orders. Wallets ranked by post-trade moves keep rank across adjacent ten-day windows (ρ 0.52). The horizons are 0.2 to 30 seconds. Fees are not modelled, and the paper says implementable profit is out of scope.
  - Seen only in search listings, not read, so not used as evidence: Albers et al., "An Open Book: Level 4 Order Book Data from the Hyperliquid Exchange" (SSRN 6465720, a data paper) and a Philadelphia Fed working paper on Bitcoin whale alerts (WP 26-42, PDF unreadable).
- **Order-flow impact:** Cont, Kukanov and Stoikov, "The Price Impact of Order Book Events" (J. Financial Econometrics 12(1), 47–88, 2014). Fifty US stocks. Order-flow imbalance has a linear short-horizon impact, inversely proportional to depth. Alexander, Choi, Park and Sohn, "BitMEX Bitcoin Derivatives" (J. Futures Markets 40(1), 23–43, 2020): minute data; BitMEX derivatives lead spot prices.
- **Gap, stated plainly:** I found no source that cleanly separates price impact by trader class (whales, retail, market makers, bots) for perpetuals beyond Jia et al.'s two-hour markouts. That gap is what the description fills, but it also means no prior from the literature on which class leads.

**(e) Size.** Small to medium, and mostly reuse.
- Reuses COPY-H's store (every account's fills with `startPosition`, per-minute taker bars, funding), the Monday labels (C5), the vault list, and the chain heads (`chains.ts`, `normalize.ts`).
- It reads seen months only (E, and WAVE-H's months). S and FRESH-2 stay sealed.
- A per-coin extract is still a full pass: the store is partitioned by account bucket and month, so one coin's rows sit in every bucket. I estimate hours of CPU, the same order as one of COPY-H's passes. It must wait until no COPY-H step is running.
- The guard against forking paths: coins (at most five), classes, outputs (at most ten) and the "a pattern is only a hypothesis" rule are fixed in one dated file before anything is opened.

**Confirmation window.** Any hypothesis it yields is confirmed on S after step 2 (December 2026), or on later months for anything liquidation-conditioned or MAIN-based.

---

### 2.3 Market makers as a signal

**The question.** When the net position of the market-maker class (or the liquidity vault alone) in a coin reaches the top or bottom 2% of its own history because of one-sided crowd flow, does the coin's market-adjusted return over the next 1 to 24 hours revert by more than +30 bps net?

**Evidence for.**
- Hendershott and Menkveld, "Price Pressures" (J. Financial Economics 114(3), 405–423, 2014). NYSE intermediary inventory data. The published abstract gives price pressure averaging 0.49% with a half-life of 0.92 days, in a model where the intermediary uses price to mean-revert inventory. The working paper's headline differs (0.28% per $100,000 shock). Sample dates not read.
- Nagel, "Evaporating Liquidity" (Rev. Financial Studies 25(7), 2005–2039, 2012). Short-term reversal returns proxy the return to liquidity provision and rise sharply with the VIX. Equities.
- Lim: depth stayed at 66–79% for weeks after the 2025-10-10 cascade.
- Jia et al.: market makers earn about +$208 million at two-hour markouts.
- **No study tests whether market-maker inventory predicts returns in perps** (searches of 2026-12-01).

**Evidence against, including our record.**
- Albers, Cucuringu, Howison and Shestopaloff, "The Market Maker's Dilemma" (arXiv 2502.18625, v2 2025-11-23). A live experiment on Binance's BTC perpetual: the likelier a maker order fills, the worse its post-fill return. Viable maker strategies trade against the imbalance. Costs not mentioned. A maker's inventory is partly adverse selection, which continues against the maker; this is the opposite of reversal.
- High-frequency makers turn inventory over in seconds to minutes, so a follower with a minute's delay sees it already gone. The slow inventory is the liquidity vault's, and that is mostly the **liquidation flow, i.e. the wave again**:
  - WAVE-H +82.6 ± 40.9;
  - about 0 on FRESH;
  - a lone liquidation after a quiet hour −6.3 ± 17.9 over 167,603 trades;
  - the gain living in a few cascade days.
- The exam printed forced-flow lines on FRESH (S), so S is not clean for liquidation-conditioned variants.

**Our data.** Every account's fills and positions, the labels, the vault addresses. That gives exact class and vault inventory by coin by minute on E. Independent units: I assume 60–200 market-days (placeholder), because extremes cluster on market-wide days.

**The plan gate.** sd 600 bps at 24 hours. Priors: no effect 90%, small +60 7%, large +150 3%.
- n = 80 gives SE 67 bps, clear yes 1.9%, clear no 1.5%, **clear answer 3%**.
- n = 200 gives SE 42 bps, **clear answer 6.5%**.
- Most likely result: too few to tell, 93–97%.

**How a hand-follower acts.** The public `trades` feed names both accounts (HL-FOLLOW-FACTS probe, 2026-11-25), so a running class inventory is computable live with 1–3 s detection. The vault's positions are public. A one-minute delay only suffices for a horizon of hours.

**Size and reuse.** Medium. New: the inventory series (the positions come from the same chain heads) and the event table. Reused: store, labels, bars, vault list.

**Confirmation window.** FRESH-2 after 2027-05-17, or later months. S only for the part that is not liquidation-conditioned.

---

### 2.4 Several good traders at once (consensus; the plan page's H7)

**The question.** When at least three distinct MAIN accounts (directional, slow-holding) open one coin on one side within 60 minutes, does a copy taken a minute or more after the third entry earn more than +30 bps over 24 hours net of costs? That is against matched random entries in the same coin and hour, and more than MAIN's single copies do.

**Evidence for.**
- Cohen, Malloy and Pomorski, "Decoding Inside Information" (J. Finance 67(3), 1009–1043, 2012). After removing routine insiders' trades, "opportunistic" trades earn 82 bps a month, value-weighted abnormal returns; routine ones about zero. Selection is by the kind of trade; the horizon is a month; equities.
- Zhai, arXiv 2608.04373 (details in 2.2): informed wallets persist (ρ 0.52 over ten-day windows), but the horizon is 0.2–30 seconds. The paper itself says profit is out of scope.
- Dorfleitner, Fischer, Lung, Willmertinger, Stang and Dietrich, "To follow or not to follow" (Q. Review of Economics and Finance 70, 160–171, 2018). Social trading platforms: no strategy shows a positive abnormal return after transaction costs under a four-factor model.
- Apesteguia, Oechssler and Weidenholzer, "Copy Trading" (Management Science 66(12), 5608–5622, 2020). An experiment: copying raises risk-taking.
- Bai, "Herding or Racing?" (arXiv 2611.02616 v2, 2026-11-14). Uniswap v3 and an on-chain order book, not Hyperliquid. Most cross-account order-flow correlation is racing on an outside price, not herding. No follower profit.
- Vidal-Tomás, Ibáñez and Farinós (Finance Research Letters 30, 181–186, 2019): herding of coin returns across coins, not of traders.

**Evidence against, including our record.** This idea has the longest record against it.
- **FIND-9** (Polymarket, to the cut): 138 moments of three or more unlinked traders, −20 bps by the day average, 137 of 200 random sets did as well, and it could only have seen about 60 bps. The entries tended to follow a move against the agreeing side (buying a dip).
- R8 (−16.6 bps an entry, no better than random), FIND-3 (slow traders at 24 hours about zero), FIND-6 and FIND-6-EXITS (every group lost about 13–16 bps a copy), X3 and X5.
- **COPY-H's own ruling.** C14 (decisions 2026-11-25, ruling 3): "The rounds' at most two tries are the only variants ever judged, once on S and once on FRESH-2; nothing else is built or polished on these months."
  - The rounds' covariates are the trader's habits, the coin, the entry's size and the trader's own record. There is **no cross-trader count**, and "never a liquidation, a cascade or a price move before the entry".
  - A consensus line is a variant of MAIN's copies. Under the ruling **it may not be judged on E, S or FRESH-2.** The owner can rule otherwise.

**Our data.** The richest of the five. The plan counts about 13,900 MAIN accounts on the latest Monday at its sample scale and about 39,000 MAIN copies a week. Step 1 writes every priced copy with its coin, side and time. The number of independent consensus coin-days is **in no document**; I use 700, 2,000 and 5,000.

**The plan gate.** sd 300 bps per event, the printed error multiplied by 3 (as COPY-H-PLAN-REVIEW's H1 found for MAIN). Priors: no effect 92%, small +30 6%, large +100 2%.

| Independent events | SE | Clear yes | Clear no | Clear answer |
|---|---|---|---|---|
| 700 | 34 bps | 2% | 4% | 6% |
| 2,000 | 20 bps | 3% | 13% | 16% |
| 5,000 | 12.7 bps | 5% | 38% | 43% |

Even at 5,000, the most likely answer is a clear **no**. That would close a branch and build nothing. A clear no at μ = 0 needs about 6,000 independent events at this sd and inflation.

**How a hand-follower acts.** Watch the full public trades feed (one subscription per coin names both accounts), keep each account's recent entries, flag the third. Detection takes 1–3 s, and the day horizon allows a minute or more. The tool shows and the owner decides.

**Size and reuse.** Smallest if COPY-H's engine is reused: a new line over step 1's entries, on `lines.ts`, the kit and lib-exits. It is still a **new frozen program** with its own freeze.

**Confirmation window.** **Months after 2027-05-17** (FRESH-2's end), because C14 reserves E, S and FRESH-2. The first answer is around 2027-11 or later, and only if the owner allows exploring it on E at all. If COPY-H says DROP, copy-style consensus is closed. A version that reads the same events as a market signal, not copying, is a cousin of idea 3.

---

### 2.5 The crowd at an extreme

**The question.** When a coin's funding is in the top 1% of its own history with open interest rising, does a short entered after a delay (the side that collects the funding) earn more than +30 bps net over 1 to 7 days, against the market's move?

**A point the idea hides.** "One-sided positioning" (the share of accounts that are long) is **not observable live** except from account-level state, which is not public in one read. Funding, premium and open interest are, in one read for every coin. On history, positions can be rebuilt from fills, but only on E. So the test is about what a follower can see.

**Evidence for.**
- Schmeling, Schrimpf and Todorov, "Crypto carry" (BIS Working Paper 1087, 4 April 2023, revised October 2025 per a search listing). The futures-spot gap reaches about 60% a year and averages above 10%, driven by leveraged retail demand and scarce arbitrage capital. The page says "a high crypto carry predicts future price crashes". It gives no sample period or venues, and costs are not mentioned.
- He, Manela, Ross and von Wachter, "Fundamentals of Perpetual Futures" (arXiv 2212.06888, v7 2026-09-17). No-arbitrage prices and bounds with trading costs. Deviations in crypto are larger than in currencies and comove. An implied arbitrage strategy has high Sharpe ratios. The abstract page names no venue or period.
- Hyperliquid's funding is hourly (external-apis). A short in a crowded-long coin is paid.

**Evidence against, including our record.**
- The one direct test I found is **not peer-reviewed and I did not fetch it** (a search summary of an independent blog, "Alpha Research, Paper 2"). It reports trailing funding against the forward 7-day return with cross-sectional rank-IC −0.005, t = −0.89 over 1,240 days, and a funding-carry factor of about 0.4 net Sharpe. Treat as unverified.
- IDEAS-REVIEW's entry 8 (funding) was parked: Polymarket's 68 days could only see about 120 bps. X6 (the pool's net side) said nothing. Study 11 (holdings change against the next day) was never run.
- **Overlap with the wave.** An extreme with one-sided crowding ends in a liquidation cascade, so any gain sits on the same few cascade days that decided the wave.

**Our data.**
- **E and WAVE-H's months:** `asset_ctxs` (funding, premium, open interest, mark per minute per coin). Settled `fundingHistory` for all 235 coins on E ∪ S (2,706,238 rows). Positions rebuildable from fills.
- **S:** `asset_ctxs` covers only part of each day from about 2026-09-22 (655, 501 and 197 minutes a coin on 09-25, 10-15 and 11-14). Settled funding is complete.
- **2023-05-20 → 2025-05-24:** `asset_ctxs` for every coin then listed, about 24 months, **unseen by every test**, no fills.
- Units are independent funding extremes. On weekly cross-sectional sorts, E gives about 76 weeks and E plus 2023–25 gives about 180. At daily extremes, about 200 events (placeholder).

**The plan gate.** Priors: no effect 85%, small +40 10%, large +150 5%. sd 500 weekly, 600 daily.

| Design | n | SE | Clear yes | Clear no | Clear answer |
|---|---|---|---|---|---|
| E weekly sort | 76 | 57 bps | 3.3% | 1.7% | 5% |
| E + 2023–25 weekly | 180 | 37 bps | 5.7% | 3.2% | 9% |
| daily extremes, 2023–25 + E | ~200 | 42 bps | 5.1% | 2.6% | 8% |

Most likely result: too few to tell, about 91–95%.

**How a hand-follower acts.** One keyless read of all coins' contexts a minute (a few tokens). Look for funding in its top percentile, act minutes to hours later, hold days. The follower **receives** funding on the short side while holding, which offsets part of the 9.0 bps cost. The other ideas lack this.

**Size and reuse.** Smallest data build: the 2023–25 `asset_ctxs` download (the tool exists), WAVE-H's minute-rule reader for the contexts, the funding store, the kit's costs. No fills and no 20 GB engine, so it can be planned while heavy runs go on.

**Confirmation window.** Explore on E and WAVE-H's months (seen). Confirm on 2023-05 → 2025-05 (unseen, available at once). Third check on S after step 2 (its context coverage is partial, so settled funding must carry it) and on FRESH-2 after 2027-05-17.

---

## 3. Added ideas (at most three)

**No new direction beats the five.** The evidence does point to three changes that matter more than any new idea.

- **Y1: use the archive's unseen pre-2025 months.** The project has used Hyperliquid's archive only from 2025-05-25. Its `asset_ctxs` run from 2023-05-20 and its `l2Book` from 2023-04-15.
  - For any idea needing only price, funding and open interest (ideas 1 and 5 and the counting step), this is a ready, never-opened, 24-month confirmation sample. Otherwise the "unseen window" rule makes us wait years.
  - It needs the owner's yes to a download of public files (a few GB, the same bucket and rules as WAVE-H's) and a first look at the early files' cadence and holes. The docs show those only partly (holes on 2024-01-10, 2024-02-01 and 2025-10-17 to 22, among others).
- **Y2: pool listings across venues to raise n.** One venue gives about 190 listings. Other venues' published data files (Iron Rule 1 as widened) could add hundreds. Binance's public data repository README lists klines, aggTrades and trades for USD-M futures; I could not confirm funding or open-interest files from it. It needs the owner's approval, as WAVE-H and WAVE-L had, and a pattern found there still has to be shown on Hyperliquid. I mention it only because it is the one way to give idea 1 a real chance at a clear no.
- **Y3: rank by horizon.** Every effect in the literature is quick (the listing pop, the pump's reversal, Zhai's 0.2–30 seconds) or slow (carry and crashes, Ritter's years, Hendershott–Menkveld's 0.92-day half-life). A taker pays 9.0 bps whatever the horizon, so only multi-day horizons make the cost small against the move. Any frozen test here should state its horizon as one or more full days.

**Considered and rejected on the evidence.**
- Fading the traders who lose. Jia et al. show their loss is immediacy costs and fees, which a taker-follower would pay too.
- Delisting runs. The validators' vote and its scheduled time come from announcements we do not record, and the settlement price is the 1-hour time-weighted oracle price calculated before the scheduled voting time, so a follower after it cannot gain on the settlement.
- "Name the flow" persistence. It is a MAIN variant, so C14 closes it on E, S and FRESH-2, and FIND-1 found no persistence among Polymarket's board traders at hours-long horizons.

---

## 4. Shared issues

- **The stop rule** (the owner, 2026-11-25): after COPY-H's step 2, no new research is built unless a frozen test has said a clear yes. I rank for both worlds and do not assume the rule is lifted.
- **What each window may be used for.**
  - E: seen. Free to explore for any question except MAIN variants (C14).
  - S (2026-06-01 → 2026-11-16): sealed for COPY-H until step 2 in December. Free for a different question only after that. Contaminated for liquidation-conditioned questions, because the wave exam printed its lines on FRESH's months.
  - FRESH-2: sealed until COPY-H uses it, after 2027-05-17.
  - **Fills-based ideas have no clean window until months after 2027-05-17.** Price, funding and open-interest ideas have the 2023–25 months.
- **Contamination map.** Wave-adjacent (3 and 5): any gain would sit on cascade days. Each needs "without the best two days" and "against the market" readings. Copy-adjacent (4): reserved by C14.
- **Hyperliquid facts that change costs.**
  - Taker 0.045% a side, 9.0 bps a round trip, funding hourly.
  - Books thinned from a 0.54 s cadence to about 11 s by November 2026. That is a problem for pricing S's months, not for 2023–25.
  - Spreads in BTC, ETH and SOL are 0.2–0.6 bps (Zhai, Table 1), so the fee is the cost there.
- **What the counting step must print** (counts only, no price outcome):
  - every main-dex listing and delisting with its date;
  - how many coins were listed 2023-05-20 → 2025-07;
  - the number of independent coin-days with at least three MAIN entrants (after step 2 and the owner's ruling on C14);
  - the number of independent funding extremes per coin;
  - the early archive files' coverage;
  - idea 2's descriptive outputs.

---

## 5. Questions, each with a recommendation

1. **May the supervisor propose to the owner a download of the archive's `asset_ctxs` for 2023-05-20 → 2025-05-24** (public bucket, keyless, a few GB) as the unseen sample? Recommendation: yes, as the counting step's input and after COPY-H's step 2, so the line is free. It is the one thing that gives ideas 1 and 5 a window now.
2. **Should consensus (idea 4) be explored on E at all?** Recommendation: no while COPY-H runs, because C14 reserves E, S and FRESH-2. Keep it for months after 2027-05-17, or for the case where COPY-H says a clear yes.
3. **May someone open the first-Settlement table in `copyh/rehearsal.json`** (counts only, in the repository) to get delisting dates? Recommendation: yes. It needs no data read and settles the listing and delisting counts that I could only bound.
4. **Should idea 1 be judged at a "large effect only" bar?** Recommendation: yes. With 175 listings the test says yes to a large effect (about +300 bps a day) 92% of the time and cannot say no. Say so in the plan, so "too few to tell" is the expected result and not a failure.
5. **Count HIP-3 listings as a second test, not part of the first?** Recommendation: yes. Ask for the ten keyless `meta` reads (one per builder dex) only when that second test is planned.
6. **Cross-venue pooling (Y2): should it be named in decisions?** Recommendation: not now. Revisit only if the counting step shows fewer than about 100 usable listings.

---

## 6. What I did not do or could not check

- **No counts.** Listings, delistings, consensus events and funding extremes are in no document I was given. My n's are bounds or placeholders. Every spread is a placeholder from the project's record. The priors are my judgement.
- **Paywalled papers** were read as abstracts only: Ritter, Hendershott–Menkveld, Nagel, Kirilenko et al., Li–Shin–Wang, Cohen–Malloy–Pomorski, Dorfleitner et al., Apesteguia et al., Cont et al., Makarov–Schoar, Alexander et al. (through repository or database abstracts). Benedetti–Kostovetsky was read through its draft and an abstract excerpt. The SSRN pages (Jia et al. full paper, Li et al. full paper) returned 403. Zhai's HTML was read to character 100,000 of 121,425. The Zhai, Jia et al., Lim and Li et al. PDFs came back as unreadable binary, so those facts are from their arXiv, Dagstuhl and journal landing pages.
- **Not checked:**
  - Stoll (1978) and Ho–Stoll (1981), the classic inventory theory, which I did not fetch and so do not cite.
  - The "extrapolative demand" finding of He et al. (search summary only).
  - The funding rank-IC blog (search summary only).
  - Hyperliquid's funding cap and the HIP-3 fee schedule beyond what the docs and external-apis give.
- **The Write tool refused `report.md`**, so this message is the report.

---

## What surprised me

1. **Idea 4 collides with COPY-H's own ruling.** C14 says nothing else is built or polished on E, S or FRESH-2. A consensus line is a MAIN variant, so it has no clean window until months after 2027-05-17.
2. **The archive holds 24 months nobody has opened** (2023-05 → 2025-05 `asset_ctxs` and books). They are a ready confirmation sample for any price, funding or open-interest idea.
3. **None of the five clears the gate on seen months, by my placeholders.** Even a favourable design gets 16–20% for the best of them, and the one with the strongest statistics (consensus) most likely gives a clear no.
4. **E's store set aside 453 million builder-dex records (17%)** and they were 29–53% of S's bytes, so the project's most growing market is outside its store.
5. **The published Hyperliquid work says the predictable edge is short-lived or structural.** Zhai's informed wallets matter over 0.2–30 seconds, and Jia et al.'s retail losses are immediacy costs and fees. Neither is something a taker-follower collects.

Files: `E:\coding\Claude\supervisor\polymarket-follow\workers\NEXT-IDEAS\gate.cjs`, `E:\coding\Claude\supervisor\polymarket-follow\workers\NEXT-IDEAS\progress.md`.
