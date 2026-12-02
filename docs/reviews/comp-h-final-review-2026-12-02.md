# COMPH-FINAL: Final review of COMP-H's one run (2026-12-02, 20:49–21:15Z)

## Verdict on the run: stands, with one presentation correction (C1)

The run's **DROP** is right. I wrote my own code from `rules.md` before opening `comph.mjs` or `check.mjs`. It has its own zip and LZ4 readers, its own bars, boxes, P20, scan, exit walk, funding and statistics. From the raw files it rebuilt all 1,469 decide trades, and every trade matches the run. So do m, the SE, the 562 clusters and the verdict.

Nothing I checked can change DROP into another verdict. DROP holds:
- at any round-trip cost above 2.7 bps;
- under every clustering I tried;
- without the trades that have data gaps;
- without the first 90 days after the Binance–Hyperliquid join.

The one correction is about presentation only. Page 1 does not show the owner's year lines, which R11 places there. They are in the table below page 1, and they are right.

**The deciding numbers:** n 1,469; m −0.0219 R; SE 0.0382 (562 clusters); m − 2.58·SE = −0.1204; m + 2.58·SE = +0.0766, below +0.15, so DROP.

## Task 1: the freeze held

**At the run:**
- I read the build's gate (`freezeProblems` in `comph.mjs`) only after my recomputation was written. It refuses `--decide` with exit 3 unless:
  - `git tag --points-at HEAD` names `comph-freeze-1`;
  - `git status --porcelain --untracked-files=all` on the folder is empty;
  - every `FROZEN.sha256` line re-hashes and the node line matches;
  - the list names every file of the folder, the decoder and the four manifests.
- The run printed its result and exited 0 (`run.log`, 20:41:55–20:46:35Z), so every condition held.
- Exactly one `decide-*` folder exists.

**From git now (20:53Z):**
- HEAD is `ec3420e`, the commit of the annotated tag (tagged 20:41:48Z).
- The reflog shows HEAD has not moved since 20:41:48Z, so it carried the tag through both runs (20:41:55–20:49:11Z).
- The tree is clean, and there is no commit after the tag. `git diff comph-freeze-1 -- apps/poller/comph` is empty.
- All 16 hash lines re-hash: the 11 folder files, the decoder (`8291fcb8…`), and the BINANCE, WAVE-H, EARLY and FRESH manifests. Node is v24.13.0.
- The files on disk in the folder are exactly the tracked files: the list plus `FROZEN.sha256`. Every file mtime is before the tag.
- Imports are node builtins, the four listed `.mjs` files and the decoder, which imports nothing.

**The outputs are unchanged since the run:**

| File | Written | SHA-256 |
|---|---|---|
| `run.json` | 20:46:35Z | `bd51d55fb676a8c1463d05effeb1c44acc8b37a4a30497aac088d402b7bd2528` |
| `trades.json` | 20:46:35Z | `6c25fb7c66d16032a00f01110b42d1b7b76a1d5e564ed879b3f30fa09fc4d9d2` |
| `report.md` | 20:46:35Z | `dd9a1ab35f0427db5fe6cca5a95612532b11c69ac3bbd6adf82074a59c0b6582` |
| `check-decide.json` | 20:49:10Z | `69e6badf736aace60b92c923fb3185dfc47fd702d5c91b506942a0c9623a9612` |

At the end of my work the repository was still clean at `ec3420e`, and no new run folder exists.

## Task 2: both runs are equal

This is my own comparison (`compare.mjs`).

| List | Build | Checker | Exact fields | Prices, gross, fundR | net20, net10 |
|---|---|---|---|---|---|
| D | 1,469 | 1,469 | all equal | bit-equal | ≤ 2.2e−16 apart |
| V1 | 397 | 397 | all equal | bit-equal | ≤ 2.2e−16 apart |
| V2 | 535 | 535 | all equal | bit-equal | ≤ 2.2e−16 apart |
| EXIT-BACK-IN | 1,469 | 1,469 | all equal | bit-equal | ≤ 2.2e−16 apart |

- **Exact fields compared:** seg, src, coin, side, sig, entry slot and instant, kind, exit slot and instant. The 1e−16 differences in net20 and net10 come from the order of operations only.
- **Summary numbers:**
  - m differs by 3.5e−18 and SE by 6.9e−18.
  - Clusters are 562 in both, and both say DROP.
  - The owner's two lines, V1, V2 and EXIT-BACK-IN have equal n and clusters, with m and SE within 7e−18.
- **Skips are equal:**
  - A: 41 before decide, 1 past the end, 1 across the join.
  - S: 182 before decide, 2 past the end.
  - Neither run skipped a trade for "no entry row" or "stop passed at entry".
- I read the supervisor's `compare.out` only after mine; it says the same.

## Task 3: the verdict's arithmetic, in my own code

`stats.mjs` computes R7's clusters by union-find over all pairs and has its own R13 swap clock.

**The deciding line:** m −0.021905112712975, SE 0.038188740676079, G 562. That gives m − 2.58·SE = −0.1204 and m + 2.58·SE = +0.0766: DROP, because the upper bound is below 0.15 and the lower bound is below 0. All of this is bit-equal to `run.json`.

**The owner's lines:**
- 2020 onward: n 1,040, m −0.0712, SE 0.0458, 417 clusters; m − 2.58·SE = −0.1894.
- 2017–19: n 429, m +0.0975, SE 0.0691, 146 clusters; m − 2.58·SE = −0.0807.
- "2017–19 carries a KEEP" is false, because the verdict is not KEEP.
- 1,040 + 429 = 1,469; no entry falls before 2017-11-15.

**Sources:**

| Source | n | m | SE | Clusters |
|---|---|---|---|---|
| A1 (Binance) | 1,090 | −0.0087 | 0.0430 | 401 |
| A2 (Hyperliquid, EARLY) | 324 | −0.0774 | 0.0894 | 139 |
| S | 55 | +0.0440 | 0.2077 | 22 |

**Years (n, m ± SE):**

| 2017 | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|---|---|---|---|
| 10, +0.624 ± 0.416 | 214, +0.164 ± 0.093 | 205, +0.002 ± 0.101 | 162, −0.005 ± 0.122 | 224, −0.062 ± 0.089 | 225, −0.120 ± 0.095 | 159, −0.118 ± 0.133 | 143, −0.094 ± 0.130 | 72, −0.037 ± 0.161 | 55, +0.044 ± 0.208 |

**Everything else in `run.json`:** I compared 43 lines in all, bit-equal to `run.json`. Besides the lines above, they cover:
- 10 bps, the halves, long and short, the coins, awake and night;
- gross, no carry, and the swap at 0–30%;
- the concentration lines (best month 2018-03);
- the year lines inside both of the owner's lines.

**The rows themselves:**
- Each row is consistent with its own fields: the target, gross, net20 and net10 follow from them, A1 funding is 0, and the source matches the join. I found 0 problems.
- The list is in R5's order.

## Task 4: re-priced from the raw files

I compared every trade, not only a sample.

**My reader (`reprice.mjs`):**
- **Binance zips:** the zip's central directory, a raw inflate, then the CRC-32 and size check.
- **LZ4:** my own frame decoder, one frame that must end at the file's end. Its output was byte-equal to the repository decoder's on one file from each store.
- **asset_ctxs:** the header check, the BTC and ETH rows, the rounded-up minute slot, the store ranges and "latest stamp wins".
- **R1's off-minute rule:** the floor and the collision rule.
- Every file is held to its manifest line, and every manifest to its hash.

**The runs:** idle priority with an 8 GB heap: S took 60 s and A 77 s (21:01–21:04Z). A second run (21:08–21:10Z) gave byte-identical trade lists.

**My reader's counts equal the checker's:**
- Binance: BTC 3,035,358 klines and ETH 3,035,357, plus 1 dropped in each at 2017-12-04 06:00Z (the plan's collision).
- EARLY: 736 files, 1,037,881 rows a coin.
- WAVE-H: 369 files, 531,268 rows a coin.
- FRESH: 108 files (2026-07-08 is absent), 151,649 rows a coin.
- No store had a row dropped or outside its range.
- Under R2's "latest stamp wins", 838 rows a coin in A and 113 in S were replaced by a later row in the same minute. No slot holds a mid ≤ 0.

**Signals:** A 1,457 and S 239, giving decide trades A 1,414 + S 55 = 1,469, with the same skips as the run.

**Every trade of every list equals the run's:**
- D 1,469; +15 min 1,469; +60 min 1,466 (3 stop-passed, as in the run); 1:3 1,469; EXIT-BACK-IN 1,469.
- Every exact field is equal. Entry, stop, target, exit, gross and fundR are bit-equal; net20 and net10 are within 4.4e−16.
- The gap counts are equal: 71 trades with a gap over 5 min, 44 over 60 min.

**The seeded sample:**
- Drawn with mulberry32, seed 20261202, from the run's list: 30 A1, 20 A2 and 10 S.
- None of the 30 Binance draws fell in Dec 2017's off-minute stretch, where 2 of the run's trades enter, so I added one of those two as #61.
- All 61 are confirmed compressed (width ≤ P20) and confirmed breakouts (the next bar's close is beyond the box), with the stop at the far edge.
- Every number the run reports equals mine: 54 are bit-equal in every field, and 7 differ only in net20 and net10, by about 1e−16.
- The run's files do not contain zh, zl, width or P20. The table shows my values, and the run's stop equals zl or zh.
- #43 is a gap-fill loss: the exit is below the stop, giving net −1.67 R.

| # | src | coin | side | entry at | zh | zl | width | P20 | entry | stop | target | exit | net20 | = |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | A1 | ETH | S | 2022-09-01T15:05 | 1593.90 | 1531.71 | 0.03974 | 0.04914 | 1522.73 | 1593.90 | 1380.39 | loss 1593.90 | -1.0428 | bit |
| 2 | A1 | BTC | S | 2022-08-29T00:05 | 20149.97 | 19812.51 | 0.01695 | 0.03259 | 19612.96 | 20149.97 | 18538.94 | loss 20149.97 | -1.0730 | bit |
| 3 | A1 | ETH | L | 2019-08-25T13:05 | 191.500 | 186.460 | 0.02661 | 0.03741 | 191.190 | 186.460 | 200.650 | loss 186.460 | -1.0808 | bit |
| 4 | A1 | ETH | S | 2022-09-13T13:05 | 1753.73 | 1676.74 | 0.04432 | 0.04622 | 1633.69 | 1753.73 | 1393.61 | time 1589.99 | 0.3368 | bit |
| 5 | A1 | ETH | L | 2018-03-16T16:05 | 618.870 | 584.310 | 0.05625 | 0.06025 | 619.810 | 584.310 | 690.810 | loss 584.310 | -1.0349 | bit |
| 6 | A1 | BTC | L | 2018-07-15T09:05 | 6308.62 | 6180.23 | 0.02044 | 0.02912 | 6321.40 | 6180.23 | 6603.74 | win 6603.74 | 1.9104 | 1e-16 |
| 7 | A1 | BTC | L | 2023-04-08T06:05 | 28046.41 | 27782.59 | 0.00943 | 0.02021 | 28125.43 | 27782.59 | 28811.11 | time 28289.16 | 0.3135 | bit |
| 8 | A1 | BTC | S | 2021-03-22T20:05 | 58315.73 | 56289.99 | 0.03582 | 0.05294 | 55905.85 | 58315.73 | 51086.09 | time 54514.51 | 0.5310 | bit |
| 9 | A1 | BTC | S | 2022-10-02T11:05 | 19393.26 | 19210.13 | 0.00951 | 0.02895 | 19130.30 | 19393.26 | 18604.38 | loss 19393.26 | -1.1455 | bit |
| 10 | A1 | BTC | L | 2021-09-11T17:05 | 45797.61 | 44298.00 | 0.03291 | 0.03561 | 45797.46 | 44298.00 | 48796.38 | loss 44298.00 | -1.0611 | bit |
| 11 | A1 | ETH | S | 2021-09-19T23:05 | 3450.51 | 3312.11 | 0.04139 | 0.04594 | 3305.26 | 3450.51 | 3014.76 | win 3014.76 | 1.9545 | bit |
| 12 | A1 | BTC | S | 2019-02-03T20:05 | 3513.46 | 3447.91 | 0.01891 | 0.02004 | 3437.28 | 3513.46 | 3284.92 | time 3466.18 | -0.4696 | bit |
| 13 | A1 | ETH | L | 2020-07-13T09:05 | 243.440 | 236.890 | 0.02699 | 0.02707 | 244.010 | 236.890 | 258.250 | time 239.540 | -0.6964 | bit |
| 14 | A1 | BTC | L | 2018-08-06T02:05 | 7083.73 | 6886.64 | 0.02795 | 0.02801 | 7142.61 | 6886.64 | 7654.55 | loss 6886.64 | -1.0558 | bit |
| 15 | A1 | ETH | S | 2022-03-03T04:05 | 3034.91 | 2916.93 | 0.04022 | 0.04032 | 2903.56 | 3034.91 | 2640.86 | win 2640.86 | 1.9558 | bit |
| 16 | A1 | BTC | L | 2023-04-25T18:05 | 27574.52 | 27033.05 | 0.01977 | 0.02025 | 27558.58 | 27033.05 | 28609.64 | win 28609.64 | 1.8951 | bit |
| 17 | A1 | BTC | S | 2022-12-31T23:05 | 16639.07 | 16536.87 | 0.00618 | 0.01366 | 16506.14 | 16639.07 | 16240.28 | loss 16639.07 | -1.2483 | bit |
| 18 | A1 | BTC | L | 2023-01-08T16:05 | 16963.18 | 16913.83 | 0.00291 | 0.01155 | 16976.19 | 16913.83 | 17100.91 | win 17100.91 | 1.4555 | bit |
| 19 | A1 | ETH | L | 2021-09-15T16:05 | 3446.47 | 3332.36 | 0.03323 | 0.04626 | 3500.57 | 3332.36 | 3836.99 | time 3431.90 | -0.4499 | 1e-16 |
| 20 | A1 | ETH | S | 2022-03-31T17:05 | 3445.78 | 3338.95 | 0.03192 | 0.03932 | 3280.76 | 3445.78 | 2950.72 | loss 3445.78 | -1.0398 | bit |
| 21 | A1 | ETH | S | 2021-09-24T10:05 | 3172.75 | 3041.88 | 0.04284 | 0.04526 | 2875.80 | 3172.75 | 2281.90 | time 3000.00 | -0.4376 | bit |
| 22 | A1 | BTC | L | 2021-09-15T11:05 | 47402.62 | 45768.40 | 0.03470 | 0.03542 | 47520.00 | 45768.40 | 51023.20 | time 47479.29 | -0.0775 | bit |
| 23 | A1 | ETH | S | 2021-08-29T04:05 | 3281.50 | 3212.91 | 0.02124 | 0.05342 | 3162.01 | 3281.50 | 2923.03 | loss 3281.50 | -1.0529 | bit |
| 24 | A1 | ETH | S | 2019-12-07T22:05 | 149.180 | 147.130 | 0.01392 | 0.02921 | 147.090 | 149.180 | 142.910 | loss 149.180 | -1.1408 | bit |
| 25 | A1 | BTC | L | 2020-06-04T00:05 | 9631.68 | 9433.86 | 0.02058 | 0.03171 | 9650.02 | 9433.86 | 10082.34 | time 9583.89 | -0.3952 | 1e-16 |
| 26 | A1 | BTC | L | 2018-11-12T00:05 | 6450.00 | 6363.54 | 0.01349 | 0.01429 | 6474.42 | 6363.54 | 6696.18 | time 6452.57 | -0.3138 | bit |
| 27 | A1 | ETH | L | 2023-04-29T14:05 | 1904.90 | 1874.66 | 0.01594 | 0.02534 | 1912.12 | 1874.66 | 1987.04 | loss 1874.66 | -1.1021 | bit |
| 28 | A1 | BTC | L | 2022-11-18T01:05 | 16740.50 | 16421.58 | 0.01910 | 0.02052 | 16960.56 | 16421.58 | 18038.52 | time 16744.58 | -0.4637 | bit |
| 29 | A1 | BTC | S | 2021-12-03T16:05 | 57481.98 | 56022.99 | 0.02597 | 0.03087 | 55806.07 | 57481.98 | 52454.25 | win 52454.25 | 1.9334 | bit |
| 30 | A1 | ETH | L | 2020-11-20T03:05 | 480.200 | 465.500 | 0.03067 | 0.03237 | 482.540 | 465.500 | 516.620 | win 516.620 | 1.9434 | bit |
| 31 | A2 | ETH | S | 2025-03-29T12:05 | 1919.75 | 1863.55 | 0.03013 | 0.03186 | 1841.35 | 1919.75 | 1684.55 | time 1810.75 | 0.3359 | bit |
| 32 | A2 | BTC | L | 2023-09-03T21:05 | 26047.50 | 25800.50 | 0.00950 | 0.01153 | 26024.00 | 25800.50 | 26471.00 | loss 25800.50 | -1.2192 | 1e-16 |
| 33 | A2 | BTC | L | 2024-06-30T08:05 | 61270.50 | 60698.00 | 0.00939 | 0.02084 | 61589.50 | 60698.00 | 63372.50 | win 63372.50 | 1.8483 | bit |
| 34 | A2 | ETH | L | 2024-09-22T01:05 | 2586.15 | 2531.05 | 0.02137 | 0.03002 | 2618.15 | 2531.05 | 2792.35 | time 2631.65 | 0.0808 | bit |
| 35 | A2 | BTC | L | 2023-06-03T16:05 | 27282.50 | 26953.50 | 0.01211 | 0.01979 | 27253.00 | 26953.50 | 27852.00 | loss 26953.50 | -1.1544 | bit |
| 36 | A2 | ETH | S | 2023-08-15T12:05 | 1855.85 | 1840.25 | 0.00847 | 0.01373 | 1839.75 | 1855.85 | 1807.55 | win 1807.55 | 1.8108 | 1e-16 |
| 37 | A2 | BTC | L | 2025-04-19T04:05 | 84844.50 | 84290.50 | 0.00654 | 0.02324 | 84880.50 | 84290.50 | 86060.50 | loss 84290.50 | -1.3183 | bit |
| 38 | A2 | BTC | L | 2025-02-11T06:05 | 98300.50 | 96786.50 | 0.01544 | 0.02648 | 98275.50 | 96786.50 | 101253.50 | loss 96786.50 | -1.1378 | bit |
| 39 | A2 | ETH | L | 2025-03-19T00:05 | 1930.85 | 1872.60 | 0.03036 | 0.03460 | 1929.95 | 1872.60 | 2044.65 | win 2044.65 | 1.9263 | bit |
| 40 | A2 | BTC | S | 2025-04-06T14:05 | 83720.50 | 82361.50 | 0.01644 | 0.02324 | 82263.50 | 83720.50 | 79349.50 | win 79349.50 | 1.8888 | bit |
| 41 | A2 | BTC | S | 2024-09-01T03:05 | 59327.50 | 58751.50 | 0.00979 | 0.02135 | 58520.50 | 59327.50 | 56906.50 | loss 59327.50 | -1.1199 | bit |
| 42 | A2 | BTC | L | 2024-03-03T13:05 | 62274.50 | 61472.00 | 0.01296 | 0.02023 | 62388.50 | 61472.00 | 64221.50 | win 64221.50 | 1.7818 | bit |
| 43 | A2 | BTC | L | 2024-08-18T01:05 | 59642.50 | 58814.50 | 0.01393 | 0.02164 | 59601.50 | 58814.50 | 61175.50 | loss 58420.50 | -1.6692 | bit |
| 44 | A2 | BTC | L | 2025-02-21T13:05 | 98843.50 | 96871.50 | 0.02002 | 0.02354 | 99170.50 | 96871.50 | 103768.50 | loss 96871.50 | -1.0874 | 1e-16 |
| 45 | A2 | BTC | S | 2023-05-31T05:05 | 28020.00 | 27566.50 | 0.01640 | 0.01931 | 27253.00 | 28020.00 | 25719.00 | time 27073.00 | 0.2737 | bit |
| 46 | A2 | BTC | S | 2024-06-14T17:05 | 67397.50 | 66356.00 | 0.01569 | 0.02290 | 65078.50 | 67397.50 | 60440.50 | time 66569.50 | -0.6819 | bit |
| 47 | A2 | BTC | L | 2024-12-28T23:05 | 95370.50 | 94163.50 | 0.01268 | 0.02854 | 95386.50 | 94163.50 | 97832.50 | loss 94163.50 | -1.1714 | bit |
| 48 | A2 | ETH | S | 2024-05-13T03:05 | 2952.90 | 2901.95 | 0.01748 | 0.03196 | 2875.75 | 2952.90 | 2721.45 | loss 2952.90 | -1.0779 | bit |
| 49 | A2 | ETH | S | 2023-09-17T01:05 | 1649.30 | 1630.95 | 0.01123 | 0.01282 | 1622.55 | 1649.30 | 1569.05 | loss 1649.30 | -1.1166 | bit |
| 50 | A2 | ETH | S | 2023-05-21T11:05 | 1827.65 | 1810.65 | 0.00936 | 0.02390 | 1809.00 | 1827.65 | 1771.70 | loss 1827.65 | -0.8838 | bit |
| 51 | S | ETH | S | 2026-07-23T13:05 | 1954.75 | 1912.35 | 0.02203 | 0.02267 | 1900.55 | 1954.75 | 1792.15 | time 1861.55 | 0.6657 | bit |
| 52 | S | ETH | L | 2026-07-25T18:05 | 1871.05 | 1850.65 | 0.01092 | 0.02294 | 1873.35 | 1850.65 | 1918.75 | win 1918.75 | 1.8150 | bit |
| 53 | S | BTC | L | 2026-08-17T15:05 | 63746.50 | 62686.50 | 0.01665 | 0.01668 | 63888.50 | 62686.50 | 66292.50 | time 66024.50 | 1.6746 | bit |
| 54 | S | BTC | L | 2026-06-21T00:05 | 64292.50 | 63184.50 | 0.01724 | 0.01813 | 64228.50 | 63184.50 | 66316.50 | time 64015.50 | -0.3361 | bit |
| 55 | S | ETH | S | 2026-08-11T16:05 | 1896.65 | 1867.65 | 0.01550 | 0.02289 | 1862.75 | 1896.65 | 1794.95 | loss 1896.65 | -1.0987 | bit |
| 56 | S | BTC | L | 2026-07-25T19:05 | 64281.50 | 63765.50 | 0.00803 | 0.01757 | 64424.50 | 63765.50 | 65742.50 | time 64800.50 | 0.3374 | bit |
| 57 | S | ETH | S | 2026-06-14T13:05 | 1689.55 | 1668.85 | 0.01237 | 0.02317 | 1666.05 | 1689.55 | 1619.05 | loss 1689.55 | -1.1348 | bit |
| 58 | S | BTC | L | 2026-07-03T21:05 | 62361.50 | 61270.50 | 0.01754 | 0.01834 | 62799.50 | 61270.50 | 65857.50 | time 62660.50 | -0.1977 | bit |
| 59 | S | BTC | S | 2026-08-11T15:05 | 64847.50 | 63800.50 | 0.01632 | 0.01733 | 63805.50 | 64847.50 | 61721.50 | time 63886.50 | -0.1742 | 1e-16 |
| 60 | S | BTC | L | 2026-09-05T17:05 | 79827.50 | 79352.50 | 0.00595 | 0.01671 | 80019.50 | 79352.50 | 81353.50 | loss 79352.50 | -1.2964 | bit |
| 61 | A1 | BTC | L | 2017-12-06T02:05 | 11852.89 | 11450.01 | 0.03410 | 0.04797 | 11899.00 | 11450.01 | 12796.98 | win 12796.98 | 1.9470 | bit |

## Task 5: page 1 of `report.md`

`check-report.mjs` recomputes every number from my own trade lists.

**Every number on page 1 equals mine:**
- Verdict DROP; n 1469; m −0.0219; SE 0.0382 (562 clusters).
- m − 2.58·SE = −0.1204; m + 2.58·SE = 0.0766.
- 2020 onward: n 1040, m −0.071, SE 0.046.
- 2017–19: n 429, m 0.097, SE 0.069.
- The swap at 10, 20 and 30% a year: m −0.035, −0.049, −0.062.

**Beyond page 1:**
- All 40 table rows (n, m, SE, clusters) equal mine.
- So do the bullets on costs, the path, Finotive's windows and the data gaps. The path and Finotive bullets match character for character.
- Not checked: the nulls (R12 says the checker need not reproduce them) and "near stop 14, near target 4". Both decide nothing.

**The words say only what the numbers show:**
- The verdict rule is quoted as R8 states it.
- "Net of 20 bps and funding" is exactly what m is.
- The beside lines are marked "deciding nothing", and the swap lines "reference only".
- Page 1 correctly has no "2017–19 carries a KEEP" sentence, since the verdict is DROP.

**C1 (presentation):** see Corrections below.

**An observation, not a correction:** page 1 says the deciding line "is the owner's account's line". It is in fact conservative for the owner:
- it charges 20 bps, while the owner pays about 11–13;
- it includes Hyperliquid funding, which the owner's CFDs do not pay.

At the owner's own costs with no funding the verdict is still DROP:

| Cost | m | m − 2.58·SE | m + 2.58·SE |
|---|---|---|---|
| 11 bps | +0.016 | −0.082 | 0.114 |
| 13 bps | +0.007 | −0.091 | 0.106 |

## Task 6: what could make the verdict wrong

**A leak of the future: none found.**
- In the rules:
  - A signal reads bars t−23 to t+1, all closed before the signal's close sig = (t+2)·60.
  - P20 reads only widths before bar t.
  - Each minute slot holds only data stamped at or before its instant: Hyperliquid rows by rounding the stamp up to the minute, and Binance's close of minute F placed at F + 1 min.
- In Dec 2017's off-minute stretch every price sits 20.8 s after its slot's instant. The shift is the same for the breakout and the entry, so the entry still comes 5 min after the close it acts on. Its 2 decide trades (+1.947 and −1.035) are equal in my run.
- In the code: my code, written from the rules alone, gives the same trades. So the build uses no information the rules do not allow.
- Every one of the 1,469 entries is exactly sig + 5.
- A leak would push toward KEEP, not toward DROP.

**The source join (2023-05-20):**
- Binance fills only slots before the join and EARLY only slots from it; no row fell outside its store's range. The join falls on the hour, so no bar mixes sources.
- No decide trade has its box before the join and its exit after it (0 such trades). The one such signal was skipped by R5.
- By R3, P20 windows mix both sources for the first 90 days after the join. That period has 59 A2 trades with m −0.267. Without them m is −0.0117 and m + 2.58·SE is 0.088: still DROP.
- S's WAVE-H→FRESH boundary (2026-05-29) is S's decide start, and no row fell outside its store's range.
- No decide trade overlaps E: A ends 2025-05-25 and S's entries start 2026-05-29.

**The gap rules:**
- 5 losses were filled past the stop after a gap: mean −1.37 R gross, worst −1.69. If they had been filled at the stop, m would be −0.0206: still DROP.
- 1 time exit used the "last row before" fallback, and 2 time exits came after 48 h. No trade was skipped for having no entry row.
- Without the trades with gaps over 5 min (71), m is −0.0183; without those over 60 min (44), m is −0.0155. Both are DROP.
- The longest gap inside any trade's 48 hours is 926 min.
- Minute moves over 10%: ETH 2017-09-04 07:39Z (+10.6%, in the warm-up) and ETH 2025-02-03 02:08Z (−10.0%). These are the same two the build listed, and neither falls inside a trade.

**A cost:**
- DROP holds for any round-trip cost above 2.72 bps.
- At 0 bps (funding still included) m is +0.0635 ± 0.038, which is TOO FEW TO TELL, never KEEP: m − 2.58·SE is −0.035.
- Funding uses the venue's hourly rate: median 1.25e−5 an hour, and about ±1e−4 in Hyperliquid's first weeks (checked in the raw 2023-05-21 file). Funding moves m by only 0.0006; with no funding m is −0.0225.
- When the minute before has a row, a loss is filled exactly at the stop. That flatters losses, so it cannot produce a false DROP.
- The owner's swap is zero, and the 10–30% swap lines only lower m.

**The SE:** DROP holds under every clustering I tried. m + 2.58·SE is at most 0.085 in every case.

| Clustering | SE |
|---|---|
| none | 0.0307 |
| entry day | 0.0361 |
| ISO week | 0.0382 |
| month | 0.0394 |
| quarter | 0.0413 |

Turning DROP would need an SE of 0.0666, 1.74 times R7's.

## Corrections

- **C1 (presentation only; no number and no verdict changes):** page 1 lacks the owner's year lines, which R11 and plan 14.6 place there. They appear in the table below (rows "year 2017" to "year 2026") and in `run.json` (`beside.from2020.years`, `beside.y2017_19.years`), and they are right.
  - 2017–19: 2017 +0.624 (n 10), 2018 +0.164 (214), 2019 +0.002 (205).
  - 2020 onward: 2020 −0.005 (162), 2021 −0.062 (224), 2022 −0.120 (225), 2023 −0.118 (159), 2024 −0.094 (143), 2025 −0.037 (72), 2026 +0.044 (55).

## Questions, each with a recommendation

1. **For C1: fix `report.md`, or show the year lines on the owner's page?** I recommend leaving `report.md` as written, since it is the run's output and I recorded its hash above, and showing the year lines beside the two lines on the owner's page. R14 forbids repeating a run for a presentation matter.
2. **Show the owner's own cost line beside the verdict?** I recommend yes, as one line that decides nothing: at 11–13 bps with no venue funding, m is +0.016 / +0.007 and the result is still DROP. It answers "my costs are lower" before the owner asks.

## Files

All in `C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\COMPH-FINAL\`:
- **Task 2:** `compare.mjs`.
- **Task 3:** `stats.mjs`, `compare-stats.mjs`.
- **Task 4:** `reprice.mjs`, `compare-mine.mjs`, `sample.json`, `sample-table.md`, and the outputs `out-A.json`, `out-S.json`, `out-A2.json`, `out-S2.json`.
- **Task 5:** `check-report.mjs`.
- **Task 6:** `robust.mjs`, `robust-out.json`, `funding-day.mjs`.

Progress log: `E:\coding\Claude\supervisor\polymarket-follow\workers\COMPH-FINAL\progress.md`.

I changed nothing in the repository and never ran `--decide`. My heavy reads ran one at a time at idle priority, at 21:01–21:04Z and 21:08–21:10Z.
