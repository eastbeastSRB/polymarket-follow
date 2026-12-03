// TREND-H: the frozen test of TREND-D (rules.md R1–R14; the plan docs/reviews/trend-h-plan-2026-12-02.md,
// sections 6–8 and 10). Watch only: it reads public data files already held on disk and writes its results.
//   node --max-old-space-size=4096 apps/poller/trendh/trendh.mjs --counts | --screen | --placebo | --jumps | --look 1 | --look 2
// --counts   check 1: D's signals and the files' counts, outcome-free, against ref/plan-counts.json
// --screen   check 2: SCREEN-3's 2017–19 run reproduced, against ref/screen3-ref.json; the look's report rehearsed
// --placebo  check 4: D and R8 on a seeded random walk, with a look-ahead control; both looks rehearsed on it
// --jumps    check 5: hourly moves over 30%, 2020-01 → 2026-10; the supervisor's, after the freeze
// --look 1, --look 2   the two looks (R7); they refuse unless frozen (R14)
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import v8 from "node:v8";
import * as L from "./lib.mjs";
import { filesToOpen, H1, MANIFEST, manifestOf, readCoin, sha256 } from "./read.mjs";

const { HOUR, DAY, LIMIT, COINS } = L;
const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "../../..");
export const OUT = "F:/polymarket-follow-research/TREND-H";
export const LOG = `${OUT}/runs.log`;
export const TAG = "trendh-freeze-1";
export const NODE = "v24.13.0";
export const Z = 3.0;
export const B = 0.3;
const at = (iso) => Date.parse(iso);
const eachCoin = (f) => Object.fromEntries(COINS.map((c) => [c, f(c)]));
const isoDay = (t) => new Date(t).toISOString().slice(0, 10);
const isoHour = (t) => new Date(t).toISOString().slice(0, 16) + "Z";
const S2020 = at("2020-01-01T00:00:00Z");
/** R3: each run's decide start S, each coin's end E and the last month of its files. */
export const RUNS = {
  look1: { look: 1, S: S2020, E: eachCoin(() => at("2023-01-01T00:00:00Z")), lastMonth: 202212 },
  look2: { look: 2, S: S2020, E: eachCoin((c) => (c === "XMR" ? at("2024-02-20T03:00:00Z") : at("2026-11-01T00:00:00Z"))), lastMonth: 202610 },
  screen: { S: at("2017-09-01T00:00:00Z"), E: eachCoin(() => S2020), lastMonth: 201912 },
  placebo: { S: S2020, E: eachCoin(() => at("2026-11-01T00:00:00Z")) },
};
export const XMR_LAST_HOUR = at("2024-02-20T02:00:00Z");
/** R7: look 2's trades entering before this instant must equal look 1's. */
export const PREFIX_CUT = at("2022-12-02T00:00:00Z");
export const D_SPEC = { k: 3, longOnly: false, delay: 1 };
export const V1_SPEC = { k: null, longOnly: false, delay: 1 };
const DELAYS = [0, 6, 12];
const FLIPS = 2000;
const DRAWS = 200;
/** 02:30–06:00Z and 10:25–11:15Z, in minutes of the UTC day: no look runs then (R14). */
const CLOSED = [
  [150, 360],
  [625, 675],
];

// ---- the series and the lines ----

/** R1–R3: each coin's hours and days from its files to `lastMonth`; `keepRows` keeps the rows for check 1. */
function loadSeries(lastMonth, keepRows = false) {
  const open = filesToOpen(manifestOf(), lastMonth);
  const series = {};
  const opened = [];
  for (const coin of COINS) {
    const r = readCoin(H1, open.get(coin));
    const { H, merged } = L.toHours(r.rows);
    series[coin] = { H, D: L.toDays(H), merged, files: r.files.length, msFiles: r.msFiles, usFiles: r.usFiles, usRows: r.usRows, rows: keepRows ? r.rows : null };
    opened.push(...r.files);
  }
  if (lastMonth > 202402 && series.XMR.H.t.at(-1) !== XMR_LAST_HOUR) throw new Error("XMR's last hour does not open at 2024-02-20 02:00Z");
  return { series, opened };
}

/** One line on all coins (SCREEN-3's run(), with each coin's own end): trades in R5's order, and the counts. */
export function runLine(series, spec, S, E) {
  const trades = [];
  const n = { signals: 0, ignored: 0, pastEnd: 0, beforeStart: 0, shifted: 0 };
  for (const coin of COINS) {
    const { H, D } = series[coin];
    const r = L.runCoin(H, D, spec, { start: S, end: E[coin] });
    for (const t of r.trades) trades.push({ coin, ...t, net20: L.netR(t, 20), net40: L.netR(t, 40), day: Math.floor(t.t0 / DAY) });
    for (const key in n) n[key] += r.n[key];
  }
  trades.sort((a, b) => a.t0 - b.t0 || COINS.indexOf(a.coin) - COINS.indexOf(b.coin));
  return { spec, trades, n };
}

/** R14's trade row. */
export function rowOf(t) {
  return {
    coin: t.coin, side: t.side, signalDay: isoDay(t.closeT - DAY), t0: t.t0, entry: t.entry, atr: t.atr, stop: t.stop, target: t.target,
    kind: t.kind, exitT: t.exitT, price: t.price, gross: t.gross, net20: t.net20,
  };
}
const dRowOf = (t) => ({ ...rowOf(t), nullValue: t.nullValue, candidates: t.candidates });

// ---- R5, R6, R7: the statistic and the decisions ----

const monthKey = (t) => new Date(t.t0).toISOString().slice(0, 7);
/** R5 on a set of trades: n, m, SE clustered by `key` (the entry month), G. An empty m or SE is null. */
export function lineOf(trs, val = (t) => t.net20, key = monthKey) {
  const x = trs.map((t) => val(t));
  const se = L.clusterSE(x, trs.map(key));
  return { n: x.length, m: x.length > 0 ? L.mean(x) : null, se: Number.isFinite(se) ? se : null, G: new Set(trs.map(key)).size };
}
/** R6. */
export function verdictOf({ m, se }) {
  if (se === null) return "TOO FEW TO TELL";
  if (m - Z * se > 0) return "KEEP";
  if (m + Z * se < B) return "DROP";
  return "TOO FEW TO TELL";
}
/** R7, look 1: DROP or CONTINUE. */
export function look1Of({ m, se }) {
  return se !== null && m + Z * se < B ? "DROP" : "CONTINUE";
}

// ---- R8: the hindsight-free null ----

/** R8 for one D trade: the mean net(c) over the days e+1 … e+30 at 01:00 that end by the coin's end. */
export function nullOf(series, E, t, c = 20) {
  const { H, D } = series[t.coin];
  const e = Math.floor(t.t0 / DAY);
  const rho = t.risk / t.entry;
  let s = 0;
  let count = 0;
  for (let d = e + 1; d <= e + 30; d++) {
    const T = d * DAY + HOUR;
    const k = L.lowerBound(H.t, T);
    if (k >= H.t.length || H.t[k] !== T || T + LIMIT > E[t.coin]) continue;
    s += L.netR(L.position(H, D, k, t.side, rho * H.o[k], D_SPEC), c);
    count++;
  }
  return { value: count > 0 ? s / count : null, count };
}

// ---- R11: SCREEN-3's flipNull and driftNull, copied (screen.mjs 4f312f62…), the series and each coin's end passed in ----

function flipNull(series, res, seed) {
  const R = res.trades.map((t) => t.net20);
  const F = res.trades.map((t) => L.netR(L.position(series[t.coin].H, series[t.coin].D, t.k0, -t.side, t.risk, res.spec), 20));
  const obs = L.mean(R), r = L.rng(seed), means = [];
  for (let f = 0; f < FLIPS; f++) {
    let s = 0;
    for (let i = 0; i < R.length; i++) s += r() < 0.5 ? R[i] : F[i];
    means.push(s / R.length);
  }
  return { mean: L.mean(means), p: means.filter((m) => m >= obs - 1e-12).length / FLIPS, flippedMean: L.mean(F) };
}
function driftNull(series, E, res, seed) {
  const candCache = new Map();
  function candidates(coin, y, m, delay, limited) {
    const key = `${coin},${y},${m},${delay},${limited}`;
    if (!candCache.has(key)) {
      const { H } = series[coin], ks = [];
      for (let d = Date.UTC(y, m, 1) / DAY; d < Date.UTC(y, m + 1, 1) / DAY; d++) {
        const T = d * DAY + delay * HOUR, k = L.lowerBound(H.t, T);
        if (k < H.t.length && H.t[k] === T && T < E[coin] && (!limited || T + LIMIT <= E[coin])) ks.push(k);
      }
      candCache.set(key, ks);
    }
    return candCache.get(key);
  }
  const r = L.rng(seed), per = [], ex = [], days = [];
  let noCand = 0;
  for (const t of res.trades) {
    const dt = new Date(t.t0);
    const ks = candidates(t.coin, dt.getUTCFullYear(), dt.getUTCMonth(), res.spec.delay, res.spec.k != null);
    if (!ks.length) { noCand++; continue; }
    const { H, D } = series[t.coin], rel = t.risk / t.entry;
    let s = 0;
    for (let j = 0; j < DRAWS; j++) {
      const k = ks[Math.floor(r() * ks.length)];
      s += L.netR(L.position(H, D, k, t.side, rel * H.o[k], res.spec), 20);
    }
    per.push(s / DRAWS); ex.push(t.net20 - s / DRAWS); days.push(t.day);
  }
  return { mean: L.mean(per), excess: L.mean(ex), se: L.clusterSE(ex, days), noCand };
}

// ---- R10's SCREEN-3 fields: its stats() and cell(), copied ----

const cnt = (trs, f) => trs.filter(f).length;
function stats(trs, k) {
  const R = trs.map((t) => t.net20), days = trs.map((t) => t.day);
  const W = cnt(trs, (t) => t.kind === 'target'), Ls = cnt(trs, (t) => t.kind === 'stop');
  const s = {
    n: trs.length, W, L: Ls, T: cnt(trs, (t) => t.kind === 'time'), X: cnt(trs, (t) => t.kind === 'exit'), C: cnt(trs, (t) => t.kind === 'cut'),
    win: k == null ? cnt(trs, (t) => t.net20 > 0) / trs.length : W / trs.length,
    mean20: L.mean(R), mean40: L.mean(trs.map((t) => t.net40)), median20: L.median(R),
    se20: L.clusterSE(R, days), se40: L.clusterSE(trs.map((t) => t.net40), days),
    gross: L.mean(trs.map((t) => t.gross)), cost20: L.mean(trs.map((t) => 20 * t.cost1)),
    riskPct: L.median(trs.map((t) => (100 * t.risk) / t.entry)), holdDays: L.median(trs.map((t) => (t.exitT - t.t0) / DAY)),
    gapStops: cnt(trs, (t) => t.kind === 'stop' && t.gap),
  };
  if (k != null) {
    const m = W + Ls, p0 = 1 / (k + 1);
    s.null1 = { rate: W / m, p0, z: (W - m * p0) / Math.sqrt(m * p0 * (1 - p0)) };
  }
  // without the best 2 entry days, and the best 2 entry weeks (Monday-based), by their summed R
  const withoutBest2 = (key) => {
    const sums = new Map();
    for (const t of trs) sums.set(key(t), (sums.get(key(t)) || 0) + t.net20);
    const best = new Set([...sums].sort((a, b) => b[1] - a[1]).slice(0, 2).map((x) => x[0]));
    return L.mean(trs.filter((t) => !best.has(key(t))).map((t) => t.net20));
  };
  s.withoutBest2 = withoutBest2((t) => t.day);
  s.withoutBest2Weeks = withoutBest2((t) => Math.floor((t.day + 3) / 7));
  // the SE clustered by entry month: coins break out together and holds overlap, so the day clusters may be too fine
  s.se20Month = L.clusterSE(R, trs.map((t) => new Date(t.t0).toISOString().slice(0, 7)));
  // the lowest leave-one-coin-out mean
  s.loo = { mean: Infinity, coin: null };
  for (const c of new Set(trs.map((t) => t.coin))) {
    const m = L.mean(trs.filter((t) => t.coin !== c).map((t) => t.net20));
    if (trs.some((t) => t.coin !== c) && m < s.loo.mean) s.loo = { mean: m, coin: c };
  }
  return s;
}
const cell = (trs, key = 'net20') =>
  trs.length ? { n: trs.length, mean: L.mean(trs.map((t) => t[key])), se: L.clusterSE(trs.map((t) => t[key]), trs.map((t) => t.day)) } : { n: 0 };

// ---- R12: the path ----

/** R12 on D's trades in R5's order, marked at each 00:00Z from S to `last` inclusive. */
export function pathOf(series, D, S, last) {
  let cum = 0, peak = 0, closedDD = 0, run = 0, worstLosingRun = 0;
  for (const t of [...D].sort((a, b) => a.exitT - b.exitT)) {
    cum += t.net20;
    peak = Math.max(peak, cum);
    closedDD = Math.max(closedDD, peak - cum);
    run = t.net20 < 0 ? run + 1 : 0;
    worstLosingRun = Math.max(worstLosingRun, run);
  }
  const lowestSum = (key) => {
    const sums = new Map();
    for (const t of D) sums.set(key(t), (sums.get(key(t)) ?? 0) + t.net20);
    let w = [null, null];
    for (const [k, v] of sums) if (w[1] === null || v < w[1]) w = [k, v];
    return w;
  };
  const [exitDay, worstExitDay] = lowestSum((t) => Math.floor(t.exitT / DAY));
  const [exitWeek, worstExitWeek] = lowestSum((t) => Math.floor((Math.floor(t.exitT / DAY) + 3) / 7));
  const closeBefore = (coin, t) => series[coin].H.c[L.lowerBound(series[coin].H.t, t) - 1];
  let prev = 0, mPeak = 0, mtmDD = 0, mtmWorstDay = 0, mtmWorstDayAt = null, openMax = 0, openMaxAt = null, sameSideMax = 0;
  const v = [];
  for (let t = S; t <= last; t += DAY) {
    let eq = 0, open = 0, longs = 0;
    for (const x of D) {
      if (x.exitT <= t) eq += x.net20;
      else if (x.t0 < t) {
        open++;
        if (x.side > 0) longs++;
        eq += (x.side * (closeBefore(x.coin, t) - x.entry)) / x.risk - 20 * x.cost1;
      }
    }
    if (open > openMax) [openMax, openMaxAt] = [open, isoDay(t)];
    sameSideMax = Math.max(sameSideMax, longs, open - longs);
    if (eq - prev < mtmWorstDay) [mtmWorstDay, mtmWorstDayAt] = [eq - prev, isoDay(t)];
    prev = eq;
    mPeak = Math.max(mPeak, eq);
    mtmDD = Math.max(mtmDD, mPeak - eq);
    v.push(eq);
  }
  let mtmWorst30d = 0;
  for (let i = 30; i < v.length; i++) mtmWorst30d = Math.min(mtmWorst30d, v[i] - v[i - 30]);
  const most = (key) => Math.max(0, ...countBy(D, key).values());
  return {
    closedDD, worstLosingRun, worstExitDay, worstExitDayAt: exitDay === null ? null : isoDay(exitDay * DAY),
    worstExitWeek, worstExitWeekOf: exitWeek === null ? null : isoDay((exitWeek * 7 - 3) * DAY),
    mtmDD, mtmWorstDay, mtmWorstDayAt, mtmWorst30d, openMax, openMaxAt, sameSideMax, totalR: cum,
    tradesPerMonth: D.length / new Set(D.map(monthKey)).size, mostInMonth: most(monthKey), mostEntriesOneDay: most((t) => t.day),
    riskFor9: 9 / mtmDD, riskFor45: 4.5 / -mtmWorstDay,
  };
}
function countBy(trs, key) {
  const m = new Map();
  for (const t of trs) m.set(key(t), (m.get(key(t)) ?? 0) + 1);
  return m;
}

// ---- the analysis of one run: D, R8, V1, the lines beside (R10) ----

/** Without the 2 keys of largest summed net(20) (R10.11; SCREEN-3's choice of the 2). */
function withoutBest2(D, key) {
  const sums = new Map();
  for (const t of D) sums.set(key(t), (sums.get(key(t)) ?? 0) + t.net20);
  const best = new Set([...sums].sort((a, b) => b[1] - a[1]).slice(0, 2).map((x) => x[0]));
  return lineOf(D.filter((t) => !best.has(key(t))));
}
const seBy = (D, key) => {
  const se = L.clusterSE(D.map((t) => t.net20), D.map(key));
  return { se: Number.isFinite(se) ? se : null, G: new Set(D.map(key)).size };
};
const byGroup = (D, key) => Object.fromEntries([...new Set(D.map(key))].map((g) => [g, lineOf(D.filter((t) => key(t) === g))]));

export function analyse(series, run) {
  const { S, E } = run;
  const res = runLine(series, D_SPEC, S, E);
  const D = res.trades;
  for (const t of D) {
    const x = nullOf(series, E, t);
    t.nullValue = x.value;
    t.candidates = x.count;
  }
  const V1 = runLine(series, V1_SPEC, S, E);
  const delays = Object.fromEntries(DELAYS.map((d) => [`d${String(d).padStart(2, "0")}`, runLine(series, { ...D_SPEC, delay: d }, S, E)]));
  const withNull = D.filter((t) => t.nullValue !== null);
  const half = Math.ceil(D.length / 2);
  const worst = D.reduce((w, t) => (w === null || t.net20 < w.net20 ? t : w), null);
  const beside = {
    r8: { ...lineOf(withNull, (t) => t.net20 - t.nullValue), nullMean: withNull.length > 0 ? L.mean(withNull.map((t) => t.nullValue)) : null, noCandidate: D.length - withNull.length },
    V1: { ...lineOf(V1.trades), stops: cnt(V1.trades, (t) => t.kind === "stop"), exits: cnt(V1.trades, (t) => t.kind === "exit"), cuts: cnt(V1.trades, (t) => t.kind === "cut") },
    half1: lineOf(D.slice(0, half)),
    half2: lineOf(D.slice(half)),
    years: byGroup(D, (t) => new Date(t.t0).getUTCFullYear()),
    coins: Object.fromEntries(COINS.map((c) => [c, lineOf(D.filter((t) => t.coin === c))])),
    long: lineOf(D.filter((t) => t.side > 0)),
    short: lineOf(D.filter((t) => t.side < 0)),
    entry00: lineOf(delays.d00.trades),
    entry06: lineOf(delays.d06.trades),
    entry12: lineOf(delays.d12.trades),
    bps40: lineOf(D, (t) => t.net40),
    btcEth: lineOf(D.filter((t) => t.coin === "BTC" || t.coin === "ETH")),
    withoutBest2Days: withoutBest2(D, (t) => t.day),
    withoutBest2Weeks: withoutBest2(D, (t) => Math.floor((t.day + 3) / 7)),
    oldNulls: { flip: flipNull(series, res, 20261202), sameMonth: driftNull(series, E, res, 20261203) },
    seVariants: {
      day: seBy(D, (t) => t.day),
      week: seBy(D, (t) => Math.floor((t.day + 3) / 7)),
      twoMonths: seBy(D, (t) => Math.floor((new Date(t.t0).getUTCFullYear() * 12 + new Date(t.t0).getUTCMonth()) / 2)),
    },
    screen3: { D: { stats: stats(D, 3), counts: res.n }, V1: { stats: stats(V1.trades, null), counts: V1.n } },
    counts: {
      shortsTargetBelowZero: lineOf(D.filter((t) => t.side < 0 && t.target < 0)),
      longsStopAtOrBelowZero: cnt(D, (t) => t.side > 0 && t.stop <= 0),
      worst: worst === null ? null : { coin: worst.coin, t0: isoHour(worst.t0), kind: worst.kind, net20: worst.net20 },
    },
    path: pathOf(series, D, S, Math.max(...Object.values(E))),
  };
  return { res, D, V1, delays, deciding: lineOf(D), beside };
}

// ---- R13 and the report ----

const le0 = (l) => l.m !== null && l.m <= 0;
/** R13: page 1's sentences whose conditions hold, word for word. */
export function readingsOf(look, decision, b) {
  const out = [];
  if (look === 1 && decision === "DROP") out.push("DROP on 2020–22 alone (look 1): an edge of +0.30 R a trade is ruled out there. 2023-01 → 2026-10 was not opened.");
  if (decision === "KEEP") {
    if (le0(b.r8)) out.push("KEEP, but the same side entered on a random later day (within 30 days) earned as much: the edge is in the side the breakout picks, not in its day.");
    if (le0(b.short)) out.push("KEEP rests on the long trades alone.");
    if (le0(b.long)) out.push("KEEP rests on the short trades alone.");
    if (le0(b.entry06) && le0(b.entry12)) out.push("KEEP needs the 01:00 entry: a 06:00 or 12:00 entry did not keep it.");
    if (le0(b.half1) || le0(b.half2)) out.push("KEEP rests on one half of the years.");
  } else if (b.V1.se !== null && b.V1.m - Z * b.V1.se > 0) {
    out.push("V1, the literature's exit, cleared zero beside; it decides nothing, and a test of it would need data no test has opened.");
  }
  return out;
}

const f = (x, d = 3) => (x === null || x === undefined || !Number.isFinite(x) ? "—" : (x < 0 ? "−" : "+") + Math.abs(x).toFixed(d));
const u = (x, d = 3) => (x === null || x === undefined || !Number.isFinite(x) ? "—" : x.toFixed(d));
const cl = (l) => `n ${l.n}, m ${f(l.m)}, SE ${u(l.se)}`;
/** m ∓ 3.0·SE, or null when the SE is empty. */
const bound = (l, sign) => (l.se === null ? null : l.m + sign * Z * l.se);

/** The report: page 1 (R13), then every line beside (R10). `title` names the run; `look1` is look 1's line in look 2. */
export function reportOf(title, look, decision, a, look1 = null) {
  const d = a.deciding;
  const b = a.beside;
  const p = b.path;
  const rule = look === 1 ? "R7: DROP when m + 3.0·SE < +0.30, otherwise CONTINUE" : "R6: KEEP when m − 3.0·SE > 0; DROP when m + 3.0·SE < +0.30; KEEP where both hold";
  const lines = [
    `# TREND-H — ${title}`,
    "",
    "## Page 1",
    "",
    `**${look === 1 ? "Look 1" : "Verdict"}: ${decision}** (rules.md ${rule}).`,
    "",
    `- n = ${d.n} trades; m = ${f(d.m, 4)} R a trade net of 20 bps; SE = ${u(d.se, 4)} (by month of entry, G = ${d.G}); m − 3.0·SE = ${f(bound(d, -1), 4)}; m + 3.0·SE = ${f(bound(d, 1), 4)}.`,
    `- The hindsight-free null (R8, deciding nothing): D's excess ${f(b.r8.m)} ± ${u(b.r8.se)} over ${b.r8.n} trades (the null's mean ${f(b.r8.nullMean)}; ${b.r8.noCandidate} without a candidate).`,
    `- Long: ${cl(b.long)}. Short: ${cl(b.short)}.`,
    `- Years: ${Object.entries(b.years).map(([y, l]) => `${y} ${cl(l)}`).join("; ")}.`,
    `- Entry hours (01:00 decides): 00:00 ${cl(b.entry00)}; 06:00 ${cl(b.entry06)}; 12:00 ${cl(b.entry12)}.`,
    `- V1, the literature's exit (beside): ${cl(b.V1)}; stops ${b.V1.stops}, 10-day exits ${b.V1.exits}, cuts ${b.V1.cuts}.`,
    `- The path in R: closed-trade drawdown ${u(p.closedDD, 1)}; marked at 00:00Z, drawdown ${u(p.mtmDD, 1)}, worst day ${f(p.mtmWorstDay, 1)} (${p.mtmWorstDayAt}), worst 30 days ${f(p.mtmWorst30d, 1)}; longest losing run ${p.worstLosingRun}; most open ${p.openMax} (${p.sameSideMax} on one side).`,
    `- The arithmetic: Finotive's 9% limit is reached at ${u(p.riskFor9, 2)}% risk a trade (9 ÷ ${u(p.mtmDD, 1)}), its 4.5% daily limit at ${u(p.riskFor45, 2)}% (4.5 ÷ ${u(-p.mtmWorstDay, 1)}).`,
    `- Trades a month: ${u(p.tradesPerMonth, 1)} (most ${p.mostInMonth}); most entries on one day ${p.mostEntriesOneDay}.`,
    ...(look1 === null ? [] : [`- Look 1: n ${look1.n}, m ${f(look1.m, 4)}, SE ${u(look1.se, 4)}, G ${look1.G}, m + 3.0·SE ${f(bound(look1, 1), 4)}: ${look1.decision}.`]),
    ...readingsOf(look, decision, b).map((s) => `- ${s}`),
    "",
    "## The lines beside (each deciding nothing)",
    "",
    "| Line | n | m | SE | G |",
    "|---|---|---|---|---|",
    ...[
      ["the hindsight-free null: D's excess", b.r8], ["V1", b.V1], ["first half", b.half1], ["second half", b.half2],
      ...Object.entries(b.years).map(([y, l]) => [`year ${y}`, l]), ...Object.entries(b.coins), ["long", b.long], ["short", b.short],
      ["entry 00:00", b.entry00], ["entry 06:00", b.entry06], ["entry 12:00", b.entry12], ["net of 40 bps", b.bps40], ["BTC and ETH", b.btcEth],
      ["without the best 2 days", b.withoutBest2Days], ["without the best 2 weeks", b.withoutBest2Weeks], ["shorts whose target < 0", b.counts.shortsTargetBelowZero],
    ].map(([name, l]) => `| ${name} | ${l.n} | ${f(l.m)} | ${u(l.se)} | ${l.G} |`),
    "",
    `- D's SE by entry day ${u(b.seVariants.day.se)} (G ${b.seVariants.day.G}), by week ${u(b.seVariants.week.se)} (G ${b.seVariants.week.G}), by two months ${u(b.seVariants.twoMonths.se)} (G ${b.seVariants.twoMonths.G}).`,
    `- The old nulls, for the record (R11): coin flip ${f(b.oldNulls.flip.mean, 4)} (p ${u(b.oldNulls.flip.p, 4)}; mirrors ${f(b.oldNulls.flip.flippedMean, 4)}); same month (with hindsight) ${f(b.oldNulls.sameMonth.mean, 4)}, excess ${f(b.oldNulls.sameMonth.excess, 4)} ± ${u(b.oldNulls.sameMonth.se, 4)} (by day; ${b.oldNulls.sameMonth.noCand} without a candidate).`,
    `- Longs whose stop ≤ 0: ${b.counts.longsStopAtOrBelowZero}. The worst trade: ${JSON.stringify(b.counts.worst)}.`,
    `- Exit order: worst exit day ${f(p.worstExitDay, 2)} (${p.worstExitDayAt}), worst exit week ${f(p.worstExitWeek, 2)} (week of ${p.worstExitWeekOf}); total ${f(p.totalR, 1)} R.`,
    `- SCREEN-3's own fields (SEs by entry day): D ${JSON.stringify(b.screen3.D)}; V1 ${JSON.stringify(b.screen3.V1)}.`,
  ];
  return `${lines.join("\n")}\n`;
}

// ---- check 1: the counts, without any price after a signal ----

const Y2020 = S2020;
/** Check 2's serialization of a coin's hours before 2020 (SCREEN-3's cache file). */
export function cacheText(coin, H) {
  const n = L.lowerBound(H.t, Y2020);
  return JSON.stringify({ coin, t: H.t.slice(0, n), o: H.o.slice(0, n), h: H.h.slice(0, n), l: H.l.slice(0, n), c: H.c.slice(0, n) });
}

/** Check 1 (R14): the files' counts and D's counted signals, by presence and by prices at or before each signal's close. */
export function countsOf(series, run, files, cacheSha) {
  const { S, E } = run;
  const E1 = RUNS.look1.E.BTC;
  const coins = {};
  const sig = [];
  let msFiles = 0, usFiles = 0, cacheEqual = 0;
  for (const coin of COINS) {
    const x = series[coin];
    const { H, D } = x;
    const e = E[coin];
    const inRange = H.t.filter((t) => t >= S && t < e);
    const days = new Set(inRange.map((t) => Math.floor(t / DAY)));
    let expDays = 0;
    for (let d = S / DAY; d * DAY < e; d++) expDays++;
    coins[coin] = {
      files: x.files, rowsDecide: cnt(x.rows, (r) => r.t >= S), usRows: x.usRows, missingHours: (e - S) / HOUR - inRange.length,
      missingDays: expDays - days.size, offHourDecide: cnt(x.rows, (r) => r.t >= S && r.t % HOUR !== 0), merged: x.merged,
    };
    msFiles += x.msFiles;
    usFiles += x.usFiles;
    if (sha256(cacheText(coin, H)) === cacheSha[coin]) cacheEqual++;
    for (let i = 20; i < D.day.length; i++) {
      const side = L.signal(D, i);
      if (!side) continue;
      const T = (D.day[i] + 1) * DAY + HOUR;
      if (T < S || T >= e) continue;
      const atr = L.atr(D, i);
      sig.push({
        coin, side, T, year: new Date(T).getUTCFullYear(), hourMissing: H.t[L.lowerBound(H.t, T)] !== T, wide20: D.day[i] - D.day[i - 20] !== 20,
        atrZero: atr === 0, wideStop: (2 * atr) / D.c[i] > 1 / 3, pastEnd: T + LIMIT > e,
      });
    }
  }
  const by = (key, keep = () => true) => {
    const r = {};
    for (const s of sig) if (keep(s)) r[key(s)] = (r[key(s)] ?? 0) + 1;
    return r;
  };
  const l1 = sig.filter((s) => s.T < E1);
  return {
    files, units: { msFiles, usFiles }, cacheEqual, coins,
    signals: {
      all: sig.length, long: cnt(sig, (s) => s.side > 0), short: cnt(sig, (s) => s.side < 0), byYear: by((s) => s.year), byYearLong: by((s) => s.year, (s) => s.side > 0),
      byCoin: by((s) => s.coin), pastEnd: cnt(sig, (s) => s.pastEnd), hourMissing: cnt(sig, (s) => s.hourMissing), span20Not20: cnt(sig, (s) => s.wide20),
      atrZero: cnt(sig, (s) => s.atrZero), wideShort: cnt(sig, (s) => s.side < 0 && s.wideStop), wideLong: cnt(sig, (s) => s.side > 0 && s.wideStop),
    },
    look1: { all: l1.length, long: cnt(l1, (s) => s.side > 0), pastEnd: cnt(l1, (s) => s.T + LIMIT > E1), wide: cnt(l1, (s) => s.wideStop) },
  };
}

const flat = (o, p = "", out = {}) => {
  for (const [k, v] of Object.entries(o)) {
    const q = p === "" ? k : `${p}.${k}`;
    if (v !== null && typeof v === "object") flat(v, q, out);
    else out[q] = v;
  }
  return out;
};
/** Check 1: every count of the plan against ours, and ours that the plan lacks. */
export function countDiffs(plan, mine) {
  const keep = (o) => Object.fromEntries(Object.entries(o).filter(([k]) => !["what", "source", "explained"].includes(k)));
  const a = flat(keep(plan));
  const b = flat(keep(mine));
  return [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((k) => a[k] !== b[k]).map((k) => `${k}: ours ${b[k]}, the plan's ${a[k]}`);
}

function writeJson(dir, name, obj) {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, name), `${JSON.stringify(obj, null, 1)}\n`);
  return path.join(dir, name);
}
const readRef = (name) => JSON.parse(fs.readFileSync(path.join(HERE, "ref", name), "utf8"));

function runCounts() {
  const plan = readRef("plan-counts.json");
  const screen = readRef("screen3-ref.json");
  const man = manifestOf();
  const size = (m) => [...filesToOpen(man, m).values()].reduce((s, fl) => s + fl.length, 0);
  const files = { all: size(RUNS.look2.lastMonth), to201912: size(RUNS.screen.lastMonth), to202212: size(RUNS.look1.lastMonth) };
  const { series, opened } = loadSeries(RUNS.look2.lastMonth, true);
  const mine = countsOf(series, RUNS.look2, files, screen.cacheSha256);
  const diffs = countDiffs(plan, mine);
  const out = writeJson(`${OUT}/counts`, "counts.json", { written: new Date().toISOString(), check: "check 1: the counts, outcome-free", pass: diffs.length === 0, diffs, mine, opened });
  console.log(JSON.stringify({ pass: diffs.length === 0, diffs, signals: mine.signals.all, look1: mine.look1, opened: opened.length, out }));
  return diffs.length === 0 ? 0 : 2;
}

// ---- check 2: SCREEN-3 reproduced ----

/** Check 2 (R14): every comparison with ref/screen3-ref.json that fails, and the path's cross-check apart. */
export function screenDiffs(ref, series, a, v1Delays) {
  const diffs = [];
  const same = (what, mine, want) => {
    if (JSON.stringify(mine) !== JSON.stringify(want)) diffs.push(what);
  };
  for (const c of COINS) if (sha256(cacheText(c, series[c].H)) !== ref.cacheSha256[c]) diffs.push(`${c}: hours differ from SCREEN-3's cache`);
  for (const [name, trs, want] of [["D", a.D, ref.D.rows], ["V1", a.V1.trades, ref.V1.rows]]) {
    if (trs.length !== want.length) diffs.push(`${name}: ${trs.length} trades, SCREEN-3 ${want.length}`);
    trs.forEach((t, i) => same(`${name} row ${i}`, rowOf(t), want[i]));
  }
  same("D's stats()", a.beside.screen3.D.stats, ref.D.stats);
  same("D's counts", a.beside.screen3.D.counts, ref.D.counts);
  same("V1's stats()", a.beside.screen3.V1.stats, ref.V1.stats);
  same("V1's counts", a.beside.screen3.V1.counts, ref.V1.counts);
  for (const d of Object.keys(ref.D.delays)) {
    same(`D's ${d}`, cell(a.delays[d].trades), ref.D.delays[d]);
    same(`V1's ${d}`, cell(v1Delays[d].trades), ref.V1.delays[d]);
  }
  same("the coin flip", a.beside.oldNulls.flip, ref.D.flip);
  same("the same-month null", a.beside.oldNulls.sameMonth, ref.D.drift);
  if (a.beside.r8.m !== ref.r8Excess) diffs.push(`R8's excess ${a.beside.r8.m}, the plan's ${ref.r8Excess}`);
  const pathDiffs = Object.keys(ref.path).filter((k) => a.beside.path[k] !== ref.path[k]).map((k) => `${k}: ours ${a.beside.path[k]}, the plan's ${ref.path[k]}`);
  return { diffs, pathDiffs };
}

function runScreen() {
  const ref = readRef("screen3-ref.json");
  const run = RUNS.screen;
  const { series, opened } = loadSeries(run.lastMonth);
  const a = analyse(series, run);
  const v1Delays = Object.fromEntries(DELAYS.map((d) => [`d${String(d).padStart(2, "0")}`, runLine(series, { ...V1_SPEC, delay: d }, run.S, run.E)]));
  const { diffs, pathDiffs } = screenDiffs(ref, series, a, v1Delays);
  const written = new Date().toISOString();
  const dir = `${OUT}/screen`;
  const pass = diffs.length === 0 && opened.length === 261;
  writeJson(dir, "screen.json", { written, check: "check 2: SCREEN-3's 2017-19 run reproduced", pass, diffs, pathDiffs, deciding: a.deciding, beside: a.beside, opened });
  fs.writeFileSync(path.join(dir, "report.md"), reportOf(`--screen, SCREEN-3's 2017–19 (a rehearsal of the report; ${written})`, 2, verdictOf(a.deciding), a));
  console.log(JSON.stringify({ pass, diffs: diffs.slice(0, 20), pathDiffs, D: a.D.length, V1: a.V1.trades.length, m: a.deciding.m, r8: a.beside.r8.m, opened: opened.length, out: dir }));
  return pass ? 0 : 2;
}

// ---- check 4: the placebo, and the looks rehearsed on it ----

/** Check 4's walk: 17 coins from one seeded stream, each hour 60 log-normal steps of sd 1%/√60 with drift −σ²/2. */
export function walkSeries(seed, from, to) {
  const r = L.rng(seed);
  const sigma = 0.01 / Math.sqrt(60);
  return eachCoin(() => {
    const H = { t: [], o: [], h: [], l: [], c: [] };
    let p = 100;
    for (let t = from; t < to; t += HOUR) {
      const o = p;
      let hi = p, lo = p;
      for (let s = 0; s < 60; s++) {
        const z = Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
        p = p * Math.exp(sigma * z - (sigma * sigma) / 2);
        if (p > hi) hi = p;
        if (p < lo) lo = p;
      }
      H.t.push(t), H.o.push(o), H.h.push(hi), H.l.push(lo), H.c.push(p);
    }
    return { H, D: L.toDays(H) };
  });
}

/** A series cut at each coin's end (the hours a look's files would give). */
export function truncate(series, E) {
  return eachCoin((c) => {
    const { H } = series[c];
    const n = L.lowerBound(H.t, E[c]);
    const T = { t: H.t.slice(0, n), o: H.o.slice(0, n), h: H.h.slice(0, n), l: H.l.slice(0, n), c: H.c.slice(0, n) };
    return { H: T, D: L.toDays(T) };
  });
}

/** R7: look 2's D trades before the cut against look 1's rows (R8's two fields left out); the problems, or none. */
export function prefixProblems(look1Rows, look2Trades) {
  const mine = look2Trades.filter((t) => t.t0 < PREFIX_CUT).map((t) => JSON.stringify(rowOf(t)));
  const theirs = look1Rows.map(({ nullValue: _v, candidates: _c, ...r }) => JSON.stringify(r));
  if (mine.length !== theirs.length) return [`look 2 has ${mine.length} D trades before 2022-12-02, look 1 has ${theirs.length}`];
  const i = mine.findIndex((r, j) => r !== theirs[j]);
  return i < 0 ? [] : [`D row ${i} differs from look 1's`];
}

const inside = (l) => l.se !== null && Math.abs(l.m) <= Z * l.se;

function runPlacebo() {
  const run = RUNS.placebo;
  const walk = walkSeries(20261210, at("2019-01-01T00:00:00Z"), at("2026-11-01T00:00:00Z"));
  const D = runLine(walk, D_SPEC, run.S, run.E).trades;
  for (const t of D) t.nullValue = nullOf(walk, run.E, t, 0).value;
  const d = lineOf(D, (t) => t.gross);
  const r8 = lineOf(D.filter((t) => t.nullValue !== null), (t) => t.gross - t.nullValue);
  const control = lineOf(runLine(walk, { ...D_SPEC, delay: -23 }, run.S, run.E).trades, (t) => t.gross);
  // the looks' path rehearsed on the walk, cut as each look's files would be
  const a1 = analyse(truncate(walk, RUNS.look1.E), RUNS.look1);
  const a2 = analyse(truncate(walk, RUNS.look2.E), RUNS.look2);
  const look1 = { ...a1.deciding, decision: look1Of(a1.deciding) };
  const prefix = prefixProblems(a1.D.map(dRowOf), a2.D);
  const rehearsal = {
    look1: look1.decision, verdict: verdictOf(a2.deciding), n1: a1.D.length, n2: a2.D.length, xmrLastEntry: isoHour(Math.max(...a2.D.filter((t) => t.coin === "XMR").map((t) => t.t0))), prefix,
    ok: prefix.length === 0 && a2.D.every((t) => Number.isFinite(t.net20)) && a2.deciding.se !== null && a1.deciding.se !== null,
  };
  const written = new Date().toISOString();
  const dir = `${OUT}/placebo`;
  const result = {
    written, check: "check 4: D and R8 on a seeded random walk, 17 coins, 2019-01 → 2026-10, costs 0", D: d, r8, pass: inside(d) && inside(r8),
    control: { what: "entry 23 hours before the signal's close, a deliberate look-ahead: it must fail", ...control, caught: !inside(control) }, rehearsal,
  };
  writeJson(dir, "placebo.json", result);
  fs.writeFileSync(path.join(dir, "rehearsal-look1.md"), reportOf(`look 1 rehearsed on the placebo's walk (${written})`, 1, look1.decision, a1));
  fs.writeFileSync(path.join(dir, "rehearsal-look2.md"), reportOf(`look 2 rehearsed on the placebo's walk (${written})`, 2, rehearsal.verdict, a2, look1));
  console.log(JSON.stringify(result));
  return result.pass && result.control.caught && rehearsal.ok ? 0 : 2;
}

// ---- the freeze, check 5 and the looks ----

/** Every file FROZEN.sha256 must name: this folder's files and subfolders' but itself, and the manifest. */
export function requiredFiles(dir) {
  const own = fs.readdirSync(dir, { recursive: true }).map((f) => path.join(dir, f)).filter((f) => fs.statSync(f).isFile() && path.basename(f) !== "FROZEN.sha256");
  return [...own, MANIFEST];
}

/** R14: what is wrong with dir's FROZEN.sha256 (paths from repo, or absolute), or nothing. */
export function frozenListProblems(repo, dir, required) {
  const file = path.join(dir, "FROZEN.sha256");
  if (!fs.existsSync(file)) return ["FROZEN.sha256 is missing"];
  const why = [];
  const named = new Set();
  const key = (p) => path.resolve(repo, p).toLowerCase();
  for (const l of fs.readFileSync(file, "utf8").split("\n")) {
    if (l === "") continue;
    if (l.startsWith("node ")) {
      named.add("node");
      if (l !== `node ${NODE}` || process.version !== NODE) why.push(`${l}, and this is node ${process.version}; the rules say ${NODE}`);
      continue;
    }
    const m = /^([0-9a-f]{64}) [ *](.+)$/.exec(l);
    if (m === null) {
      why.push(`not a list line: ${l}`);
      continue;
    }
    named.add(key(m[2]));
    const p = path.resolve(repo, m[2]);
    if (!fs.existsSync(p) || sha256(fs.readFileSync(p)) !== m[1]) why.push(`${m[2]}: missing or its SHA-256 differs`);
  }
  if (!named.has("node")) why.push("the list names no node version");
  for (const p of required) if (!named.has(key(p))) why.push(`the list leaves out ${p}`);
  return why;
}

const git = (repo, ...args) => execFileSync("git", args, { cwd: repo, encoding: "utf8" });

/** R14: the reasons a look or check 5 refuses: the tag, a dirty folder, the list. */
export function freezeProblems(repo, dir) {
  const why = [];
  if (!git(repo, "tag", "--points-at", "HEAD").split(/\r?\n/).includes(TAG)) why.push(`HEAD does not carry ${TAG}`);
  const rel = path.relative(repo, dir).split(path.sep).join("/");
  if (git(repo, "status", "--porcelain", "--untracked-files=all", "--", rel).trim() !== "") why.push(`${rel} is not clean`);
  return [...why, ...frozenListProblems(repo, dir, requiredFiles(dir))];
}

/** R14: a look never runs in 02:30–06:00Z or 10:25–11:15Z. */
export function timeProblems(d) {
  const m = d.getUTCHours() * 60 + d.getUTCMinutes();
  return CLOSED.some(([a, b]) => m >= a && m < b) ? [`${d.toISOString()} is inside 02:30–06:00Z or 10:25–11:15Z`] : [];
}

/** R14: look 2 refuses unless the run log's last look-1 line names a CONTINUE made at `head`, its files whole. */
export function look2Problems(logFile, head) {
  if (!fs.existsSync(logFile)) return [`${logFile} is missing`];
  const l = fs.readFileSync(logFile, "utf8").split("\n").filter((x) => x !== "").map((x) => JSON.parse(x)).filter((x) => x.look === 1).at(-1);
  if (l === undefined) return ["the run log has no look-1 line"];
  const why = [];
  if (l.commit !== head) why.push(`look 1 ran at ${l.commit}, HEAD is ${head}`);
  if (l.decision !== "CONTINUE") why.push(`look 1 says ${l.decision}`);
  for (const [name, sha] of [["run.json", l.runJsonSha256], ["trades.json", l.tradesJsonSha256]]) {
    const p = path.join(l.dir, name);
    if (!fs.existsSync(p) || sha256(fs.readFileSync(p)) !== sha) why.push(`${p}: missing or its SHA-256 differs from the run log`);
  }
  if (why.length === 0 && JSON.parse(fs.readFileSync(path.join(l.dir, "run.json"), "utf8")).decision !== "CONTINUE") why.push("look 1's run.json does not say CONTINUE");
  return why;
}
const lastLook1 = (logFile) => fs.readFileSync(logFile, "utf8").split("\n").filter((x) => x !== "").map((x) => JSON.parse(x)).filter((x) => x.look === 1).at(-1);

/** Check 5: hours in [S, E) whose close moved more than 30% from the hour before (coin, hour, size only). */
export function jumpsOf(series, run) {
  const out = [];
  for (const coin of COINS) {
    const { H } = series[coin];
    for (let k = 1; k < H.t.length; k++) {
      if (H.t[k] < run.S || H.t[k] >= run.E[coin]) continue;
      const move = H.c[k] / H.c[k - 1] - 1;
      if (Math.abs(move) > 0.3) out.push({ coin, hour: isoHour(H.t[k]), move });
    }
  }
  return out;
}

function refusedBy(why) {
  if (why.length === 0) return false;
  console.log(JSON.stringify({ refused: why }));
  return true;
}

function runJumps() {
  if (refusedBy([...freezeProblems(REPO, HERE), ...timeProblems(new Date())])) return 3;
  const { series, opened } = loadSeries(RUNS.look2.lastMonth);
  const jumps = jumpsOf(series, RUNS.look2);
  const out = writeJson(`${OUT}/jumps`, "jumps.json", { written: new Date().toISOString(), check: "check 5: hourly close-to-close moves over 30%, 2020-01 → 2026-10", jumps, opened: opened.length });
  console.log(JSON.stringify({ jumps: jumps.length, out }));
  return 0;
}

function runLook(n) {
  const head = git(REPO, "rev-parse", "HEAD").trim();
  if (refusedBy([...freezeProblems(REPO, HERE), ...timeProblems(new Date()), ...(n === 2 ? look2Problems(LOG, head) : [])])) return 3;
  const run = n === 1 ? RUNS.look1 : RUNS.look2;
  const { series, opened } = loadSeries(run.lastMonth);
  const a = analyse(series, run);
  const decision = n === 1 ? look1Of(a.deciding) : verdictOf(a.deciding);
  let look1 = null;
  if (n === 2) {
    const l = lastLook1(LOG);
    const prefix = prefixProblems(JSON.parse(fs.readFileSync(path.join(l.dir, "trades.json"), "utf8")).D, a.D);
    if (refusedBy(prefix)) return 2;
    const r1 = JSON.parse(fs.readFileSync(path.join(l.dir, "run.json"), "utf8"));
    look1 = { ...r1.deciding, decision: r1.decision, dir: l.dir };
  }
  const written = new Date().toISOString();
  const dir = `${OUT}/look${n}-${written.replace(/[:.]/g, "-")}`;
  const runFile = writeJson(dir, "run.json", { look: n, written, commit: head, node: process.version, decision, deciding: a.deciding, look1, beside: a.beside, opened });
  const tradesFile = writeJson(dir, "trades.json", { D: a.D.map(dRowOf), V1: a.V1.trades.map(rowOf), ...Object.fromEntries(Object.entries(a.delays).map(([k, r]) => [k, r.trades.map(rowOf)])) });
  fs.writeFileSync(path.join(dir, "report.md"), reportOf(`look ${n} (${written})`, n, decision, a, look1));
  const line = { look: n, written, dir, commit: head, decision, runJsonSha256: sha256(fs.readFileSync(runFile)), tradesJsonSha256: sha256(fs.readFileSync(tradesFile)) };
  fs.appendFileSync(LOG, `${JSON.stringify(line)}\n`);
  console.log(JSON.stringify({ look: n, decision, n: a.deciding.n, m: a.deciding.m, se: a.deciding.se, G: a.deciding.G, opened: opened.length, out: dir }));
  return 0;
}

const MODES = { "--counts": runCounts, "--screen": runScreen, "--placebo": runPlacebo, "--jumps": runJumps, "--look": runLook };

/** The command line: a mode, and for --look its number; the heap flag; low priority. */
export function modeOf(args) {
  if (args[0] === "--look") return args.length === 2 && (args[1] === "1" || args[1] === "2") ? { mode: runLook, arg: Number(args[1]) } : null;
  return args.length === 1 && Object.hasOwn(MODES, args[0]) ? { mode: MODES[args[0]], arg: undefined } : null;
}

function main(args) {
  const m = modeOf(args);
  if (m === null) {
    console.log("usage: node --max-old-space-size=4096 trendh.mjs --counts | --screen | --placebo | --jumps | --look 1 | --look 2");
    return 3;
  }
  if (v8.getHeapStatistics().heap_size_limit < 4096 * 1024 ** 2) {
    console.log("refused: run with --max-old-space-size=4096");
    return 3;
  }
  os.setPriority(os.constants.priority.PRIORITY_LOW);
  return m.mode(m.arg);
}

if (process.argv[1] !== undefined && path.resolve(process.argv[1]).toLowerCase() === fileURLToPath(import.meta.url).toLowerCase()) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (e) {
    console.error(e);
    process.exitCode = 1;
  }
}
