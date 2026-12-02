COPYH-LOOK1-REVIEW: FINAL REPORT (2026-12-02, 07:24Z to 08:51Z, all times from date -u)

RESULT: LOOK 1'S VERDICT STANDS. DROP. No difference in any number.

I recomputed it with code that shares nothing with the engine: my own gunzip pass, LZ4 decoder, boundary, minute bars, spreads, funding and CR1 two-way error. Nothing in the repository changed (git status clean). I wrote nothing under F:, started no agents and pushed nothing. Scratch: C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\COPYH-LOOK1-REVIEW\ (about 1.4 GB, code and outputs).

SPEC I READ (your Q1 yes): research/kit/returns.mjs (leg), panel.mjs (markAtMinuteEnd, fundingBetween, marketFrom's funding), nulls.mjs (exactNull, removalOf, dAgainstNull), costs.mjs (only the setting's interface), and the MIN, HOUR and DAY lines of constants.mjs by grep.
- Before your yes I also saw one signature line of leg (grep) and two doc lines about returns.mjs.
- I never read stats.mjs (cr1Test, twoWay) or any engine file (src/copyh, dist/copyh).
- Engine outputs used as DATA only: result.json, report.json, positions.jsonl.gz, store/files.jsonl (per-file counts), coins.json, dirs.json, data.sha256, funding.sha256, and the habits (covariates) inside positions.

DISCLOSURES
1. Five read-only peeks into positions.jsonl.gz before your yes (told you in the plan).
2. I killed R2 myself at 50 of 370 days (08:07Z) and restarted from day 1. C9 does not say whether a record may end one pair and start the next, so the scan now also keeps the non-overlapping variant of the pair statistics.

1. LOOK 1'S NUMBERS (recomputed; equal to result.json)
- Verdict: DROP. Sentence (string-identical to result.json's): "Drop: m + z·SE = -24.7 bps a copy on the money and m′ + z·SE′ = -4.4 on the edge over the market, both below the +10 bps line." Second line: "Keep and drop are verdicts on this test, never instructions to trade."
- Set: 1,748,569 MAIN copies voted by END_E.
- Unpriced: 838 (0.0479%; 827 "a funding settlement without a mark", 11 "no mark at an exit instant"), far below the 2% line.
- Priced n = 1,747,731; traders 120,027; days 333.
- Money: m = -39.082 bps, SE = 5.107 (seTrader 0.688, seDay 5.092, seIid 0.568); m + 2.81·SE = -24.73; m - 2.81·SE = -53.43.
- Edge set (copies with a d): n′ = 1,737,587; traders 119,869; days 333; weeks 48; m′ = -11.822. SE′ by day 2.658, by week 2.439, so SE′ = 2.658. m′ + 2.81·SE′ = -4.35; m′ - 2.81·SE′ = -19.29.
- Sign means: traders' own means -97.0; days' own means -28.8; copies without thin legs -38.8.
- Margins: DROP needs both bounds below +10. The money bound has 34.7 bps of room, the edge bound 14.35 bps.
- The edge reading uses only d and a fixed 24-h cost, so it does not depend on any exit leg.

2. TABLE A (the statistic, from positions.jsonl.gz)

A1. What I checked (all equal):
- SHA-256 of the gz = result.json's file hash (6a3ab745b015...).
- SHA-256 of the uncompressed bytes = its positions hash (19ee9be383a4...).
- 6,855,950 lines = result.json's count.
- 498 numbers compared with result.json and the 15 lines of report.json: 0 differences. Counts are exact; the largest relative difference over 319 floats is 2.1e-13 (tolerance was 1e-9).
- Verdict and z equal.

A2. Every printed line, recomputed as a second table (money m, SE; edge m′, SE′; all equal to report.json):

| line | copies | unpriced | n | m | SE | n′ | m′ | SE′ |
|---|---|---|---|---|---|---|---|---|
| MAIN | 1,748,569 | 838 | 1,747,731 | -39.08 | 5.11 | 1,737,587 | -11.82 | 2.66 |
| TEN | 1,002,296 | 376 | 1,001,920 | -35.17 | 4.87 | 997,008 | -13.23 | 2.65 |
| BROAD | 6,832,120 | 1,721 | 6,830,399 | -25.12 | 2.55 | 6,789,506 | -13.33 | 1.96 |
| DAY | 511,141 | 444 | 510,697 | -55.69 | 7.79 | 506,377 | -9.95 | 3.49 |
| STOP2 | 1,748,569 | 305 | 1,748,264 | -17.69 | 2.56 | 1,737,587 | -11.82 | 2.66 |
| STOP5 | 1,748,569 | 486 | 1,748,083 | -24.71 | 3.55 | 1,737,587 | -11.82 | 2.66 |
| DAYS7 | 1,748,569 | 731 | 1,747,838 | -28.40 | 4.82 | 1,737,587 | -11.82 | 2.66 |
| JUMP>3 | 271,856 | 74 | 271,782 | -26.82 | 6.37 | 270,491 | -8.00 | 8.30 |
| JUMP<=3 | 1,474,230 | 420 | 1,473,810 | -41.22 | 5.50 | 1,465,801 | -12.64 | 2.27 |
| JUMP none | 2,483 | 344 | 2,139 | -123.84 | 50.43 | 1,295 | +114.55 | 281.81 |
| DELAY0 | 1,748,569 | 838 | 1,747,731 | -38.53 | 5.00 | 1,737,988 | -11.64 | 2.72 |
| DELAY+5 | 1,748,569 | 2,149 | 1,746,420 | -40.31 | 5.43 | 1,733,292 | -12.91 | 2.63 |
| DELAY+15 | 1,748,569 | 2,468 | 1,746,101 | -37.76 | 5.11 | 1,733,738 | -12.91 | 2.57 |
| LAST | 1,748,569 | 838 | 1,747,731 | -38.54 | 5.13 | 1,737,587 | -12.05 | 2.63 |
| RANK | 147,019 | 115 | 146,904 | -48.78 | 6.99 | 146,004 | -9.51 | 3.72 |
| cascade | 1,748,569 | 838 | 1,747,731 | -39.90 | 5.16 | 1,737,587 | -12.10 | 2.64 |
| venue: binance | 1,748,569 | 838 | 1,747,731 | -40.08 | 5.11 | 1,737,587 | -11.82 | 2.66 |

(The sign means of every line equal report.json's too.)

A3. More prints, 678 numbers: parts (longs and shorts, 12 months, 4 slices), cascade, the two venues, and r14's gross, fees, funding, win/loss, d, one-way bounds, open/crossing/gap counts, unpriced reasons, hold quartiles.
- 1 difference, definitional: r14.traders = 120,064 is the traders of all 1,748,569 copies, while money.traders = 120,027 is those of the priced ones.
- Hold quartiles equal under linear interpolation.

A4. Whole-file consistency, all 6,855,950 copies, 0 differences:
- the voted flag against C10's rule;
- M against the Monday rule;
- D in [62.14 s, 95.44 s);
- MAIN/TEN/DAY/BROAD membership against the covariates (hold >= 6 h and cycles >= 3; >= 10; >= 24 h);
- legs: parts sum to 1, h = exit time - t, part = share × remaining, cut legs at END-1 ms, holdMs = Σ part·h.

Two oddities, explained, no effect on the verdict:
- 40 pairs of copies share an id: FLIPs of one account and coin at one ms, opposite directions, different exits. Both are counted, by the engine and by me.
- 1,045 copies have fewer legs than exits; their parts still sum to 1 within 1e-9 (a re-open inside the 60-s window or a negligible rest).

3. TABLE B (sample re-priced from the raw files)

Draw: seed "COPYH-LOOK1-REVIEW|2026-12-02|1"; SHA-256 of each id with the seed, the 200 smallest, among MAIN, voted, priced copies (population 1,747,731). It was drawn inside the first pass before any figure was printed. draw.json SHA-256 a9764e347c3d....
- What the 200 hold: 200 different traders, 47 coins, 11 months, 34 multi-leg copies (up to 63 legs), 51 held over 1 day, 6 over 7 days (longest 21.1 days), 175 with funding charged, 4 spread fallbacks, 8 thin, 127 long.
- No open, crossing or settled copy was drawn (the population has 9,771 open or crossing and 138 settled). Those paths were not exercised by the sample.

Method: the follow price at t + D, every exit leg, fees, spread c(coin, day) with its fallbacks, funding with the 60-minute settlement mark, and the thin flag, all from E's raw files and COPY-H's funding store.

| quantity | equal within 1e-6 bps | largest difference |
|---|---|---|
| net x | 200 of 200 | 2.3e-12 bps |
| gross | 200 of 200 | 0 |
| fees | 200 of 200 | 0 |
| funding | 200 of 200 | 2.0e-12 |
| holdMs, full-exit time | 200 of 200 | 0 |
| spread-fallback flag | 200 of 200 | |
| thin flag | 200 of 200 | |
| fundingMissing | 200 of 200 | |
| x′ = d - 24-h cost | 199 of 199 with a d | 5.8e-12 |

There is no difference to explain.

C9 is not pinned on two points. Of six readings I tried, only the natural one (consecutive pairs may overlap; the median of an even number of minutes is the average of the middle two) fits: 200/200. The other five fit 58, 58, 8, 7 and 7 of 200. This shows the comparison is sharp, and it shows the engine's reading.

Raw layer, all 8,845 E files:
- my SHA-256 of each file = data.sha256 and the store's;
- my compressed size, decoded size, lines, records seen, kept, spot, builder, outcome, failed (268), takers by dir|method, kept by dir and failures by field = the store's files.jsonl for every file, 0 mismatches;
- totals equal the manifest (seen 2,658,921,516; kept 1,932,059,087); 8,802 Settlement records; 0 per-coin time inversions;
- my own LZ4 decoder passed its xxh32 content checksum on every file.

B′ (your Q3): 30 of the 838 unpriced copies (seed ...|2): 30 of 30 are unpriced in my pricing too. 29 lack a mark for a funding settlement within 61 minutes, as the engine says. 1 lacks the exit mark, as the engine says; it also lacks a settlement mark.

4. TABLE C (membership; weakest independence)

The label "directional" (P1 at M) and the habits (closed cycles, median hold, long share) are THE ENGINE'S, read as data. I cannot confirm them independently.

First 20 of the draw, all pass:
- M = latest Monday <= t, and it equals the file's;
- line MAIN present;
- cycles >= 3 (5 to 65) and hold >= 6 h (6.3 to 51.3 h);
- habit window covered (M - 30 d >= ARCHIVE_START);
- coin in coins.json, with no Settlement by the end of t's UTC day (my own scan of all 8,802 records);
- TEN and DAY flags equal to the covariates;
- the entry fill found in the raw file at time t with the right side and kind (OPEN or FLIP direction);
- the last exit's fill is a closing fill of the copy's direction (20 of 20).

All 1,756,915 MAIN-line copies: coin in the list 0 violations; no Settlement by end of day 0 violations; M 0 differences; habit windows covered.

5. d FOR 30 (your Q2; first 30 of the draw with a d; nulls.mjs as spec)
- d needs MAIN(M)'s trades removed, and that set is in the engine's binary label parts only. I used four sets: accounts with a MAIN copy at that M (a lower bound), plus the neighbouring Mondays, all accounts with a MAIN copy anywhere, and all accounts with any copy.
- The bars' trade counts of the entry hour equal my own count of the raw file for 30 of 30.
- The engine's d equals mine within 1e-6 bps for 12 of 30 (11 with the lower-bound set, 1 with the widened set). That confirms the whole null machinery exactly on those 12.
- The other 18: nearest set within 0.093 bps (median 0.002); 17 inside the span of my sets, 1 outside it by 0.0004 bps.
- NOT conclusive for exact equality on those 18, because MAIN(M) is missing. Conclusive for "no material error": the largest gap is 0.093 bps against the +10 line and a 14.35 bps margin.
- x′ = d - cost: 30 of 30, largest 9e-13.

6. THE VERDICT STANDS. EVERY DIFFERENCE:
- No difference in the statistic, the sentence, the 15 lines, the 200 sample copies' x or x′, or the 8,845 files' counts.
- Observations only: (a) r14.traders versus money.traders is a definition; (b) the 40 shared ids; (c) the 1,045 copies with fewer legs than exits; (d) C9's two unpinned details, resolved by fit; (e) d exact on 12 of 30, within 0.093 bps on the rest.

7. SELF-REVIEW
- Independent and exact: aggregation and verdict logic; the raw-record layer at full scale; the price pipeline on 200 random copies including funding, spreads and thin flags; the 24-h cost; the null's mechanics on 12 copies.
- Shared with the engine by necessity: the kit's formulas (spec, read, re-implemented) and the rules' own definitions. A wrong rule would not be caught here: this checks the engine against the rules, not the rules against the world.
- NOT verified: that no entry is missing from the file; events, cycles, chain building, entry and exit extraction, exit shares from fills (only their consistency); the P1 label and the habits; the engine's open/crossing/settled paths (0 of the 200; they are 0.57% of copies, and cannot move the edge reading at all); funding rates and archive content as data (hash-checked only).
- Sample power: 200 random copies exclude a defect rate above about 1.5% (rule of three), not a rarer one; the aggregates and the per-file raw checks cover the rest.
- My own fault risk: the positions pass ran twice with identical outputs (51 files, equal SHA-256). The scan ran once; any fault would have shown as a difference, and there is none.
- Runs: all at idle class (os.setPriority), heap flag 8192, never inside a closed window, free memory stayed above 17 GB. R1 92 s twice; R2 32.3 min (6 threads, 08:08 to 08:40Z); the d scans about 2 min each.

8. QUESTIONS, WITH RECOMMENDATIONS
Q1. The 40 shared ids (same-ms FLIPs): note them in a decisions entry; recommend yes, no effect on any verdict.
Q2. C9 does not pin "overlapping pairs" or the even-count median. Recommend a decisions note that the engine reads them as I did, confirmed by this review (the rules are frozen, so a note only).
Q3. Before look 2 relies on open/crossing/settled copies, a small stratified sample (about 40 such copies) is one more 33-minute scan. Recommend yes, not for this verdict.
Q4. Exact d on all 30 would need MAIN(M) from the label parts. Recommend no: the residual is at most 0.093 bps.
Q5. Scratch (1.4 GB): recommend keeping until you have saved this report, then deleting.

Progress log: E:\coding\Claude\supervisor\polymarket-follow\workers\COPYH-LOOK1-REVIEW\progress.md
