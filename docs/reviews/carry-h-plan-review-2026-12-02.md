# CARRY-H-PLAN-REVIEW: report on `docs/reviews/carry-h-plan-2026-12-02.md` (commit 0f86168)
Written by CARRY-H-PLAN-REVIEW (Sonnet 5.5), 2026-12-02 15:39–16:12Z. Every stamp is from `date -u`.

## Verdict: BUILD AFTER THESE FIXES

- **Reproduced.** Independent code reproduces every E figure in the plan to the decimal. Mine has its own LZ4 decoder, episode machine, hold pricing and SE.
- **Gate.** The gate arithmetic is exact, and I found no leak from S or from 2023–25.
- **Nature of the fixes.** They are about the rules' text, the meaning of a KEEP and the one look's safety. They are not a redesign.
- **Counts.** 0 critical, 7 major, 11 minor.
- **When to apply them.** The majors must go into the plan before tracks A, B and C start. M1 and M2 are the ones two implementers would get different programs from.

## 1. Recomputation of E's deciding line

**Method.**
- **Inputs and integrity.** E only: WAVE-H `asset_ctxs`, 20250629–20260528. Each day file was held to its manifest bytes and SHA-256: 334 files, 105,398,958 rows, 0 bad, 0 duplicates. The settled funding store was read only for files starting on or before 2026-05-16, checked the same way: 3,995 files, 1,752,017 rows, no gaps.
- **Code.** Idle priority, `--max-old-space-size=8192`, none inside the closed windows.
- **Order of reading.** I wrote my own code from the plan's text first. Only then did I read the planner's `e-carry-explore6.mjs`, `carry-lines.mjs`, `f59-check.json` and `progress.md`, and NEXT-COUNT's `episodes-lib.mjs`.

| | Plan | Mine, the plan's conventions | Mine, the rules as written |
|---|---|---|---|
| n | 202 | **202** | 207 |
| m (capped ±500) | +17.8 | **+17.80** | +19.68 |
| uncapped mean | +21.3 | **+21.34** | +25.47 |
| median | +11.2 | **+11.18** | +11.39 |
| sd (capped) / naive SE | 85.9 / 6.04 | 85.9 / 6.04 | 92.5 / 6.43 |
| SE (two-way) | 9.1 | **9.10** (day 8.24, week 9.10) | 9.58 (day 8.84, week 9.58) |
| inflation | 1.51 | 1.51 | 1.49 |
| funding / premium / capital, bps | +79.0 / −5.9 / 12.7 | +78.98 / −5.94 / 12.70 | +83.9 / −6.9 / 12.5 |
| hold hours, median / mean | 168 / 139.1 | 168 / 139.1 | 168 / 137.4 |
| stops, capped holds | 6, 2 | 6, 2 | 6, 3 |
| overlaps skipped | 9 | 9 | 8 |
| left out: first defined mean; R<0.3 or <360 steps | 9; 9 | 9; 8+1 | 9; 8+1 |
| coins' / days' own means (capped) | not stated | +15.3 / +13.6 | +14.8 / +15.4 |
| f59 instead of settled | "+0.9 funding" | n 202, m +17.82, SE 9.07 | n 207, m +19.71, SE 9.56 |

**Also reproduced exactly:**
- The five exits (n / m / SE):

  | Exit | n | m | SE |
  |---|---|---|---|
  | T2 | 213 | −27.2 | 8.4 |
  | H72 | 212 | −11.2 | 6.9 |
  | H168 | 199 | +8.5 | 10.4 |
  | NEG | 202 | +17.8 | 9.1 |
  | BASE | 212 | −1.6 | 8.9 |

- The entry at +4 h: n 197, m −3.9.
- The entry at +12 h: n 192, m −14.6.
- The entry at +1 h: m −0.2 against the plan's −0.3, with 202 holds against 201.
- The 50% line: n 507, m −7.1, SE 3.1.
- NEG without the stop: +23.8.
- The R statistics:
  - coin-days below 0.3: 378 (plan 377);
  - coin-days from 0.3 to 0.5: 38 (plan 39);
  - the coins below 0.2: identical list.
- Every row of the gate tables, and the by-truth row.
- n open at once: mean 3.5, peak 45.

**Differences above 1 bps or 3 holds (rules as written against the plan), +5 holds and +1.88 bps. Each is explained hold by hold.**
- **Four holds span a delisting.** The plan's scripts left them unpriced; H5 prices them at the mark. Together they add +2.0 bps.

  | Coin | Signal hour | x, bps |
  |---|---|---|
  | FXS | 2026-01-05T16 | −169.5 |
  | NEIROETH | 2025-09-21T03 | +131.6 |
  | AI16Z | 2025-11-05T00 | +27.4 |
  | LAUNCHCOIN | 2025-10-23T15 | +981.7, capped to 500 |

- **One hold sits on the overlap boundary.** PURR 2026-02-23T04 enters in the same minute the earlier hold exits. The planner's script skips it with `>=`; mine takes it (−10.1).
- **Overlap order.** The plan's scripts decide overlap on all episodes, before the hedgeable filter, on the nominal exit. This is unstated in the plan, and it is what makes 202 exact.
- **The forward tolerance is not the cause.** On E no entry or exit row uses the 30-minute forward window: 0 of 202 at each end. Every row is stamped exactly at t. The plan's explanation for the rehearsal's difference is wrong.

## 2. Findings

### Critical
None. Nothing found invalidates the test, the gate or an iron rule. I also found no leak (section 3).

### Major

**M1. The re-arm wording is off by one hour. Plan H3 and decisions 2026-12-02.**
- **What goes wrong.**
  - "72 consecutive hours below T/2" gives 562 / 1,432 / 234 / 926 episodes.
  - NEXT-COUNT's known E counts are 560 / 1,423 / 233 / 920.
  - `count` stops on a mismatch (exit 6).
  - The Final review's independent recompute, written from the rules text, would fail the same way.
- **The exact rule.** It is NEXT-COUNT's `belowSince`:
  - The end hour opens the first run of hours below T/2.
  - An hour at or above T/2 clears the run, and the next below-hour opens a new one.
  - The coin is armed once 72 hours have passed since the run's first hour, so 73 hours in the run.
  - The first start can come the hour after arming.
  - Arming survives later hours in [T/2, T).
  - This reproduces all four counts and the first-defined counts (9 / 18).
- **Fix.** Put the `belowSince` pseudo-code and a worked example in H3. Pin the reset path with a made-up case.

**M2. The plan's E reference (202 / +17.80) rests on conventions the rules do not state. Plan §3 rehearsal, H5, §1.4.**
- **The rehearsal tolerance is at its edge.**
  - The rules as written give n 207 and m +19.68 (+1.88).
  - With overlap-first and nominal exit, delisting priced, they give 206 and +19.83 (+2.03).
  - The tolerance is n ± 5 and m ± 2.
- **Fix.**
  - Pin H5: the hedgeable filter first; overlap on the hold's actual end; say what happens at equality; delistings priced.
  - Have the rehearsal run a rehearsal-only "plan conventions" switch that must reproduce 202 / +17.80 / SE 9.10 hold by hold.
  - Also print the rules' own figure, 207 / +19.7, which becomes E's reference.
  - Drop the forward-tolerance explanation.
- **Evidence.** My hold lists are in the scratch folder: `holds-emu-settled.json` (202) and `holds-prog-settled.json` (207).

**M3. The spot leg is the weakest assumption, and the profit sits where it is weakest. Plan §1.5, §1.6, §2 KEEP, page 1.**
- **Spreads on E.**
  - The perp half-spread at the deciding entries has median 9.3 bps, p75 19.5, p90 37.3. That is twice the plan's 4.8 anchor, which came from the 50% entries.
  - The six biggest holds (+150 to +987 bps) are 58% of E's total profit. Their median half-spread is 22.6; MAVIA's is 61.9 and 26.2.
- **Sensitivity.** Each +1 bp of spot half-spread per side costs 2 bps of x.

  | Spot half-spread per side | m |
  |---|---|
  | 5 (plan) | +17.8 |
  | 7.5 | +12.8 |
  | 10 | +7.9 |
  | 15 | −2.0 |
  | max(5, the perp's own half-spread at that instant) | −9.1 (median −2.5) |

  The break-even is about 13.9 bps per side.
- **Why it matters.** KEEP needs only m − z·SE > 0 (B is used for DROP only), and nothing downstream measures the spot: the paper log cannot see spot books. A KEEP can therefore be a mirage of the 5 bps.
- **Fix.**
  1. Print a beside line, "spot half-spread = max(5, the perp's own half-spread at that row)", on E, S and 2023–25. It needs no new data.
  2. Put the break-even (about 14 bps a side on E) on page 1.
  3. The KEEP sentence names the sign of the beside line.
  4. Whether it should also be a KEEP condition is the owner's call (Q2). E itself fails it.

**M4. The deciding line is an always-on, 15-minute follower. Plan §1.3, §6, page 1.**
- **Entry delay on E**, with the exit kept at +15 min:

  | Entry delay | m |
  |---|---|
  | +5 min | +17.9 |
  | +15 min | +17.8 |
  | +30 min | +13.6 |
  | +60 min | +6.2 |
  | +2 h | +4.0 |
  | +3 h | +4.4 |

  Single points are noisy by about ±3.
- **An awake-hours-only follower.**
  - Acting at +15 min when awake, else at the next 07:15 UTC for entry and exit, gives n 196, m +10.1 (SE 10.0) for 07–22 UTC and +13.9 for 06–23 UTC.
  - Signals in awake hours give +17.5 (n 90). The others give +3.9 (n 106).
- **Misattribution.**
  - The plan puts "about 16 bps cheaper" on the entry one hour late.
  - About 9 bps is the entry. The rest is the late exit, because the plan's late lines exit as late.
- **Fix.** Add the awake-hours line beside (window: Q3). Page 1 should say a KEEP is for a follower who acts within 15 minutes at any hour. The owner acts by hand.

**M5. The coverage tripwire has no threshold or action, and price validity is never checked before the one look. Plan §3, §7, H1, H10.**
- **The risk.**
  - 2023–25 has 86 days missing more than 60 minutes and 105 days missing 1–60 minutes.
  - Early months may carry impact prices or oracles at or below 0.
  - Together these can push unpriced holds past 5%, giving WITHHELD and a spent look.
  - `count` reads no price, so it cannot see zero impact prices at all.
- **Fix.**
  - Let `count`, at the deciding line's registered instants only, read one boolean per cell (oracle, mark, impact bid and ask above 0), plus row coverage at 30 / 60 / 120 minutes. This reads no outcome.
  - Pre-register the response now: the look uses the smallest tolerance with 2% or fewer uncovered; if more than 3% are uncovered or invalid at 120 minutes, `count` stops (exit 6) and the owner decides before any look.
  - The tolerance ladder is fixed before anything is read.

**M6. "Not through a few coins or days" is stronger than the three sign conditions test. Plan §2, page 1, §7.**
- **All three pass on E:** +21.3, +15.3, +13.6.
- **E's concentration anyway:**
  - the top 10% of coins (9) hold 93% of the total;
  - the top 10% of entry days hold 105%;
  - 6 holds above +200 bps are 58% of the total, and the other 196 average +7.6;
  - the median entry-week mean is −5.6 (45% of weeks positive; the mean of the weekly means is +6.4).
- **Leave-one-out.**
  - Dropping the best coin (MAVIA) gives +12.8.
  - Dropping the best week (from 2025-07-14: 42 of 202 holds, mean +31.8) gives +14.1.
  - Dropping both gives +7.5 (n 152).
- **Fix.**
  - Add leave-best-coin-out > 0 and leave-best-week-out > 0 to the KEEP conditions; E passes both with margin.
  - Print the share of the total from the top 10% of coins and from the six largest holds.
  - Soften the sentence.

**M7. f59 is checked against settled funding on E only. Plan §1.6, H2.**
- **Why it matters.** If the funding cell meant something else in 2023–24, both the episodes and the funding received (79 of the net 18 bps) would be off, and nothing in the pipeline would notice.
- **Fix.** A slice check before the freeze, with no hold read. Take 3 coins with no extreme funding (BTC, ETH, SOL) in 4 spread months, from the public `fundingHistory` (a few reads). Compare f59 with settled: the share equal (64% on E), the mean difference, the correlation. This needs the owner's yes (Q4).

### Minor

- **m1. Gate SE.**
  - **What the plan assumes.** The plan scales E's clustered SE as 1/√n (4.32).
  - **What my projection finds.** The week and coin parts scale with the number of weeks and coins. E's variance parts (bps²) are iid 36.5, week excess 18.7, coin excess 27.6, which sum to SE 9.1. E's weeks are uneven: 42 holds in one week gives about 15 effective weeks of 44. Projecting to 901 holds, 104 weeks and 160–180 coins gives SE 5.5–5.9.
  - **What that does to the gate.** The clear-answer chance is about 80–83% under the three priors, not 95%. KEEP / DROP at E-as-seen is about 58 / 24, against the plan's 65 / 30. This is still far above the gate's 50%, and the plan's stress rows (SE 5.2–7.8) already span it.
  - **Fix.** Page 1 should say "about 80–95%".
- **m2. The "E halved" justification.**
  - The reason given ("the exit's choice inflated E") is not what the data show.
  - NEG is best in both halves of E: +14.6 and +24.4, against H168's +9.1 and +7.1.
  - A 4,000-replicate week-block bootstrap selects NEG 3,999 times, with bias −0.5 bps.
  - Even if all five truths were equal, the expected maximum noise is +3.3.
  - So the row is a generous cushion, not a calibrated bias. Reword it.
- **m3. KEEP and B are asymmetric.** KEEP needs m − z·SE > 0, so m above about 11 to 14 at SE 4.3–5.6. DROP needs m + z·SE < +20. Under E-as-seen, 31% of KEEPs (22% at SE 5.6) have m below +20. The KEEP sentence should say whether m clears +20, and page 1 should say KEEP means positive after costs, not worth doing.
- **m4. The week is not pinned.** SE_week runs from 8.1 to 9.3 depending on the week's first day (ISO Monday gives 9.10). Pin "ISO week". Week-block and coin-block bootstraps give 7.6 and 7.9, so 9.1 is not understated.
- **m5. Funding on size × oracle.** Σ r is conservative by 2.2 bps on E (m +20.0 with funding scaled by oracle at the hour over oracle at entry). No action.
- **m6. Delisting holds.** Their price is the last non-zero-open-interest row's mark, arbitrary at ±200 bps. They are capped. Print them apart.
- **m7. S's coverage.** After 2026-09-10/22 the stop scan has gaps, so S's holds there are stopped less often (a positive bias). The "uncovered" rule looks at entry and exit only. Also count a hold uncovered when much of its scan window has no row.
- **m8. R's cut.** The 0.3 cut sits in a clean gap: 38 coin-days between 0.3 and 0.5. The plan's R statistics reproduce.
- **m9. Priced with every episode.**
  - **E's m.** With every episode priced, E's m is +28.6 (n 220), so the exclusions lower E's m: they are conservative.
  - **First defined mean.** The 9 episodes at the first defined mean average +604 uncapped.
  - **Hyperp days.** The 8 hyperp-day episodes average −1,117 uncapped.
- **m10. Placebo.** It is fine as a beside line. On 2023–24's bull regime it may be positive, which would mean the episode timing adds less than m suggests.
- **m11. Build size and schedule.**
  - **Lines.** About 900 lines of source is plausible. The f59/settled switch, proxy line and awake line add about 150.
  - **Time.** About 3 days holds for code but is tight once the rules review, code review, breaks and Final review run.
  - **Order of work.** Tracks B and C must wait for M1 and M2 to be pinned.
  - **Runtime.** Zod on every CSV row of 4.8 GB may make "minutes" longer; measure it in the rehearsal.

## 3. The brief's checklist, in short

- **Can the test answer, and is the gate honest?**
  - **Answer.** Yes. 901 comes from 1,039 × 0.867; the rules' own share is 207/233, which gives about 920.
  - **Arithmetic.** It is exact. E's sd (85.9) and inflation (1.51) are reproduced.
  - **Realistic clear-answer chance.** 80–83% (m1).
  - **Prior-set rationale.** Reword the "halved" prior (m2).
  - **Stress case.** It passes at 58–64%.
- **Leaks.**
  - **S and 2023–25.** No outcome of S or 2023–25 is used; only counts.
  - **E-tuned choices that could flatter:** the exit (at most +3.3 bps), the 100% threshold (the 50% line at −7.1 is printed), the R rule, the cap and the stop.
  - **Net of the rest.** The R rule, the cap (the two capped MAVIA holds would add +3.5 bps) and the stop (6 bps) all lower E's figure.
- **Realism.**
  - **Impact bid and ask.** They are measured, but at $6,000 a leg only.
  - **Spot leg:** M3.
  - **15-minute entry:** M4.
  - **+70% stop.** It costs 6 bps on E and is conservative, since a person with spare margin would not be stopped out.
  - **Funding on size × oracle:** conservative (m5).
  - **Capital charge.** It is immaterial: 3.8 bps per 1% on a 7-day hold.
  - **f59:** M7.
- **Would a KEEP be earnable by hand?** Not necessarily. It is a necessary condition, given M3, M4 and M6. A DROP is not unfair, because the test is generous on spot spread and timing and conservative on stop and funding.
- **Verdict mechanics.**
  - **Cap, two-way SE, z.** Fine.
  - **B.** Fine, with the asymmetry noted in m3.
  - **Sign conditions.** Too weak (M6).
  - **Tripwire.** Undefined (M5).
  - **S's rule.** Its power is 40% at +18 (verified: P(Z > 0.26)). It confirms a KEEP rarely: about 26% of worlds.
  - **Placebo.** Fine, and decides nothing.

## 4. Questions, each with my recommendation

1. **Pin M1 and M2 in the plan before the tracks start?**
   - Recommend yes.
   - Adopt: hedgeable filter first; overlap on the hold's actual end; a stated tie rule; delistings priced; ISO week.
   - The rehearsal prints both E figures: the plan's (202 / +17.80, by switch) and the rules' (207 / +19.7).
2. **Make the spot-proxy line a KEEP condition (M3)?**
   - Recommend no.
   - Print it beside, put the break-even on page 1 and name its sign in the KEEP sentence.
   - Make it a condition only if the owner wants KEEP to mean "survives wide spot spreads". E fails it, so KEEP would be rare.
   - Optionally measure the spot-to-perp half-spread ratio for about 30 coins once, keyless, before the freeze.
3. **What are the owner's waking hours for the awake line (M4)?** Recommend 07–22 UTC as the default.
4. **May the f59-versus-settled slice check (M7) read 2023–25 funding of BTC/ETH/SOL in 4 months, with no hold computed?**
   - Recommend yes. It is cheap and protects the one look.
5. **Adopt M5's ladder and booleans?** Recommend yes, with the ladder written into rules before the freeze.
6. **Add leave-best-coin-out and leave-best-week-out to KEEP (M6)?** Recommend yes. E passes with margin (+12.8, +14.1).
7. **Keep the capital rate at 4%?**
   - Recommend yes. It is the owner's number.
   - It is immaterial: 3.8 bps per 1% on a 7-day hold.
8. **Should KEEP also require m ≥ +20?** Recommend no. Print the comparison instead (m3).

## 5. Process notes

- **Reading order and scripts.**
  - I read the planner's other scripts (explore 1–5, stats, gate) not at all.
  - My scripts are in the scratch folder `C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\CARRY-H-PLAN-REVIEW\`. They include `lz4.mjs`, `pass1.mjs`, `pass2.mjs`, `ep.mjs`, `analyze.mjs`, `analyze2.mjs` and `gate.mjs`.
- **Cached data and hold lists.** The folder also holds `rows.bin` (419 MB), `pass1.json` and the hold lists `holds-{emu,prog}-{settled,f59}.json`.
- **My mistake, disclosed.** I wrote my progress file to `E:\Claude\supervisor\polymarket-follow\workers\CARRY-H-PLAN-REVIEW\progress.md` (missing `coding\`), which created a 12-byte stray file and an empty folder chain. The harness refused my removal on a safety check and I did not work around it. Please delete `E:\Claude`; it holds only that file. The real progress file is `E:\coding\Claude\supervisor\polymarket-follow\workers\CARRY-H-PLAN-REVIEW\progress.md`.
- **Processes.** No process of mine is left running. The other node processes on the machine started at 13:43 local and are not mine.
- **Repository.** I changed nothing in the repository.
