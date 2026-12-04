# External APIs — what we have VERIFIED

Each fact is dated and sourced: a live call, the provider's spec, or its
documentation. Read the section before calling an API; append what you learn;
never trust an undated claim about someone else's API. A fact that changes is
corrected in place with the new date, and its old form goes to decisions only
if a choice rested on it.

## Polymarket Perps — the public API (verified 2026-11-06; R1-API)

**Sources:** the OpenAPI spec (`docs.polymarket.com/api-spec/perps-openapi.json`,
383,007 bytes, byte-identical on 2026-11-06 22:16Z to the copy saved the same
day; it LAGS the live API and the changelog: `/v2/info/pnl`, `/v1/info/pnl`,
`/v1/info/equity`, `/v1/info/markets` and `/v1/info/stock-splits` answer live
but are not in it), the WebSocket spec (`asyncapi-perps.json`, 407,525 bytes,
identical), the changelog (`docs.polymarket.com/changelog/perps.md`, read
2026-11-06), the docs pages (downloaded 22:16Z on) and live calls from
2026-11-06 22:19Z to 2026-11-07 00:07Z. Evidence (scripts, outputs, raw replies, the docs as downloaded): the
supervisor folder's `workers/R1-API/`; the report is
`docs/reviews/r1-perps-api-2026-11-07.md`.
Earlier probe: `verify/SEED-PERPS-1106/` (13:59Z, 14:35Z).

### Access, terms, geography

- **Hosts:** HTTP `https://api.perpetuals.polymarket.com` (CloudFront + istio
  envoy; the `x-pmp-pod` header names the pod); WebSocket
  `wss://ws.perpetuals.polymarket.com/v1/ws`. Everything below is keyless GET
  under `/v1/info/` or `/v2/info/`; the public WebSocket channels need no
  authentication. Account, trade and blp routes are never called (Iron Rule 1).
  `POST /v1/info/position-snapshots` is a public read by POST — not called.
- **Terms** (polymarket.com/tos, effective 2026-08-11, read 2026-11-06): 4.2
  bans "robots, crawlers or similar data gathering and extraction tools to
  scrape or otherwise remove data from the Site, any other Interface, or
  Features"; the terms set no separate API rules and say Limits may be imposed;
  data may not be resold to professional capital-markets entities. Whether the
  public API counts as an "Interface" is not stated.
- **Geography:** order placement is barred in the US, Canada, Cuba, Iran, North
  Korea, Syria, Crimea, Donetsk, Luhansk; "read-only market data is not subject
  to these restrictions" (docs, Geographic Restrictions page, 2026-11-06).
- **Which User-Agents the API has seen from this IP** (PAPER-PLAN-REVIEW §9,
  2026-11-12): the collector's REST calls and WebSocket handshakes carried
  `polymarket-follow` from its start (2026-11-10) to its next deploy, then
  `data-collector/1.0` (the code since PAPER-BUILD's part 1, 2026-11-12);
  PAPER-PLAN's probe sent `polymarket-follow-research` (ten fills calls,
  2026-11-12 11:09–11:10Z); the paper experiment sends `data-reader/1.0`.
  The research workers' earlier probes are not listed here.
- **The web app calls the same host:** polymarket.com's JavaScript bundles
  contain `api.perpetuals.polymarket.com/v1` and `ws.perpetuals.polymarket.com`
  (2026-11-06), so a browser open on polymarket.com/perps from this IP most
  likely spends the same bucket. Whether polymarket-lab's prediction-market
  hosts share it is not stated anywhere; no sign of sharing was seen.

### Rate limit — measured

- **Published:** 1,000 weighted tokens a minute per IP; over it HTTP 429
  `{"status":"err","error":"ip_rate_limited"}` with `retry-after: 1`
  (spec, docs). Weights per the spec: ping, time, registered, competitions 1;
  exchange, assets, instruments, tickers, statistics, bbo, index, fees,
  limit-tiers 2; klines, mark-history, portfolio, leaderboard 5; trades, funding,
  fills, position-fills, exchange-stats 10; book 2 / 5 / 10 / 20 at depth 10 /
  100 / 500 / 1000. `/v1/info/markets` weighs 2 (changelog 2026-11-05; the
  route is not in the spec). Cached reads cost 1 (fills, position-fills,
  mark-history 2 s; leaderboard 5 s; exchange-stats 5 min). Unpublished:
  `/v1/info/pnl`, `/v2/info/pnl`, `/v1/info/equity` (a fit of the 2026-11-06
  429s puts pnl at ~13-15; report Q2).
- **It is a token bucket with a burst, not a 60-second sum.** 2026-11-06
  22:52:40Z, after 132 s idle, fills reads for distinct addresses at 2 a second:
  52 answered, the 53rd (26.0 s in) got the 429; with the published weight 10
  that fits a bucket of ~90-100 tokens refilling ~16.5 a second (~1,000 a
  minute). A first, accidental 429 at 22:21:38Z came after 16 requests in 5.4 s
  (~145 tokens) while the 60-second sum was only 165. After a 120 s pause the first
  read answered 200. Steady load 22:40:30–22:50:29Z, 50 accounts once a minute,
  one read every 1.2 s (500 tokens a minute): 500 of 500 answered 200, latency
  median 306 ms.
- Replies carry no rate-limit header. The 429 reply carries `retry-after: 1`;
  the repeat of the same fills read inside ~2 s is byte-identical (cached, shared
  across pods); the portfolio is never cached.
- **WebSocket:** 50 connections per IP, 100 subscriptions per connection, 1,000
  inbound messages a minute per IP (docs 2026-11-06).

### Leaderboard — `GET /v1/info/leaderboard`

- Params: `window` day | week | month | all (default day); `sort_by` pnl |
  notional | account_value | roi (default pnl); `limit` 1–100 (default 25; 0 and
  101 → 400 "limit must be between 1 and 100"); `offset` ≥ 0; `address`.
  **`offset + limit` must not exceed 1000** (else 400 "offset + limit must not
  exceed 1000"): offset 900 limit 100 answers ranks 901–1000; offset 1000
  answers 400. Always sorted best first, so only the top 1,000 per
  window and sort can be listed. 2026-11-06 22:20Z.
- **The `address` row gives any account's rank beyond 1,000:** ranks 34,812 and
  34,915 of 34,940 were returned; the row also carries `instruments_traded` and
  `top_instrument_ids` (three most traded by volume). An address with no activity
  → 200, zeros, no `rank`. Lower- and mixed-case addresses both work; `account`
  is returned checksum-cased. A malformed address → 400 "invalid address".
- Row types: rank, instruments_traded numbers; account, pnl, notional,
  account_value, roi strings (decimals up to ~28 digits); `top_instrument_ids`
  array. Page: window, sort_by, timestamp (ms), total, entries.
- **`pnl`** = realized PnL − fees + funding, unrealized excluded; it equals the
  sum of `/v1/info/pnl` buckets over the window exactly (checked to 4 decimals
  on four accounts, 2026-11-06 23:0xZ). **Windows are UTC calendar:** day from
  00:00Z, week from Monday 00:00Z, month from the 1st, `all` from launch
  (verified by those sums; the day board reset at 2026-11-07 00:00Z: total
  6,739 at 23:58:59Z → 6,191 at 00:01:01Z, top pnl $198,077 → $108).
- `roi` = pnl / max(100, starting equity + peak net deposits), a decimal
  fraction; the ROI sort has no minimum equity: emptied accounts (account_value
  ~1e-7) and $100-class accounts top it (2026-11-06). `roi` is a 6-decimal
  string, so `pnl ÷ roi` recovers that base to about 0.05% when |roi| ≥ 0.001
  (R7-PAGES, three day-board rows 2026-11-09 20:21Z; the supervisor, 12 stored
  all-time rows).
- **No name or username in an API row** (R7-PAGES, 2026-11-09): the web
  leaderboard (polymarket.com/perps/leaderboard) shows a "User" column with
  usernames linking to profile pages; the API gives only the address.
- **Freshness:** each (window, sort) is a snapshot with its own `timestamp`;
  at read time day, week and month were 0–60 s old (median 29–36 s), `all`
  6–281 s (median 143 s). Several pods serve different snapshots: `timestamp`
  can go back between reads (−67 s seen), and the address row can flap between
  values 6–59 s old. 169 reads 22:21Z–00:07Z, 2026-11-06/07.
- **A board read as ten pages is not one snapshot:** day:pnl read page by page
  6.75 s apart had its pages' stamps spread over 76 s and out of read order
  (ages at read 0.3–51 s), so no pacing makes it one; leaderboard replies came
  uncached (no CloudFront `age`). COLLECTOR-BUILD, 2026-11-10 21:54Z.

### Fills — `GET /v1/info/fills?address=`

- Keyless; **only for registered accounts**: an unregistered address → 400
  `{"status":"err","error":"account not found"}` (same for portfolio,
  position-fills, pnl); `GET /v1/info/registered?address=` → `{"registered":bool}`.
  Address is case-insensitive (identical reply). Missing/invalid address → 400.
- Params: `start_timestamp`, `end_timestamp` (**start inclusive, end exclusive**),
  `instrument_id`, `cursor`, `sort` desc (default) | asc. 100 rows a page
  (a `limit` param is ignored). Default window: 30 days before the request.
  `start_timestamp` far in the past clamps to the account's first fill (the
  all-time #1's first fill is 2026-06-22T16:30:38Z).
- **`instrument_id` + a long window → HTTP 413 `{"status":"err","error":"payload_too_large"}`**
  (reproduced with start=0).
- Paging: reply `{data, more, cursor}`; the cursor is base64 JSON
  `{"ts":<ns>,"id":<trade_id>}`; walking 5 newest-first pages (500 rows) gave 0
  duplicates and the same rows as an oldest-first re-read; the legacy cursor (a
  trade id) works unfiltered and gives the identical page.
- Row fields as received: trade_id, order_id (JSON integers, up to 16 digits),
  instrument_id, timestamp (integers; ms); side `long` | `short`; price,
  quantity, fee, builder_fee, total_fee, previous_size, previous_entry_price,
  pnl (strings, pnl up to 28 digits); fee_asset `pUSD`; taker, liquidation, adl,
  settlement (booleans); hash (always `"0x"` in 4,063 fills). `builder` and
  `liquidation_details` are optional; neither appeared in 4,063 fills.
- **Meaning (measured, 2026-11-06):** `pnl` is the GROSS realized PnL of the
  fill, `(price − previous_entry_price) × quantity × direction` on a reduce
  (checked on 31 reduces, error ≤ 1e-6), 0 on opens and adds; fees are separate
  (`total_fee = fee + builder_fee`; a negative `fee` is a maker rebate — 838 of
  4,063). **`previous_size` (signed) and `previous_entry_price` are the state
  BEFORE THE WHOLE ORDER EVENT:** all fills of one order in one matching event
  share them; the size after the event is `previous_size + Σ signed quantity` of
  those fills (grouping key: same `order_id` and same `previous_size`).
  `taker` true = the aggressing side; liquidation fills seen were taker reduces.
  Within one millisecond the order of rows is by random id, not by execution.
- **A fill's `trade_id` is the tape's trade id:** 38 of 38 fills (maker and
  taker, several accounts) found on `/v1/info/trades` with the same trade_id,
  timestamp, price and quantity; the tape `side` is the TAKER's side (a maker
  fill shows the opposite side). Both accounts of a trade share the trade_id.
- **IDs are random 53-bit integers**, not time-ordered, not growing: 4,063
  [2026-11-12, FIND-REVIEW-6: liquidation fills can carry trade ids above
  2^53−1 — 3,403 fills of one account, dropped by the id check.]
  trade_ids and order_ids spread evenly over 0…2^53−1 (max 99.98% of
  9,007,199,254,740,991; none above), correlation with time −0.02. All fit a
  JavaScript number (spec `x-js-safe-integer`); they collide only at scale
  (collision odds: report Q6; corrected 2026-11-07).
  [2026-11-12, PAPER-BUILD: one account's 3,403 liquidation fills of
  2026-05-07/08 (`0x7af67514…9ec4`) read again with `JSON.parse`'s reviver
  (`context.source`, Node 24.13) carry trade and order ids up to 20 digits,
  e.g. 783588700839428444; R2-STYLE's stored capture holds them rounded
  through a double (783588700839428500: 14 of 3,403 exact), every other field
  equal. A reader that needs them exact parses the reply's text.]
- **Re-reading the past gives the same rows** (PAPER-BUILD, 2026-11-12
  13:31–14:14Z, 777 calls, 5,060 tokens, all HTTP 200, through a client held
  to 120 a minute and 15 in 5 s): the fills of 20 accounts over
  [2026-10-31, the cut) equal R2-STYLE's capture of 2026-11-07 row for row;
  `mark-history` 1m, `klines` 1m and `funding` of 2026-11-05 and 11-06 for 90
  markets equal RESEARCH-KIT's panel (pulled 2026-11-10/11) row for row —
  the settlement of 2026-11-05 20:00Z stamped 46 s late included.
  `mark-history` asked with the day's end returns the day's 1,440 buckets in
  two pages (1,000 a page, `more`); `klines` asked with the day's end − 1 ms
  one or two; `funding` asked for the day's stamps one page of 24, newest
  first.
- **Lag:** a fill first showed on the fills read a median 3.96 s after its
  `timestamp` with a 5 s poll per account (p90 6.1 s, max 8.6 s; 92 fills, 3
  accounts, 22:29–22:39Z); minus half the poll interval the API's own lag is about
  1–1.5 s, one fill took more than 3.1 s. Server clock − ours +24 ms (median of
  10 `/v1/info/time` reads).

### Position-fills — `GET /v1/info/position-fills?address=&instrument_id=`

- `instrument_id` required (400 "missing field `instrument_id`"); fills of the
  current open cycle (starts when the position opens from flat or flips), 100 a
  page, `cursor`, `sort`; an instrument not held → 200 `{"data":[],"more":false}`.
  Cursor = base64 JSON `{ts, id, seq, end, aid, iid}` (engine sequence numbers).
  Cycles of 119 fills were seen (page 2 with the fresh cursor: 19 rows).
  **A cursor read after the position changed → HTTP 400
  `{"status":"err","error":"cursor no longer matches the current position"}`**
  (met twice, 2026-11-06 23:12Z and 23:15Z, after a new fill on that
  instrument; whether the cycle itself changed was not checked; the page read
  straight after page 1 answered 200).

### Portfolio, equity and PnL history

- **`GET /v1/info/portfolio?address=`**: `positions[]` {instrument_id, symbol,
  size (signed string), entry_price, unrealized_pnl, return_on_equity}, `equity`
  (string), `coverage`, `timestamp` (ms). **No leverage, margin mode or
  liquidation price** (leverage is returned to the owner only). Live, never
  cached: `timestamp` is the server's request time. A position change showed in
  the portfolio in the same 5 s tick as the fill or one tick earlier (12
  fill-bearing ticks), never later.
- **`GET /v1/info/pnl?address=&interval=&start_timestamp=`** (v1, public, not in
  the spec): `[[bucket_start_ms, "realized net PnL in the bucket"]]` with
  fees and funding included, epoch-aligned, omitted when nothing realized;
  intervals 1h 4h 1d 1w; 1,000 points max (`more`). **`GET /v1/info/equity`**
  (same, public): `[[sample_ms, "equity"]]`, the last sample of each bucket.
- **`GET /v2/info/pnl?address=&interval=&start_timestamp=`**: `interval` 1s 1m
  5m 15m 30m 1h 4h 6h 12h 1d 1w (`1w` is accepted; the lab's 400 was most
  likely the missing `start_timestamp`, which answers 400); `start_timestamp` required; reply `[[ts_ms, "CUMULATIVE
  total PnL"]]` = equity (unrealized included) − net capital. **It answers only
  for accounts whose capital history is known: 9 of 50 leaderboard accounts
  (all started on or after 2026-10-20); the rest answer `{"data":[],"more":false}`.**
  Equity minus this series gives the net capital: one account showed 100 →
  10,100 (+10,000 deposit, 2026-11-03 ~11:00Z) → 1,749.10 (−8,350.90 withdrawal,
  2026-11-04 ~15:00Z) — deposits and withdrawals are visible to the hour.

### Market data

- **Tape `GET /v1/info/trades?instrument_id=`**: no account field; rows
  {trade_id, instrument_id, side (taker's), price, quantity, settlement,
  timestamp, hash}; 100 a page, `start_timestamp`, `end_timestamp`, `sort`,
  `cursor` (base64 `{ts,id}`; a bad cursor → 400 "invalid cursor"); history from
  the first trade (BTC: 2026-05-29T10:36:01Z); a 100-trade page spans 50–140
  minutes on major instruments now. **Liquidations on the tape** (MARKET-FIND,
  2026-11-13, from R8-PRETEST's captured tape of 119,899 trades before
  2026-11-07): a tape row can carry `liquidation_details {mark, method}`, seen
  only with method "backstop" (19 trades, all ETH, 2026-10-07); an ordinary
  liquidation is not marked on the tape — the `liquidation` flag sits on the
  liquidated account's own fill only (0 of 634 counterparty legs flagged); 114
  flagged fills carry a one-digit order id. A tool sees a liquidation live only
  in the fills of an account it reads.
- **Klines `/v1/info/klines`**: `interval` 1s 1m 5m 15m 30m 1h 4h 6h 12h 1d 1w;
  rows `[open_time_ms, open, high, low, close, volume, trades]` (prices as
  strings); only populated candles; 1,000 a page with `more`; history from the
  first trade at every interval, 1s included. **Mark history
  `/v1/info/mark-history`**: `[bucket_ms, last_mark]`, from 2026-05-28T01:26Z,
  1,000 a page; at `interval=1s` R8's period is covered with short holes:
  10,918 windows of 1,000 s (2026-09-26 → 11-07, 80 instruments, 9,724,424
  distinct seconds) miss 770 s in 62 runs on 18 instruments, the longest 73 s
  (from 2026-10-20 15:12:22Z on several instruments; R8-PRETEST's capture, counted
  by R8-REVIEW 2026-11-09) — a reader takes the last mark at or before the
  instant and sets a staleness limit (R8: 300 s). **Funding `/v1/info/funding`**: `{funding_rate, timestamp}`, one
  per hour for every instrument, at most 100 a page, returned NEWEST FIRST.
  Without `start_timestamp` the reply held 24 rows (the last 24 hours; 22:55Z
  on 2026-11-06 and, in the supervisor's read, ~00:10Z on 2026-11-07; the spec
  does not state the default). With `start_timestamp=0` the newest 100 rows came
  back with `more` true and no cursor; paging back with `end_timestamp` was not
  tested. Positive rate = longs pay shorts (docs).
- **Now-only reads:** `/v1/info/bbo`, `/book` (depth 10 | 100 | 500 | 1000; 50 → 400),
  `/tickers`, `/statistics`, `/index`, `/fees`, `/instruments`, `/exchange`:
  server-cached 1–2 s (`cache-control: public, max-age=1..2`); a past instant
  cannot be asked. Served through CloudFront: on 2026-11-09 420 of 1,366 reads
  were cache hits (bbo and book `age` ≤ 1 s), and `/instruments` once came with
  `age: 393` — a reply can be minutes old (R3-WEEKDAY, 14:10:59Z). Again on
  2026-11-10: `/fees` 513 s and `/instruments` 388 s old (COLLECTOR-BUILD).
- **`/instruments` rows carry three keys outside the spec:** `fee_override`,
  `funding_multiplier`, `logo` (COLLECTOR-BUILD, 2026-11-10 15:16Z; kept raw).
- **Thin names' books can be stale or holey** (2026-11-09, R3-WEEKDAY):
  NCLD-USD's book stood 540 bps wide from 14:30Z to ~14:40Z; two of 22 PRL-USD
  book sides had a hole 1,454–2,491 bps beyond the half-spread for $1,000.
  SKHYNIX and SAMSUNG marks sat ~70–100 bps under their books while Korea was
  closed.
- **Market sessions** (docs `perps/learn-about-trading/market-sessions`, read
  2026-11-09 14:20Z): five states — Regular, Overnight, Weekend, Disrupted,
  Halted; "each market has its own schedule", with no hours or time zone given.
- **Instruments:** 90 enabled (41 crypto, 38 equity, 6 index, 4 commodity, 1
  pre_ipo); max leverage 3–50 by instrument; `funding_interval` "1h" everywhere;
  `price_decimals`/`quantity_decimals` give tick and lot; no session field;
  `display_symbol` can differ from `symbol` (SP500-USD shows as USA500-USD;
  R7-PAGES, 2026-11-09).
- **Tickers** (`/v1/info/tickers`): each row also carries `long_count` and
  `short_count` — the accounts with a nonzero net position on that side,
  market makers included (the changelog of 2026-10-27; DOCS-SWEEP, sums
  7,770 / 2,944 at 2026-11-09 23:41Z). `funding_rate` is the rolling implied
  hourly rate and moves within the hour; settled `/v1/info/funding` rows are
  stamped 50–95 ms after the hour (2026-11-10 00:00Z on two markets).
- **Fees** (`/v1/info/fees`): the $0 tier pays taker 0.04%, maker 0.0125% of
  notional, the top tier ($1B/30 days) taker 0.02% and maker −0.005%.
- **Exchange stats** `/v1/info/exchange-stats`: window ≤ 31 days (32 → 400).

### More routes and rules (DOCS-SWEEP, 2026-11-09 23:34Z – 2026-11-10 00:06Z)

- **The specs and the docs index were byte-identical to the 2026-11-06 copies**
  (69 paths, 75 operations); the live API is ahead of the spec. Live but not
  in the spec: `/v1/info/markets` (weight 2: per instrument mark, open,
  volume, max leverage, optional 24-point sparkline, and `totals` — volume,
  open interest, 90 markets), `stock-splits` (`{events: [], sequence}`),
  `account-tiers` (= `limit-tiers`: 4 tiers by 14-day volume, 0 / $1M /
  $541.8M / $10B), `perps-whitelist` (needs `address`). `builder-stats`,
  the ticker `symbol` filter and `corporate-actions` are in the changelog
  only — unverified.
- **`/v1/info/exchange`:** `chain_id` 137 (Polygon), the exchange contract
  `0xDCa4af75705dbB50f62437045afF9921947917d2` (an ERC-1967 proxy, about
  $81.7M pUSD on 2026-11-10 00:06Z, Polygonscan), `cancel_only` (a
  maintenance flag), `engine_version` "0.0.86". **`/v1/info/assets`:** the
  collateral pUSD `0xC011a7E12a19f7B1f670d46F03B03f3342E82DFB`, 6 decimals,
  no withdrawal fee. **`/v1/info/index?asset=`:** the index price with an
  empty `constituents` list — its sources are not visible. The supervisor
  re-read `exchange` and `markets` live (2026-11-10 00:02Z).
- **Instruments:** `max_leverage` 50 on SP500, NAS100, BTC and ETH (the docs'
  "up to 20x" does not hold for them); KIOXIA-USD (id 51) was retired and
  settled at 353.87 on 2026-09-28T00:33:01Z; equity perps can split (the
  `stock-splits` route).
- **The competition leaderboard with `include_unqualified=true` has no
  1,000 cap:** 4,738 accounts listed (offset 4,700 answers; `limit` ≤ 100,
  weight 1; the supervisor's read 2026-11-10 00:02Z); without the parameter
  only the qualified accounts (110). The competition reports 10,019
  participants; what selects the listed ones is not stated.
  `competition/account` rows add `fees`, `funding`, `locked_positions`,
  `row_state`. Competition 1 runs 2026-11-02T14:30Z → 11-16T14:30Z.
- **Exchange totals** (`exchange-stats`, [2026-11-02, 2026-11-09)): volume
  $591.1M, gross fees $170,275.93 (re-read by the supervisor).
- **Rules in the docs** (read 2026-11-09 23:36–23:48Z): maintenance margin =
  notional × 0.5 / max leverage; the backstop below 2/3 of it, then ADL;
  liquidation fills flagged on both legs since 2026-08-11, ADL since
  2026-08-10; **a TP/SL watches the mark and sends a reduce-only order — its
  fill cannot be told from any other**; mark = the median, every 200 ms, of
  C1 = the index + a 150-second EMA of (book mid − index), C2 = the median of
  the best bid, the best ask and a recent last trade, and C3 = external mark
  feeds, held within 50 bps of the index by default (the tighter of that and
  1 ÷ max leverage), each falling back to the index; the index is a weighted
  average of external feeds (Pyth, Chainlink Data Streams, Hyperliquid) — so
  two of the three candidates are local and **the mark follows a push on our
  own book with a lag** (DOCS-SWEEP Q5; corrected 2026-11-11 on RULES-REVIEW's
  finding, which read "a median of three … from Pyth, Chainlink Data Streams
  and Hyperliquid"); funding capped at 4%
  an hour; a 20 ms taker delay; delisting = close-only for ≥ 30 min, then a
  30-minute index TWAP; liquidity rewards a budget of $75,000 a day (1% of 7
  days' maker volume to qualify; recipients not public), open-interest rewards
  6% a year on gross OI (entities ≥ $5M), referrals 20% — none of them in
  board PnL.

### Competitions, registered, builder

- `/v1/info/competitions` (list), `/competition?competition_id=`,
  `/competition/leaderboard`, `/competition/account?competition_id=&address=`
  (weight 1; any address; `qualified`, `row_state` live | disqualified …,
  volume, boosted_volume, pnl split, `locked_positions`): one live competition
  (2026-11-02 14:30Z to 2026-11-16 14:30Z, 77 ranked). Its table with
  `include_unqualified=true` read whole: `total` 5,232, 5,223 rows in 53 pages
  — it grows while it is paged (COLLECTOR-BUILD, 2026-11-10 22:08Z).
  `/v1/info/builder?address=`
  is about builder accounts; no fill carried a builder fee (4,063 fills).

### WebSocket (public channels, 22:30–22:40Z)

- Subscribe `{"id":1,"req":"sub","chs":["trades::6","bbo::6"]}` → `{"id":1,"data":[{"status":"ok"},…]}`;
  frames `{ch, ts, ets, sq, data}` (`ts` server send time, `ets` newest reflected
  event, `sq` one growing sequence number per connection, not per channel);
  trades `data` is an ARRAY of {tid, iid, side, p, qty, settlement, ts, hash};
  bbo {iid, bp, bq, ap, aq}; tickers {iid, idx, mark, last, mid, oi, fr, nxf}
  pushed 10 a second. **No account field.** First frame ~250 ms after connect;
  a trade frame arrived a median 108 ms after the trade's `ts`. Ping
  `{"id":n,"req":"post","op":{"type":"ping"}}` → pong; the docs say 60 s idle
  closes the connection, but an idle connection (no subscribe, no message)
  stayed open 68 s and two 120–150 s connections ran without a drop. One
  connect took 61.8 s to open (others ~1.0 s).
- **A connection can go silent with no close and no error** (2026-11-09,
  R3-WEEKDAY): after 44 minutes of ~920 frames a second (`tickers::all` + two
  `book::<iid>`), the last frame came at 15:13:59Z and nothing followed for
  7 m 56 s while HTTP kept answering; a new connection worked. Detect "no frame
  for 15 s" and reconnect.
- **Book frames that arrive seconds late in a burst were this PC's doing, not
  the API's** (corrected 2026-11-11 17:05Z by COLLECTOR-REVIEW; COLLECTOR-BUILD
  had read the spell of 11:28:38–11:28:58Z as a stall of the connection, "while
  the trades connection kept receiving"): 14 such spells on 2026-11-11, all
  between 11:09Z and 14:38Z, the books 7–20 s late and then a burst of several
  hundred lines a second; trades frames were late in the same seconds
  (1.1–5.9 s) and one of the poller's own timers fired 2 s late; by the
  server's `ts` no second was missing. 16 busy threads on this PC for 8 s
  made the same picture (17:00:44Z: no book line for 7 s, then 561 in one
  second, trades on time): the poller's task ran below normal priority. No
  stall of a connection from the server's side has been seen. The books'
  smallest receive − `ts` in a minute stayed 99–120 ms through the day.
- Every fills-channel, orders, balances and backstop channel is private
  (authentication needed) and was not touched.

## Other venues (research, read-only)

Added 2026-11-13 by WAVE-CHECKS (`docs/reviews/wave-checks-2026-11-13.md`;
requests numbered in its progress file). Every call keyless, read-only,
User-Agent `research-check/1.0`; Iron Rule 1 as widened 2026-11-13. A fact
read from a venue's page is as that page read on the day.

### AWS public-blockchain bucket (Hyperliquid and Lighter copies)

- **Access (2026-11-13 23:29Z):** `aws-public-blockchain`, region us-east-2,
  plain HTTPS GET with no credentials: listing
  `https://aws-public-blockchain.s3.us-east-2.amazonaws.com/?list-type=2&prefix=<p>&delimiter=/&max-keys=1000`
  (XML; `IsTruncated`, then `start-after`), a file at
  `https://aws-public-blockchain.s3.us-east-2.amazonaws.com/<key>`. Both
  answered 200 without a signature; no requester-pays header. The registry
  entry lists Hyperliquid, Lighter Core and Lighter on Robinhood Chain
  (`registry.opendata.aws/aws-public-blockchain/`, read 2026-11-13).
- **Hyperliquid, `v1.1/hyperliquid/mainnet/` (listed 2026-11-13 23:29–23:35Z):**
  `node_fills_by_block/hourly/<YYYYMMDD>/<hour>.lz4` 2025-07-27 → 2026-11-13,
  475 days, none missing; `node_fills/hourly/…` 2025-05-25 → 2025-07-27;
  `node_trades/hourly/…` 2025-03-22 → 2025-05-25 and a stray 2025-06-21;
  `market_data/<YYYYMMDD>/<hour>/l2Book/<COIN>.lz4` 1,285 days 2023-04-15 →
  2026-11-12, holes on 2024-01-10, 2024-02-01, 2025-10-17 → 22,
  2025-11-18 → 25, 2026-07-08, 2026-07-12 → 17; `asset_ctxs/<YYYYMMDD>.csv.lz4`
  2023-05-20 → 2026-11-12 (1,272 files, about 10.3 GB); `explorer_blocks/`;
  `misc_events_by_block/hourly/`.
- **Sizes:** `node_fills_by_block` 2025-07-28: 24 files, 744,235,010 B, 21–31 MB
  an hour; `node_fills` 2025-07-01: 392,895,496 B, 13–15 MB an hour;
  `l2Book` 2025-07-28 12h: 201 coin files, 101,180,205 B, 0.1–0.7 MB each.
  Files carry the `.lz4` frame format (decoded by `lz4js` 0.2.0): 25,096,071 B
  of 2025-07-28 12h became 120,851,547 B.
- **The largest hours, decoded** (2026-11-26 00:17Z, the supervisor,
  `verify/NODE-INDEXOF/decoded.mjs` through the analyzer's block decoder,
  the stores' manifests for the ranking): `node_fills_by_block`
  2025-10-10 21h, the crash hour, 359,334,134 B → **2,100,288,284 B, 97.8%
  of 2^31**; 2025-10-10 22h 216,563,602 → 1,212,756,069; FRESH's two largest
  (2026-11-05 15h, 2026-10-29 20h) 257,597,794 → 1,275,999,708 and
  236,814,236 → 1,250,036,414; `node_fills` 2025-06-13 0h 120,058,345 →
  624,169,513. Ratios 4.95–5.85. Every other fill file of both stores is
  at most 198 MB compressed, so no file read so far decodes past 2^31 (a
  bound Node's `Buffer.indexOf` needs: code-rules). A larger crash hour
  could.
- **A month's listing and a file, as WAVE-H's download tool reads them**
  (2026-11-14 06:02Z, WAVE-H-FETCH's smoke test, through the tool's own
  code; evidence in the supervisor folder, `workers/WAVE-H-FETCH/smoke/`):
  - `?list-type=2&prefix=v1.1/hyperliquid/mainnet/node_fills/hourly/202506&max-keys=1000`
    (the prefix URL-encoded, no delimiter): HTTP 200,
    `Content-Type: application/xml`, no `Content-Length`. One page,
    `IsTruncated` false: 720 keys (30 days × 24), 7,259,417 to
    120,058,345 B each, 2 with a multipart ETag, LastModified 2026-11-03.
  - `GET …/node_fills/hourly/20250628/3.lz4`: HTTP 200,
    `Content-Type: binary/octet-stream`, `Content-Length` 7,259,417 (the
    listing's Size), no `Content-Encoding`, the `ETag` header quoted and
    equal to the listing's. The bytes' MD5 equals that single-part ETag.
- **The newest days and how they are uploaded** (2026-11-17 17:10:45–17:11:16Z,
  FRESH-FETCH's listing: 14 LIST requests, months 202605–202611 of
  `node_fills_by_block/hourly/` and `asset_ctxs/`, every page valid by the
  download tool's own parser; evidence in the supervisor folder,
  `workers/FRESH-FETCH/listing/`):
  - `node_fills_by_block` ran to `20261117/8.lz4`, `asset_ctxs` to
    `20261116.csv.lz4`.
  - **The fill files are uploaded once a day, at 09:19–09:29Z** (LastModified,
    2026-11-12 to 11-17). **A day D's 24 files carry three LastModified:**
    hours 0–7 on D, hours 8–21 on D+1, hours 22–23 on D+2 (alike on 11-12,
    11-13, 11-14 and 11-15). 11-16's hours 22–23 still showed D+1. So a day is
    settled only after its D+2 upload; whether that rewrite changes the bytes
    (and the ETag) is not known from one listing.
  - `asset_ctxs` is written once a day, at D+1 about 06:02Z (from 2026-11-07).
    No file for 2026-07-08.
  - Everything older was written in bulk: the fill files on 2026-11-03, the
    `asset_ctxs` files on 2026-11-02 at 22:37Z.
  - **Sizes,** 2026-05-29 02h to 2026-11-15 23h: 4,102 fill files,
    159,875,660,010 B, 11.1–257.6 MB a file, 351 with a multipart ETag; about
    26.7 GB in June 2026 and 32.3 GB in October, against 0.74 GB on
    2025-07-28. `asset_ctxs` 2026-05-29 to 11-15: 170 files, 1,378,600,797 B, none
    multipart. Most `asset_ctxs` files from 2026-09-22 on are 1.1–5.5 MB,
    against 10.0–12.0 MB on most earlier days (sizes only; the files are
    sealed and were not opened).
- **`asset_ctxs`, the early months and what a row does after a delisting**
  (NEXT-COUNT, 2026-12-02; `docs/reviews/next-count-2026-12-02.md`):
  - **2023-05-20 → 2025-05-24:** 736 day files, 4,831,924,142 B, none
    missing, none multipart; the same 12-column header as later.
    - Coverage: 545 full days; 105 days missing 1–60 minutes; 86 days
      missing more.
    - 197 coins in all, 21 present on the first day; 133 coins a day at
      the median.
    - Downloaded by `tools/waveh-fetch.cjs --early` into
      `F:\polymarket-follow-research\EARLY\store` (manifest `e2b1f213…02d4`).
  - **A delisted coin keeps one row a minute to the archive's end, frozen:**
    open interest 0, mid and impact prices 0, premium 0, mark and oracle
    unchanged. Funding holds its last value to the hour, then 0.
    - Seen on E's 23 Settlements and on 28 coins delisted before E.
    - So a delisting is the start of a tail of zero open interest, not a
      last row (found within −4 to +1 minute of each Settlement on E).
  - **The hourly funding rate:** the funding cell of the hour's last minute
    (`:59`) equals the settled rate in 64.2% of 1,684,238 coin-hours on E;
    the `:00` cell in 56.3%. Where they differ the gap is small. Episodes
    found from `:59` match the settled store's within 8 hours (559/560,
    1,413/1,422, 233/233, 917/920).
  - A listing's first row is 0 to 2 minutes before its first kept trade
    (all 30 of E's).
  - WAVE-H's store also holds the 2026-05-29 file, which runs past E's end.
- **Fill file line (`node_fills_by_block`, read 2025-07-28 12h):**
  `{local_time, block_time, block_number, events: [[user, fill], …]}`; fill
  `{coin, px, sz, side "A"|"B", time (ms), startPosition, dir, closedPnl,
  hash, oid, crossed, fee, tid, feeToken, cloid?, builder?, builderFee?,
  liquidation?}`; `liquidation` `{liquidatedUser, markPx, method}`. **Both
  legs of a liquidation match carry it:** the liquidated account's own leg
  (user = `liquidatedUser`, `crossed` true, `startPosition` non-zero and
  opposite to the side) and the counterparty's (a maker, `crossed` false),
  with one `tid` and one `hash`. Method seen in that hour: "market".
- **A `tid` is not unique across trades** (2026-11-19, EXTRACT-FIX-3):
  Hyperliquid's docs (websocket subscriptions, `WsTrade`, read 10:26Z) give
  it as a 50-bit hash of the buyer's and the seller's order ids, and
  (block_time, coin, tid) as a trade's globally unique id; their `WsFill`
  still calls `tid` a unique trade id. The archive holds two HYPE trades of
  June 2025 with `tid` 899064266001530 (`node_fills/hourly/20250618/16.lz4`
  and `20250630/1.lz4`): other users, oids, hashes and times, each trade's
  two legs sharing their time and hash (decisions 2026-11-19).
- **`asset_ctxs` rows (the 68 day files 2025-05-25 → 07-31, the 38 coins'
  rows; WAVE-H-BUILD's E6 2026-11-14, counted again by WAVE-H-FIX's third
  rehearsal 2026-11-16 07:11Z through the program's readers):** a CSV with the
  header `time,coin,funding,open_interest,prev_day_px,day_ntl_vlm,premium,
  oracle_px,mark_px,mid_px,impact_bid_px,impact_ask_px`, one row a coin a
  minute stamped at the minute's start (`YYYY-MM-DDTHH:MM:SSZ`), 2,966,816
  rows. 2,831 rows are stamped at another whole second (e.g. `…:32:20Z`), in
  stretches on 12 days; read by the minute whose end is at or after the stamp
  (WAVE-H's H10), 1,777 minutes are given by two rows (on-minute rows alone
  never share a minute). Minutes with no row for any coin: 2025-05-25 14:23
  (9 minutes), 06-28 08:18 (7), 07-19 09:53 (21), 07-27 11:53 (8); the last
  two cover a funding hour by more than 5 minutes.
- **The `l2Book` files' snapshot cadence fell through 2026** (measured
  2026-11-25 by POLISH-EXAM-REVIEW on the book files look 1's legs needed:
  all 3,119 of FRESH's, and a 264-file sample of the ten months; its
  `workers/POLISH-EXAM-REVIEW/out-summary/cadence-*.json` in the
  supervisor folder; report `docs/reviews/polish-exam-look1-2026-11-25.md`).
  "Live" means the last snapshot is at most 10 s old.

  | Period | Snapshots a file (median) | Median gap | Live share of the hour | File size (median) |
  |---|---|---|---|---|
  | 2025-05 → 2026-06-14 | about 6,500 | 0.54 s | the whole hour | 0.65–1.4 MB |
  | 2026-06-15 → 06-19 | 1,662 | 2.16 s | the whole hour | 335 KB |
  | 2026-06-23 → 11-09 | 670 | 5.39 s | the whole hour | 169 KB |
  | 2026-11-10 → 11-15 | 71 | 10.95 s | 15% | 23 KB |

  - The 90th-percentile gap in 2026-11-10 → 15 is 128.8 s.
  - The steps' exact dates are bracketed by the files read: none for
    06-20 → 22 or 08-30 → 11-06.
  - A file's size in the listing tracks its snapshot count, so a listing
    alone shows the cadence.
  - Its cause is not known. Re-measure before a test that prices from these
    books.
- **Fills and contexts, as COPY-H-PLAN measured them** (2026-11-25, outcome-free:
  each record parsed with `closedPnl`, `fee` and `builderFee` dropped; its
  scripts and outputs in the supervisor folder's `workers/COPY-H-PLAN/`; the
  plan `docs/reviews/copy-h-plan-2026-11-25.md`, section 11):
  - **`startPosition` is per fill, not per order.** 10,539 of 10,541
    multi-fill events chain fill to fill. With each fill given its chain
    head, the chain breaks are 17 in 109,724 fills in a normal hour, and 315
    in 2.96 million in the 2025-10-10 21h crash hour. Spot breaks about half
    its chains.
  - **`dir` values** include spot Buy and Sell, outcome-market operations,
    "Settlement", "Auto-Deleveraging" and the "Liquidated …" family.
    Builder dexes appear from December 2025.
  - **`asset_ctxs` covers only part of each day from about 2026-09-22/25.**
    Every coin is covered every minute until 2026-09-10; then each day's file
    covers one stretch only: 655, 501 and 197 minutes a coin on 09-25, 10-15
    and 11-14.
  - **The tape as a price source** (three hours of 2025-09):
    - MAIN's coins had a trade within the kit's staleness at 99.99% of
      instants;
    - the quoted half-spread from takers at most 2 s apart, weighted by
      MAIN's entries, was 0.78 bps.
  - **Size:** the two raw stores hold 4.46 billion records (378 GB
    compressed, 1.9 TB decoded). The top 1% of accounts hold 39–58% of an
    hour's records.
- **What the archive's files hold, measured** (EXTRACT-BUILD's checks C1–C4,
  2026-11-17 22:15–22:23Z, on WAVE-H's store held to its list; decisions
  2026-11-18, EXTRACT-BUILD's technical calls):
  - **`day_ntl_vlm` is a rolling 24-hour volume, counted once a trade:**
    both legs give twice it. On 2025-08-15, at the next midnight it equals
    the day's taker notional within 0.3% for most of the 40 coins (BNB
    +0.83%; VVV +30.4%, a thin coin). On 2025-10-10, the crash day, the
    taker notional is 0.95 to 1.96 times it (1.138 in all); the backstop's
    legs are up to 54% of a coin's takers. It is no completeness check.
  - **Every trade has exactly one taker record and one maker record in the
    same file,** by coin. Seen on every file of 2025-06-15 and 2025-07-27,
    and on 2025-10-10: 6,406,737 takers and 6,406,737 makers.
  - **The switch from `node_fills` to `node_fills_by_block` (2025-07-27
    08h) leaves a hole:** the two files are disjoint, and no record exists
    from 08:45:48.664 to 08:50:10.273 (4 min 22 s).
  - Every fill object starts with `{"coin":"`. A `node_fills_by_block`
    line can reach about 14 MB (EXTRACT-BUILD-2); 2025-08-15's longest is
    2.1 MB.
- **Lighter, `v1.1/lighter/core/mainnet/trades/date=YYYY-MM-DD/trades.parquet`
  (2025-07-01: 53,421,855 B, ZSTD Parquet, one row group, header 770,163
  rows, 43 columns, read 2026-11-13 23:32Z):** `id, created_at, updated_at,
  ask_account_id, bid_account_id, size, price, usdc_amount, ask_id, bid_id,
  l2_block_height, timestamp (ms), tx_hash, market_id, trade_type, is_maker_ask,
  fee_account_id, maker_fee, taker_fee, taker_position_size_before,
  taker_entry_quote_before, taker_initial_margin_fraction_before,
  taker_position_sign_changed, maker_position_size_before,
  maker_entry_quote_before, maker_initial_margin_fraction_before,
  maker_position_sign_changed, ask_client_id, bid_client_id, transaction_time,
  ask_account_pnl, bid_account_pnl, integrator_* (4), taker/maker_allocated_
  margin_usdc_before/_after, ask_order_version, bid_order_version,
  public_market_index`. `trade_type` values that day: "trade", "liquidation".
  Prices and sizes are scaled integers; no coin name (only `market_id`).
  Lighter's guide (read 2026-11-13) lists no trade columns and no licence.
- **Terms (read 2026-11-13):** the registry's licence link is a code licence
  (MIT-style; the sample repository's README: MIT-0), silent on the data.
  Hyperliquid's app terms (June 15, 2026 version) and Lighter's terms
  (December 29, 2025 version) govern their Interface or Services, bar
  residents of listed countries, and say nothing about research use, public
  data or bulk download; Lighter's section 5 forbids API use that damages or
  impairs the Services. Details: the review.

### Hyperliquid's public info API (`POST https://api.hyperliquid.xyz/info`)

- **Measured live, 2026-11-25 13:21–13:25Z** (the supervisor's read-only probe
  with the owner's yes: `verify/HL-PROBE/probe.mjs`, output `probe.out`, in
  the supervisor folder):
  - **The probe:** one keyless WebSocket connection to
    `wss://api.hyperliquid.xyz/ws`, plus three `info` reads (about 42 of
    1,200 weight a minute). No outcome was read.
  - **The public `trades` feed names both accounts.** 1,110 of 1,110 BTC
    and HYPE trades in 120 s carried `users: [buyer, seller]` (439
    distinct addresses). So one subscription per coin shows every account's
    trades, with no 10-user limit.
  - **Lag under a second.** Local receive time minus the venue's `time`:
    - trades: median −182 ms, p90 −11 ms, one outlier of 20.7 s;
    - one address's `userFills` (303 live fills): median −183 ms, max
      +133 ms.

    The local clock reads about 0.2–0.3 s behind the venue's (min −303
    ms), so the true delay is about 0.1–0.3 s.
  - **`meta`:** 235 main-dex coins, 56 of them marked delisted.
    `userFills` returns 2,000 fills a call; its fields include
    `startPosition`, `dir`, `closedPnl`, `fee`, `tid`, `twapId`.
- **What a follower would meet, from the official docs** (read 2026-11-25 by
  HL-FOLLOW-FACTS; each page's own date in
  `docs/reviews/hl-follow-facts-2026-11-25.md`; no API call made):
  - **Fees, perps, base tier:** taker 0.045%, maker 0.015%. A taker round
    trip is 9.0 bps, a maker one 3.0. HIP-3 coins cost more. A builder fee
    of at most 0.1% is inside the fill's `fee`. The docs give no spread.
  - **Funding:** hourly, at 1/8 of an 8-hour rate; the interest part is
    0.00125% an hour; the cap is 0.5% an hour.
  - **Watching any address, keyless:**
    - `info`: `userFills`, `userFillsByTime`, `clearinghouseState`,
      `portfolio`, `vaultDetails`;
    - WebSocket `userFills`, `userEvents`.
  - **Limits:**
    - REST: 1,200 weight a minute per IP; `userFills` weighs 20 plus an
      unstated extra per 20 rows; `clearinghouseState` weighs 2.
    - WebSocket: 10 unique users per IP, 10 connections, 1,000
      subscriptions.
    - The API reaches only an account's 10,000 most recent fills.
  - **No read lag is stated.** Arithmetic from the limits only: a follower
    would detect a fill in about 1–3 s by WebSocket and 30–50 s by polling
    fills; the owner's own step comes on top.
  - **Vaults:**
    - a leader takes 10% of profit; lock-up is 1 day (4 for HLP);
    - positions, trades and PnL history are public;
    - 3,032 vaults and $219.6M locked, as the app showed that day.
  - **Terms** (version of 15 June 2026): nothing on copying, following,
    scraping or research. Section 3.1.8 bars bots that exceed reasonable use
    or bypass rate limits.

- **Keyless; `Content-Type: application/json`** (2026-11-13 23:33Z; seven
  reads, all 200). `{"type":"meta"}` (17,743 B): `{universe, marginTables,
  collateralToken}`; 235 `universe` entries `{szDecimals, name, maxLeverage,
  marginTableId, isDelisted?, onlyIsolated?, marginMode?}`, 59 flagged
  delisted; names `kPEPE`, `kSHIB` for the 1000-fold coins; an asset's id is
  its index in the list. All 38 of MARKET-1's coins are present and not
  delisted (indices SOL 5 … USELESS 233).
- `{"type":"perpDexs"}` (22,350 B): an array whose first element is `null`
  (the main dex), then 10 builder dexes (`xyz, flx, vntl, hyna, km, abcd, cash,
  para, mkts, io`), each `{name, fullName, deployer, oracleUpdater,
  feeRecipient, assetToStreamingOiCap, subDeployers, assetToFundingMultiplier,
  assetToFundingInterestRate, assetToFundingClamp}`; builder markets are named
  `dex:COIN`.
- `{"type":"vaultDetails","vaultAddress":"0xdfc24b07…"}` (the documentation's
  HLP address; 62,779 B): HLP, `relationship {type "parent", data
  {childAddresses: 7}}`, `followers` 100 rows.
- `{"type":"userFills","user":…}`: 2,000 fills at 637–658 KB; fields as the
  file's plus `twapId` (null). Of two HLP children read, one carried no
  `liquidation` object, the other (`0x2e3d94f0…`) did, method "backstop".
- `{"type":"userFillsByTime","user":…,"startTime":ms,"endTime":ms}` answered
  for a window of 2025-07-28 (reaching back more than a year, for one
  account) and one of 2026-08-22; the reply's record equals the file's.
- `{"type":"fundingHistory","coin":"SOL","startTime":1748131200000,"endTime":1749859199999}`
  (2025-05-25T00:00Z to 1 ms before 2025-06-14T00:00Z; 2026-11-14 06:02Z,
  WAVE-H-FETCH's smoke test, `workers/WAVE-H-FETCH/smoke/`): HTTP 200,
  `Content-Type: application/json`, `Content-Length` 42,730, no
  `Content-Encoding`. Stored as received; the tool never parses a reply
  (WAVE-H and FRESH; under `--copyh` it checks every reply, below).
- **COPY-H's funding download** (`tools/waveh-fetch.cjs --copyh`,
  COPYH-FUNDING; 2026-11-25; the supervisor's check
  `verify/COPYH-FUNDING/store-check.cjs`):
  - `{"type":"meta"}` at 21:12:56Z: 17,743 B, SHA-256 `3fcc7878…b8d8`, 235
    main-dex coins in listing order, 56 `isDelisted`.
  - `fundingHistory` replies over 20-day windows: 2 to 45,861 B, 480 rows
    for a coin listed all window, `[]` for a coin listed after it (in the
    window of 2025-06-30, the last 34 coins in `meta`'s order); a delisted
    coin's windows before its delisting hold rows (77 of 78 read in
    session 1).
  - **Rows are not always on the hour:** every coin's row for 2025-07-19
    10:00Z is stamped +887,645 ms (10:14:47Z), and for 2025-07-27 12:00Z
    +110,963 ms (12:01:50Z, the archive's switch hour); every other row
    read is within 1 s of its hour. Rounding a row's `time` to the nearest
    hour (WAVE-H's H9, COPY-H's C9) puts both in their own hour.
  - Weight: at most about 440 of the 1,200 a minute at one read every 6 s.
  - **The whole fetch** (done 2026-11-26 12:03:38Z): 6,110 windows over
    E ∪ S for 235 coins, 2,706,238 rows, 234,115,939 B, every reply HTTP 200
    and valid; 270 windows `[]`, each before its coin's listing (the last
    34 coins in `meta`'s order, PROVE to XTEN); no coin has an empty window
    after its first rows, and **delisted coins return rows through the last
    window** (to 2026-11-16), so a coin's end comes from its first
    Settlement (C6), never from its funding. `manifest.jsonl`
    `bf6dcdf2…1593`, `funding.sha256` `bb9d3b34…572d` (6,111 lines). For
    the 38 coins WAVE-H also fetched, 646 windows and 266,958 rows over E
    equal WAVE-H's row for row.
- **A backstop liquidation (one example, 2026-08-22 05:13Z):** the liquidated
  account's own fill is `crossed` false, fee "0.0", `dir` "Liquidated Isolated
  Short", `side` "B"; the vault's is `crossed` true, `startPosition` "0.0",
  fee "0.0", `side` "A", `liquidation.method` "backstop", `liquidatedUser`
  the other account. The same account's earlier fills (21 s before) were
  method "market", `crossed` true, `dir` "Close Short", several fills at one
  `time` and `hash`.

### Binance's public data files (`https://data.binance.vision`)

Added 2026-12-02 by the supervisor (decisions 2026-12-02, "THE BINANCE
DOWNLOAD GOES AHEAD"). Static files, keyless, read only; plain `curl`.
- **Path (2026-12-02 18:29Z):**
  `/data/spot/monthly/klines/<SYMBOL>/1m/<SYMBOL>-1m-<YYYY>-<MM>.zip`.
  Beside each zip is `<file>.zip.CHECKSUM`, one line: `<sha256>  <file>`.
  BTCUSDT-1m-2020-01.zip is 2,224,194 bytes, last modified 2021-06-22.
- **Fetched 18:29–18:34Z:** BTCUSDT and ETHUSDT, 2020-01 → 2023-05, 82
  zips (168 MB). Every zip equals its published SHA-256; none failed.
  - They are held read-only in `F:\polymarket-follow-research\BINANCE\zips\`.
  - `manifest.tsv` there lists each file's bytes and SHA-256.
  - The supervisor's scripts: `verify\BINANCE\fetch.sh` and `check.cjs`.
- **Format (2020–23 files):** one CSV per zip, no header, 12 columns:
  - open time (ms, UTC; on the minute), open, high, low, close, volume;
  - close time, quote volume, trade count, taker-buy base and quote
    volume, an unused column.
- **Integrity (`check.cjs`, 2026-12-02):**
  - 3,586,709 rows against 3,591,360 calendar minutes: 4,651 missing
    (0.13%);
  - no duplicate, out-of-order or out-of-month minute; every row has
    low ≤ open, close ≤ high, and volume ≥ 0;
  - **30 gaps over 5 min: the same 15 maintenance windows in both
    symbols**, from 61 to 355 min. The longest begins 2020-02-19 11:35Z.
    The last is 2023-03-24 12:39Z (81 min).
- **2017-08 → 2019-12, fetched 2026-12-02 19:21–19:24Z** (decisions
  2026-12-02, "COMP-H's PLAN APPROVED, WITH BINANCE FROM 2017-08"). 58 more
  zips; every SHA-256 equal; 140 zips in all, 276 MB. The manifest was
  rewritten over all 140: sha256 `94e0934f…311c`, 141 lines. Integrity
  (`check-all.out`):
  - **Start:** BTCUSDT and ETHUSDT begin 2017-08-17 (21,360 rows that
    month).
  - **Off-minute open times, in both symbols:** the rows are real trading,
    with only their stamps offset.
    - 2017-12-04 06:00:20.799 → 2017-12-18 10:00:20.799Z: +20,799 ms,
      20,401 rows;
    - 2018-02-09 09:59:14.789 → 2018-02-10 05:59:14.789Z: +14,789 ms,
      1,201 rows.
    - Floored to the minute, they collide once: 2017-12-04 06:00, an
      on-minute row with 4 trades against a 0-volume row at +20.8 s.
  - **Gaps:** 63,683 minutes are missing in 2017-08 → 2023-05, against
    4,651 in 2020–23. The longest is 2018-02-08 00:28Z + 2,011 min (the
    exchange's outage); 601 min on 2018-06-26 and on 2019-05-15.
- **Hourly klines for SCREEN-3's 17 USDT pairs, fetched 2026-12-02
  21:27–22:44Z** (decisions 2026-12-02, "TREND-D ... BINANCE'S HOURLY KLINES
  APPROVED"):
  - **The files:** path `/data/spot/monthly/klines/<SYMBOL>/1h/<SYMBOL>-1h-<YYYY>-<MM>.zip`,
    about 40 KB a month. 1,623 zips (61 MB), every SHA-256 equal, held
    read-only in `F:\polymarket-follow-research\BINANCE\h1\`;
    `manifest-h1.tsv` (1,624 lines) has sha256 `aa45c3b9…4704`.
  - **First months:** BTC and ETH 2017-08, BNB 2017-11, LTC 2017-12, XRP
    2018-05, TRX, ETC and ONT 2018-06, LINK 2019-01, XMR, ZEC, DASH, BAT
    and IOST 2019-03, ALGO 2019-06, CHZ 2019-09, BCH 2019-11.
  - **Ends:** XMR in 2024-02 (Binance delisted it; 404 from 2024-03). 2026-11
    was not yet published on 2026-12-02; monthly files appear some days
    after the month ends.
  - **Open times from 2025-01 are in microseconds** (16 digits), not ms:
    256,896 rows (`check-h1.cjs` scales them).
  - **Integrity (`verify\BINANCE\check-h1.out`):** 0 bad OHLC rows,
    duplicates or out-of-order rows. Missing hours per pair 31–127 (XMR 290
    to its end). 2018-02 in BTC, ETH, BNB and LTC holds 32 missing hours
    (the outage) and 43 off-hour stamps, the same stretch as in the
    one-minute files.
- **Hourly klines for TREND-N's 13 new USDT pairs, fetched 2026-12-03
  01:22–02:05Z** (decisions 2026-12-03, "TREND-D ON NEW COINS"):
  - **The files:** 891 zips (32 MB), every SHA-256 equal, held read-only in
    a separate folder, `F:\polymarket-follow-research\BINANCE\h1b\`.
    `manifest-h1b.tsv` (892 lines) has sha256 `e53d2e65…95f4`. TREND-H's
    `manifest-h1.tsv` is untouched.
  - **First months:** COTI 2020-02, ZEN 2020-07, SOL 2020-08, AVAX and UNI
    2020-09, AAVE and NEAR 2020-10, CAKE 2021-02, AR and LPT 2021-05, IMX
    2022-01, WOO 2022-02, APT 2022-10. All run to 2026-10.
  - **Integrity (`verify\BINANCE\check-h1b.out`):** 0 bad, duplicate,
    out-of-order or off-hour rows. Missing hours per pair 1–25.

### FRED's H.15 Treasury yields and Ken French's data library (public files)

Approved by the owner on 2026-12-04 for CAUSE-TEST (decisions 2026-12-04,
"FRED'S YIELDS AND KEN FRENCH'S LIBRARY APPROVED"). Both were fetched once
by the supervisor (2026-12-04 14:44Z) into
`F:\polymarket-follow-research\FRED-YIELDS\`, read-only, with
`manifest.tsv` (bytes, SHA-256).

- **FRED:** `https://fred.stlouisfed.org/graph/fredgraph.csv?id=<ID>`,
  for DGS10, DGS5, DGS2 and DTB3.
  - HTTP 200 with `application/csv`; no key; public domain, citation
    requested.
  - Columns `observation_date,<ID>`, in percent.
  - **A missing day is a blank cell, not "."** (CAUSE-TEST); LF line ends.
  - DGS10 and DGS5 run from 1962-01-02, DGS2 from 1976-06-01, DTB3 from
    1954-01-04; all through 2026-12-02 when fetched.
  - H.15 yields are quoted around 3:30 pm ET, not at 4 pm.
- **Ken French's data library:**
  `https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/ftp/6_Portfolios_ME_Prior_12_2_Daily_CSV.zip`
  (593 KB; last-modified 2026-10-27).
  - One CRLF CSV inside, built from the 202609 CRSP database.
  - A value-weighted block (1926-11-03 → 2026-09-30), then an
    equal-weighted block.
  - Missing values are −99.99 or −999.

### Dukascopy's public candle files (`https://datafeed.dukascopy.com/datafeed/`)

The owner approved them for private research (decisions 2026-12-03,
"DUKASCOPY APPROVED"); MKT-DATA's report has the source comparison
(`docs/reviews/mkt-data-2026-12-03.md`).

**What the files are** (verified by the supervisor and SCREEN-5,
2026-12-03/04; scripts in the supervisor's `verify\DUKASCOPY\`):
- **The path:** `<ID>/<YYYY>/BID_candles_day_1.bi5`, one file per instrument
  and year. There is no key and no account.
- **The format:** LZMA, decoded with `xz --format=lzma -dc`. Records are
  24 bytes, big-endian:
  - int32 seconds from the year's start, one row per calendar day at
    00:00Z;
  - int32 open, close, low and high, in points;
  - float32 volume.
- **A row with O = H = L = C is not a trading day.** Weekends are flat.
  14,477 Sunday stubs were found in 1980–2011, and no Saturday rows.
- **The point divisors,** verified by known levels:
  - currency pairs: 1e5;
  - JPY and HUF pairs: 1e3;
  - metals and indices: 1e3.

  For example, US500 closed 1990-01-02 at 359.69, 1980-01-02 at 105.76;
  FRA40 opened at 1,000 on 1987-12-31; EURUSD was 1.18005 on 1999-01-04.
- **Hourly candles** (fetched 2026-12-04 for SCREEN-8; decisions
  2026-12-04): `<ID>/<YYYY>/<MM>/BID_candles_hour_1.bi5`, where MM is the
  month **counted from 00** (00 = January). The same 24-byte records, with
  int32 seconds from **the month's** start and one row per hour of the
  month; a flat row is not a trading hour.
  - EURUSD and GBPUSD 2003-05 → 2011-12: 208 files, 1.7 MB, 152,016
    rows (108,451 trading hours), in
    `F:\polymarket-follow-research\DUKASCOPY\hour\` under calendar-month
    names (01–12), `manifest-hour.tsv` sha256 `002884a2…`.
  - 89 failed requests over 4 h 18 min, each passed on a retry.
- **No yearly daily file for the current year:** all 12 indices'
  `2026` files answered 404 on 2026-12-04 (`fetch-day.log`). A year's file
  appears after it ends (assumed, not yet seen).
- **The index files change kind after 2011** (TOM-H-PLAN-2's format-facts
  reader, 2026-12-04 13:37Z: counts and dates only, no prices; decisions
  2026-12-04). Every file has one row per calendar day stamped 00:00Z. On
  US500, US100, UK100, FRA40 and JPN225:
  - through 2012: no Sunday rows; cash-index sessions, with many stale
    opens (US500 19–47% of opens within 0.5 bp of the previous close);
  - 2013–15: some non-flat Sunday rows (11–32 a year on the US indices);
  - 2016–17: none, and real opens (2–3% at the previous close);
  - from 2018: about 50 non-flat Sunday rows a year, so a CFD with a
    Sunday-evening session, and again many opens at the previous close
    (US500 33–68%).
  
  Stale opens in 1980–2011 by index: FABLE-AUDIT's L1
  (`docs/reviews/fable-audit-2026-12-04.md`).
- **Reading the 2012+ index bars, checked by TOMH-FINAL** (2026-12-04,
  `docs/reviews/tom-h-final-review-2026-12-04.md`):
  - **The UTC day is the trading day:** crash days fall on their own
    dates on all five indices; the 2012 closes equal known cash closes
    (US500 1362.16 on 06-29 and 1426.19 on 12-31). No level break at the
    2013 switch.
  - **First Sunday rows:** 2013-03-03 (US500, US100), 2013-05-19 (FRA40),
    2013-05-26 (UK100, JPN225), with holes around the switch.
  - **The CFDs trade on most exchange holidays,** and a holiday's UTC day
    can hold only the evening reopening (1 January, 25–26 December).
  - **Flaws:**
    - US500 and US100 rows of 2013-02-25 → 28 are shifted or near flat
      (the 26th holds the 25th's session);
    - near-flat bars on ordinary trading days 2013-10-25 (US100, JPN225),
      2017-07-12 (US500) and 2024-12-12 (US500, US100, UK100);
    - JPN225 is flat on 2013-09-30 and 10-01, 03 and 04, days Tokyo
      traded.
- **Bond CFDs** (BOND-SIBLINGS, 2026-12-04; files in `F:polymarket-follow-researchDUKASCOPY-BONDS`): `BUNDTREUR` (first bar 2016-05-02), `UKGILTTRGBP` (2017-12-26) and `USTBONDTRUSD` (2018-12-18), divisor 1e3, CFDs on the front futures (BID).
  - Non-flat Sunday rows on the T-Bond only (354, 2018–2025).
  - **The rolls:** the Bund's on the 3rd–10th of Mar/Jun/Sep/Dec, with gaps up to 5.5 ATR; the Gilt's and the T-Bond's in the last days of Feb/May/Aug/Nov (the T-Bond's as Monday gaps), some at the month's last bar.
  - The Gilt is missing 2018-05-30 and 31.
- **Each instrument's first daily year** is in Dukascopy's metadata
  (`startYearForDailyCandles`; the copy is `verify\DUKASCOPY\duka-meta.json`).
  US500 starts in 1980, the FX majors in 1986, the euro pairs in 1999.

**Quality, on the 818 files of 1980–2011** (`check-explore.out`, SCREEN-5's
counts):
- 0 missing files, 0 shape errors, 0 non-positive prices.
- **Bad bars:** 5,386 bars (2.4%) have the open or close outside [L, H];
  2,286 of them by more than 10 bps.
  - Most are a bad open on dates shared across pairs (1999-12-17,
    2000-04-28, 2000-10-25, 2004-05-07/10).
  - **Spikes:** USDHKD 2001-09-20 opens at 104.86 against 7.80.
  - **A corrupt block:** USDZAR 2003-08-04 → 2003-12-16, closes 9–38
    against a true rate near 7.5.
- **Gaps:** 107 runs of five or more flat weekdays. The longest gap a
  trade crossed is CADJPY 2002-01 → 03, 84 days.
- **Persistent bad wicks:** EURNZD 2000-09/10 and 2002-11 → 2003-01;
  XAGUSD 2003-05 → 11.

**Behaviour, 2026-12-03** (the supervisor's download log, `fetch-day.log`):
- **The name is DNS-balanced:** `datafeed.dukascopy.com` →
  `datafeed.cloud.dukascopy.com` → `datafeed.66proxymity88.net`, with TTLs of
  33–110 s. It resolved to 194.8.15.180, 16.62.187.25 and 16.62.244.190, and
  TLS is valid for `datafeed.dukascopy.com` on each.
- **About a third to a half of the requests failed, at every address:**
  - 503 "No server is available to handle this request";
  - connect timeouts and resets;
  - one TLS error.

  The same file passed a minute later.
- **Answers took 5–20 s.**
- **A 429 came after about 10 quick requests** (MKT-DATA, 03:19Z).
- **The pace achieved:** at one request every 30 s, between 25 and 68 files
  an hour. Nights were faster.

### The Fed's FOMC meeting calendar (`https://www.federalreserve.gov/monetarypolicy/`)

The owner approved it (decisions 2026-12-04, "THE FED's FOMC CALENDAR
APPROVED"). FED-CAL read it with WebFetch on 2026-12-04.

**The pages:**
- `fomchistorical<YYYY>.htm` for 1980–2020;
- `fomccalendars.htm` for 2021–2026. No historical page exists yet for
  2021 or later.

**The labels:**
- A heading reads "Meeting", "Conference Call", or (from 2013) a heading
  marked "(unscheduled)", "(cancelled)" or "(notation vote)".
- The word "scheduled" is never printed. A plain "Meeting" heading is read
  as scheduled.

**The files** (`F:\polymarket-follow-research\FED\`):
- **`fomc-meetings.csv`:** 497 rows, 1980-01-08 → 2026-12-09, sha256
  `f6a78945…5e96`. It holds 379 scheduled meetings, 5 unscheduled and 113
  calls.
- **`fomc-scheduled-1981-2011.csv`:** 248 rows, sha256 `da765f7b…521d`.
  Exactly 8 a year from 1981.
- The check is in `check.out`.

**Quirks:**
- **2003:** a separate "September 15 Meeting" (no statement) sits beside
  September 16. The screen file keeps September 16 only.
- **1980:** 11 plain meetings.
- **2020:** the March 17–18 meeting was cancelled, and two unscheduled
  meetings were held (March 2 and 15). Notation votes are left out.
- Three calls fall on a weekend.
- Two-day meetings that cross a month are printed as "Apr/May 30-1".

**Known in advance:** scheduled meetings are published ahead. For a live
tool, read `fomccalendars.htm`, which lists the current and next year.
WebFetch returns a model's quote of the page, not the raw HTML; repeat
reads matched.

**Binance's USDⓈ-M funding-rate files** (fetched 2026-12-04; decisions
2026-12-04, "THE FUNDING FILES APPROVED"):
- **The path:**
  `data.binance.vision/data/futures/um/monthly/fundingRate/<SYM>/<SYM>-fundingRate-<YYYY>-<MM>.zip`,
  each with a `.CHECKSUM`.
- **The holding:** 2,227 zips for the 30 coins, 2020-01 → 2026-11, all
  checksums equal; `F:\polymarket-follow-research\BINANCE\funding\`,
  `manifest-funding.tsv` sha256 `93eb7b04…`.
- **The columns:** `calc_time` (ms UTC), `funding_interval_hours`,
  `last_funding_rate` (a fraction: 0.001 = 0.10%).
- **The rows:** 216,591 settlements, every one on the hour to the second; no duplicates.
  - **calc_time is not exact to the millisecond:** of the 17 TREND-H coins' 128,225 rows, 45% fall 1–47 ms after the nominal hour and 55% exactly on it, none before. Floor to the second before comparing with an hour (TREND-FUNDING, 2026-12-04).
  - IOST and ONT also carry 1-hour and 4-hour intervals; the other 15 of those coins only 8 hours. Rates per settlement run from −2.00% to +0.60%.
  - First settlements: BTC, ETH and BCH 2020-01-01 (the files' start); XRP 01-06; LTC 01-09; TRX 01-15; ETC 01-16; LINK 01-17; XMR 02-01; ZEC and DASH 02-04; BNB 02-10; ONT 02-11; BAT 02-13; IOST 02-21; ALGO 2020-06-01; CHZ 2021-01-01.
- **First months:** most coins 2020-01/02; CAKE 2023-11, AR 2021-09.
- **The intervals:** 8 h, except SOL at 2 h and 4 h in 2022-11 (the FTX
  weeks). 4-hour intervals appear from 2023, 1-hour from 2025 (2026 is
  mostly 1-hour) (SCREEN-9's step 0).
