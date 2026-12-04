# TOM-H-REDTEAM — a cold red-team of TOM-H-PLAN-2 before the build and the freeze

*Filed verbatim by the supervisor (decisions 2026-12-04), extracted from the worker's transcript with `tools/handback.cjs`. The supervisor checked B1 on its own path (`verify\SCREEN-6\check-toms-clean.cjs`, BOOT): one look at z 2.58 on 168 months drawn from the 252 all-5 months, shifted to a true mean of 0, gives a false KEEP of 0.611% (the normal model 0.494%), and at z 2.68 0.475%, so the real months' tail is heavier, as the review says.*

---

TOM-H-REDTEAM (Fable 5.2, max), 2026-12-04 14:16Z → 14:52Z (`date -u`). A review decides nothing: the owner rules.

**What I did.** I read the brief's list, then recomputed from the explore files with my own scripts. Each script was first held to numbers the record prints: 1,504 TOM and TOMS rows equal to SCREEN-6's, +0.1374 (t 3.70), +0.1413 (t 4.01), month sds 0.6689 and 0.6355, and the plan's odds (`rt1.out`, `rt2.out`, `rt4.out`). No 2012+ Dukascopy byte was read; of the sealed years I read only `facts.out`. The repository is unchanged (`git status` clean). Evidence: `…\scratchpad\TOM-H-REDTEAM\` (`rt1`–`rt7`, `.mjs` and `.out`).

---

## Page 1, in plain words for the owner

**Is the plan safe to build and freeze? Yes, after two changes.** I found no look-ahead, no leak of the sealed years, and no flaw in the deciding statistic. The plan's arithmetic reproduces to the digit.

**What must change first:**
1. **The bar for a "yes" is a little too low.** The promised 0.5% chance of a false yes holds only for perfectly bell-shaped months. On the real months of 1990–2011 the same bars give a false yes about 0.65% of the time. Raising the KEEP bars by 0.10 restores 0.5% and costs about 4 points of KEEP. The other choice is to keep the bars and write "about 0.65%".
2. **The build's guards are not written down.** The plan's build section is much thinner than TREND-H's: no freeze list, no rule for a crash or for a disagreement between the two programs, no gate on the checker. The code bench also sits in a Temp folder. For a test that runs once, this text must exist before the build. It is text only.

**Do the odds stand? Not as the headline.** The 58% / 64% use the calmest noise figure in the record, the 1990–2011 average. Two things point higher:
- the five indices moved together more each decade (0.41 → 0.66 → 0.73);
- the sealed CFD bars share one clock, which removes the session offsets that hide part of that co-movement.

| Noise assumed | KEEP if as screened, look 1 → 2031 | DROP if nothing, look 1 → 2031 |
|---|---|---|
| the plan's (1990–2011 average), the plan's bars | 58% → 72% | 64% → 79% |
| the same, KEEP bars + 0.10 | 54% → 69% | 64% → 79% |
| 2002–2011's noise, KEEP bars + 0.10 | 49% → 64% | 60% → 75% |
| 2007–2011's noise, KEEP bars + 0.10 | 45% → 59% | 55% → 70% |

- **In plain words:** a clear answer at look 1 is about an even chance in either world, not 58–64%. If TOMS is half its screened size, "too few to tell" is the likely result at every look (about 75% now, 64% by 2031).
- **My recommendation: still run.** The test is honest, it costs about 6 hours, and only more months improve it, which the forward looks already count.

**Two facts for your account, outside the test:**
- **Inactivity.** The plan says the 30-day rule "is met". That is true only if a close counts as a trade: the longest stretch with no execution was 28 days, but openings were more than 30 days apart in 108 of 283 cases. SYSTEM-MATH's question to Finotive is still open.
- **Lot size.** One lot of US100.spot is about $274,200. If its minimum volume is 0.01 lots, one TOMS trade risks about 0.55–0.95% of a $10K account, against the planned 0.415%. The minimum volume and step of the five symbols are not in the record.

---

## Findings

### Blocking (settle before the freeze)

**B1. The level is about 0.65% on real months, not 0.5%.**
- **Evidence:**
  - The bars are right under the normal model: exact integration gives 0.4915% for the rounded bars (`rt3.out` 1).
  - A bootstrap of the explore months with the SE estimated in every draw (2,000,000 draws) gives a total false KEEP of 0.65% on the 252 all-5 months, 0.60% on 2002–2011 and 0.68% on all 383 (`rt2.out` B).
  - Two causes: the estimated SE alone gives 0.54% (`rt3.out` 2), and the months lean to the downside (skew −0.28), which fattens the upper tail of t.
  - The plan's own bootstrap shows it for TOM, 0.7% against 0.5% (`odds.out`, BOOTSTRAP line), read there as "agrees within 1–2 points".
- **Fix, as plan text:** "KEEP at look k when excess − k·SE > 0, with k = 2.79, 2.99, 3.03, 3.05, 3.05, 3.05. DROP when excess + d·SE < B, with d = 2.69, 2.89, 2.93, 2.95, 2.95, 2.95. The KEEP bars are the months-spent bars plus 0.10, which holds the total false KEEP at 0.5% on the explore months' real shape."
- **What the fix gives** (`rt6.out`): false KEEP 0.49%; a false DROP at a true 0.15 is 0.46%; KEEP as screened 53.8% → 69.1%; DROP if nothing unchanged, 64.8% → 79.1%.
- **Alternative:** keep the bars and write the level as "about 0.65%".

**B2. The build's guards must be plan text before the build.** Section 11 says "as the held plan laid out"; neither plan carries what TREND-H's plan had (its section 7 and R14). To add:
- **Home and copies.** `apps/poller/tomh/`, plain `.mjs`, with the three ignore lines as COMP-H. `lib6.mjs` imports `../SCREEN-5/lib.mjs`, so byte copies must keep their folders: `tomh/SCREEN-5/lib.mjs` (`2e7aa295…`), `tomh/SCREEN-5/bars.mjs` (`2c37f15e…`), `tomh/SCREEN-6/lib6.mjs` (`3a597896…`), and SCREEN-6's `trades.json` (`3d28f03c…`) as the reference.
- **Durable copies now.** The bench (SCREEN-5, SCREEN-6, TOM-H-PLAN-2) lives in a Temp scratch folder; the supervisor copies it before the build. The Dukascopy day files are kept in two places, and F: is not cleared of them: a re-download may not give the same bytes.
- **The freeze list.** `FROZEN.sha256` names every program file, the checker, Node's version, the decoder (`xz` 5.8.2, from Git's folder) and the manifest of every data file, hashed without decoding. The sealed files' hashes must equal the format-facts listing (`c3040bca…`).
- **The gate.** The reader's year gate stays 2011 in every mode but `--check1` and `--look N`. Both refuse unless HEAD carries `tomh-freeze-1`, the folder is clean and every line of the list matches. `--look N` also refuses without Check 1's recorded list, without look N−1's run file, or if look N's run file exists.
- **The checker.** Frozen in the same list, behind the same gate, run only after the engine's look.
- **The order.** Tests and breaks; Check 2; the placebo and the Sunday-row cross-check (S5, S6); the freeze; Check 1; look 1; the checker; the comparison; the Final review.
- **Crash and disagreement.** "A crash is fixed and the run repeated. A disagreement is decided by `rules.md`: only the code that departs from the rules is fixed, with a decisions entry and a new freeze, and both programs run once more. A flaw in the rules found after the look is recorded and changes nothing."
- **Before the freeze,** no program, test or fixture touches a sealed file.

### Should-fix

**S1. Page 1's odds need the noise range and the half-size world.**
- **Evidence** (`rt2.out` A, `rt3.out` 4, `rt4.out`):
  - TOMS's month sd is 0.614 in 1990–2001, 0.661 in 2002–2011 and 0.690 in 2007–2011; the plan uses the 0.6355 average.
  - The indices' pairwise correlation inside the month rose 0.41 → 0.66 → 0.73.
  - Same-date 4-bar returns correlate 0.725 against 0.807 for 20-bar returns (2002–2011): the cash sessions' offsets hide about 0.08. Synchronous CFD bars would show it, which puts the sd near 0.72.
- **Fix:** page 1 carries the table above and the half-size row. The held plan had a stress column; this plan dropped it.

**S2. B = 0.15 is 0.1413 rounded up 6%.**
- At look 1, DROP-if-nothing is 64.4% at B 0.15 and 57.6% at 0.1413 (`rt2.out` I).
- At the screen's own size a wrong DROP comes 0.8% of the time by 2031, not 0.5%, so "rules out the screened size with the same confidence" is not exact.
- Section 4's rule line says "< 0.14", which is TOM's B.
- **Fix:** `rules.md` takes 0.15 from the decisions entry, and the sentence reads "a DROP says the edge is below 0.15 R; at the screened size a wrong DROP comes 0.8% of the time". Or B = 0.1413, at a cost of 7 points of DROP.

**S3. Beside lines must not carry a verdict.** Section 10 prints TOM beside with "its verdict as it would be", which is a second yes-line.
- **Fix:** "No beside line prints KEEP or DROP: estimate, SE and interval only. Page 1 prints the verdict first, then one fixed sentence when it applies: if m clears its bar and the excess does not, 'being long those 4 days paid, but the turn did not clearly beat the rest of the month'; if the excess clears and m at 1 bp does not, 'the turn beat the rest of the month, but the trade did not clearly pay after costs'."
- The first sentence was in the held plan and was lost.

**S4. Check 1 must be mechanical.** The plan says the supervisor "approves the list", with no criterion and no remedy, after the freeze.
- **Fix:** "Check 1 decides nothing. It lists, by date and rule only:
  - every sealed bar the cleaning rule drops;
  - every non-flat row dated 1–2 January or 25–26 December;
  - every sealed trade whose 4 bars span more than 7 calendar days;
  - per index and year, whether the year's first open lies within 0.5–2 times the previous year's last close (yes or no).

  The cleaning rule is not amended after the freeze. One tripwire: more than 5 drops on an index, or a 'no', stops the run before any outcome is read and goes to the owner."
- **Why the level line:** the point divisor was verified on explore years only. A scale change at the 2013 switch would make every later bar "far" and silently empty an index.

**S5. A placebo line.** TREND-H had one; this plan has none.
- **Evidence** (`rt3.out` 3): the same code at made-up turns 8–20 days late gives TOMS excesses of −0.018, +0.031, +0.073, +0.029, −0.030, −0.084 and −0.023, a mean of −0.003. So the machinery is unbiased.
- **Fix:** "Before the freeze the placebo runs on the explore years (the month taken to change 10 days late, candidates clean of the real and the made-up windows; expected +0.031, t 0.84). The same line is printed beside in the run."

**S6. The Sunday fold has never met an index.** The five indices have no Sunday row before 2012 and about 50 a year from 2018, so Check 2 cannot test the fold, and the supervisor's checker has its own untested version.
- **Fix:** "Before the freeze, engine and checker compute the TOMS statistic on XAUUSD and EURUSD 1999–2011, which carry Sunday rows, and must agree row by row. It decides nothing."

**S7. Holiday-evening rows count as bars, and the plan does not say so.**
- **Evidence** (`facts.out`): US500's weekday flats in 2019–2025 are 1, 2, 2, 1, 0, 1, 1, fewer than the full-closure weekdays those years hold, and none in 2023.
- **My reading, an inference from counts:** the UTC day of New Year's Day or Christmas holds the first hour after the evening reopening. That row is then January's 1st bar (likely 2019, 2020, 2023, 2024, 2025 on US500, US100 and JPN225), and the December turn exits a real day early.
- **It costs almost nothing:** day +3 earned +0.008 R (`rt2.out` K), and without December entries the excess is +0.138 (t 3.83).
- **Fix:** "Only Sunday rows fold. A weekday row holding only an evening reopening is a bar like any other; Check 1 lists them."

**S8. The forward looks need a procedure.**
- **Fix:** "Each later look runs no earlier than 15 January.
  - The year's 12 files are fetched once, hashed into the manifest and passed through the format facts; a file that is not a whole year is refused.
  - The program first recomputes the previous look and must reproduce its saved trades hash; only then does it read the new year.
  - Check 1 runs on the new year."

**S9. The two account facts on page 1.**
- **Fix:** section 10's inactivity line becomes "met only if a close counts as a trade: the longest stretch without an execution is 28 days; openings are more than 30 days apart in 108 of 283 cases" (`rt2.out` G).
- The owner reads the minimum volume and step of the five symbols in MT5.

### The supervisor's addition: P2–P4 beside TOM's run

- **P3 (Friday month-ends): safe with a stated definition.** It splits the judged trades by a calendar fact and reads nothing new.
  - **Plan text:** "Each judged TOMS trade falls in one of two groups by the weekday of its entry bar's date after the Sunday fold: Friday, or another day. Printed at each look: trades and entry months in each group; each group's mean clean excess and its month-clustered SE; the difference Friday − other, with SE √(SE_F² + SE_o²). No verdict word."
  - **Written before the look:** the explore years read the opposite way. Friday entries (42% of trades) gave +0.068 against +0.196, a difference of −0.128 R (SE 0.068, t −1.89); the all-5 era gives −0.152 (`rt7.out`). At look 1 the difference's SE is about 0.10 R.
- **P2 (the US move to T+1): keep out.**
  - As written it is not a statistic.
  - A one-day shift cannot be seen: the after-minus-before difference of one bar's mean has an SE of 0.091 R at look 1 and 0.055 by 2031, against about 0.044 to find (`rt7.out`).
  - CFD bars count exchange holidays, so "T−3" is a bar off in May, November and December at least; a fair version needs an NYSE calendar the frozen program does not hold.
  - It prints pre-turn days of the sealed years, which a later pre-turn line would need unread.
  - **A free test exists:** the US went from T+5 to T+3 in June 1995 (from memory; check the date), inside the explore years. Even there no single day separates (each t under 1.3).
- **P4 (the pre-turn reversal): keep out.**
  - It is the outcome of a tradeable line (buy T−3..T−1 after a weak T−8..T−4) read on the sealed years. CAUSE-TEST was built blind to exactly these days.
  - If the owner wants it, it deserves its own line and level.
  - On the explore years it holds for the US only: US500 −0.150 (SE 0.051), US100 −0.117, the five pooled −0.054 (`rt7.out`).

### Notes

- **N1. The verdict is free of costs.** Trade and null carry the same cost in R, so the excess at 1 bp equals the excess at 5 bps to 6·10⁻¹⁶ (`rt5.out`). "5 bps against 1 bp" cannot move the verdict; only m beside carries costs. A KEEP says the turn beat the rest of the month, not that the trade pays after costs and swap.
- **N2. The clean null holds the days before the turn.** The placebo at 18 days gives −0.084 R (t −2.3), the month-end selling the literature describes. About 0.02–0.03 of the +0.141 is that dip. It does not touch the false-KEEP rate; say it in the rules.
- **N3. TOMS against TOM.** On the explore years the excess differs by +0.004 R (t 0.41) and the month series correlate 0.975 (`rt2.out` E), so the flattery is small. One limit no rule fixes: public memory holds sell-offs in a month's first days in the sealed years (early February 2018, early August 2019), where a stop version is known to fare better. Record it; TOM stays beside.
- **N4. The first sealed turn.** December 2011's entry bar is in the explore files, and US500's first sealed trade spans the cash-to-CFD switch. That is one bar of 672; state it.
- **N5. JPN225 2013.** 45 weekday flats, with gaps of 4–7 days that the hole rule (above 7) does not catch. S4's list names the trades.
- **N6. No roll jump.** Dukascopy's index CFDs carry dividend adjustments (its CFD dividend page, read today), so they are cash-priced. A futures roll would have sat only in the null.
- **N7. The literature.** The run was ordered after search listings that cover part of the sealed years were seen. The forward months are the fully fresh evidence, and nobody should read further 2012+ TOM results before the run. Etula et al.'s abstract matches the plan's use; I could not open the paper's body.
- **N8. Stops.** 15.3% of TOMS trades and 18.1% of the null's holds were stopped, 22 of 230 through a gap; the worst trade was −1.54 R. Fills at the stop price are optimistic in fast markets, which matters for m and almost not for the excess.
- **N9. The spending assumes steady months.** If later years were far noisier, the total could rise toward the union bound of about 1.2%.

---

## Checked and found sound

- **No price look-ahead:** `runTom`, the fold, the cleaning rule, ATR and the stop read only past bars, plus the dates of later bars.
- **The bars as recorded are fair.** The gain sits from the last bar's close to the first new-month bar's close (+0.084 R of the window, t 4.2; `rt2.out` K), and every bar kind keeps it. Edges moving by hours or a day cost about nothing.
- **A bull market does not dilute the excess:** after a rising year it was +0.167 (t 4.06), after a falling one +0.085 (`rt2.out` F).
- **The spending bars:** my own by bisection are 2.680, 2.882, 2.929, 2.947, 2.953, 2.953; the plan's rounded set spends 0.4915%.
- **The plan's odds reproduce** given its noise (57.6 → 72.4, 64.4 → 78.7), by bootstrap too.
- **Month clusters:** lag-1 autocorrelation −0.02.
- **TOMS by index:** all positive: UK100 +0.222, FRA40 +0.190, JPN225 +0.117, US500 +0.109, US100 +0.074.
- **The plan's rulings** against the decision line and against FOMC-DAY as a partner.

---

## Questions, each with my recommendation

1. **The level:** KEEP bars + 0.10, or keep the bars and write 0.65%? Recommended: + 0.10; DROP's bars stay.
2. **B:** 0.15 with the corrected sentence, or 0.1413? Recommended: keep 0.15, stated honestly.
3. **Run or hold, at about even odds now?** Recommended: run.
4. **Holiday-evening rows:** leave as recorded and list them, or fold 1 January? Recommended: leave and list; a fold changes the copied bars code for no gain.
5. **P3 in, P2 and P4 out?** Recommended: yes, with P3's explore reading recorded first.
6. **The placebo, the Sunday-row cross-check and the durable copies?** Recommended: yes to all three, before the freeze.
7. **For the owner:** ask Finotive whether a close counts against inactivity, and read the five symbols' minimum volume in MT5.

---

**Not read:** FOMC-DAY-READ, COMP-H's plan, FABLE-HORIZON, and the supervisor's WORKFLOW (not mine to open). The body of Etula et al. (no PDF reader here).

**Web, facts only:**
- https://research.aalto.fi/en/publications/dash-for-cash-monthly-market-impact-of-institutional-liquidity-ne/
- https://econpapers.repec.org/RePEc:tei:journl:v:7:y:2014:i:3:p:43-61 (search listing)
- https://www.dukascopy.com/swiss/english/cfd/cfd-dividend-adjustment/

**Files:**
- progress: `E:\coding\Claude\supervisor\polymarket-follow\workers\TOM-H-REDTEAM\progress.md`
- scripts and outputs: `C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\TOM-H-REDTEAM\` (`rt1.mjs` … `rt7.mjs`, `rt1.out` … `rt7.out`, `rt1.json`)

No agent was started. polymarket-lab was not touched.
