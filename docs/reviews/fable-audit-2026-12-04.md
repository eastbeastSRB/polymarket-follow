# FABLE-AUDIT — a cold audit of the verdicts, the method and IDX-TOM

*Filed verbatim by the supervisor (decisions 2026-12-04), extracted from the worker's transcript with `tools/handback.cjs`. The supervisor recomputed H1's clean null on its own path (`verify\SCREEN-6\check-tom-clean.cjs`): SCREEN-6's 1,504 nulls equal first, then the clean null −0.0153 and TOM's excess over it +0.137 R (t 3.70), 1990–2011 +0.125 (t 3.05), 2002–2011 +0.109 (t 1.71), all equal.*

---

FABLE-AUDIT (Fable 5.2, max), 2026-12-04, 12:26Z → 12:55Z (`date -u`). A review decides nothing: the owner rules.

**What I did:** read the record the brief lists (what I left unread is at the end), then recomputed from the saved trades and the explore files with my own scripts. Each script was first held to a number its report prints. Nothing dated 2012+ on Dukascopy and nothing of SCREEN-9's 2023+ was read. The repository is unchanged (`git status` clean). All scripts and outputs are in `…\scratchpad\FABLE-AUDIT\`; each figure below names its output file.

---

## Page 1, in plain words for the owner

### 1. Is anything we concluded wrong?

**No verdict has to be taken back.** I recomputed 14 headline results with my own code, and every one came out equal to its report:
- IDX-TOM and its excess, TREND-D on the 43 markets and its excess;
- REBAL-ME, FOMC-WK, FOMC-DAY and its excess, FX-SESSION by the month;
- EXPIRY-REV and FUND-SQUEEZE with their excesses;
- TREND-H's look 2 and COMP-H's run.

Every "fails" still fails at your real costs, under other error estimates and split by period. The one exception is in the letter only: FOMC-WK clears the +0.10 line at the 1–2 bps your index CFDs really cost, but its gain still sits on TOM's own days, so it is still no partner.

**Three things were measured too harshly.** None turns a fail into a pass, but all three matter for what comes next:
- **TOM's yardstick held TOM's own days.** Of the 20 "ordinary 4-day holds" each trade was compared with, 6 overlap a month's turn. Cleaned of them, TOM beats an ordinary hold by +0.137 R (t 3.7), not +0.107 (t 3.1).
- **TOM's test was given a bar that charges twice.** z 2.88 counts the 5 lines *screened*. The project's own error budget, used for COMP-H, counts only lines that reach a frozen test on the sealed years: one line, z 2.58. Each failed partner screen has since pushed TOM's bar higher, though those lines never touch the sealed years.
- **"+0.10 R a trade" is not the same bar for every line.** It asks a 30-day trend trade for 0.06–0.08 of its own typical swing, TOM for 0.13, and a one-day or session line for 0.31. Short lines faced a bar 2–5 times higher.

### 2. Is TOM real, and what should happen to it?

**In 1980–2011 it is very likely real:**
- 228 of 383 months were positive (59.5%), and t is 3.48.
- Without its 5 best months t is still 3.16.
- Every index and every decade is positive.
- The four-day window is the literature's own, and 1,304 of the 1,504 trades come from 1990 on, after the 1988 paper.

**Its size is smaller than the headline:**
- The 1980s gave +0.27 R; 1990–2011 gave +0.098 (t 2.5).
- The last explore decade, 2002–2011, gave +0.071 (t 1.15), with 59.7% of months still positive.

**Stale opens barely move it.** They are more common than the record says, but they can lift TOM by at most +0.006 R of its +0.121.

**The hold was right on the numbers it had; those numbers were about half the honest odds.** With the cleaned yardstick and the budget's own z 2.58:
- **if TOM is as on the screen:** a clear yes 57% of the time (43% at the 1990–2011 size);
- **if TOM is nothing:** a clear no 57%;
- **counting new months forward,** one look a year at the same bar: 67% by 2028 and 77% by 2031, with the total chance of a false yes still 1%.

**My recommendation:** re-plan TOM's test once, as a plan only. It needs these two fixes and one item nobody has specified: the sealed years' index bars may not be the same thing as the explore years' bars (finding H2). Then you rule on run or hold, with the corrected odds.

### 3. Is our method sound?

**Yes in its honesty.** Rules come before looks, the sealed years are sealed (I found no leak), and the numbers are right.

**Its weak side is now design, not arithmetic.** A screen's yardstick, bar and cost are fixed in minutes and reviewed by nobody fresh, while its arithmetic is checked three times.

**The final standard cannot confirm realistic edges one at a time.** One line alone at 99%+ on 15 years needs a yearly Sharpe near 0.75 for an even chance. TOM's is 0.5–0.6. So real small edges will keep ending "too few to tell" unless several are judged together and new months are counted forward.

---

## Findings by severity

### High

**H1. TOM-H's gate: the arithmetic is right, two inputs are pessimistic.**

- **The arithmetic:** my script reproduces the plan's SE of 0.0462 and its cells 28.3 / 0.3 and 0.2 / 30.9 exactly (`tom5.out`, PROOF line). The combined-test formula SE_TOM·√((1+kc)/(k+1)) is correct for partners of TOM's size and spread at equal weight.
- **Input 1, the null.** SCREEN-6's null takes every 4-bar hold starting on days e+1 … e+30. On average 6.2 of a trade's 20.1 candidates overlap a TOM window, this turn's or the next (`tom4.out`).
  - The null's mean is +0.014; cleaned of those holds it is −0.015.
  - The excess over the clean null is +0.137 (t 3.70); in 1990–2011 +0.125 (t 3.05); in 2002–2011 +0.109 (t 1.71).
  - SCREEN-7 already excluded TOM's days from REBAL-ME's null. That fix was written at 06:13Z, after TOM's run (05:21Z) and after the gate report (06:08Z), and nobody carried it back.
- **Input 2, the z.** EDGE-RESEARCH's budget reads "one idea uses z 2.58; two in one round use z 2.81 each". COMP-H, the first test on fresh decide years, used 2.58 after three ideas were screened.
  - SCREEN-6's rules instead set z "for the 5 lines tried", giving 2.88. At the register's 8 lines it would be 3.02.
  - A screened line that fails never touches the sealed years, so it cannot cause a false KEEP there.
  - TOM's own screen bar already sat 2.9 standard errors above zero.
- **The corrected gate** (`tom5.out`, `seq2.out`; all-5-era month spread, 180 months; DROP's line B set at each design's own screen size, except the plan's row, which uses its B of 0.11):

| Design | KEEP if TOM is as on the screen | KEEP at the 1990–2011 size | DROP if TOM is nothing |
|---|---|---|---|
| The plan's: SCREEN-6's null, z 2.88 | 28% | 18% | 31% |
| Clean null, z 2.88 | 45% | 32% | 45% |
| Clean null, z 2.58 | 57% | 43% | 57% |
| Clean null, z 2.33 (1% one-sided) | 66% | 53% | 66% |
| Clean null, a look a year at z 2.58, by 2028 | 67% | 54% | — |
| The same, by 2031 (total false KEEP 1.0%) | 77% | 64% | 77% |

- **Fix:** TOM-H-PLAN-2, a plan only, before any decide byte. The clean excess decides and m goes beside; z by the budget's own rule; the forward-counting looks written in. The owner rules on z: it was pre-announced at "lines tried", so changing it is a ruling, made before any outcome.

**H2. The sealed years' index bars may not be the explore years' bars.**

- **What the explore bars are:** through 2011-12-30 the daily index files hold the official cash indices. US500's 2011-12-30 bar is O 1262.82, H 1264.12, L 1257.46, C 1257.60, with 252 bars a year and no Sunday rows (`last2011.out`, `tom1.out`).
- **What changes:** Dukascopy's own CFD candles start 2011-09-18, and its ticks on 2012-01-16 (US500) and 2013-01-01 (the other four) (`verify\DUKASCOPY\duka-meta.json`).
- **What is unknown:** what the 2012+ daily files hold. I did not read them, by rule. The plan's facts reader was never run on a real file.
- **Why it matters:** if they are 24-hour CFD bars on the UTC day, "the open of the month's last trading day" is 00:00 UTC. That is about 3 hours after the US close of the day before, and 7½ hours after Europe's. The effect on the mean is probably within ±0.01–0.02 R, but a frozen rule must say which trade it is.
- **Fix:** format facts first, through the gated reader: rows and Sunday rows a year, and the share of opens at the previous close. Then write the rule in exchange session times, or state the equivalence. Record the provenance in external-apis.

**H3. The screen bar is not horizon-neutral, and 5 bps is charged on everything.**

- **The bar in each line's own trade standard deviations** (`sdtable.out`):

| Line | +0.10 R equals |
|---|---|
| TREND-D on 17 coins | 0.064 sd |
| TREND-D on 43 markets | 0.076 |
| COMPRESSION | 0.085 |
| IDX-TOM | 0.127 |
| REBAL-ME | 0.163 |
| EXPIRY-REV, FUND-SQUEEZE | 0.22–0.23 |
| FX-SESSION, FOMC-DAY | 0.31 |

- **The cost:** your index CFDs carry no commission and a snapshot spread of 0.4–1.2 bps. At 1 bp instead of 5 (`cost1bp.out`):
  - FOMC-WK is +0.111 (t 2.28), and +0.107 at 2 bps, so it clears the letter of the bar. Its TOM-free weeks are still +0.05 (t 0.8), so the closure as a partner stands.
  - TOM in 1990–2011 is +0.1125 (t 2.90), and FOMC-DAY +0.094 (t 4.85).
  - No other verdict moves.
- **What it cost:** FLOW-IDEAS dropped one-day ideas because "+0.10 R needs 0.23–0.33% gross", and kept the bar as "what Finotive's arithmetic needs". The screens' own path tables say otherwise: FOMC-DAY, "FAIL by the bar", has the best paper return a month in the record (+0.34% against TOM's +0.26%).
- **Fix, for every future screen:**
  - judge by the month: t ≥ 2 or a stated monthly Sharpe;
  - gross edge at least twice your measured cost at the hours traded;
  - the path arithmetic beside;
  - keep "+0.10 R" only where R is a real stop.

### Medium

**M1. FOMC-DAY was put beside on a thin reading.**
- **Its explore record:** t 4.05 over 431 trades, steady in three 6-year blocks (+0.075, +0.067, +0.094; `recompute.out`).
- **As TOM's partner on 1994-02 → 2011-11** (`combo.out`): correlation 0.10–0.13; combined monthly Sharpe 0.29–0.33 against TOM's 0.16.
- **The reason it decides nothing:** "gone after 2015", read from the abstract of Kurov et al. only. The original authors' 2018 update reports about 40 bps on press-conference meetings from April 2011 to June 2018, and nothing on the others (I read that page today). Every meeting has had a press conference since 2019.
- **The honest status is "disputed", not "gone".** A dead partner would cut TOM's chance from 34% to 13%; a half-alive one lifts it to 53–64% at z 2.58 (`combo.out`).
- **Fix:** read both papers and anything on 2019–25 in full, as research only. Then the owner rules whether a combined plan is worth its gate.

**M2. A screen "pass" has no fixed strength.**
- COMPRESSION passed SCREEN-1 at +0.121 ± 0.115, which a line with no edge does about 19% of the time.
- TOM's pass needed about t 2.9.
- SCREEN-9's two lines ran at their own research's stated 1-in-20 chance.
- **Fix:** each screen states beforehand its chance to pass if there is nothing, and its chance if the published size is true. The gross-size rule added after SCREEN-9 is the right start.

**M3. No fresh eye reviews a screen's design.** SCREEN-6's plan was approved at 05:16Z and ran at 05:21Z. The engineering checks are excellent, but they prove the arithmetic, which has not been the failure in either Fable review.
- **Fix:** a 10–20 minute design review by a fresh worker before rules are fixed: the null, the bar, the cost, the look-ahead. Also a rule that a later finding re-opens the earlier line it bears on.
- **To pay for it:** for a clear fail, the worker's separate check plus the supervisor's headline recompute is enough.

**M4. BID-only hourly bars carry artefacts the size of the edges measured** (`fxhour.out`).
- EURUSD's bid opens 1.06–1.08 bps below the previous hour's close at 21:00Z, in both seasons. FX-SESSION's whole gross edge is 1.96 bps.
- FX-SESSION's own legs avoid 21:00Z, so its gross stands. Its null's off-hours windows do not, so "excess t 4.1" is partly this.
- The null's "rise in the off hours" is also the Tokyo-fix dip: the 00:00Z hour loses 1.1–1.9 bps, then about +2 bps comes back by 03:00Z.
- **Fix:** any future hourly FX line uses mid prices or stays clear of 20:00–23:00Z. Add this to the note on the null's pattern.

**M5. The literature already knows parts of the sealed years.** REBAL-ME's paper runs to 2023 and FX-SESSION's to 2019, and FOMC-DAY was dropped on post-2015 papers. A KEEP for such a line would partly repeat a published result on the same years.
- **Fix:** a plan says which decide years its source paper covers. Only months after the paper, and forward months, are fully unseen.

### Low

- **L1. Stale opens are not only the 1980s** (`tom1.out`; opens within 0.5 bp of the previous close):
  - US500: 89% in 1985–89, 79% in 1990–94, 31–36% in 1995–2004;
  - US100: about 90% to 1999;
  - UK100: 52% in 1995–99, 90% in 2000–04, 72% in 2010–11;
  - FRA40 and JPN225: real opens throughout.
  - 400 of TOM's 1,504 entries are stale. On real-open trades the gap into the last day is +0.004 to +0.033 R, so the pooled effect is at most +0.006 R (`tom2.out`). Record it in external-apis.
- **L2. TOM's own pass leans on the 1980s against the +0.10 line:** 1990–2011 is +0.098 at 5 bps.
- **L3. Finotive's arithmetic treats the worst past drawdown as the future's limit** (TOM: 20.6 R, so 0.44% a trade). Print it at twice the drawdown too.
- **L4. "F3 is the best filter"** holds by its rule (t 2.91 against 2.71), but random tie orders give t 2.3–3.6 (TREND-N's plan). The ranking is noise; F3's merit is its path.
- **L5. Survivorship:** the 17 coins are today's list, which flatters TREND-H's longs (+0.31; shorts −0.02; `frozen.out`). It does not matter for calendar lines measured against the same index.

### Checked and found sound

- **A bar reaching both stop and target:** 0 of 921 index stops (`misc.out`).
- **Month clusters:** the lag-1 autocorrelation of TOM's month means is −0.12, and −0.04 with the clean null.
- **The cleaning rule on the 5 indices:** 1 bar dropped, 75 widened.
- **TOM's calendar:** the last bar differs from the last weekday in 7–27 months an index, all exchange holidays. There is no price look-ahead.
- **The 2012 gates:** the readers refuse 2012+, and the supervisor's scripts stop at 2011.
- **The frozen tests:**
  - COMP-H's DROP holds at your own costs.
  - TREND-H's TOO FEW TO TELL holds; its edge is 2020–21 (+0.39, t 3.6) against 2022–26 (+0.07, t 0.7).
  - COPY-H's NO is overwhelming.
- **FX-SESSION by cost** (monthly t, `recompute.out`): 2.92 at 0.6 bps, 2.49 at 0.8, 1.93 at 1.06, 0.98 at 1.5. In 2008–11 it is about zero at any of them, so the fail stands on the fade.

---

## The journey, phase by phase

1. **Copy the best traders.** The conclusion is right, and COPY-H later confirmed it at 1.75 million copies. The paper experiment's question is in substance answered; it costs nothing to let it run.
2. **The crowd's forced moves.** Right as recorded: the wave shrank each time it met new data, and the polishing ran too long. Your predecessor said so, and the plan gate came from it.
3. **Copying on a bigger stage.** COPY-H's NO is right. It was a week's build for the answer its own plan called most likely, and your cheap-screens rule is the right lesson. New coins and CARRY-H were closed for sound reasons.
4. **Your methods on crypto.**
   - SWEEP and FLUSH fail; FLUSH's bounce is about 7 bps gross.
   - COMP-H's DROP is right.
   - TREND-H is rightly "too few to tell", and since 2022 its edge is not distinguishable from zero.
   - TREND-N was rightly not run.
5. **Finotive's markets, 1980–2011.** TREND-D and the 50- and 100-day lines fail by any measure. IDX-DIP's t is 2.5 but it barely beats being long. TOM passes; its gate was too pessimistic (H1).
6. **The partner hunt.** REBAL-ME and FX-SESSION were fairly tested and fail. FOMC-WK rides TOM. **One thing was closed too early: FOMC-DAY** (M1). The hunt was also driven by "TOM cannot answer alone", which was half true.
7. **Crypto flows.** Both fail cleanly. Both were 1-in-20 shots by their own research, and the gross-size check would have stopped them.

---

## IDX-TOM in detail

**By period** (`tom2.out`, `tom4.out`):

| Years | m at 5 bps (t) | Excess over the clean null (t) |
|---|---|---|
| 1980–89 | +0.270 (4.45) | +0.216 (2.81) |
| 1990–99 | +0.108 (1.93) | +0.095 (1.58) |
| 2000–09 | +0.082 (1.45) | +0.144 (2.37) |
| 2010–11 | +0.135 (0.81) | +0.184 (1.21) |
| 1990–2011 | +0.098 (2.53) | +0.125 (3.05) |
| 2002–2011 | +0.071 (1.15) | +0.109 (1.71) |

- **m fades after the 1980s; the turn's gain over the rest of the month does not.**
- In basis points, a trade earned about 63 net in the 1980s, 31 in 1990–2011 and 15 in 2002–2011.
- A month bootstrap puts the chance that the true mean is zero or less at 0.00005 (`misc.out`).

**Where the gain sits** (`tom3.out`, close to close, gross R):
- days −4 to −2 give about +0.03 each;
- the last day gives +0.025, and about zero after 2000;
- **the first day of the new month gives +0.076** (t 4.3), and +0.112 (t 3.3) in 2002–2011;
- day +2 gives +0.039, and day +3 about zero after 1990;
- days +4 to +8 give back −0.05.

**Stronger designs the plan missed:**
- **Another statistic:** the clean null, worth +17 points at the same z.
- **A forward-counting design:** the table in H1.
- **A narrower window** (−1 to +2, clean, z 2.58: 65% / 53%). It is chosen after looking at the explore days, so its odds are flattered. I would keep the literature's four days.
- **Intraday data:** no gain in power, because the noise is the market's own 4-day move. It would only add fidelity to session times (H2).
- **Independent instruments:** none exist among stock indices. The plan's 2–7% for more indices is right; only months add information.

---

## What this changes about the way forward

- **TOM is not stuck behind a partner.** A corrected plan gives about even odds now, and better each year.
- **The partner the record already holds on paper is FOMC-DAY.** A few hours of reading decide whether it is alive; no new screen is needed.
- **New ideas should be checked against the horizon-neutral bar and your real costs.** Otherwise short, cheap-to-trade index and FX lines are filtered out before they are measured.
- **The goal needs a system test:** several small independent lines under one statistic, counted forward.

---

## Questions, each with my recommendation

1. **Re-plan TOM-H (plan only)?** Yes: format facts, the clean null, the forward looks.
2. **Which z?** 2.58, the budget's "one idea" and COMP-H's precedent. 2.33 is the budget's literal 1%. I recommend against 2.88 or 3.02.
3. **Run TOM-H now, or hold?** Decide after the re-plan and the FOMC-DAY reading, in that order. Opening the sealed years for TOM alone removes TOM's blindness in any later combined test.
4. **FOMC-DAY:** a full reading of the papers before it stays beside? Yes.
5. **The screen bar and costs (H3)?** Yes. It would help if you noted MT5's spreads on the five indices at the cash open, the close and the daily roll for a week.
6. **A design review before each screen, with lighter triple-checking of clear fails?** Yes.
7. **Records to add:** the index bars' provenance, the stale opens by index, the 21:00Z bid gap, and FOMC-WK's dependence on cost. These are the supervisor's to write.

---

## My own view

**What you built is rare.** In four weeks the project tested about 25 ideas without fooling itself once. I tried to break 14 of its numbers and could not move a digit. The sealed years, the benches that answer in seconds and the habit of writing the rule before the look are the real assets, more than any single line.

**What it has found so far is mostly a map of what does not pay** a small hand trader at retail costs: copying, generic breakouts, session and funding flows after costs. That is worth money not lost.

**It has found one thing that very likely was real**, the turn of the month, and a second on the same years that was set aside too quickly, the Fed-day drift.

**I am satisfied with the honesty and less with the aim.**
- The care goes to arithmetic, which never failed. The yardstick, the bar and the cost get minutes. I would move the care there.
- The final bar is set for edges larger than markets usually leave. Tested one line at a time, almost everything true will read "too few to tell".

**On the goal, plainly.**
- A small real system looks reachable: two to four slow calendar or flow lines, judged together and then watched forward on paper.
- Its size, on the record's own paper arithmetic, is a few tenths of a percent a month at prop-firm drawdown limits. That is not the fast return a challenge rewards, and nothing in the record points to one.
- The hope I can ground is this: the method now kills a bad idea in hours instead of weeks, the first survivor exists, and the sealed years are still sealed.

---

## What I did not read

- COMP-H's and TREND-H's plans, and SCREEN-1 to SCREEN-4's reports. I read their decisions entries in full instead.
- MKT-DATA's report and COPY-H's look-1 review.
- Decisions 2026-11-26 → 11-30 (COPY-H's build).
- CRYPTO-FLOW-IDEAS after line 190.
- The code of `lib7`, `lib8` and `lib9`.

**Web, facts only:** the Lucca–Moench 2018 update (read); Kurov et al., McConnell–Xu and Savor–Wilson (search listings only).

**Files:** progress is in `E:\coding\Claude\supervisor\polymarket-follow\workers\FABLE-AUDIT\progress.md`. The scripts and outputs are in `C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\FABLE-AUDIT\`.
