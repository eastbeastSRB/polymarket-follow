# Current task

polymarket-follow: a watch-only tracker of Polymarket Perps traders
(CLAUDE.md). Founded 2026-11-06. **The collector (C1) records around the
clock. Two forward paper tests are frozen and run daily: the paper
experiment (2026-11-12, tag `paper-freeze-1`) and MARKET-1 (2026-11-13,
tag `market1-freeze-1`; 10:30Z). WAVE-H's one look said NOT SETTLED
(2026-11-17). The polishing's exam is frozen (tag `polish-freeze-1`); its
look 1 on FRESH was WITHHELD (2026-11-25), and look 2 is not built. COPY-H,
copying the traders a frozen filter picks on Hyperliquid's history (frozen
2026-11-30, tag `copyh-freeze-1`), gave look 1 on E: DROP (2026-12-02), its
Final review says the verdict stands, and it is closed: NO (the owner,
2026-12-02). The research then turned to the owner's own directional
trading at a prop firm. Two cheap screens on E passed one line, D, the
owner's compression breakout. Its frozen test, COMP-H (tag
`comph-freeze-1`), ran once on 1,469 unopened trades from 2017–26: DROP
(2026-12-02), and its Final review says the verdict stands.** The plan is
the plan page
(docs/claude-master-plan.md); what exists is architecture.

The supervisor is one long-lived chat whose state and method live in its own
folder outside the repo, `E:\coding\Claude\supervisor\polymarket-follow\`
(HANDOVER, WORKFLOW, LESSONS). **This host is UTC+1 (UTC+2 from
2027-03-28):** write every stamp in UTC with Z, read from `date -u`.

## Where things stand

- **The collector is live** (architecture, "The collector").
- **The paper experiment** (architecture, "The paper experiment"): frozen,
  `apps/poller/experiment/FROZEN.sha256`, 61 files, `d04d3cd8…f31c`; its
  daily task at 04:00Z; looks 2026-12-19, 2027-02-06, 2027-05-08.
- **MARKET-1** (architecture, "MARKET-1"): `dist/market1.js`; frozen,
  `market1/FROZEN.sha256`, 64 files, `b9e17505…2f1d`; its daily task at
  10:30Z; judged at the same three looks.
- **WAVE-H** (decisions 2026-11-17): frozen, 74 files; the one look NOT
  SETTLED. **FRESH** (2026-05-29 → 2026-11-15, 4,614 files, 161.27 GB) is
  in `F:\polymarket-follow-research\FRESH\store\`, its list
  `apps/poller/polish/fresh.sha256`.
- **The polishing's exam** (architecture, "The exam"): frozen, 125 files,
  `bd3ac6d3…f0fa`; look 1 WITHHELD (11.6% of 3,078 positions not priced
  cleanly; the 3,000 priced +4.5 ± 91.7 bps); recorded as unresolved at
  look 1 (the owner, 2026-11-25).
- **COPY-H** (architecture, "COPY-H"; `apps/poller/copyh/rules.md`;
  `dist/copyh.js`):
  - **the question:** does copying the traders MAIN's frozen filter picks
    pay a follower, after the delay, costs and a matched null? Three
    stages: E (2025-06-30 → 2026-05-29), S (to 2026-11-16), FRESH-2
    (2026-11-16 → 2027-05-17, sealed);
  - **E's store** is built twice and equal, its integrity passed
    (2026-11-28; a silent memory fault in the twin was caught and the twin
    alone rebuilt); its store closure `31faeb25…3a27`;
  - **the rehearsal on E passed** (2026-11-28, `c291032`:
    `copyh/rehearsal.json`, `copyh/calibration.json`);
  - **the values are set** (`2e6d9fb`): the settlement mark 60 minutes,
    the worker heap 20 GB, the caps 13,000,000 and 8,500,000;
  - **every phase fits** in memory at S's and FRESH-2's real size with the
    owner's 2× margin (COPYH-CAPACITY), after two memory fixes that leave
    every output byte-identical: RESULT's prints (`b679e62`) and REMOVAL's
    keys (`7968993`); `COPYH_HEAP_GB` can raise a later step's heap to 28
    GB (`1409e1a`);
  - **frozen:** `copyh/FROZEN.sha256`, 128 files, `68e8cd9d…a313`, commit
    `b7f4617`, tag `copyh-freeze-1`;
  - **look 1 on E: DROP** (step 1 2026-11-30 17:00Z → 2026-12-02 07:22Z;
    decisions 2026-12-02; `docs/reviews/copyh-look1-2026-12-02.md`):
    - MAIN: 1,748,569 copies of 120,027 traders;
    - −39.1 ± 5.1 bps a copy on the money, −11.8 ± 2.7 on the edge over
      the market;
    - at no delay too, and on every line beside it;
    - the Final review with independent code: the verdict stands;
    - look 1's files are in `F:\polymarket-follow-research\COPY-H\look1\`
      (`result.json` `c0dbe60d…df3a`);
  - **closed NO** (the owner, 2026-12-02; decisions 2026-12-02):
    - the rounds, step 2 and FRESH-2 are not run, as no group of E's copies
      beat the market (30 groups, by every covariate a try may name);
    - S's and FRESH-2's months stay unopened.
- **After COPY-H** (decisions 2026-12-01/02):
  - new coins are closed;
  - the hedged carry, CARRY-H, is shelved (its plan and review are kept);
  - EDGE-RESEARCH ranked directional ideas for a hand trader.
  - **SCREEN-1:** SWEEP and FLUSH fail; COMPRESSION's D passes narrowly
    (+0.12 R, 178 trades).
  - **SCREEN-2:** none of the owner's guide rules improves D; the whole
    checklists almost never fire.
- **COMP-H** (architecture, "COMP-H"; `apps/poller/comph/rules.md`):
  - D's frozen test, on Binance 2017-11 → 2023-05, Hyperliquid's EARLY
    → 2025-05 and S → 2026-09;
  - frozen at `ec3420e`, with an independent checker;
  - **the one run gave DROP:** m −0.022 ± 0.038 R, 2020 onward −0.071;
  - **the Final review: stands** (`docs/reviews/comp-h-run-2026-12-02.md`,
    `comp-h-final-review-2026-12-02.md`).
  - Binance's 140 kline zips are kept read-only in
    `F:\polymarket-follow-research\BINANCE\`.
- **TREND-D, the daily 20-day breakout on 17 coins** (decisions
  2026-12-02/03):
  - **SCREEN-3** (Binance 2017–19): +0.29 R a trade, but FAIL against a
    null that carried hindsight.
  - **TREND-H** (`apps/poller/trendh/`, frozen at `d18d1a6`, tag
    `trendh-freeze-1`), on 2020-01 → 2026-10:
    - look 1 CONTINUE;
    - **look 2 TOO FEW TO TELL:** +0.168 ± 0.074 R over 1,969 trades
      (long +0.31, short −0.02; an 80 R drawdown);
    - the Final review: stands.
  - The hourly klines of the 17 coins are read-only in `...\BINANCE\h1\`.
- **The operating budget is 250 weighted tokens a minute, all callers
  together, never more than 30 in a burst** (decisions 2026-11-07). The
  research programs read only local files.
- GitHub: `eastbeastSRB/polymarket-follow`, private; the owner pushes (the
  tags too).

## Next up — IN ORDER

1. **The looks of 2026-12-19:** the paper experiment's and MARKET-1's first
   look. Their daily runs continue as frozen; COPY-H decides nothing for
   them.
2. **The owner's next direction**, after COMP-H's DROP. The stop rule is
   retired (the owner, 2026-12-02), and cheap screens come first (memory:
   owner-cheap-screens-first). The open ideas:
   - EDGE-RESEARCH's ranking (`docs/reviews/edge-research-2026-12-02.md`):
     TREND-D can now use the Binance years for a later test;
   - the forward journal of the owner's own calls, liked but "not now".
3. **CARRY-H is shelved** (decisions 2026-12-02); its plan and review are
   kept as evidence.
4. **Clearing F:** what COPY-H no longer needs goes now, from an exact
   list on the owner's yes. The rest goes when the owner rules that no
   more Hyperliquid work follows (the owner, 2026-12-02).
5. **The paper experiment's refused market-days** (FABLE-REVIEW H1):
   count the copies the two stock-split days touch, and prepare a fix by
   R0's route. Applied only on the owner's yes, before the look of
   2026-12-19.
6. **The daily runs:** the supervisor checks each program's log, budget and
   page; no running number is read as evidence before a look. No paper
   command by hand while a MARKET-1 run is live (rules.md M2).
7. **D1** (the classifier v2's blind test) and **D2** (R8's B2
   confirmation), each with its own share of the remaining 80 a minute.
8. **Small collector follow-ups, when convenient:** drop the boards'
   `consistent` flag; a coverage mark for books that arrive late; the
   backup task's trigger from UTC; the page's fee-category alarm.
9. **The v1 plan** (the plan page), when a test finds something a follower
   can use.

## Last session (2026-11-30 → 12-02, the supervisor)

COPY-H's look 1 gave DROP and it was closed. The research turned to the
owner's own trading.

- **Ideas:** NEXT-IDEAS, NEXT-COUNT and CARRY-H's plan and review (the
  carry shelved), then EDGE-RESEARCH.
- **Screens:** SCREEN-1 and SCREEN-2, the second from the owner's own
  guides.
- **Binance's data:** the 2017-08 → 2023-05 klines approved, fetched and
  checked.
- **COMP-H:** planned, built with an independent checker, frozen and run
  once: DROP, which the Final review says stands.

Recorded: decisions 2026-12-01/02; docs/reviews; architecture, "COMP-H";
external-apis, "Binance's public data files".
