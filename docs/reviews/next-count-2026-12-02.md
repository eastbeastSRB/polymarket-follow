# NEXT-COUNT: the counting step for two ideas — the report (2026-12-02, written 14:35Z)

## Page 1: can a frozen test answer?

**New coins: no.** A frozen test would almost never give a clear answer.
- E's 30 listings move against BTC with a spread (sd) of about 3,700 bps over one day and 5,600 bps over seven days. NEXT-IDEAS assumed 1,000 bps.
- 2023–25 has 153 to 176 usable listings. Even with that many, the standard error stays near 300 bps a listing, so the chance of a clear yes or a clear no is about 2%. S's 5 listings say nothing on their own.
- Only an effect of many hundreds of bps a listing could show, and even then rarely.
- **Recommendation: drop it.**

**"Get paid to wait" (the hedged funding carry): yes, on 2023–25.**
- 2023–25 holds about 2,800 episodes at the 50% threshold. About 1,500 of them are on the side a follower can hedge simply: short the perp, buy the coin.
- E's spread is about 280 bps an episode, raised for days on which many episodes start together. With that spread, the standard error on 2023–25 is about 8 bps.
- So a frozen test there answers clearly, yes or no, 88–99% of the time at the 50% threshold, at either cost (18 or 29 bps).
  - At 100%, with both sides together, it answers 71–91% of the time; on the hedgeable side alone, 29–48%.
- S is a weaker second check: 36–67% at 50% with both sides together.
- Which way the answer would go depends on the truth. Under NEXT-IDEAS' cautious priors the most likely single answer is a clear no. The firm finding is that a test can decide.
- Two things a plan must fix before anything is looked at:
  - **The results are heavy-tailed.** E's median episode is about 0 bps and a few large episodes carry the mean, so the test needs a robust statistic or a cap, fixed in advance.
  - **The premium matters as much as the funding.** About half of E's result comes from the perp's premium over its oracle closing. A real spot hedge captures that only where the spot tracks the oracle. New "hyperp" coins have no spot to buy at all.

## The tables

Every figure comes from a saved script output in `C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\NEXT-COUNT\out\`. Each output file says what it counts and out of what, and carries its written time. On S and 2023–25 only counts were computed or printed.

### 1. Fill counts, main dex
Source: `fills-counts.json`, out of E's 8,845 and S's 4,102 fill files. Only each fill's coin, time and dir were read.

| | E (2025-06-30 → 2026-05-29) | S (→ 2026-11-16) |
|---|---|---|
| listings (first kept trade, coin absent on the sample's first day) | 30 | 5 |
| relistings | 0 | 0 |
| delistings (first Settlement record) | 23 | 5 |
| coins that stopped trading before the last day (not the definition) | 23, all with a Settlement | 5, all with a Settlement |
| present on the first day | 172 | 179 |
| distinct coins | 202 | 184 |
| days | 334 | 171 |
| days without 24 fill files | 2 (2025-07-27: 25, the switch hour; 2026-05-29: 2, E's end) | 1 (2026-05-29: 22, S's start) |
| main records a day (min / median / max) | 0.39M / 4.90M / 17.6M | 2.43M / 5.49M / 13.4M |
| main coins a day | 169 / 184 / 191 | 175 / 178 / 179 |
| failed records | 0 | 0 |

### 2. HIP-3 (builder dexes), counted apart

| | listings (by dex) | delistings | distinct coins |
|---|---|---|---|
| E | 158 (xyz 66, hyna 23, km 22, cash 15, flx 15, vntl 13, para 4) | 2 | 158 |
| S | 105 (xyz 55, para 30, io 15, mkts 5) | 94 | 263 (158 present on S's first day) |

### 3. Coverage of the other sources
- **Settled funding store** (`episodes-counts.json`): 2,706,238 rows.
  - E: 334 days, 4,800–5,520 rows and 200–230 coins a day.
  - S: 171 days, 5,520–5,640 rows and 230–235 coins a day.
- **S's asset_ctxs** (`ctxs-S.json`; only times and coin names read):
  - 170 day files; 2026-07-08 is missing.
  - 110 full days and 60 partial days. The partial days are mostly from 09-15 on, each missing 720–1,295 minutes in which no coin has a row.
- **E's asset_ctxs**: 369 files, complete.
  - The WAVE-H store also holds a 2026-05-29 file. It runs past E's end, so I left it unread.

### 4. 2023–25, from asset_ctxs
Source: `ctxs-EARLY.json`. Only the time, coin, funding and open_interest cells were read.
- **Files:** 736 day files, 2023-05-20 → 2025-05-24. None missing, one header (the same 12 columns as later), 0 failed rows.
- **Coins:**
  - 197 with rows, and 197 with non-zero open interest at some point.
  - 21 present on the first day, all of them live.
- **Listings and delistings:**
  - 176 listings.
  - 28 delistings, by the amended zero-open-interest rule.
- **Coverage:**
  - 545 full days, 105 days missing 1–60 minutes, 86 days missing more.
  - Coins a day 21 / 133 / 197 (min / median / max); coins with open interest a day 21 / 131 / 174.
- **Completeness of each listing's first days:**
  - first day ≥ 99% of minutes: 156;
  - first 7 days ≥ 99% of minutes: 153 (100%: 81);
  - a row at all three instants a test would use (+5 min, +1 day, +7 days): 176;
  - first 7 days running past the end: 0.

### 5. Episodes
- 8-hour mean of A = r × 8,760. The episode rule is as fixed, with Q1 as built (accepted).
- E and S: settled rates, one machine run continuously over both, cut at each coin's first Settlement. The cut removed 0 episodes.
- 2023–25: the funding cell at the hour's last minute (f59). E shows f59 reproduces the settled episodes (section 6).
- Each cell gives episodes (distinct coins).

| | E | S | 2023–25 |
|---|---|---|---|
| 50%, both sides | 1,983 (198) | 890 (174) | 2,789 (197) |
| 50%, longs pay (hedge: short perp, long coin) | 560 (157) | 370 (123) | 1,498 (191) |
| 50%, shorts pay (needs a spot short) | 1,423 (188) | 520 (143) | 1,291 (178) |
| 100%, both sides | 1,153 (192) | 395 (143) | 1,798 (193) |
| 100%, longs pay | 233 (100) | 169 (88) | 1,039 (181) |
| 100%, shorts pay | 920 (175) | 226 (93) | 759 (151) |
| starting at a coin's first defined mean (50% / 100%, both sides) | 24 / 18 (3 / 2 at the store's start) | 3 / 2 | 129 / 99 |

S's episodes whose start hour asset_ctxs covers:
- 50%: 726 of 890 (305 longs-pay, 421 shorts-pay);
- 100%: 325 of 395 (142 longs-pay, 183 shorts-pay).

### 6. E's exploration — exploration, deciding nothing
Source: `e-explore.json`.

**New coins.**
- Method: 30 E listings, entry at the first kept trade + 5 min, return = coin's asset_ctxs mark change minus BTC's mark change over the same instants, in bps.
- 0 listings were dropped, and none was delisted inside its horizon.
- The 30 listings fall on 27 days; the day-cluster inflation is 0.97, so I used 1.

| horizon | mean | median | sd (bootstrap 90%) | robust sd | min / max |
|---|---|---|---|---|---|
| 1 day | +324 | −92 | 3,719 (2,657–4,570) | 2,341 | −7,495 / +9,744 |
| 7 days | −208 | −1,256 | 5,586 (3,145–7,434) | 4,385 | −7,734 / +20,234 |

**Carry.**
- Each episode's hedged result = sign × settled funding over (start, exit] − sign × the change of (mark/oracle − 1). The exit is the first hour below half the threshold, at most 168 h, cut at 2026-05-28T23:00Z.
- Results are given net of 18 bps and of 29 bps. 1 episode of 1,983 had no mark or oracle and was dropped.
- At 50% with both sides, holds ended 1,946 times by falling below half, 29 times at 168 h, and 7 times at E's end.
- Missing funding hours inside holds were counted as 0: 404 at 50% with both sides, 317 of them on the longs-pay side.

| | n | mean net 18 / net 29 | median net 18 | sd (bootstrap 90%) | robust sd | day-cluster inflation | funding part / premium part (means) | median hold |
|---|---|---|---|---|---|---|---|---|
| 50% both | 1,982 | +66 / +55 | −0.2 | 280 (232–325) | 18 | 1.42 | +37 / +47 | 13 h |
| 50% longs pay | 560 | +45 / +34 | −1.3 | 302 (162–418) | 14 | 1.05 | +19 / +44 | 14 h |
| 50% shorts pay | 1,422 | +74 / +63 | +0.6 | 271 (232–312) | 20 | 1.57 | +44 / +49 | 13 h |
| 100% both | 1,152 | +139 / +128 | +20.6 | 387 (310–462) | 39 | 1.09 | +84 / +73 | 14 h |
| 100% longs pay | 233 | +94 / +83 | +8.2 | 491 (219–754) | 21 | 1.07 | +36 / +75 | 12 h |
| 100% shorts pay | 919 | +151 / +140 | +24.3 | 355 (306–406) | 45 | 1.08 | +96 / +73 | 15 h |

### 7. E's checks that decide how 2023–25 is read
- **Which funding cell is the settled rate:**
  - f59 equals the settled rate in 64.2% of 1,684,238 coin-hours; f00 in 56.3%. Where they differ the gap is small: SOL 2025-12-01 12:00 shows 0.0000059552 against 0.0000059769.
  - Episodes matched within 8 h, f59 against settled: 559/560, 1,413/1,422, 233/233, 917/920. f00 matches only about half.
- **First row against first trade:** each E listing's first asset_ctxs row is 0 to 2 minutes before its first kept trade, for all 30.
- **Rows after a delisting:** all 23 Settled coins keep a row every minute after their Settlement, frozen, with open interest 0. That was the Q5 stop.
- **The open-interest rule on E:** 23/23 delistings found within −4 to +1 minute of the Settlement, and no false one.
- **EARLY's whole pass run on E's store against E's fills** (`check-early-on-e.json`): listings 33/33, delistings 23/23, 202 coins with open interest = 202 traded coins.

## The gate per idea
- Method: NEXT-IDEAS' gate.cjs arithmetic, z = 2.58, SE = inflation × sd_E / √n, with the inflation set to at least 1. Source: `gate.json`.
- In the tables, "yes / no" is the chance of a clear yes / a clear no, in %.

**New coins**
- B = +30.
- Priors are NEXT-IDEAS' (0 / +60 / +300 at 70 / 15 / 15), kept for both horizons because nothing gives a reason to move them.

| horizon, sample | n | SE | yes / no | most likely |
|---|---|---|---|---|
| 1 day, S | 5 | 1,663 | 0.6 / 0.5 | too few to tell, 99% |
| 1 day, 2023–25 (complete first day) | 156 | 298 | 1.3 / 0.5 | too few to tell, 98% |
| 1 day, 2023–25 (all 176) | 176 | 280 | 1.5 / 0.5 | too few to tell, 98% |
| 7 days, S | 5 | 2,498 | 0.5 / 0.5 | too few to tell, 99% |
| 7 days, 2023–25 (complete 7 days) | 153 | 452 | 0.9 / 0.5 | too few to tell, 99% |

**Carry**
- My bar is B = +30 an episode, with +10 shown beside it. +30 keeps the comparison with NEXT-IDEAS and leaves room for what the costs leave out: legging two venues, the spot leg's spread, hyperps with no spot, borrowing for the shorts-pay side, and twice the capital tied up for about 13 h.
- The three worlds are the gross edge. At 18 bps they are NEXT-IDEAS' idea-5 net worlds (0 / +40 / +150); at 29 bps each world is 11 bps lower.
- N = NEXT-IDEAS' priors (85 / 10 / 5). A = adjusted priors (70 / 20 / 10). The reason for A: the hedge removes idea 5's directional bet, and the BIS carry paper and He–Manela et al. find a positive, capital-limited carry. No E mean was used.

| threshold, side, cost, sample | n | SE | B 30: N yes / no | B 30: A yes / no | B 10: N yes / no |
|---|---|---|---|---|---|
| 50% both, 18, S | 890 | 13.3 | 12.1 / 31.6 | 23.6 / 26.0 | 12.1 / 2.9 |
| 50% both, 18, S with start covered | 726 | 14.8 | 10.9 / 24.9 | 21.4 / 20.5 | 10.9 / 2.4 |
| 50% both, 18, 2023–25 | 2,789 | 7.5 | 15.4 / 78.2 | 30.3 / 64.4 | 15.4 / 9.0 |
| 50% both, 29, S | 890 | 13.3 | 8.5 / 58.8 | 16.9 / 48.5 | 8.5 / 13.4 |
| 50% both, 29, 2023–25 | 2,789 | 7.5 | 14.0 / 84.9 | 28.0 / 70.0 | 14.0 / 49.6 |
| 50% longs pay, 18, S | 370 | 16.5 | 9.8 / 19.1 | 19.2 / 15.7 | 9.8 / 2.1 |
| 50% longs pay, 18, 2023–25 | 1,498 | 8.2 | 15.3 / 73.2 | 30.1 / 60.3 | 15.3 / 7.4 |
| 50% longs pay, 29, S | 370 | 16.5 | 7.1 / 39.5 | 14.2 / 32.6 | 7.1 / 8.2 |
| 50% longs pay, 29, 2023–25 | 1,498 | 8.2 | 13.3 / 84.4 | 26.7 / 69.6 | 13.3 / 42.0 |
| 100% both, 18, S | 395 | 21.2 | 7.9 / 10.4 | 15.2 / 8.5 | 7.9 / 1.5 |
| 100% both, 18, 2023–25 | 1,798 | 9.9 | 14.7 / 56.8 | 28.8 / 46.8 | 14.7 / 4.9 |
| 100% both, 29, 2023–25 | 1,798 | 9.9 | 11.3 / 79.8 | 22.6 / 65.8 | 11.3 / 27.2 |
| 100% longs pay, 18, 2023–25 | 1,039 | 16.3 | 9.9 / 19.5 | 19.3 / 16.1 | 9.9 / 2.1 |
| 100% longs pay, 29, 2023–25 | 1,039 | 16.3 | 7.2 / 40.3 | 14.3 / 33.3 | 7.2 / 8.3 |

- **Most likely result.**
  - On 2023–25 at 50%: a clear no, 60–85% under either prior set. A clear answer of either kind comes 88–99% of the time.
  - On S, and at 100% on the longs-pay side: too few to tell.
  - The shorts-pay rows and the remaining combinations are in `gate.json`.
- **If the true spread is at the top of E's bootstrap interval** (2023–25, N priors):
  - 50% both: a clear answer 83.5% of the time at 18 bps, 96.3% at 29 bps;
  - 50% longs pay: 58.5% at 18, 82.3% at 29;
  - 100% longs pay: 14–21%.
- **At B = +10** the clear-no side shrinks a great deal. A plan should fix B before anything else.

## Code, outputs and checks
- **Repository:** commit `4b12a12`, four paths by pathspec: tools/waveh-fetch.cjs, tools/waveh-fetch-start.ps1, apps/poller/test/waveh-fetch.test.ts, docs/claude-architecture.md.
  - It adds the EARLY range (`--early`), its store `F:\polymarket-follow-research\EARLY\store`, and `-Early` in the start script.
  - Tests: 5 new ones, plus `early: false` added to three existing parseArgs equality checks.
  - `pnpm verify` gated on exit 0: 143 files passed, 1 skipped, of 144. The first verify hit the known paper-loop timeout and the two equality checks.
  - VERIFY.lock was taken first and deleted after.
- **Download:** 736 files, 4,831,924,142 B. Manifest SHA-256 `e2b1f213f2c78becfcf5021c5f0595cb6c340857fa266f4e1e2e3d6587c102d4`. No problems file.
- **Scratch code** (`...\scratchpad\NEXT-COUNT\code\`):
  - `scan-fills.mjs` and `scan-fills-worker.mjs`: a text scanner over the analyzer's lz4 decoder, reading coin, time and dir only;
  - `agg-fills.mjs`, `episodes-lib.mjs`, `episodes-es.mjs`, `ctxs-pass.mjs` (modes S, E, EARLY, EARLY-ON-E), `e-explore.mjs`, `gate.mjs`;
  - checks: `check-slow.mjs`, `check-e-explain.cjs`, `oi-check.mjs`, `check-early-on-e.mjs`, `test-episodes.mjs`, `look-e-rows.mjs`;
  - `run-scan.cmd`, the WMI start.
  - Every input file was held to its manifest's bytes and SHA-256 before it was read.
- **Checks:**
  1. The fast scanner equals a whole-line JSON.parse on 4 E files, covering both formats, the switch hour and the builder era.
  2. E's full scan against COPY-H\E\counts.json:
     - files, bytes, decoded bytes, records seen, builder and spot are equal;
     - all 202 first times are equal;
     - the 23 last-time differences are exactly the Settlement records. COPY-H's count pass ran with the burn-in's dir list, so it kept none, and its "no Settlement" is an artifact;
     - the totals reconcile to the record.
  3. EARLY's rules on E's store reproduce E's fills: 33/33 listings and 23/23 delistings.
  4. The episode rule passes 6 made-up cases. These caught a draft bug before any run.
- **Runtime:** fill scan 37.6 min (E) + 26.8 min (S) at 3 threads, idle priority; each asset_ctxs pass took 0.6–2.5 min (the 2023–25 one about 2.3 min). Nothing ran in the closed windows. Nothing is left running.

## Self-review
- **New-coin prices.** The returns use asset_ctxs' mark at each instant, not a price a follower pays. Early spreads are still unmeasured. This cannot change the verdict, because the spread is many times anything they would add.
- **Carry realism.**
  - Entry is at the start hour's row, with no follower delay.
  - The premium leg assumes the spot leg tracks the oracle.
  - The shorts-pay side needs a spot short, and its borrow cost is not counted.
  - Missing funding hours are counted as 0.
  - On 2023–25 the funding received would come from f59. On E it agrees with the settled episodes, and the hourly gaps are small.
- **Heavy tails.** The median episode is about 0 while the mean sits at +45 to +151. A test's mean could hinge on a few episodes, so the plan should fix a robust statistic or a cap.
- **The SE assumes 2023–25 spreads like E's.** At the sd's upper 90% bound, 50% / 29 bps still answers clearly 82–96% of the time.
- **Episodes at a coin's first defined mean** are numerous in 2023–25 (129 at 50%): listing-time extremes plus the 21 coins present at the archive's start. A plan should decide whether they count.
- **Tool tests.** The new tool guards are tested but were not mutation-checked.
- **Disclosure.** Before your yes, I opened COPY-H\E\counts.json's top-level shape (disclosed in the plan).
- **What was and was not read.**
  - No price, length or rate after a start was printed or saved for S or 2023–25. Episode ends exist only in memory, because the next episode's rule needs them.
  - S's ctx and fill reads were limited to times, coins and dir. 2023–25's reads were limited to time, coin, funding and open_interest.

## Questions, each with my recommendation
1. **Plan a frozen carry test?** Recommend yes, on 2023–25, scoped as follows:
   - the longs-pay side (short perp, long coin) at the 50% threshold, at 29 bps, B = +30;
   - a robust statistic and a cap fixed before any look; E as the explore set and S as the second check.
2. **Settled funding for 2023–25?** Recommend f59 for both the episodes and the funding received; E shows it is close enough. The alternative is fetching settled fundingHistory, keyless, about 7,000 reads at one every 6 s, roughly 12 h.
3. **New coins:** recommend closing it as "a frozen test cannot answer". No plan.
4. **HIP-3:** recommend leaving it out. S alone shows 105 listings and 94 delistings, and it carries its own fees, funding multipliers and deployer-set oracles.
5. **Docs** (yours to write). Recommend recording:
   - in external-apis:
     - the 2023–25 asset_ctxs files: same header, all 736 days present, the coverage numbers above;
     - rows continue, frozen, after a delisting, with open interest 0 and funding 0;
     - f59 matches the settled rate;
     - the WAVE-H store holds the 2026-05-29 ctx file, which runs past E's end;
   - in code-rules: COPY-H's E counts.json kept no Settlement, ADL or some Liquidated records, so it cannot give first Settlements.
