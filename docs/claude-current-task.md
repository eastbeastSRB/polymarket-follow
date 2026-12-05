# Current task

polymarket-follow: a watch-only tracker of Polymarket Perps traders
(CLAUDE.md), founded 2026-11-06.

**Running:**
- The collector (C1) records around the clock.
- Two forward paper tests are frozen and run daily: the paper experiment
  (2026-11-12, tag `paper-freeze-1`) and MARKET-1 (2026-11-13, tag
  `market1-freeze-1`; 10:30Z).

**Closed or unresolved:**
- WAVE-H's one look: NOT SETTLED. The polishing's look 1: WITHHELD.
- COPY-H: closed NO (2026-12-02).

**THE PROJECT IS SHUT DOWN (2026-12-05):** its Windows tasks are stopped (the
collector too) and the big Hyperliquid and analyzer stores are deleted; the
repository, the reusable market data and the recordings are kept (decisions
2026-12-05, "THE PROJECT SHUT DOWN").

**THE RESEARCH ENDED on 2026-12-04, by the owner's ruling** (decisions
2026-12-04, "THE RESEARCH ENDS HERE"). No further work is planned. To come
back, read that entry first: it holds the come-back note (the rules for
re-checking TREASURY-EOM and TREND-D-LONG on new months) and what still
runs.

**The research turned to the owner's own directional trading at a prop
firm (Finotive):**
- The compression breakout's frozen test, COMP-H: DROP.
- TREND-D, the daily 20-day breakout: on 17 coins, TREND-H says TOO FEW TO
  TELL (+0.17 R). On 43 currencies, metals and indices 1980–2011, SCREEN-5
  says **FAIL** (+0.016 R, 2026-12-04).
- **IDX-TOM, the turn of the month on 5 stock indices,** passed SCREEN-6 on
  1980–2011 (+0.121 R, t 3.48). **Its frozen test, TOM-H, said DROP on
  2012–2025** (TOMS's clean excess −0.035 R, n 840; the Final review
  stands; 2026-12-04). **Closed.**
- **TREASURY-EOM,** the same month-end cash cycle in US 10-year Treasuries,
  **passed its screen on unseen years 2019–2026** (CAUSE-TEST: +16.5 bps a
  month after cost, t 2.25; independent of TOM). It is not on Finotive
  (BOND-VENUES lists the venues).
- Failed screens: SCREEN-7 (REBAL-ME, FOMC-WK), SCREEN-8 (FX-SESSION) and
  SCREEN-9 (the crypto flows; that register is closed at 2 tried).

The plan is the plan page (docs/claude-master-plan.md); what exists is
architecture.

The supervisor is one long-lived chat whose state and method live in its own
folder outside the repo, `E:\coding\Claude\supervisor\polymarket-follow\`
(HANDOVER, WORKFLOW, LESSONS). **This host is UTC+1 (UTC+2 from
2027-03-28):** write every stamp in UTC with Z, read from `date -u`.

## Where things stand

- **The collector is live** (architecture, "The collector").
- **The paper experiment** (architecture, "The paper experiment"):
  - frozen, `apps/poller/experiment/FROZEN.sha256`, 61 files,
    `d04d3cd8…f31c`;
  - its daily task runs at 04:00Z;
  - looks on 2026-12-19, 2027-02-06 and 2027-05-08.
- **MARKET-1** (architecture, "MARKET-1"): `dist/market1.js`.
  - frozen, `market1/FROZEN.sha256`, 64 files, `b9e17505…2f1d`;
  - its daily task runs at 10:30Z;
  - judged at the same three looks.
- **WAVE-H** (decisions 2026-11-17): the one look NOT SETTLED. FRESH
  (161.27 GB) is in `F:\polymarket-follow-research\FRESH\store\`.
- **The polishing's exam:** look 1 WITHHELD, recorded as unresolved
  (2026-11-25).
- **COPY-H** (architecture, "COPY-H"): look 1 on E: DROP. −39.1 ± 5.1 bps
  a copy over 1,748,569 copies, and the Final review stands. **Closed NO**
  (2026-12-02); S's and FRESH-2's months stay unopened.
- **After COPY-H** (decisions 2026-12-01/02):
  - new coins closed; CARRY-H shelved;
  - EDGE-RESEARCH ranked directional ideas;
  - SCREEN-1 and SCREEN-2 left the compression breakout's D.
- **COMP-H** (architecture, "COMP-H"): D's frozen test, tag
  `comph-freeze-1`. **DROP** (m −0.022 ± 0.038 R), and the Final review
  stands.
- **TREND-D on crypto** (decisions 2026-12-02/03):
  - SCREEN-3: +0.29 R, but FAIL against a null that carried hindsight.
  - **TREND-H** (`apps/poller/trendh/`, tag `trendh-freeze-1`): TOO FEW TO
    TELL, +0.168 ± 0.074 R over 1,969 trades. The Final review stands.
  - SCREEN-4: F3, a cap of 5 open positions, is the best filter.
  - TREND-N, on 13 new coins, was not run: the coins share months, so it
    could not answer.
- **Other markets** (decisions 2026-12-03/04):
  - MKT-DATA found Dukascopy's free daily candles; the owner approved them.
  - The 1,478 yearly files of 44 instruments are downloading into
    `F:\polymarket-follow-research\DUKASCOPY\day\`. The source is flaky, so
    the download retries by itself.
  - The 818 explore files (before 2012) are complete and checked
    (`verify\DUKASCOPY\check-explore.out` in the supervisor's folder).
  - The decide years 2012-01 → 2026-12 stay unopened.
  - **SCREEN-5** (`docs/reviews/screen-5-2026-12-04.md`):
    - TREND-D on 43 instruments (USDHKD out), with a cleaning rule fixed
      first;
    - **FAIL:** 9,881 trades, +0.016 R at 5 bps, t 0.65, against the fixed
      +0.10. It faded from +0.22 R in the 1980s to −0.07 in 2010–11;
    - the supervisor recomputed it equal;
    - **TREND-D is closed on these markets.**
  - **SCREEN-6** (`docs/reviews/screen-6-2026-12-04.md`; decisions
    2026-12-04):
    - **IDX-TOM PASSES:** the turn of the month on the 5 indices, +0.121 R
      over 1,504 trades, t 3.48, +0.107 over its null; every index and
      decade positive;
    - the supervisor re-simulated it from the raw files, equal row by row;
    - TREND-50, TREND-100 and IDX-DIP fail; the trend family fades by
      decade.
  - **TOM-H, its frozen test** (architecture, "TOM-H"): re-planned with
    FABLE-AUDIT's corrections (TOM-H-PLAN-2), red-teamed, built with an
    independent checker, frozen (`tomh-freeze-1`) and run: **look 1 DROP**
    on 2012–2025 (`docs/reviews/tom-h-look1-2026-12-04.md`; the Final
    review stands). Closed.
  - **SCREEN-7 found no partner** (`docs/reviews/screen-7-2026-12-04.md`):
    - REBAL-ME +0.023 R, too weak;
    - FOMC-WK +0.094, its gain sitting on TOM's days;
    - FOMC-DAY beside, fading.

    The Fed's calendar (FED-CAL) is in `F:\polymarket-follow-research\FED\`,
    and 7 more Finotive indices are downloaded (2013+; they sat beside
    TOM-H's look and decided nothing).
  - **SCREEN-8 fails** (`docs/reviews/screen-8-2026-12-04.md`):
    - FX-SESSION (INTRADAY-IDEAS), the euro and pound's session hand-off
      on Dukascopy hourly bars 2003-05 → 2011;
    - real before costs (about +2 bps a trade; excess over other hours
      t 4.1), but +0.004 R after 1.5 bps, t 0.98 against 2.0, flat in
      2008–11;
    - independent of TOM (r −0.05) but too weak to be its partner.

    The Dukascopy explore register stands at 8 lines tried; IDX-LASTHOUR
    is held.
- **Crypto flows** (`docs/reviews/crypto-flow-ideas-2026-12-04.md`,
  `docs/reviews/screen-9-2026-12-04.md`):
  - EXPIRY-REV −0.047 R and FUND-SQUEEZE −0.021 R: both FAIL;
  - each moved about 12 bps against a 40–50 bps bar on hourly holds;
  - the crypto register is closed at 2 tried; Binance's funding files are
    kept in `F:\polymarket-follow-research\BINANCE\funding\`.
- **The owner's MT5 costs** (decisions 2026-12-02/03):
  - BTC and ETH: 0.03% a deal;
  - EURUSD and XAUUSD: under 0.5 bps a round trip;
  - US100 and US500: no commission;
  - no swap (a paid nightly fee).
- **The operating budget is 250 weighted tokens a minute**, all callers
  together, never more than 30 in a burst (decisions 2026-11-07).
- **GitHub:** `eastbeastSRB/polymarket-follow`, private; the owner pushes,
  tags too.

## Next up — IN ORDER

1. **Nothing is planned:** the research ended (the owner, 2026-12-04).
   - To come back: decisions 2026-12-04, "THE RESEARCH ENDS HERE" (the
     come-back note), then the benches in
     `F:\polymarket-follow-research\BENCH-COPIES\2026-12-04\`.
   - The owner stops the paper experiment and MARKET-1 (Task Scheduler);
     the collector is the owner's call. The 2026-12-19 looks are not
     planned.
2. **The download** of the currency and metal decide years resumes itself
   while the supervisor's session lives; it is resumable, and any files
   still missing can be fetched later.
3. **The looks of 2026-12-19:** not planned (above).
4. **The forward journal** of the owner's own calls is liked, but "not
   now".
5. **Clearing F:** what COPY-H no longer needs, from an exact list on the
   owner's yes.
6. **The paper experiment's refused market-days** (FABLE-REVIEW H1): a fix
   by R0's route, only on the owner's yes, before 2026-12-19.
7. **The daily runs:** the supervisor checks each program's log, budget and
   page. No paper command by hand while a MARKET-1 run is live.
8. **D1, D2, the small collector follow-ups and the v1 plan,** as on the
   plan page.

## Last session (2026-12-02 → 12-04, the supervisor)

- **COMP-H:** DROP.
- **TREND-D:** SCREEN-3, then TREND-H (TOO FEW TO TELL), SCREEN-4 (F3) and
  TREND-N (not run).
- **Other markets:**
  - MKT-DATA, then Dukascopy approved;
  - the download made robust (rotating addresses, patient retries);
  - the explore files checked;
  - **SCREEN-5: TREND-D FAILS**;
  - **SCREEN-6: IDX-TOM PASSES**, the other three fail; TOM-H held by its gate; FLOW-IDEAS, FED-CAL and SCREEN-7: no partner;
  - INTRADAY-IDEAS and SCREEN-8: FX-SESSION fails;
  - CRYPTO-FLOW-IDEAS and SCREEN-9: both crypto flow lines fail.
  - FABLE-AUDIT and FABLE-HORIZON (Fable 5.2), SYSTEM-MATH, FOMC-DAY-READ,
    IDEA-HUNT, CAUSE-TEST (**TREASURY-EOM passes on 2019–2026**) and
    BOND-VENUES;
  - TOM-H-PLAN-2 and TOM-H-REDTEAM, then **TOM-H built, frozen and run:
    look 1 DROP**, the checker equal, the Final review standing.

Recorded in:
- decisions 2026-12-02/03/04 and docs/reviews;
- architecture, "COMP-H", "TREND-H" and "TOM-H";
- external-apis (Binance, Dukascopy, FRED and Ken French);
- code-rules (two Node gotchas).
