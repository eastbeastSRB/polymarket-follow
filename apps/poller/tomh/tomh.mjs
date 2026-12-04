// TOM-H: the frozen test of IDX-TOM's TOMS (rules.md R1–R13; the plan docs/reviews/tom-h-plan-2-2026-12-04.md).
// Watch only: it reads public data files already held on disk and writes its results.
//   node --max-old-space-size=4096 apps/poller/tomh/tomh.mjs --check2 | --placebo | --sunday | --check1 | --look L
// --check2   SCREEN-6's explore trades and clean excesses reproduced (R12), year gate 2011
// --placebo  R10 on the explore years, +0.0310 expected, year gate 2011
// --sunday   the Sunday-row cross-check on XAUUSD and EURUSD 1999–2011 (R12), deciding nothing
// --check1   Check 1's lists and tripwire (R12), after the freeze
// --look L   look L (R5–R8), after the freeze and Check 1
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import v8 from "node:v8";
import { cleanBars, foldRows, weekday } from "./SCREEN-5/bars.mjs";
import * as lib from "./SCREEN-5/lib.mjs";
import * as X from "./SCREEN-6/lib6.mjs";
import { DAY_MS, EXPLORE_LAST, INSTRUMENTS, XZ, byName, manifestOf, readInstrument, sha256 } from "./read.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "../../..");
export const OUT = "F:/polymarket-follow-research/TOM-H";
export const LOG = `${OUT}/runs.log`;
export const NODE = "v24.13.0";
export const XZ_VERSION = "5.8.2";
export const LIBLZMA = "C:/Program Files/Git/mingw64/bin/liblzma-5.dll";
export const tagOf = (L) => `tomh-freeze-${L}`;
export const K_BARS = [2.79, 2.99, 3.03, 3.05, 3.05, 3.05];
export const D_BARS = [2.69, 2.89, 2.93, 2.95, 2.95, 2.95];
export const B_DROP = 0.15;
export const EXPECTED_G = [168, 180, 192, 204, 216, 228];
export const SHIFT = 10; // R10: the made-up month starts on the real month's 11th day
export const SENTENCES = {
  paid: "being long those 4 days paid, but the turn did not clearly beat the rest of the month",
  beat: "the turn beat the rest of the month, but the trade did not clearly pay after costs",
};
export const CHECK2 = { TOM: { n: 1503, m: "0.1374", se: "0.0371" }, TOMS: { n: 1503, m: "0.1413", se: "0.0352" } };
export const PLACEBO = { n: 1501, m: "0.0310", se: "0.0368", t: "0.84" };
export const JUDGED = ["US500", "US100", "UK100", "FRA40", "JPN225"];
export const BESIDE = ["US30", "GER40", "HK50", "AUS200", "EU50", "ESP35", "CHINA50"];
export const TWELVE = [...JUDGED, ...BESIDE];
export const CROSS = ["XAUUSD", "EURUSD"];
/** 02:30–06:00Z and 10:25–11:15Z, in minutes of the UTC day: no mode runs then (R13). */
const CLOSED = [
  [150, 360],
  [625, 675],
];

export const iso = (d) => new Date(d * DAY_MS).toISOString().slice(0, 10);
export const dayOf = (s) => Date.parse(`${s}T00:00:00Z`) / DAY_MS;
export const monthOf = (d) => {
  const x = new Date(d * DAY_MS);
  return x.getUTCFullYear() * 12 + x.getUTCMonth();
};
const yearOf = (d) => new Date(d * DAY_MS).getUTCFullYear();
export const SEALED_FROM = dayOf("2012-01-01");
export const endMonthOf = (Y) => (Y + 1) * 12;
const ORDER = new Map(INSTRUMENTS.map((x, j) => [x.name, j]));
/** R4's order: by t0, then by R1's order of the instrument. */
export const r4 = (a, b) => a.t0 - b.t0 || ORDER.get(a.inst) - ORDER.get(b.inst);
const isFlatRow = (R, k) => R.o[k] === R.h[k] && R.h[k] === R.l[k] && R.l[k] === R.c[k];

// ---- the series (R1, R2) ----

/** Each instrument's rows to Y, its folded and cleaned bars; every file opened, in order. */
export function loadSeries(names, Y, manifest = manifestOf(), dir = undefined) {
  const ids = new Set(names.map((n) => byName(n).id));
  const series = {};
  const opened = [];
  for (const name of names) {
    const r = readInstrument(byName(name), Y, ids, manifest, dir);
    opened.push(...r.files);
    const f = foldRows(r.rows);
    const c = cleanBars(f.B, 1, 20);
    series[name] = { rows: r.rows, B: c.bars, fold: f.n, clean: c.n, drops: c.drops };
  }
  return { series, opened };
}

// ---- the lines and the clean null (R3, R4, R10) ----

/** R4's windows: 1 on bars e … e + 3 of every month's last bar e; with `shift`, the months of the moved days (R10). */
export function windowMarks(B, shift = 0) {
  const N = B.day.length;
  const w = new Uint8Array(N);
  for (let e = 0; e < N; e++) {
    if (e + 1 < N && monthOf(B.day[e + 1] - shift) === monthOf(B.day[e] - shift)) continue;
    for (let j = e; j <= Math.min(e + 3, N - 1); j++) w[j] = 1;
  }
  return w;
}

/** R4: a trade's clean null from its entry day t0: candidates t0 + 1 … t0 + 30, none touching a marked bar. */
export function cleanNull(B, t0, rho, withStop, marks) {
  let s = 0;
  let all = 0;
  let stops = 0;
  let gaps = 0;
  const keptDays = [];
  for (let d = t0 + 1; d <= t0 + 30; d++) {
    const k = lib.lowerBound(B.day, d);
    if (k >= B.day.length || B.day[k] !== d || k + 3 >= B.day.length || X.hole(B, k - 1, k + 3)) continue;
    all++;
    if (marks.some((w) => w[k] || w[k + 1] || w[k + 2] || w[k + 3])) continue;
    const p = X.tomTrade(B, k, k + 3, rho * B.o[k], withStop);
    s += lib.netR(p, 5);
    keptDays.push(d);
    if (p.kind === "stop") {
      stops++;
      if (p.gap) gaps++;
    }
  }
  const kept = keptDays.length;
  return { nullValue: kept > 0 ? s / kept : null, kept, all, keptDays, stops, gaps };
}

/** One runTom trade on the real bars B (its k0 and k index B's bars). */
const tradeOf = (inst, B, t) => ({
  inst, t0: B.day[t.k0], k0: t.k0, k: t.k, entry: t.entry, risk: t.risk, kind: t.kind, price: t.price, gap: t.gap,
  gross: t.gross, cost1: t.cost1, net5: lib.netR(t, 5), net1: lib.netR(t, 1), exitDay: B.day[t.k], keDay: B.day[t.k0 + 3],
});

/** R3 and R4: TOMS (withStop) or TOM on each index of `names`, each trade with its clean null; R4's order. */
export function tomTrades(series, names, withStop, endMonth) {
  const trades = [];
  const counts = {};
  const holes = [];
  for (const name of names) {
    const B = series[name].B;
    const w = windowMarks(B);
    const r = X.runTom(B, withStop, endMonth);
    counts[name] = r.n;
    for (const h of r.holes) holes.push(`${name} ${iso(h)}`);
    for (const t of r.trades) {
      const tr = tradeOf(name, B, t);
      trades.push({ ...tr, ...cleanNull(B, tr.t0, tr.risk / tr.entry, withStop, [w]) });
    }
  }
  return { trades: trades.sort(r4), counts, holes };
}

/** R10: TOMS at made-up turns, the bars' days moved SHIFT days earlier; trades touching a real window skipped. */
export function placeboOf(series, names, endMonth) {
  const trades = [];
  const skipped = [];
  for (const name of names) {
    const B = series[name].B;
    const Bs = { ...B, day: B.day.map((d) => d - SHIFT) };
    const wReal = windowMarks(B);
    const wFake = windowMarks(B, SHIFT);
    for (const t of X.runTom(Bs, true, endMonth).trades) {
      const k0 = t.k0;
      const tr = { ...tradeOf(name, B, t), madeUp: Bs.day[k0] };
      if (wReal[k0] || wReal[k0 + 1] || wReal[k0 + 2] || wReal[k0 + 3]) {
        skipped.push(tr);
        continue;
      }
      trades.push({ ...tr, ...cleanNull(B, tr.t0, tr.risk / tr.entry, true, [wReal, wFake]) });
    }
  }
  return { trades: trades.sort(r4), skipped: skipped.sort(r4) };
}

// ---- the statistic and the verdict (R4, R5, R7) ----

/** R4's m and SE (lib.mean, lib.clusterSE) of `val` over trades, clustered by `key`; with the interval ± 1.96 SE. */
export function statOf(trs, val, key = (t) => monthOf(t.t0)) {
  const x = trs.map(val);
  const se = lib.clusterSE(x, trs.map(key));
  const m = x.length > 0 ? lib.mean(x) : null;
  const s = Number.isFinite(se) ? se : null;
  return { n: x.length, m, se: s, G: new Set(trs.map(key)).size, t: s !== null && s > 0 ? m / s : null, lo: s === null ? null : m - 1.96 * s, hi: s === null ? null : m + 1.96 * s };
}
/** R4: the clean excess, over the trades with a null value. */
export const excessOf = (trs, key = undefined) => statOf(trs.filter((t) => t.nullValue !== null), (t) => t.net5 - t.nullValue, key);

/** R5 at look L. */
export function verdictOf(L, s) {
  const none = L === 6 ? "TOO FEW TO TELL" : "WAIT";
  if (s.se === null) return none;
  if (s.m - K_BARS[L - 1] * s.se > 0) return "KEEP";
  if (s.m + D_BARS[L - 1] * s.se < B_DROP) return "DROP";
  return none;
}

/** R7: the one fixed sentence that applies, or null. */
export function sentenceOf(L, excess, m1) {
  const clears = (s) => s.se !== null && s.m - K_BARS[L - 1] * s.se > 0;
  if (clears(m1) && !clears(excess)) return SENTENCES.paid;
  if (clears(excess) && !clears(m1)) return SENTENCES.beat;
  return null;
}

// ---- beside (R8–R11) ----

/** R9: Friday entries against the rest. */
export function p3Of(trs) {
  const w = trs.filter((t) => t.nullValue !== null);
  const F = excessOf(w.filter((t) => weekday(t.t0) === 5));
  const O = excessOf(w.filter((t) => weekday(t.t0) !== 5));
  const m = F.m !== null && O.m !== null ? F.m - O.m : null;
  const se = F.se !== null && O.se !== null ? Math.sqrt(F.se ** 2 + O.se ** 2) : null;
  return { friday: F, other: O, difference: { m, se, lo: se === null ? null : m - 1.96 * se, hi: se === null ? null : m + 1.96 * se } };
}

/** R8: the shares of the trades, and of their kept candidates, stopped and stopped through a gap. */
export function stopsOf(trs) {
  const n = trs.length;
  const stopped = trs.filter((t) => t.kind === "stop").length;
  const gapped = trs.filter((t) => t.kind === "stop" && t.gap).length;
  const cand = trs.reduce((a, t) => a + t.kept, 0);
  const cStopped = trs.reduce((a, t) => a + t.stops, 0);
  const cGapped = trs.reduce((a, t) => a + t.gaps, 0);
  return { trades: n, stopped, gapped, shareStopped: stopped / n, shareGapped: gapped / n, candidates: cand, candidatesStopped: cStopped, candidatesGapped: cGapped, candShareStopped: cStopped / cand, candShareGapped: cGapped / cand };
}

/** R11's swap line: the charge in R for each night held, at three rates; the account's line (net(1)) after it. */
export function swapOf(trs) {
  return [0.025, 0.05, 0.08].map((rate) => {
    const charge = (t) => ((((rate * (t.exitDay - t.t0)) / 365) * t.entry) / t.risk);
    return { rate, meanCharge: lib.mean(trs.map(charge)), after: statOf(trs, (t) => t.net1 - charge(t)) };
  });
}

/** R11's marked drawdown: SCREEN-5's path at net(5), each day S … E (1 January of Y + 1). */
export function drawdownOf(series, trs, Y) {
  const S = Math.min(...trs.map((t) => t.t0));
  const E = dayOf(`${Y + 1}-01-01`);
  let next = 0;
  let closed = 0;
  let peak = 0;
  let D = 0;
  let live = [];
  for (let t = S; t <= E; t++) {
    while (next < trs.length && trs[next].t0 < t) live.push(trs[next++]);
    let eq = 0;
    const still = [];
    for (const x of live) {
      if (x.exitDay + 1 <= t) {
        closed += x.net5;
        continue;
      }
      still.push(x);
      const B = series[x.inst].B;
      eq += (B.c[lib.lowerBound(B.day, t) - 1] - x.entry) / x.risk - 5 * x.cost1;
    }
    live = still;
    eq += closed;
    peak = Math.max(peak, eq);
    D = Math.max(D, peak - eq);
  }
  return D;
}

/** R11: Finotive's arithmetic and inactivity, on the look's TOMS trades of the 5 (R4's order). */
export function finotiveOf(series, trs, Y) {
  const D = drawdownOf(series, trs, Y);
  const byDay = new Map();
  const f = [];
  for (const t of trs) {
    const B = series[t.inst].B;
    let worst = -Infinity;
    for (let j = t.k0; j <= t.k; j++) {
      const v = t.kind === "stop" && j === t.k ? (t.price - t.entry) / t.risk : (B.l[j] - t.entry) / t.risk;
      byDay.set(B.day[j], (byDay.get(B.day[j]) ?? 0) + v);
      worst = Math.max(worst, -v);
    }
    f.push(worst);
  }
  let W = null;
  let Wday = null;
  for (const [d, v] of byDay) if (W === null || v < W) [W, Wday] = [v, d];
  const m5 = lib.mean(trs.map((t) => t.net5));
  const perMonth = trs.length / new Set(trs.map((t) => monthOf(t.t0))).size;
  const rhoBar = lib.mean(trs.map((t) => t.risk / t.entry));
  const fMax = Math.max(...f);
  const at = (r) => ({ risk: r, returnAMonth: m5 * perMonth * r, worstDay: r * W, worstFloat: r * fMax, strikes: f.filter((x) => r * x > 2).length, notional5: (5 * r) / rhoBar });
  const ex = [...new Set(trs.flatMap((t) => [t.t0, t.exitDay]))].sort((a, b) => a - b);
  let longest = 0;
  let longestFrom = null;
  for (let i = 1; i < ex.length; i++) if (ex[i] - ex[i - 1] > longest) [longest, longestFrom] = [ex[i] - ex[i - 1], ex[i - 1]];
  const op = [...new Set(trs.map((t) => t.t0))].sort((a, b) => a - b);
  let apart = 0;
  for (let i = 1; i < op.length; i++) if (op[i] - op[i - 1] > 30) apart++;
  return {
    drawdown: D, worstDayR: W, worstDayDate: Wday === null ? null : iso(Wday), breaksAbove: 4.5 / -W, perMonth, r9: at(9 / D), r18: at(9 / (2 * D)),
    inactivity: { longestStretch: longest, longestFrom: longestFrom === null ? null : iso(longestFrom), openingsApart30: apart, openings: op.length - 1 },
  };
}

// ---- a look (R3–R11) ----

const inSample = (t) => t.keDay >= SEALED_FROM;
const group = (trs, key, keys) => Object.fromEntries(keys.map((g) => [g, excessOf(trs.filter((t) => key(t) === g))]));
const keYear = (t) => yearOf(t.keDay);

/** Everything a look computes from the 12's series read to Y. */
export function analyse(series, L, Y) {
  const endMonth = endMonthOf(Y);
  const S = tomTrades(series, JUDGED, true, endMonth);
  const U = tomTrades(series, JUDGED, false, endMonth);
  const V = tomTrades(series, BESIDE, true, endMonth);
  const P = placeboOf(series, JUDGED, endMonth);
  const T = S.trades.filter(inSample);
  const tom = U.trades.filter(inSample);
  const seven = V.trades.filter(inSample);
  const placebo = P.trades.filter(inSample);
  const excess = excessOf(T);
  const m1 = statOf(T, (t) => t.net1);
  const twelve = [...T, ...seven].sort(r4);
  const beside = {
    tom: { excess: excessOf(tom), m5: statOf(tom, (t) => t.net5) },
    m1,
    m5: statOf(T, (t) => t.net5),
    byIndex: group(T, (t) => t.inst, JUDGED),
    byYears: group(T, (t) => (keYear(t) <= 2019 ? "2012–2019" : `2020–${Y}`), ["2012–2019", `2020–${Y}`]),
    seven: group(seven, (t) => t.inst, BESIDE),
    twelve: excessOf(twelve),
    formats: group(T, (t) => { const y = keYear(t); return y <= 2013 ? "2012–2013" : y <= 2015 ? "2014–2015" : y <= 2017 ? "2016–2017" : `2018–${Y}`; }, ["2012–2013", "2014–2015", "2016–2017", `2018–${Y}`]),
    p3: p3Of(T),
    placebo: { ...excessOf(placebo, (t) => monthOf(t.madeUp)), skipped: P.skipped.filter(inSample).length },
    swap: swapOf(T),
    finotive: finotiveOf(series, T, Y),
    stops: stopsOf(T),
  };
  return {
    L, Y, endMonth, excess, verdict: verdictOf(L, excess), sentence: sentenceOf(L, excess, m1),
    bars: { k: K_BARS[L - 1], d: D_BARS[L - 1], B: B_DROP }, expectedG: EXPECTED_G[L - 1],
    noNull: T.filter((t) => t.nullValue === null).map((t) => `${t.inst} ${iso(t.t0)}`), counts: S.counts, holes: S.holes,
    beside, rows: { TOMS: T, TOM: tom, TOMS7: seven, PLACEBO: placebo },
  };
}

/** R13's trade row. */
export const rowOf = (t) => ({
  index: t.inst, entryDate: iso(t.t0), entry: t.entry, risk: t.risk, kind: t.kind, exitDate: iso(t.exitDay), price: t.price, gap: t.gap,
  gross: t.gross, net5: t.net5, net1: t.net1, nullValue: t.nullValue, kept: t.kept, all: t.all, keptDays: t.keptDays.map(iso),
  ...(t.madeUp === undefined ? {} : { madeUpEntryDate: iso(t.madeUp) }),
});
/** trades.json's text: rows only, no instant, so a rerun reproduces its bytes (R6, R13). */
export const tradesTextOf = (rows) => `${JSON.stringify(Object.fromEntries(Object.entries(rows).map(([k, v]) => [k, v.map(rowOf)])))}\n`;

// ---- Check 1 (R12) ----

/** Check 1's lists for look L (its years: 2012 → 2025 at look 1, year Y after), by index, date and rule only. */
export function check1Of(series, L, Y) {
  const years = L === 1 ? Array.from({ length: Y - 2011 }, (_, j) => 2012 + j) : [Y];
  const inYears = (d) => years.includes(yearOf(d));
  const drops = [];
  const holidays = [];
  const spans = [];
  const firstOpens = [];
  for (const name of TWELVE) {
    const { rows: R, B } = series[name];
    for (const x of series[name].drops) if (inYears(x.day)) drops.push({ index: name, date: iso(x.day), why: x.why });
    for (let k = 0; k < R.day.length; k++) if (inYears(R.day[k]) && !isFlatRow(R, k) && /-(01-0[12]|12-2[56])$/.test(iso(R.day[k]))) holidays.push({ index: name, date: iso(R.day[k]) });
    for (const t of X.runTom(B, true, endMonthOf(Y)).trades) {
      const ke = t.k0 + 3;
      if (inYears(B.day[ke]) && B.day[ke] - B.day[t.k0] > 7) spans.push({ index: name, entry: iso(B.day[t.k0]), ke: iso(B.day[ke]) });
    }
    for (const y of years) {
      if (y <= byName(name).first) continue;
      let open = null;
      let close = null;
      for (let k = 0; k < R.day.length; k++) {
        if (isFlatRow(R, k)) continue;
        const ry = yearOf(R.day[k]);
        if (ry === y - 1) close = R.c[k];
        else if (ry === y && open === null) open = R.o[k];
      }
      const ok = open !== null && close !== null && open / close >= 0.5 && open / close <= 2;
      firstOpens.push({ index: name, year: y, level: ok ? "yes" : "no" });
    }
  }
  const tripped = JUDGED.filter((n) => drops.filter((x) => x.index === n).length > 5 || firstOpens.some((x) => x.index === n && x.level === "no"));
  return { years: [years[0], years.at(-1)], drops, holidays, spans, firstOpens, tripped, verdict: tripped.length > 0 ? "TRIPPED" : "PASSED" };
}

// ---- the freeze and the gate (R13) ----

/** Every file FROZEN.sha256 must name: this folder's and its subfolders' files but itself. */
export function requiredFiles(dir) {
  return fs.readdirSync(dir, { recursive: true }).map((f) => path.join(dir, f)).filter((f) => fs.statSync(f).isFile() && path.basename(f) !== "FROZEN.sha256");
}

/** R13: `xz --version` must report 5.8.2 for xz and liblzma. */
export function xzVersionProblems(text) {
  const l = text.split(/\r?\n/);
  return l[0] === `xz (XZ Utils) ${XZ_VERSION}` && l[1] === `liblzma ${XZ_VERSION}` ? [] : [`xz --version says ${JSON.stringify(text)}, not ${XZ_VERSION}`];
}
const fileSha = (p) => (fs.existsSync(p) ? sha256(fs.readFileSync(p)) : null);

/** R13: what is wrong with dir's FROZEN.sha256 (paths from repo, or absolute), or nothing. */
export function frozenListProblems(repo, dir, required, tools = { xz: XZ, liblzma: LIBLZMA }) {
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
    let m = /^xz (\S+) ([0-9a-f]{64})$/.exec(l);
    if (m !== null) {
      named.add("xz");
      if (m[1] !== XZ_VERSION || fileSha(tools.xz) !== m[2]) why.push(`${tools.xz}: not ${XZ_VERSION} with the listed SHA-256`);
      continue;
    }
    m = /^liblzma-5\.dll ([0-9a-f]{64})$/.exec(l);
    if (m !== null) {
      named.add("liblzma");
      if (fileSha(tools.liblzma) !== m[1]) why.push(`${tools.liblzma}: missing or its SHA-256 differs`);
      continue;
    }
    m = /^([0-9a-f]{64}) [ *](.+)$/.exec(l);
    if (m === null) {
      why.push(`not a list line: ${l}`);
      continue;
    }
    named.add(key(m[2]));
    if (fileSha(path.resolve(repo, m[2])) !== m[1]) why.push(`${m[2]}: missing or its SHA-256 differs`);
  }
  for (const k of ["node", "xz", "liblzma"]) if (!named.has(k)) why.push(`the list has no ${k} line`);
  for (const p of required) if (!named.has(key(p))) why.push(`the list leaves out ${p}`);
  if (named.has("xz")) why.push(...xzVersionProblems(execFileSync(tools.xz, ["--version"], { encoding: "utf8" })));
  return why;
}

const git = (repo, ...args) => execFileSync("git", args, { cwd: repo, encoding: "utf8" });
const tagsAtHead = (repo) => git(repo, "tag", "--points-at", "HEAD").split(/\r?\n/).filter((x) => x !== "");

/** R13: --check1's look, from the one tomh-freeze-L tag at HEAD; null when none or more than one. */
export function lookOfTags(tags) {
  const L = tags.map((t) => /^tomh-freeze-([1-6])$/.exec(t)).filter((m) => m !== null).map((m) => Number(m[1]));
  return L.length === 1 ? L[0] : null;
}

/** R13: the reasons --check1 and --look L refuse: the tag, a dirty folder, the list. */
export function freezeProblems(repo, dir, L) {
  const why = [];
  if (!tagsAtHead(repo).includes(tagOf(L))) why.push(`HEAD does not carry ${tagOf(L)}`);
  const rel = path.relative(repo, dir).split(path.sep).join("/");
  if (git(repo, "status", "--porcelain", "--untracked-files=all", "--", rel).trim() !== "") why.push(`${rel} is not clean`);
  return [...why, ...frozenListProblems(repo, dir, requiredFiles(dir))];
}

/** R1, R13: the year gate. 2011 without a look; for look L, 2024 + L only when the freeze checks pass. */
export function gateYear(L, repo = REPO, dir = HERE) {
  if (L === null) return { Y: EXPLORE_LAST, why: [] };
  const why = freezeProblems(repo, dir, L);
  return why.length > 0 ? { Y: null, why } : { Y: 2024 + L, why };
}

/** R13: no mode runs in 02:30–06:00Z or 10:25–11:15Z. */
export function timeProblems(d) {
  const m = d.getUTCHours() * 60 + d.getUTCMinutes();
  return CLOSED.some(([a, b]) => m >= a && m < b) ? [`${d.toISOString()} is inside 02:30–06:00Z or 10:25–11:15Z`] : [];
}

/** runs.log's lines (none when it does not exist); a line that does not parse stops the run. */
export const logLines = (log) => (fs.existsSync(log) ? fs.readFileSync(log, "utf8").split("\n").filter((x) => x !== "").map((x) => JSON.parse(x)) : []);
const lastLine = (lines, mode, look) => lines.filter((x) => x.mode === mode && x.look === look).at(-1);
const fileProblems = (l, name, sha) => (fileSha(path.join(l.folder, name)) === sha ? [] : [`${path.join(l.folder, name)}: missing or its SHA-256 differs from runs.log`]);

/** R13: what --look L needs from runs.log and the output folder: Check 1 PASSED at HEAD, look L − 1 WAIT, no look L. */
export function lookProblems(log, out, L, head) {
  const lines = logLines(log);
  const why = [];
  const c1 = lastLine(lines, "check1", L);
  if (c1 === undefined) why.push(`runs.log has no Check 1 line for look ${L}`);
  else {
    if (c1.commit !== head) why.push(`Check 1 ran at ${c1.commit}, HEAD is ${head}`);
    if (c1.verdict !== "PASSED") why.push(`Check 1 says ${c1.verdict}`);
    why.push(...fileProblems(c1, "run.json", c1.runJsonSha256));
  }
  if (L >= 2) {
    const p = lastLine(lines, "look", L - 1);
    if (p === undefined) why.push(`runs.log has no line for look ${L - 1}`);
    else {
      if (p.verdict !== "WAIT") why.push(`look ${L - 1} says ${p.verdict}`);
      why.push(...fileProblems(p, "run.json", p.runJsonSha256));
    }
  }
  if (lastLine(lines, "look", L) !== undefined) why.push(`runs.log already has look ${L}`);
  if (fs.existsSync(out) && fs.readdirSync(out).some((d) => d.startsWith(`look${L}-`) && fs.existsSync(path.join(out, d, "run.json")))) why.push(`a look${L}-* folder holds a run.json`);
  return why;
}

// ---- the report ----

const f = (x, d = 4) => (x === null || x === undefined || !Number.isFinite(x) ? "—" : (x < 0 ? "−" : "+") + Math.abs(x).toFixed(d));
const u = (x, d = 4) => (x === null || x === undefined || !Number.isFinite(x) ? "—" : x.toFixed(d));
const lineRow = (name, s) => `| ${name} | ${s.n} | ${f(s.m)} | ${u(s.se)} | ${s.G ?? "—"} | ${f(s.lo)} → ${f(s.hi)} |`;
const HEAD_ROW = ["| Line | n | estimate | SE | months | interval ± 1.96 SE |", "|---|---|---|---|---|---|"];

/** A look's report.md: page 1 (R7), then the lines beside (R8–R11). */
export function lookReport(a, title) {
  const d = a.excess;
  const b = a.beside;
  const fin = b.finotive;
  const atSize = (name, x) => `| ${name} | ${u(x.risk, 3)}% | ${f(x.returnAMonth, 3)}% | ${f(x.worstDay, 2)}% | ${u(x.worstFloat, 2)}% (strikes ${x.strikes}) | ${u(x.notional5, 0)}% |`;
  const lines = [
    `# TOM-H — ${title}`,
    "",
    `## Page 1: **${a.verdict}**`,
    "",
    `TOMS's clean excess over the turns of 2011-12 → ${a.Y}-11 (look ${a.L}): **m ${f(d.m)} R**, SE ${u(d.se)}, n ${d.n}, G ${d.G} (expected ${a.expectedG}), t ${u(d.t, 2)}.`,
    `The look's bars: KEEP when m − ${a.bars.k} × SE > 0 (here ${f(d.se === null ? null : d.m - a.bars.k * d.se)}); DROP when m + ${a.bars.d} × SE < ${a.bars.B} (here ${f(d.se === null ? null : d.m + a.bars.d * d.se)}).`,
    ...(a.sentence === null ? [] : ["", `"${a.sentence}".`]),
    "",
    `Trades without a clean candidate (left out): ${a.noNull.length ? a.noNull.join(", ") : "none"}.`,
    "",
    "## Beside, deciding nothing (R8)",
    "",
    ...HEAD_ROW,
    lineRow("TOM without the stop, clean excess", b.tom.excess),
    lineRow("TOM without the stop, m (net 5 bps)", b.tom.m5),
    lineRow("TOMS m at 1 bp", b.m1),
    lineRow("TOMS m at 5 bps", b.m5),
    ...Object.entries(b.byIndex).map(([k, v]) => lineRow(`TOMS ${k}`, v)),
    ...Object.entries(b.byYears).map(([k, v]) => lineRow(`TOMS, ke in ${k}`, v)),
    ...Object.entries(b.seven).map(([k, v]) => lineRow(`TOMS ${k} (the 7)`, v)),
    lineRow("TOMS, the 12 pooled", b.twelve),
    ...Object.entries(b.formats).map(([k, v]) => lineRow(`TOMS, format period ${k}`, v)),
    lineRow("P3: Friday entries", b.p3.friday),
    lineRow("P3: other days", b.p3.other),
    `| P3: Friday − other | — | ${f(b.p3.difference.m)} | ${u(b.p3.difference.se)} | — | ${f(b.p3.difference.lo)} → ${f(b.p3.difference.hi)} |`,
    lineRow(`the placebo (made-up turns 10 days late; skipped ${b.placebo.skipped})`, b.placebo),
    ...b.swap.map((s) => lineRow(`m at 1 bp after swap at ${(100 * s.rate).toFixed(1)}% a year (mean charge ${u(s.meanCharge)} R)`, s.after)),
    "",
    "P3, written before the look: on the explore years Friday entries gave +0.068 against +0.196, a difference of −0.128 R (SE 0.068, t −1.89).",
    "",
    `**The stops:** ${b.stops.stopped} of ${b.stops.trades} TOMS trades stopped (${u(100 * b.stops.shareStopped, 1)}%), ${b.stops.gapped} through a gap (${u(100 * b.stops.shareGapped, 1)}%); of ${b.stops.candidates} kept candidates, ${b.stops.candidatesStopped} stopped (${u(100 * b.stops.candShareStopped, 1)}%), ${b.stops.candidatesGapped} through a gap (${u(100 * b.stops.candShareGapped, 1)}%).`,
    "",
    `**Finotive's arithmetic (R11):** marked drawdown ${u(fin.drawdown, 2)} R; the worst day ${f(fin.worstDayR, 2)} R (${fin.worstDayDate}), which breaks 4.5% above ${u(fin.breaksAbove, 2)}% a trade; ${u(fin.perMonth, 2)} trades a month.`,
    "",
    "| Size | risk a trade | paper return a month | worst day vs −4.5% | worst floating loss a symbol vs 2% | 5 open, notional vs 3,000% |",
    "|---|---|---|---|---|---|",
    atSize("9% at the drawdown", fin.r9),
    atSize("9% at twice the drawdown", fin.r18),
    "",
    `**Inactivity:** the longest stretch without an execution ${fin.inactivity.longestStretch} days (from ${fin.inactivity.longestFrom}); openings more than 30 days apart ${fin.inactivity.openingsApart30} of ${fin.inactivity.openings}.`,
    "",
    `**Counts (whole series, TOMS):** ${Object.entries(a.counts).map(([k, v]) => `${k} ${JSON.stringify(v)}`).join("; ")}. Holes: ${a.holes.length ? a.holes.join(", ") : "none"}.`,
    "",
  ];
  return `${lines.join("\n")}\n`;
}

// ---- the runs ----

function writeJson(dir, name, obj) {
  const p = path.join(dir, name);
  fs.writeFileSync(p, `${JSON.stringify(obj, null, 1)}\n`);
  return p;
}
function outDir(mode, written) {
  const dir = `${OUT}/${mode}-${written.replace(/[:.]/g, "-")}`;
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}
const meta = (mode, written) => ({ mode, written, commit: git(REPO, "rev-parse", "HEAD").trim(), node: process.version, xz: execFileSync(XZ, ["--version"], { encoding: "utf8" }).trim() });
function refusedBy(why) {
  if (why.length === 0) return false;
  console.log(JSON.stringify({ refused: why }));
  return true;
}
const same = (s, want) => s.n === want.n && u(s.m) === want.m && u(s.se) === want.se && (want.t === undefined || u(s.t, 2) === want.t);

/** Check 2: the explore trades against SCREEN-6's rows (index, entry date, net(5) exactly), row by row. */
export function rowDiffs(mine, ref) {
  const out = [];
  if (mine.length !== ref.length) out.push(`${mine.length} trades, SCREEN-6 ${ref.length}`);
  for (let j = 0; j < Math.min(mine.length, ref.length); j++) {
    const a = mine[j];
    const b = ref[j];
    if (a.inst !== b.inst || iso(a.t0) !== b.entryDay || a.net5 !== b.net5) out.push(`row ${j}: ${a.inst} ${iso(a.t0)} against ${b.inst} ${b.entryDay}`);
  }
  return out;
}

function runCheck2() {
  const { Y } = gateYear(null);
  const { series, opened } = loadSeries(JUDGED, Y);
  const ref = JSON.parse(fs.readFileSync(path.join(HERE, "ref", "screen6-trades.json"), "utf8"));
  const written = new Date().toISOString();
  const res = {};
  for (const [key, withStop] of [["TOM", false], ["TOMS", true]]) {
    const r = tomTrades(series, JUDGED, withStop, endMonthOf(Y));
    const diffs = rowDiffs(r.trades, ref[key]);
    const excess = excessOf(r.trades);
    res[key] = { trades: r.trades, diffs: diffs.slice(0, 20), nDiffs: diffs.length, excess, m5: statOf(r.trades, (t) => t.net5), pass: diffs.length === 0 && same(excess, CHECK2[key]), counts: r.counts };
  }
  const pass = res.TOM.pass && res.TOMS.pass;
  const dir = outDir("check2", written);
  fs.writeFileSync(path.join(dir, "trades.json"), tradesTextOf({ TOMS: res.TOMS.trades, TOM: res.TOM.trades }));
  const report = ["# TOM-H — Check 2", "", `**${pass ? "PASS" : "FAIL"}**`, "", ...HEAD_ROW];
  for (const key of ["TOM", "TOMS"]) report.push(lineRow(`${key} clean excess (want n ${CHECK2[key].n}, +${CHECK2[key].m}, SE ${CHECK2[key].se})`, res[key].excess), lineRow(`${key} m (net 5 bps)`, res[key].m5));
  report.push("", ...["TOM", "TOMS"].map((key) => `${key}: ${res[key].trades.length} trades; rows differing from SCREEN-6's: ${res[key].nDiffs}.`), "");
  fs.writeFileSync(path.join(dir, "report.md"), `${report.join("\n")}\n`);
  writeJson(dir, "run.json", { ...meta("check2", written), Y, pass, ...Object.fromEntries(Object.entries(res).map(([k, v]) => [k, { ...v, trades: undefined }])), opened });
  console.log(JSON.stringify({ check2: pass ? "PASS" : "FAIL", TOM: { ...res.TOM.excess, nDiffs: res.TOM.nDiffs }, TOMS: { ...res.TOMS.excess, nDiffs: res.TOMS.nDiffs }, out: dir }));
  return pass ? 0 : 2;
}

function runPlacebo() {
  const { Y } = gateYear(null);
  const { series, opened } = loadSeries(JUDGED, Y);
  const written = new Date().toISOString();
  const P = placeboOf(series, JUDGED, endMonthOf(Y));
  const s = excessOf(P.trades, (t) => monthOf(t.madeUp));
  const pass = same(s, PLACEBO);
  const dir = outDir("placebo", written);
  fs.writeFileSync(path.join(dir, "trades.json"), tradesTextOf({ PLACEBO: P.trades }));
  const report = ["# TOM-H — the placebo (R10), explore years", "", `**${pass ? "PASS" : "FAIL"}** (want n ${PLACEBO.n}, +${PLACEBO.m}, SE ${PLACEBO.se}, t ${PLACEBO.t})`, "", ...HEAD_ROW, lineRow("made-up turns 10 days late", s), "", `Skipped (a real window touched): ${P.skipped.length}: ${P.skipped.map((t) => `${t.inst} ${iso(t.t0)}`).join(", ")}.`, ""];
  fs.writeFileSync(path.join(dir, "report.md"), `${report.join("\n")}\n`);
  writeJson(dir, "run.json", { ...meta("placebo", written), Y, pass, placebo: s, skipped: P.skipped.length, opened });
  console.log(JSON.stringify({ placebo: pass ? "PASS" : "FAIL", ...s, skipped: P.skipped.length, out: dir }));
  return pass ? 0 : 2;
}

function runSunday() {
  const { Y } = gateYear(null);
  const { series, opened } = loadSeries(CROSS, Y);
  const written = new Date().toISOString();
  const r = tomTrades(series, CROSS, true, endMonthOf(Y));
  const s = excessOf(r.trades);
  const fold = Object.fromEntries(CROSS.map((n) => [n, series[n].fold]));
  const dir = outDir("sunday", written);
  fs.writeFileSync(path.join(dir, "trades.json"), tradesTextOf({ TOMS: r.trades }));
  const report = ["# TOM-H — the Sunday-row cross-check (R12), deciding nothing", "", ...HEAD_ROW, lineRow("TOMS on XAUUSD and EURUSD 1999–2011, clean excess", s), "", `Folds: ${JSON.stringify(fold)}. Counts: ${JSON.stringify(r.counts)}.`, ""];
  fs.writeFileSync(path.join(dir, "report.md"), `${report.join("\n")}\n`);
  writeJson(dir, "run.json", { ...meta("sunday", written), Y, excess: s, m5: statOf(r.trades, (t) => t.net5), fold, counts: r.counts, opened });
  console.log(JSON.stringify({ sunday: s, trades: r.trades.length, fold, out: dir }));
  return 0;
}

function appendLog(line) {
  fs.mkdirSync(OUT, { recursive: true });
  fs.appendFileSync(LOG, `${JSON.stringify(line)}\n`);
}

/** Check 1's report.md: the verdict, then its four lists (R12). */
export function check1Report(c, L) {
  const no = c.firstOpens.filter((x) => x.level === "no");
  const lines = [
    `# TOM-H — Check 1 for look ${L} (${c.years[0]} → ${c.years[1]}), deciding nothing`, "", `**${c.verdict}**${c.tripped.length ? ` on ${c.tripped.join(", ")}` : ""}`, "",
    `Bars the cleaning rule drops (${c.drops.length}): ${c.drops.map((x) => `${x.index} ${x.date} ${x.why}`).join(", ") || "none"}.`, "",
    `Non-flat rows dated 1–2 January or 25–26 December (${c.holidays.length}): ${c.holidays.map((x) => `${x.index} ${x.date}`).join(", ") || "none"}.`, "",
    `TOMS trades whose 4 bars span more than 7 days (${c.spans.length}): ${c.spans.map((x) => `${x.index} ${x.entry} → ${x.ke}`).join(", ") || "none"}.`, "",
    `The year's first open within 0.5–2 times the previous year's last close: ${no.length} "no" (${no.map((x) => `${x.index} ${x.year}`).join(", ") || "none"}) of ${c.firstOpens.length}.`, "",
  ];
  return `${lines.join("\n")}\n`;
}

function runCheck1() {
  const L = lookOfTags(tagsAtHead(REPO));
  if (L === null) {
    refusedBy(["HEAD carries no single tomh-freeze-L tag"]);
    return 3;
  }
  const g = gateYear(L);
  if (refusedBy(g.why)) return 3;
  const { series, opened } = loadSeries(TWELVE, g.Y);
  const c = check1Of(series, L, g.Y);
  const written = new Date().toISOString();
  const dir = outDir("check1", written);
  fs.writeFileSync(path.join(dir, "report.md"), check1Report(c, L));
  const mt = meta("check1", written);
  const run = writeJson(dir, "run.json", { ...mt, look: L, Y: g.Y, ...c, opened });
  appendLog({ mode: "check1", look: L, instant: written, folder: dir, commit: mt.commit, verdict: c.verdict, runJsonSha256: sha256(fs.readFileSync(run)), tradesJsonSha256: null });
  console.log(JSON.stringify({ check1: c.verdict, look: L, tripped: c.tripped, drops: c.drops.length, holidays: c.holidays.length, spans: c.spans.length, out: dir }));
  return 0;
}

function runLook(L) {
  const head = git(REPO, "rev-parse", "HEAD").trim();
  const g = gateYear(L);
  if (refusedBy([...g.why, ...lookProblems(LOG, OUT, L, head)])) return 3;
  const manifest = manifestOf();
  const opened = [];
  let recomputed = null;
  if (L >= 2) {
    const prev = loadSeries(TWELVE, g.Y - 1, manifest);
    opened.push(...prev.opened);
    const sha = sha256(Buffer.from(tradesTextOf(analyse(prev.series, L - 1, g.Y - 1).rows)));
    const line = lastLine(logLines(LOG), "look", L - 1);
    if (refusedBy(sha === line.tradesJsonSha256 ? [] : [`look ${L - 1} recomputed gives trades.json ${sha}, runs.log says ${line.tradesJsonSha256}`])) return 3;
    recomputed = { look: L - 1, tradesJsonSha256: sha };
  }
  const { series, opened: o } = loadSeries(TWELVE, g.Y, manifest);
  opened.push(...o);
  const a = analyse(series, L, g.Y);
  const written = new Date().toISOString();
  const dir = outDir(`look${L}`, written);
  const tradesFile = path.join(dir, "trades.json");
  fs.writeFileSync(tradesFile, tradesTextOf(a.rows));
  fs.writeFileSync(path.join(dir, "report.md"), lookReport(a, `look ${L} (${written})`));
  const run = writeJson(dir, "run.json", { ...meta("look", written), look: L, ...a, rows: undefined, recomputed, opened });
  appendLog({ mode: "look", look: L, instant: written, folder: dir, commit: head, verdict: a.verdict, runJsonSha256: sha256(fs.readFileSync(run)), tradesJsonSha256: sha256(fs.readFileSync(tradesFile)) });
  console.log(JSON.stringify({ look: L, verdict: a.verdict, n: a.excess.n, m: a.excess.m, se: a.excess.se, G: a.excess.G, out: dir }));
  return 0;
}

const MODES = { "--check2": runCheck2, "--placebo": runPlacebo, "--sunday": runSunday, "--check1": runCheck1 };

/** The command line: a mode, and for --look its number 1–6. */
export function modeOf(args) {
  if (args[0] === "--look") return args.length === 2 && /^[1-6]$/.test(args[1]) ? { mode: runLook, arg: Number(args[1]) } : null;
  return args.length === 1 && Object.hasOwn(MODES, args[0]) ? { mode: MODES[args[0]], arg: undefined } : null;
}

function main(args) {
  const m = modeOf(args);
  if (m === null) {
    console.log("usage: node --max-old-space-size=4096 tomh.mjs --check2 | --placebo | --sunday | --check1 | --look L");
    return 3;
  }
  const why = timeProblems(new Date());
  if (v8.getHeapStatistics().heap_size_limit < 4096 * 1024 ** 2) why.push("run with --max-old-space-size=4096");
  if (refusedBy(why)) return 3;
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
