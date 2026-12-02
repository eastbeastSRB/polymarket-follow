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
2026-12-02).** The plan is the plan page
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
- **The operating budget is 250 weighted tokens a minute, all callers
  together, never more than 30 in a burst** (decisions 2026-11-07). The
  research programs read only local files.
- GitHub: `eastbeastSRB/polymarket-follow`, private; the owner pushes (the
  tags too).

## Next up — IN ORDER

1. **The looks of 2026-12-19:** the paper experiment's and MARKET-1's first
   look. Their daily runs continue as frozen; COPY-H decides nothing for
   them.
2. **The stop rule binds from now** (COPY-H closed without step 2): no new
   research is built unless a frozen test has said a clear yes. After the
   looks of 2026-12-19 the owner rules on it, on the next ideas, and on the
   project. The ideas are in the plan page's backlog, "After COPY-H: the
   next ideas"; their ranking is `docs/reviews/next-ideas-2026-12-01.md`.
3. **The hedged funding carry ("get paid to wait")** (decisions
   2026-12-02, the counting step's result): a frozen test on 2023–25 would
   answer clearly 88–99% of the time. New coins are closed. Planning the
   carry test is the owner's call, since the stop rule binds.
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

## Last session (2026-11-25 → 11-30, the supervisor)

COPY-H was built, rehearsed and brought to its freeze.

- **E's store:** built twice; the twin's silent fault caught and its part
  recomputed; the integrity passed.
- **The rehearsal** passed in 56 runs (one 0xC0000005 rerun).
- **The values** were set from the rehearsal; the one capture above the
  label cap was labelled once with the cap lifted ("algorithm", not P1).
- **The breaks:** 271 run, 40 survivors read, no bug; the gaps got tests
  (`83b749c`).
- **Memory:** a full-size measurement found RESULT and REMOVAL short of
  the owner's margin; both were fixed with byte-identical outputs and
  re-checked by fresh reviewers (COPYH-ENGINE-12-CHECK, COPYH-CHECK-2).

Recorded: decisions 2026-11-28 and 2026-11-30; the plan page; code-rules.
