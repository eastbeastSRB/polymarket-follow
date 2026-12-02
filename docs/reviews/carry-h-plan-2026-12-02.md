# CARRY-H-PLAN — CARRY-H, the hedged funding carry ("get paid to wait") as a frozen test on Hyperliquid's history: the gate, the rules, the build

CARRY-H-PLAN (Opus 5.5, max), 2026-12-02 14:49Z – 15:38Z (UTC; every stamp from `date -u`), for
polymarket-follow's supervisor. The frame:
- decisions 2026-12-02: the owner's rulings (the stop rule retired; CARRY-H planned, pushed hard,
  independent work in parallel; new coins dropped), the counting step's result, its definitions and their
  amendment;
- NEXT-COUNT's report, `docs/reviews/next-count-2026-12-02.md`;
- the supervisor's yes to this plan's outline (received by 15:31Z), with its answers (a)–(d) and
  additions 1–4, folded in below.

Evidence: the supervisor folder's `workers/CARRY-H-PLAN/` (`progress.md`, `scripts/`, `out/`; section 9).
**This is a plan: nothing is built before a fresh review and the owner's yes.**

**What was read.**
- **E only.** WAVE-H's store, 2025-06-29 → 2026-05-28: every file was held to its manifest's bytes and
  SHA-256 before it was read. Also NEXT-COUNT's E outputs.
- **On S and 2023–25, nothing beyond the known counts.**
- Hyperliquid's documentation pages on hyperps, funding and the oracle, read 2026-12-02 (the pages show no
  date).
- Every figure below marked "E" is exploration and decides nothing.
- No agent, no download, polymarket-lab untouched; each pass ran at low priority outside the closed windows.

---

## Page 1 — for the owner, in plain words

**What the test asks.** Sometimes the buyers of a coin's perpetual pay its sellers a very high hourly
funding: 100% a year or more, averaged over 8 hours. At those moments you could:
- sell the perpetual on Hyperliquid;
- buy the same coin, spot, on an exchange;
- hold both while the funding keeps paying you, for at most a week.

The two legs cancel each other's price moves, so what is left is mostly the funding received. **Does
that earn more than everything it costs?** "Everything" means the fees, the spreads, and a 4% yearly yield on the
money it ties up.

**The realistic first look is about +18 bps a hold, not the +55 / +128 of the counting step.** E is the
explore set (2025-06-30 → 2026-05-29). There are three reasons the number fell:
1. **Hyperps and new coins carried the counting step's mean.** 54 of its 1,983 episodes were on pre-launch
   coins ("hyperps") or on coins in their first day, and they averaged +165 to +787 bps each. A hyperp has
   no spot to buy. Its reference price is an average of its own recent trades, so its "premium" closes by
   construction. No real hedge earns that, so the test leaves both groups out by a rule fixed now (1.6).
2. **A follower trades at the book's prices, not at the mark.** You sell the perpetual at its bid and buy
   it back at its ask. On these coins that cost about 16 bps a round trip, more than the premium a hedge
   wins back.
3. **The counting step's exit came too early.** It closed when the funding fell to half the threshold, a
   median of 14 hours. That is too short to earn back about 39 bps of fees and spreads: closed that way,
   the hedge lost about 26 bps a hold at 50%, in every one of E's 11 months, and 27 at 100%.

Holding while the funding still pays (until its 8-hour mean turns negative, at most 7 days) gives
**+18 bps a hold** at 100% on the simple side. That is after:
- fees and spreads;
- 4% a year on twice the hedge's size;
- a stop when the coin's price rises 70% (about where a short perpetual held with its full value as
  margin is liquidated, on the riskiest coins).

This exit was chosen on E among five, so E's +18 is likely too high. The gate allows for that: the "E
halved" row below.

**The gate (the plan gate: can it answer?).**
- Size: on 2023-05-20 → 2025-05-24 the test has about 900 holds, a clear answer's error of about
  ±4.3 bps a hold, and the bar B = +20 bps.
- **It gives a clear answer (KEEP or DROP) about 95% of the time** under each of three views of the truth:

  | If the truth is… | KEEP | DROP | too few to tell |
  |---|---|---|---|
  | like E, as seen (+18) | 65% | 30% | 5% |
  | E halved (+9: the exit's choice inflated E) | 45% | 50% | 5% |
  | a skeptic's (0) | 26% | 70% | 4.5% |

- **Stress case:** with 1.5 times E's spread and only 60% of the holds, the clear-answer chance falls to
  58–64%. That is still above the gate's 50%. **The gate passes.**
- **Most likely result:** KEEP if 2023–25 resembles E; an even split if E's figure was twice the truth;
  DROP under a skeptic's view. Which one it is depends on the truth; that the test can tell is the firm
  finding.

**What each answer means.**
- **KEEP:** on two years nobody had studied for this, the hedge earned more than its fees, spreads and a
  4% yield on its capital, and not through a few coins or days. It is confirmed once on S, the newest
  months, before anything is built on it.
- **DROP:** an edge of +20 bps a hold, above all those costs, is ruled out. The carry is closed.
- **TOO FEW TO TELL:** no verdict; it is treated as not shown to pay.
- **WITHHELD:** more than 5% of holds could not be priced, so the data could not answer.

**How often, how long, how much (E's arithmetic, not advice).**
- **How often.** About 4 holds a week on E, after the rules leave some episodes out. The counts give 5
  episodes a week on E, 7 on S and 10 on 2023–25.
- **How long.** Most holds run the full week: median 7 days, mean 5.8.
- **How much.** A hold ties up twice its size: the spot bought in full, and the perpetual margined at its
  full value.
  - A $1,000 hedge uses $2,000.
  - On E, 3.5 holds were open at once on average, and 45 at the busiest moment (a market-wide surge).

**The recommendation in five lines.**
1. **Test one line:** 100% funding, the simple side (sell the perpetual, buy the coin), entered 15 minutes
   after the alert, held while paid for at most 7 days. Price it at the follower's real prices.
2. **Leave out** hyperps and first-day coins by a rule fixed now. Cap each hold at ±500 bps, and judge at
   z = 2.58 with B = +20.
3. **Decide once** on 2023–25. Confirm a KEEP once on S. Print beside it, deciding nothing: four other
   exits, three later entries, the 50% line, the shorts-pay side and a placebo.
4. **Build:** a seventh entry point, `dist/carryh.js`, of about 1,800 lines with tests. It reuses the stores,
   the decoder and the kit, in about 7–9 worker sessions and about 3 days of wall clock, with three tracks
   in parallel.
5. **The owner's numbers to confirm:** the 4% yearly charge on capital, and the yes to build.

---

## The gate in full

The method is NEXT-COUNT's. A clear yes has chance Φ(μ/SE − z), and a clear no Φ((B − μ)/SE − z), with
z = 2.58. DROP wins where both could hold. SE = E's inflation × E's sd / √n.
- n is 2023–25's known count of 100% longs-pay episodes (1,039) times E's share that becomes a priced
  hold (202 of 233, 0.867): 901.
- The priors are normal, with sd √(9.1² + 14²) = 16.7: E's own error, and a regime shift of 14 bps (E's
  month means spread over √24 two-year months, doubled for persistence).
- KEEP's sign conditions (section 2) are taken to agree.
- Source: `out/carry-lines.json`.

| n | sd | SE | B | E as seen: KEEP / DROP / too few | E halved | skeptic |
|---|---|---|---|---|---|---|
| **901** | **E's 85.9** | **4.32** | **+20** | **65.0 / 30.2 / 4.8** | **44.8 / 49.9 / 5.3** | **25.9 / 69.6 / 4.5** |
| 901 | E's | 4.32 | +10 | 65.0 / 13.6 / 21.4 | 44.8 / 28.0 / 27.2 | 25.9 / 47.3 / 26.8 |
| 901 | 1.5 × E's | 6.48 | +20 | 52.4 / 20.9 / 26.7 | 33.1 / 37.7 / 29.2 | 17.5 / 57.3 / 25.2 |
| 623 (× 0.6) | E's | 5.20 | +20 | 59.9 / 26.1 / 14.0 | 39.8 / 44.8 / 15.4 | 22.2 / 64.7 / 13.1 |
| 623 | 1.5 × E's | 7.80 | +20 | 45.0 / 16.6 / 38.4 | 27.1 / 31.2 / 41.6 | 13.8 / 49.8 / 36.5 |

By the truth, at the first row (KEEP / DROP, %):

| μ | −20 | 0 | +10 | +20 | +30 |
|---|---|---|---|---|---|
| | 0 / 100 | 0.5 / 98 | 39.5 / 39.5 | 98 / 0.5 | 100 / 0 |

A true edge near +10 bps a hold is the hardest case: KEEP and DROP about 40% each, and TOO FEW TO TELL
21%.

**Why the SE is believable.**
- Each hold's result is capped (2 of 202 on E), and the error is clustered by coin and by week. E's
  inflation over the naive error is 1.51.
- The stress rows allow for 2023–25 being wilder than E, and for more of its holds being left out (2024
  had many pre-launch markets).

---

## 1. The question and the one deciding line

Each choice comes with its reason and E's evidence. In the tables, n is the number of holds; m is the mean
x capped at ±500 bps; raw is the uncapped mean; "fund", "prem" and "cap" are the means of the funding
received, the perpetual leg's premium result, and the capital charge. All are in bps of the hedge's size
(section 1.5), net of 29 bps fees and 10 bps spot spread. The source is `out/carry-lines.json`.

### 1.1 The side: longs pay alone (sell the perpetual, buy the coin)

- **Recommended.** This side needs no borrowing: anyone with a spot account can hedge it.
- **The other side** (shorts pay) needs a spot short, so a borrow of the coin, whose cost is not in any
  data we hold and soars exactly when shorts crowd. It is printed beside as **"before borrow"**.
  - On E, at 100% held while paid, it shows +74.9 capped, +113.7 raw, median +1.2 (n 899).
  - That is a few large holds, before an unknown borrow cost. A borrow above about 20 bps a day (its
    lower bound, +53, over its mean hold of 2.6 days; about 74% a year) would erase even the lower bound.
    Borrow rates in a squeezed coin reach that.

### 1.2 The threshold: 100%

- **The reason:** a hedge pays 39 bps of fees and spot spread, plus the perpetual's own spread and about
  0.09 bps an hour for its capital. Funding near 100% a year earns about 1.1 bps an hour, twice what 50% earns.
- **On E, held while paid:**
  - 100% gives +17.8 (n 202);
  - 50% gives −7.1 (n 507).
- The 50% line is printed beside.
- 2023–25 holds 1,039 longs-pay episodes at 100% (known count).

### 1.3 The entry: 15 minutes after the signal hour

- **The signal.** Hyperliquid pays funding at each whole hour h. When the 8-hour mean of the annualized
  rate first reaches 100% (the counted episode start, decisions 2026-12-02), the signal is known at h.
- **The entry.** At h + 15 min the follower sells the perpetual at the row's impact bid and buys spot
  at the oracle plus 5 bps.
  - The impact bid is the average price of selling the impact notional into the book: 20,000 USDC for
    BTC and ETH, and 6,000 USDC for every other coin (contract specifications, read 2026-12-02).
  - So x prices a hedge of about $6,000 a leg. A smaller hedge crosses a narrower spread.
- **Why 15 minutes:** the project can alert within the minute (the supervisor's ruling on the outline).
- **Later entries are printed beside** (the supervisor's addition 2), for a follower who checks a few
  times a day. A late follower enters only if the funding has not already turned, and exits as late.

  | entry | n | m | raw | median | SE | fund | prem | ended before entry |
  |---|---|---|---|---|---|---|---|---|
  | **+15 min (deciding)** | 202 | **+17.8** | +21.3 | +11.2 | 9.1 | +79.0 | −5.9 | 0 |
  | +1 h | 201 | −0.3 | +3.9 | +2.9 | 14.5 | +77.3 | −21.7 | 0 |
  | +4 h | 197 | −3.9 | +0.4 | −2.6 | 12.0 | +75.6 | −23.3 | 3 |
  | +12 h | 192 | −14.6 | −9.4 | −9.8 | 13.3 | +70.9 | −28.2 | 9 |

- **What the table shows (E):** the perpetual is richest in the first minutes after the funding hour.
  A follower an hour late sells it about 16 bps cheaper and keeps the same funding. Speed is most of the
  difference between a gain and nothing.

### 1.4 The exit: hold while paid, at most 7 days (chosen on E among five)

- **The deciding exit (NEG).**
  - The hold ends at the first whole hour after h at which the 8-hour mean is below 0 (longs no longer
    pay), or at h + 168 h, whichever comes first.
  - The follower exits 15 minutes later: buys the perpetual back at the impact ask and sells spot at the
    oracle minus 5 bps.
- **Why: its own logic.** A hedge's costs are paid at entry and exit, while its income accrues by the hour.
  Leaving while the funding still pays gives up income and saves no cost.
- **It was chosen on E among five exits** (the supervisor's answer (a)). All five are printed beside,
  marked "explored on E":

  | exit (100%, +15 min) | n | m | raw | median | SE | fund | prem | cap | hold median / mean, h |
  |---|---|---|---|---|---|---|---|---|---|
  | T2: the mean below half the threshold (the counted end) | 213 | −27.2 | −23.9 | −33.1 | 8.4 | +28.9 | −12.2 | 1.6 | 12 / 17.5 |
  | H72: a fixed 72 h | 212 | −11.2 | −11.2 | −15.8 | 6.9 | +41.3 | −7.0 | 6.5 | 72 / 71.2 |
  | H168: a fixed 7 days | 199 | +8.5 | +12.1 | +7.4 | 10.4 | +72.6 | −6.8 | 14.7 | 168 / 161.5 |
  | **NEG: the mean below 0 (deciding)** | 202 | **+17.8** | +21.3 | +11.2 | 9.1 | +79.0 | −5.9 | 12.7 | 168 / 139.1 |
  | BASE: the mean below 11% (the interest rate's level) | 212 | −1.6 | +1.8 | −14.7 | 8.9 | +50.5 | −4.8 | 4.9 | 36 / 53.5 |

- **Other ends, in this order:**
  - **The 1× stop** (the supervisor's answer (d)): the first row whose mark is 70% above the entry row's
    mark ends the hold there, with the perpetual bought at that row's impact ask.
    - That is about where a short perpetual margined at its full value is liquidated. Hyperliquid's
      maintenance margin is "half of the initial margin at max leverage", which runs from 3× to 40×,
      and it charges no liquidation fee (its liquidations page, read 2026-12-02). So 1× is liquidated
      near +71% on a 3× coin and near +96% on a 40× coin; +70% is the riskiest coin's level.
    - On E it stopped 6 of the 202 holds, each cut short of more funding. That cost about 200 bps each:
      the mean is +23.8 without the stop and +17.8 with it. The spot leg is sold at the stop row's
      oracle.
  - **A delisting** inside the hold: the coin's last row with non-zero open interest. The perpetual is
    settled at its mark, and the spot is sold at the oracle.
  - **The sample's last hour.**
- **Overlaps:** a coin's next episode that starts while its hold is open is skipped (the follower is
  already in): 9 of 233 on E.

### 1.5 The costs, and the result of a hold

**x**, in bps of the hedge's size N (the perpetual's notional at entry), for the longs-pay side:

x = 10⁴ × [ Σ r_H over the whole hours H in (entry, exit] + (b_in − a_out − (o_in − o_out)) / o_in ]
  − 29 − 10 − 0.0913 × hours held

- **r_H** is the hourly rate paid at H. Hyperliquid pays size × oracle × rate (its funding page, read
  2026-12-02); Σ r is used.
- **b_in, a_out** are the impact bid at entry and the impact ask at exit. The perpetual's spread at the
  impact size is inside them. On E's 50% entries the half-spread had median 4.8 bps, p75 9.1 and p90 22.
- **o_in, o_out** are the oracle at entry and exit: the spot leg's prices.
- **29 bps of fees:**
  - two perpetual takers at 4.5 bps: Hyperliquid's base tier, external-apis, 2026-11-25;
  - two spot takers at 10 bps: NEXT-COUNT's figure, about the large spot venues' base taker tier. It
    was not re-read for this plan.
- **10 bps of spot spread:** 5 bps a side, unmeasured. It is anchored on E's median perpetual half-spread
  at entry, 4.8 bps.
- **Capital:** 4% a year on 2 × N (the spot paid in full, the perpetual margined at 1×), 0.0913 bps an
  hour. That is 15.3 bps for a full week; 12.7 on average on E.
  - It is the owner's number to confirm (the supervisor's answer (c)). Each 1% a year moves a 7-day hold
    by 3.8 bps.
- **What x leaves out:**
  - legging (two venues, two orders);
  - transfers between venues;
  - the spot venue's price drifting from the oracle's median (noise without a sign);
  - the owner's time.
- B = +20 (section 2) is what covers these.

### 1.6 The spot leg, hyperps, and coins whose spot is elsewhere

- **Does a real spot track the oracle? Yes, by construction.**
  - Hyperliquid's oracle for a perpetual is the weighted median of the spot mids on Binance (3), OKX (2),
    Bybit (2), Kraken, Kucoin, Gate, MEXC and Hyperliquid (1 each), published every 3 s (its oracle page,
    read 2026-12-02).
  - A coin bought spot on one of those venues tracks it, up to that venue's own spread and drift.
  - In 2023–25 almost every coin's spot was on another venue than Hyperliquid. That is the normal case,
    and the 10 bps allowance prices it.
- **Hyperps have no spot at all.**
  - A hyperp (a pre-launch perpetual) uses "an 8 hour exponentially weighted moving average of the last
    day's minutely mark prices" in place of an external oracle (its hyperps page, read 2026-12-02).
  - It converts to a normal perpetual shortly after the coin's spot listing on Binance, OKX or Bybit.
  - **The rule, fixed now:** an episode is hedgeable only when its coin's previous UTC day has at least
    360 one-minute steps, and R ≥ 0.3:

    R = Σ |Δoracle / oracle| ÷ Σ |Δmark / mark| over those steps.

    A hyperp's oracle creeps toward its own mark, so its R is near 0. A normal oracle moves with the
    market, so its R is near 1.
  - **On E,** R falls below 0.3 on 377 of 61,066 coin-days, and only 39 coin-days lie between 0.3 and 0.5.
    Every coin-day below 0.2 but one is on a coin known as a 2025–26 pre-launch market: MEGA 190, MON 47,
    XPL 34, FOGO 32, LIT 24, MET 13, CC 10, WLFI 9, LINEA 9, PUMP 4. The one exception is MAVIA, on a
    single day.
    - These names are from memory, not checked against a listing record; the Final review checks them
      (section 7).
  - **Why not the ratio of medians:** an earlier draft used it, and it failed on quiet coins whose mark
    and oracle stay unchanged most minutes (0/0). The ratio of sums does not.
- **New coins:** a coin without a full previous day cannot be judged by R, so it is left out. This also
  removes the episodes at a coin's first defined mean (section 3).
- **Their weight on E:**
  - The left-out episodes at 50%:
    - 26 hyperp episodes averaged +787 (longs pay) and +664 (shorts pay), almost all "premium";
    - 28 first-day episodes averaged +165 and +592.
  - At 100% longs pay, 18 of 233 are left out (9 at the first defined mean).
- **HIP-3** (builder-dex) coins are out. They did not exist in 2023–25, and they carry their own fees and
  oracles.
- **2023–25's funding is the hour's last-minute cell (f59), as counted.** On E's held-while-paid holds,
  f59 against the settled rate differs by +0.08 bps a hold at 50% and +0.9 at 100%. 51 of 30,748
  hold-hours lacked an f59 cell (`out/f59-check.json`).

### 1.7 The lines beside (deciding nothing, each printed with its m, SE and reading)

- the four other exits, marked "explored on E" (1.4);
- the three later entries (1.3);
- 50%, held while paid: E −7.1, SE 3.1 (n 507);
- 100% shorts pay, before borrow, no stop (a long perpetual at 1× is not liquidated by a rise);
- the placebo (section 2);
- the counts of holds left out, by reason.

---

## 2. The statistic and the verdict

- **The unit** is a priced hold of the deciding line. Its x is from 1.5, and its result for the statistic
  is **capped at ±500 bps**.
  - The cap bounds any one hold's weight: a hyperp the rule missed, or a data fault.
  - On E it touches 2 of 202, and moves the mean from +21.3 to +17.8.
  - The uncapped mean is kept for a sign condition.
- **m** is the mean of the capped x.
- **SE** is the larger of two errors, computed with the paper's two-way form (`dist/paper/stats.js`'s
  `twoWay` over the kit's `cr1Test`, the coin in the trader's place), as COPY-H's C12 does for its edge:
  - √max(V_coin + V_day − V_iid, V_coin, V_day), the day being the entry's UTC day;
  - the same with the entry's UTC week as the time cluster.

  On E the week gives the larger, at 1.51 times the naive error. Holds last a week and overlap.
- **z = 2.58**, one look, two-sided 1% (WAVE-H's and NEXT-COUNT's).
- **The readings, in this order; the first that holds is the verdict:**
  1. **WITHHELD** when more than **5%** of the line's hedgeable holds are unpriced: no row at an
     instant (section 4, H1), or an oracle or the needed impact price at or below 0.
  2. **TOO FEW TO TELL** when SE cannot be computed (fewer than two coins, days or weeks).
  3. **DROP** when m + z·SE < **B = +20**. The capital's yield is already inside x, so B is the margin
     an edge must clear to be worth the legging, the two venues' risk and the work: at E's mean hold of
     5.8 days, about 6% a year more on the capital in use.
  4. **KEEP** when m − z·SE > 0, and all three of these are above 0:
     - the uncapped mean;
     - the mean of the coins' own means;
     - the mean of the entry days' own means.

     Not through the cap, a few coins or a few days.
  5. **TOO FEW TO TELL** otherwise.

  DROP wins where both hold: with B = +20 and an SE near 4.3 they cannot both hold.
- **The sentences, written in advance** (X, Y in bps a hold):
  - DROP: "Drop: m + z·SE = X bps a hold, below the +20 line."
  - KEEP: "Keep: m − z·SE = X bps a hold, above 0; the uncapped mean, the coins' own means and the days'
    own means are above 0 too."
  - TOO FEW (a sign condition fails): "Too few to tell: m − z·SE = X is above 0, but <the uncapped mean |
    the mean of the coins' own means | the mean of the days' own means> is not."
  - TOO FEW (no bound reached): "Too few to tell: the mean could lie anywhere from Y to X bps a hold, a
    range that reaches both 0 and the +20 line." Here Y = m − z·SE and X = m + z·SE.
  - WITHHELD: "Withheld: P% of the holds were unpriced, above the 5% limit; the data could not answer."
  - Every reading ends: "Keep and drop are verdicts on this test, never instructions to trade."
- **The matched control: none decides.**
  - A hedged position has no market direction to remove. Both legs are priced on the same oracle, so
    the coin's move cancels inside x. What remains, funding and the premium's change, is relative by
    construction.
  - What "against the market" can still mean is "against any hedge of the same coin". So **a placebo is
    printed beside** (the supervisor's addition 3), deciding nothing:
    - for each priced hold, 20 hedges of the same coin and length;
    - each started at a random whole hour within ±30 days that overlaps none of the coin's counted 50%
      episodes;
    - priced alike, with a fixed seed.
  - **On E** (3,936 placebo holds): −47.9, with funding +31.8, premium −32.2 and capital 12.9.
    - A random week-long hedge pays the full round trip of the perpetual's spread and gets the
      everyday funding.
    - The episodes beat it by about 66 bps.
    - The pricing has no built-in gain.

---

## 3. The samples, and the order of the runs

- **E (2025-06-30 → 2026-05-29) is the explore set,** already looked at.
  - This plan's figures are E's.
  - **The rehearsal** runs the built program on E twice, before the freeze:
    - **with the settled rates,** as this plan's scripts did. It must reproduce this plan's deciding line
      within n ± 5 holds and m ± 2 bps, with every difference explained hold by hold. The program's
      30-minute forward tolerance prices a few holds the scripts left unpriced.
    - **with the f59 cell,** as 2023–25 will use it. This run is printed beside; it decides nothing.
- **2023-05-20 → 2025-05-24 decides, once.** This is EARLY's store (736 day files, manifest
  `e2b1f213…02d4`). The steps, in order:
  1. **`count` reads no price.** Only the time, coin, funding and open_interest cells are read, as
     NEXT-COUNT's pass did.
     - It re-counts the episodes and stops (exit 6) unless they equal NEXT-COUNT's known counts:
       - 50%: 2,789 both sides, 1,498 longs pay, 1,291 shorts pay;
       - 100%: 1,798, 1,039 and 759;
       - at the first defined mean: 129 / 99.
     - It counts the deciding line's entry and exit instants without a row: the coverage tripwire.
  2. **`look`**, once. Its result is the verdict. It refuses a second run.
- **S (2026-05-29 → 2026-11-16) is the second check,** once, after the look, whatever the look says.
  - **Episodes:** from the settled funding store. The rule runs over E ∪ S continuously from 2025-06-30,
    exactly as NEXT-COUNT counted, and the S episodes are checked against its counts:
    - 50%: 890, 370, 520;
    - 100%: 395, 169, 226.
  - **Funding received:** settled.
  - **Prices:** FRESH's `asset_ctxs`, which are **partial from about 2026-09-10/22.** Each day covers one
    stretch only (655, 501 and 197 minutes a coin on 09-25, 10-15 and 11-14).
    - A hold whose entry, exit or ratio day has no row is left out and counted apart as "uncovered", not
      as unpriced. Coverage is by clock time, not by outcome.
    - So S's check rests mostly on its first 104 days.
  - **The reading:** S confirms a KEEP when at least 30 holds are priced and m_S − 1.645·SE_S > 0 (the
    project's one-sided confirmation bar, as COPY-H's FRESH-2).
  - **Its power is low.** About 100 holds give an SE near 13 bps, so a true +18 is confirmed about 40% of
    the time and a true +30 about 75%. A KEEP that S does not confirm stands as "KEEP, not confirmed"
    (question 3).
  - After a DROP or a TOO FEW, S is printed and changes nothing.
- **Episodes at a coin's first defined mean are left out.** No crossing was seen, so they are not the
  event the rule defines, and the ratio rule cannot judge their coin anyway (no full previous day).
  - They are printed apart.
  - On 2023–25 they are 129 at 50% and 99 at 100% (both sides), mostly listings and the 21 coins present
    on 2023-05-20.
- **Nothing else** is run on S or 2023–25 before the freeze.

---

## 4. The draft rules (`apps/poller/carryh/rules.md`, H0–H10)

These are short by design. Each number has one home, `src/carryh/design.ts`, and a table at the end of
the rules holds the file to it.

- **H0 Identity.**
  - One question, one deciding line (H5–H7). The beside lines decide nothing.
  - CARRY-H decides nothing for any other test and is never combined with one.
  - The answers' meanings are as on page 1.
  - **Frozen together** (`carryh/FROZEN.sha256`, written by `tools/carryh-freeze.cjs`, tag
    `carryh-freeze-1`):
    - `dist/carryh.js` and `dist/carryh/*`;
    - every file of `carryh/`: these rules, `data.sha256` (the manifests of the EARLY, WAVE-H and FRESH
      stores and of COPY-H's funding store) and `rehearsal.json`;
    - the closure: every compiled file of another frozen program that the imports reach, byte-equal to
      its line in that program's list. Named now: `dist/polish/lz4.js`; `dist/paper/stats.js` with
      `dist/paper/research.js` and the kit; COPY-H's funding reader (`dist/copyh/funding.js` and what it
      imports).
- **H1 Instants and rows.**
  - Hours are UTC whole hours, and an hour's funding is paid at its end.
  - **The row of a coin at instant t:** the latest row stamped in (t − 2 min, t] (WAVE-H's H10 reading,
    one minute wider). If there is none, the first row in (t, t + 30 min]. If there is none, the instant
    is unpriced.
  - A row that fails its Zod schema is dropped and counted.
- **H2 Funding.**
  - 2023–25: r_H is the funding cell of the coin's row stamped H − 1 min exactly (f59, as counted).
  - E's rehearsal runs both sources: the settled rates to reproduce this plan, and f59 as 2023–25 will use
    it (section 3).
  - S: the settled store's rate, its time rounded to the nearest hour (COPY-H's C9).
  - The 8-hour mean of A = r × 8,760 is defined only when all eight hours have a rate.
  - In funding received, an hour without a rate counts 0, and the count is printed.
- **H3 Episodes.**
  - NEXT-COUNT's rule word for word, with the 72-hour re-arm as built (decisions 2026-12-02, its
    amendment).
  - A coin's series ends at its delisting: on 2023–25, the start of its zero-open-interest tail; on S,
    its first Settlement.
  - Episodes at the first defined mean are marked.
- **H4 Hedgeable.**
  - Not at the coin's first defined mean.
  - And R ≥ 0.3 on the previous UTC day, which must have at least 360 one-minute steps: two rows exactly
    60 s apart, both with oracle and mark above 0.
- **H5 Holds.**
  - The deciding line: T = 100%, longs pay, D = 15 min. Entry, exit, the stop, delisting, the sample's
    end and overlaps are as in 1.3–1.4.
  - Beside lines with D ≥ 1 h have no hold when the exit hour is at or before their entry.
- **H6 Price:** x as in 1.5.
  - Shorts pay (beside): the perpetual is bought at the impact ask and sold at the impact bid; the spot
    is shorted and covered at the oracle; funding is −Σ r; no stop; no borrow.
  - The placebo is as in section 2, with its seed in `design.ts`.
- **H7 The statistic and the verdict:** section 2, with its sentences.
- **H8 Beside:** 1.7, each printed with "beside — decides nothing", and the exits with "explored on E".
- **H9 S's check:** section 3.
- **H10 Steps.**
  - `node dist\carryh.js rehearse | count | look | check`, by hand, one at a time, at idle priority.
  - Never in 02:30–06:00Z or 10:25–11:15Z, and no build or test on the machine during a step.
  - **Settings, with no defaults:** `CARRYH_ROOT`, `EARLY_STORE`, `WAVEH_STORE`, `FRESH_STORE` and
    `COPYH_FUNDING`, all read only but the root.
  - **Exit codes:** 0 done; 1 crash; 2 bad settings; 4 the freeze does not verify; 5 not ready (a file
    differing from its manifest, an earlier step missing, already run); 6 a check failed (the counts,
    the rehearsal's tolerances).
  - **Order:** `rehearse` before the freeze; then `count`, `look` and `check`, each refusing to run twice
    or out of order.
  - **Runtime:** minutes. A pass over E's 334 files took 200 s, and the look streams each day file once.
  - **Heap:** the look keeps rows only at its instants, the ratios and the stop scan's open holds (well
    under 1 GB). Its ceiling is set from the rehearsal's measured peak with a wide margin (the owner's
    rule).

---

## 5. The build: small, reused, in parallel

**Files** (in `apps/poller`; about 900 lines of source and 900 of tests):
- **`carryh/rules.md`:** H0–H10, about 250 lines.
- **`src/carryh/design.ts`:** every number. The thresholds, the delays, the cap, z, B, the fees, the spot
  allowance, the capital rate, the stop, R's bar and minimum steps, the tolerances, the samples' bounds,
  the known counts, and the placebo's seed and K = 20.
- **`src/carryh/ctxs.ts`:** the day-file reader.
  - Each file is held to its manifest (bytes and SHA-256) and decoded by `dist/polish/lz4.js`.
  - The header is read by name, through Zod.
  - Rows are streamed, giving:
    - the f59 cells;
    - the minute steps, then each day's R;
    - the zero-open-interest tail;
    - the rows at registered instants;
    - the stop's scan.
- **`src/carryh/episodes.ts`:** the counted rule, ported from NEXT-COUNT's `episodes-lib.mjs`. It is
  pinned by its 6 made-up cases (the ones that caught the re-arm bug) and new ones at each boundary.
- **`src/carryh/holds.ts`:** the lines. Entry and exit hours, NEG and the four other exits, the delays,
  overlaps, the sample's end, delistings, and the placebo's draws.
- **`src/carryh/price.ts`:** x per hold, both sides, and the stop.
- **`src/carryh/verdict.ts`:** the cap, m, SE through `twoWay`, the readings and sentences, and S's
  confirmation.
- **`src/carryh.ts`:** the four commands.
- **`tools/carryh-freeze.cjs`:** the freeze list, in `tools/copyh-freeze.cjs`'s pattern.

**Reused, never copied:**
- the EARLY, WAVE-H and FRESH stores (read only);
- COPY-H's settled funding store and its reader;
- the analyzer's LZ4 decoder;
- the paper's `twoWay` and the kit's `cr1Test`.

There is no new download and no new external read.

**Tests** (synthetic data; code-rules "Tests"). Every rule is pinned on both sides of its boundary:
- the re-arm;
- R at 0.3 and at 360 steps;
- the row tolerance's two windows;
- the NEG hour;
- the 168 h cap;
- the stop's first row;
- an overlap;
- a late entry ending before it starts;
- a delisting inside a hold;
- the cap at ±500;
- each reading and sentence on both sides of its bound, with a margin;
- DROP over KEEP;
- the week cluster's maximum.

Beyond those:
- a built-program test runs the four commands on a synthetic store: their order, their refusals and exit
  codes;
- a compiled-imports test keeps the freeze list exact;
- breaks (mutation checks) on every rule that decides, in a scratch copy (code-rules), with each kill
  recorded.

**The time, pushed hard** (wall clock about 3 days; about 7–9 worker sessions):

| when | in parallel |
|---|---|
| day 1 | **A** CARRYH-RULES writes `rules.md` from section 4. **B** CARRYH-READERS builds `ctxs.ts` and `episodes.ts` with tests, and checks on E only that the program's f59 episodes equal NEXT-COUNT's E f59 episodes. **C** CARRYH-VERDICT builds `holds.ts`, `price.ts` and `verdict.ts` with tests. |
| day 1–2 | A fresh rules review beside B and C. |
| day 2 | CARRYH-PROGRAM: the commands, the freeze tool, the built-program tests, and the rehearsal on E (this plan's deciding line reproduced within n ± 5 and m ± 2 bps, every difference explained). Beside it, a fresh code review and the breaks. |
| day 3 | Fixes; the freeze; `count`, `look` and `check` (minutes each); the Final review with independent code, recomputing the deciding number from the raw files, before the owner reads the verdict. |

**What runs in parallel with what:**
- the rules beside the readers and the verdict;
- the reviews beside the tests and fixes;
- the rehearsal is the join.

Nothing heavy competes with other runs: each pass reads about 4 GB at idle priority, and none runs in
the closed windows.

---

## 6. What the owner sees, and what a yes would mean by hand (arithmetic, not advice)

**What the test prints** (look and check):
- the verdict's sentence;
- m, SE and both bounds;
- the uncapped mean, the coins' and the days' own means;
- n and every count left out by reason;
- the beside lines, each marked;
- the placebo;
- E's rehearsal figures beside, for scale.

**How often holds come:**

| source | episodes a week at 100% longs pay (counts) | priced holds a week |
|---|---|---|
| 2023–25 | 9.9 | about 8.6 if E's share holds |
| E | 4.9 | 4.2 |
| S | 6.9 | — |

**How long:** the median hold is 7 days; the mean is 5.8 days (139 h).

**The capital:**
- A hold ties up twice its size.
- On E, 3.5 holds were open at once on average. At $1,000 a hedge, that is about $7,000 in use on
  average.
- 45 were open at the busiest moment, when many coins hit 100% funding at once. A follower with fixed
  capital would take only some of them.

**The work per hold:**
- **at the start:** within about 15 minutes of an alert, sell the perpetual on Hyperliquid and buy the
  coin on a spot venue;
- **during:** a margin check when the coin rallies (half the holds saw a rise of 11% or more, a tenth one
  of 50%; 6 of 202 reached the +70% stop);
- **at the end:** the two orders back, within about 15 minutes of the end alert.

The alerts can come at night.

**What a yes would mean.** At a true +18 bps a hold (E as seen), each $1,000 hedge earns about $1.80
above all costs and the 4% yield, about $7.60 a week at E's pace. On the $7,000 in use on average, that
is about 5.6% a year on top of the 4% already charged. At $10,000 a hedge, ten times that.

The app would show the alerts and a paper log of each hold (Iron Rules 1 and 4). The owner acts, or not.

---

## 7. Risks, and how each is caught

| risk | how it is caught |
|---|---|
| A 2023–25 hyperp the rule misses (an older pre-launch mechanism) | The cap of ±500 bounds each hold. The look prints R's distribution and every coin-day below 0.5. The Final review checks the flagged coins against listing history. |
| Impact prices missing or zero in the early months | Unpriced, counted; WITHHELD above 5%. The tripwire counts the missing rows before any price. |
| Data gaps (86 of 2023–25's days miss more than 60 minutes) | The 30-minute forward tolerance; a missing f59 counts 0 and is printed. |
| The exit chosen on E (the winner's curse) | All five exits are printed, marked. The gate's "E halved" row still passes at 95%. |
| A regime unlike E's (2024's long funding surges) | The priors span it; the stress rows show a clear answer 58–64% of the time. |
| A margin call on a week-long short | The 1× stop at +70%. |
| f59 is not the settled rate | E: +0.08 / +0.9 bps a hold. |
| The program's episodes differ from the counted ones | `count` stops unless they equal NEXT-COUNT's counts exactly. |
| A bug that agrees with itself | The rehearsal against this plan's independent scripts on E; the Final review's independent recomputation on 2023–25. |
| S cannot confirm | Its power is stated (about 40% at +18). A KEEP that S does not confirm is labelled so. |

---

## 8. Questions, each with a recommendation

1. **The capital's rate, 4% a year on twice the hedge's size.** This is the owner's number. Recommend 4%:
   near, or a little under, the short-dated dollar yields of 2023–26 (roughly 4–5%, from memory, not
   re-read). Each 1% moves a week's hold by 3.8 bps; the chance of a clear answer barely moves.
2. **Build CARRY-H as planned?** Recommend yes. It is small (about 1,800 lines with tests, about 3 days)
   and answers clearly about 95% of the time. A DROP closes "get paid to wait" for good; a KEEP is the
   project's first clear yes.
3. **A KEEP that S cannot confirm** (S's power is about 40% at E's +18). Recommend: it stands as "KEEP,
   not confirmed". The confirmation then moves to a live paper log of the same rule in the app
   (watch-only, keyless reads of `metaAndAssetCtxs`), judged once at a fixed date, on the owner's later
   yes. Nothing is built on an unconfirmed KEEP.
4. **The shorts-pay side.** It is the larger number on E, before borrow. Recommend printing it beside
   only, never testing it, unless the owner later opens a borrowing account and the borrow's real cost
   can be measured (Iron Rule 1: any account is the owner's decision).
5. **The spot fee of 10 bps a side.** It is the base taker tier of the large venues. Recommend keeping
   it. A cheaper venue or tier is the owner's later choice, and would only raise x.

---

## 9. What I measured, and what I looked at

**Opened on E (the explore set):**
- WAVE-H's store, `asset_ctxs` 2025-06-29 (or 06-30) → 2026-05-28: 333–334 files in each of six passes,
  each file held to its manifest's bytes and SHA-256;
- NEXT-COUNT's E outputs: `e-episodes.json`, `e-rates.json`, `e-ctx-funding.json`.

**Not opened:** S's files and 2023–25's files. Their numbers here are NEXT-COUNT's counts.

**The scripts** (`workers/CARRY-H-PLAN/scripts/`) and their outputs (`out/`):
- `e-carry-explore.mjs`: every E episode at delays 0, 5, 15, 30 and 60 min, priced by the mark and by
  impact prices; the first R, a ratio of medians, rejected (1.6).
- `e-carry-stats.mjs`: spreads, tails, caps and clustered errors by setting.
- `e-carry-explore2.mjs`: R as a ratio of sums; the 50% holds' paths; the first placebo.
- `e-carry-explore3.mjs`: the five exits.
- `e-carry-explore4.mjs`: R for every coin-day; the paths of the held-while-paid holds.
- `e-carry-explore5.mjs`: the +70% stop; the placebo beside the deciding line.
- `e-carry-explore6.mjs`: every line of this plan, priced alike with the stop.
- `carry-lines.mjs`: the tables and the gate.
- `f59-check.mjs`: f59 against settled.

**Checks:**
- **Pass 1 reproduces NEXT-COUNT.** With the mark, D 0 and no exclusion, it gives NEXT-COUNT's 50%
  longs-pay mean exactly: +34.1 over 560, sd 302 (its +34).
- **The perpetual's half-spread at entry is believable:** median 4.8 bps.
- **Only 1 episode in 501 lacked an impact price.**

**Runtime:** each pass took 190–220 s at low priority, none in the closed windows, and nothing is left
running.

**Disclosure:** the hyperp facts and the oracle's makeup come from Hyperliquid's own pages, read today,
which carry no date.
