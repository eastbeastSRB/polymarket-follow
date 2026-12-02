// COMP-H: the lean frozen test of D, SCREEN-1's COMPRESSION D (rules.md R1–R14; the plan
// docs/reviews/comp-h-plan-2026-12-02.md, its sections 6–8 and 10 and its addendum, section 14).
// Watch only: it reads public data files already held on disk and writes its results.
//   node --max-old-space-size=8192 apps/poller/comph/comph.mjs --e | --counts | --placebo | --decide
// --e        check 2: D, V1 and V2 on E against ref/e-ref.json; E's beside lines to a file
// --counts   check 1: D's signals on A and S without any price after a signal, against
//            ref/plan-counts.json; the jump list (check 5)
// --placebo  check 4: D on a seeded random walk
// --decide   the one run; it refuses unless frozen (R14)
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import v8 from "node:v8";
import { barsOf, fundingPaid, mean, median, priceAt, priceTrade, rng, seClustered, tradeOf, trailingQuantile } from "./lib.mjs";
import { candleRange, candleVolume, stackOf, volumeBars } from "./lib2.mjs";
import { binanceInto, binanceManifest, ctxsInto, ctxsManifest, emptySeries, heldFile, LZ4, loadDecoder, MIN, sha256, unzipOne } from "./read.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "../../..");
const DATA = "F:/polymarket-follow-research";
const OUT = `${DATA}/COMP-H`;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const day = (s) => Date.parse(`${s}T00:00:00Z`);
const iso = (t) => new Date(t).toISOString().slice(0, 16) + "Z";
export const COINS = ["BTC", "ETH"];
export const TAG = "comph-freeze-1";
const Z = 2.58;
const B = 0.15;
const LIMIT = 2880;
const COSTS = [20, 10, 60];
const FLIPS = 2000;
const DRAWS = 200;
const SWAPS = [0, 0.1, 0.2, 0.3];
const Y2020 = day("2020-01-01");
/** SCREEN-1's split of E into halves. */
const HALF = day("2025-12-13");
/** 02:30–06:00Z and 10:25–11:15Z, in minutes of the UTC day: no heavy read runs then. */
const CLOSED = [
  [150, 360],
  [625, 675],
];

export const STORES = {
  BINANCE: { manifest: `${DATA}/BINANCE/manifest.tsv`, zips: `${DATA}/BINANCE/zips`, sha: "94e0934fe23e1f845d004f36bcb09d811fef04a91f24ee46ca3cb606db03311c" },
  WAVEH: { manifest: `${DATA}/WAVE-H/store/manifest.jsonl`, root: `${DATA}/WAVE-H/store`, sha: "5e4bd9e9fcdd5e5a70c7387c74c480263a2227b949447da5179185c36b082b0b" },
  EARLY: { manifest: `${DATA}/EARLY/store/manifest.jsonl`, root: `${DATA}/EARLY/store`, sha: "e2b1f213f2c78becfcf5021c5f0595cb6c340857fa266f4e1e2e3d6587c102d4" },
  FRESH: { manifest: `${DATA}/FRESH/store/manifest.jsonl`, root: `${DATA}/FRESH/store`, sha: "6ed21b8ddef2eb4cd47e1574c3f47faa20955bab4372612c0bfcf47e8ebb7aed" },
};
/** R3: each segment's grid, its stores in time (a part runs to the next part's start) and its decide start. */
export const SEGMENTS = {
  E: { name: "E", G: day("2025-05-25"), end: day("2026-05-29"), decide: day("2025-06-30"), parts: [{ src: "E", store: "WAVEH", from: day("2025-05-25"), files: 369 }] },
  A: {
    name: "A", G: day("2017-08-17"), end: day("2025-05-25"), decide: day("2017-11-15"), join: day("2023-05-20"),
    parts: [{ src: "A1", store: "BINANCE", from: day("2017-08-17"), files: 140 }, { src: "A2", store: "EARLY", from: day("2023-05-20"), files: 736 }],
  },
  S: {
    name: "S", G: day("2025-05-25"), end: day("2026-09-15"), decide: day("2026-05-29"),
    parts: [{ src: "S", store: "WAVEH", from: day("2025-05-25"), files: 369 }, { src: "S", store: "FRESH", from: day("2026-05-29"), files: 108 }],
  },
};
/** R9: V2 needs minute volume: Binance's (A1), and SCREEN-2's on E (ref/e-vol1h.json). */
const V2_SOURCES = new Set(["A1", "E"]);

// ---- the segment: series, bars, boxes, stacks and D's signals ----

/** A segment's runtime frame: slots, the decide ranges of its sources, and (once read) its coins. */
export function frameOf(def) {
  const slot = (t) => (t - def.G) / MIN;
  const sources = {};
  def.parts.forEach((p, i) => {
    const until = def.parts[i + 1]?.from ?? def.end;
    const from = Math.max(p.from, def.decide);
    if (from < until) sources[p.src] = { from: Math.min(sources[p.src]?.from ?? from, from), until };
  });
  return { ...def, N: slot(def.end), decideSlot: slot(def.decide), joinSlot: def.join === undefined ? undefined : slot(def.join), sources };
}

async function whenOpen() {
  for (;;) {
    const d = new Date();
    const m = d.getUTCHours() * 60 + d.getUTCMinutes();
    if (!CLOSED.some(([a, b]) => m >= a && m < b)) return;
    await new Promise((r) => setTimeout(r, 30_000));
  }
}

/** R1–R3: a segment's BTC and ETH series, every file held to its manifest. */
async function readSegment(seg) {
  const decodeAll = await loadDecoder();
  const coins = { BTC: emptySeries(seg.N), ETH: emptySeries(seg.N) };
  const read = { files: {}, rowsDropped: 0, klinesDropped: 0 };
  for (const [i, part] of seg.parts.entries()) {
    const until = seg.parts[i + 1]?.from ?? seg.end;
    const st = STORES[part.store];
    let files = 0;
    if (part.store === "BINANCE") {
      for (const [file, line] of binanceManifest(st.manifest, st.sha)) {
        const coin = { BTCUSDT: "BTC", ETHUSDT: "ETH" }[file.split("-")[0]];
        if (coin === undefined) throw new Error(`${file}: not a BTC or ETH file`);
        await whenOpen();
        const csv = file.replace(/\.zip$/, ".csv");
        read.klinesDropped += binanceInto(coins[coin], unzipOne(heldFile(`${st.zips}/${file}`, line.sha256, line.bytes), csv), csv, seg.G, until);
        files += 1;
      }
    } else {
      const man = ctxsManifest(st.manifest, st.sha);
      for (const d of [...man.keys()].sort()) {
        const t = Date.UTC(+d.slice(0, 4), +d.slice(4, 6) - 1, +d.slice(6, 8));
        if (t < part.from || t >= until) continue;
        const line = man.get(d);
        await whenOpen();
        const text = decodeAll(heldFile(`${st.root}/${line.key}`, line.sha256, line.bytes)).toString("latin1");
        read.rowsDropped += ctxsInto(coins, text, line.key, seg.G, part.from, until);
        files += 1;
      }
    }
    if (files !== part.files) throw new Error(`${seg.name}/${part.store}: ${files} files, not ${part.files}`);
    read.files[part.store] = files;
  }
  for (const c of COINS) delete coins[c].stamp;
  return { coins, read };
}

/** SCREEN-1's zonesOf (1H, Z 24, P20 over 2,160 bars, at least 720). */
function zonesOf(bars) {
  const zh = new Float64Array(bars.n).fill(NaN);
  const zl = new Float64Array(bars.n).fill(NaN);
  const width = new Float64Array(bars.n).fill(NaN);
  for (let t = 23; t < bars.n; t++) {
    let hi = -Infinity;
    let lo = Infinity;
    let ok = true;
    for (let j = t - 23; j <= t; j++) {
      if (Number.isNaN(bars.h[j])) ok = false;
      else (hi = Math.max(hi, bars.h[j])), (lo = Math.min(lo, bars.l[j]));
    }
    if (!ok || Number.isNaN(bars.c[t])) continue;
    zh[t] = hi;
    zl[t] = lo;
    width[t] = (hi - lo) / bars.c[t];
  }
  return { zh, zl, width, q20: trailingQuantile(width, 2160, 0.2, 720) };
}

/** R4's scan (SCREEN-2's breakoutsOf for D): one signal an episode, re-armed by a bar not compressed. */
export function breakoutsOf(z, c) {
  const out = [];
  let armed = true;
  for (let t = 24; t + 1 < c.length; t++) {
    if (!(z.width[t] <= z.q20[t])) {
      armed = true;
      continue;
    }
    if (!armed) continue;
    const side = c[t + 1] > z.zh[t] ? 1 : c[t + 1] < z.zl[t] ? -1 : 0;
    if (side === 0) continue;
    armed = false;
    out.push({ t, side });
  }
  return out;
}

/** A coin's bars, box, stacks, hourly volume and signals (R4, R9). */
export function deriveCoin(coin, d, v1) {
  d.bars1 = barsOf(d.px, 60);
  d.z = zonesOf(d.bars1);
  d.s1 = stackOf(d.bars1.c, [21, 50, 200]).st;
  d.s4 = stackOf(barsOf(d.px, 240).c, [21, 50, 200]).st;
  d.v1 = v1 ?? volumeBars(d.vol, 60);
  d.signals = breakoutsOf(d.z, d.bars1.c).map(({ t, side }) => {
    const sig = (t + 2) * 60;
    return {
      coin, t, side, sig, boxFirst: (t - 23) * 60, zh: d.z.zh[t], zl: d.z.zl[t], stop: side > 0 ? d.z.zl[t] : d.z.zh[t],
      v1: d.s1[t + 1] === side && d.s4[Math.floor(sig / 240) - 1] === side,
      v2: candleRange(d.bars1.h, d.bars1.l, t + 1, 24) && candleVolume(d.v1, t + 1, 1.5),
    };
  });
}

/** A segment read and derived; on E, V2's volume comes from ref/e-vol1h.json. */
async function loadSegment(name) {
  const seg = frameOf(SEGMENTS[name]);
  const { coins, read } = await readSegment(seg);
  const eVol = name === "E" ? JSON.parse(fs.readFileSync(path.join(HERE, "ref/e-vol1h.json"), "utf8")) : null;
  for (const c of COINS) deriveCoin(c, coins[c], eVol === null ? undefined : Float64Array.from(eVol[c]));
  return { ...seg, coins, read, ticks: ticksOf(seg, coins) };
}

/** One typical minute's move a source and coin: the median |change| between consecutive rows, every 7th slot. */
function ticksOf(seg, coins) {
  const out = {};
  for (const [src, r] of Object.entries(seg.sources)) {
    out[src] = {};
    for (const c of COINS) {
      const px = coins[c].px;
      const moves = [];
      for (let s = (r.from - seg.G) / MIN + 1; s < (r.until - seg.G) / MIN; s += 7) if (px[s] > 0 && px[s - 1] > 0) moves.push(Math.abs(px[s] - px[s - 1]));
      out[src][c] = median(moves);
    }
  }
  return out;
}

// ---- trades ----

/** R5: the reason an entry slot is not a decide trade's, or null. */
export function skipOf(seg, entrySlot, boxFirst) {
  if (entrySlot < seg.decideSlot) return "beforeDecide";
  if (entrySlot + LIMIT + 5 >= seg.N) return "pastEnd";
  if (seg.joinSlot !== undefined && boxFirst < seg.joinSlot && seg.joinSlot <= entrySlot + LIMIT + 5) return "acrossJoin";
  return null;
}
export const srcOf = (seg, slot) => seg.parts.findLast((p) => p.from <= seg.G + slot * MIN).src;

/** SCREEN-1's make(), with R5's skips: a trade at delay d and k, or the reason there is none. */
export function make(seg, d, b, o) {
  const e = priceAt(d.px, b.sig + o.delay);
  if (e === null) return "noEntryRow";
  const why = skipOf(seg, e.slot, b.boxFirst);
  if (why !== null) return why;
  const t = tradeOf({ coin: b.coin, side: b.side, k: o.k, limitSlots: LIMIT, sig: b.sig, entrySlot: e.slot, entry: e.price, stop: b.stop });
  if (t === null) return "stopPassedAtEntry";
  return Object.assign(t, { seg, src: srcOf(seg, e.slot), b });
}

export const entryAt = (t) => t.seg.G + t.entrySlot * MIN;
export const exitAt = (t) => t.seg.G + t.exitSlot * MIN;
const byEntry = (a, b) => entryAt(a) - entryAt(b);

/** D's trades on the segments at delay d and k, in R5's order, priced (R6), and the skips. */
function tradesOf(segs, o) {
  const ts = [];
  const skipped = {};
  for (const seg of segs)
    for (const c of COINS)
      for (const b of seg.coins[c].signals) {
        const r = make(seg, seg.coins[c], b, o);
        if (typeof r === "string") skipped[`${seg.name}.${r}`] = (skipped[`${seg.name}.${r}`] ?? 0) + 1;
        else ts.push(r);
      }
  ts.sort(byEntry);
  return { ts: ts.map((t) => priceTrade(t.seg.coins[t.coin], t, COSTS)), raw: ts, skipped };
}

/** R10: D's walk, with the back-in exit due from 15·i + 20 for the first counted 15-minute bar back inside the box. */
export function simulateBackIn(px, c15, t) {
  const end = t.entrySlot + t.limitSlots;
  let due = Infinity;
  for (let i = Math.floor(t.entrySlot / 15) + 1; 15 * i + 20 <= end + 5 && i < c15.length; i++) {
    const c = c15[i];
    if (t.side > 0 ? c <= t.b.zh : c >= t.b.zl) {
      due = 15 * i + 20;
      break;
    }
  }
  let last = t.entrySlot;
  for (let s = t.entrySlot + 1; s <= end + 5 && s < px.length; s++) {
    const p = px[s];
    if (!(p > 0)) continue;
    if (t.side * (p - t.stop) <= 0) return { kind: "loss", exitSlot: s, exit: s - last - 1 > 0 ? p : t.stop };
    if (t.side * (p - t.target) >= 0) return { kind: "win", exitSlot: s, exit: t.target };
    if (s >= due) return { kind: "back", exitSlot: s, exit: p };
    if (s >= end) return { kind: "time", exitSlot: s, exit: p };
    last = s;
  }
  return { kind: "time", exitSlot: last, exit: px[last] };
}

/** EXIT-BACK-IN priced as lib.priceTrade prices D. */
function priceBackIn(t) {
  const d = t.seg.coins[t.coin];
  d.c15 ??= barsOf(d.px, 15).c;
  const risk = t.side * (t.entry - t.stop);
  const sim = simulateBackIn(d.px, d.c15, t);
  const gross = (t.side * (sim.exit - t.entry)) / risk;
  const fundR = fundingPaid(d.fund, d.oracle, t.entrySlot, sim.exitSlot, t.side) / risk;
  const net = {};
  for (const c of COSTS) net[c] = gross - (c / 10_000) * (t.entry / risk) - fundR;
  return { ...t, risk, ...sim, gross, fundR, net };
}

// ---- statistics ----

const R = (t, c = 20) => t.net[c];
const dayKey = (t) => Math.floor(entryAt(t) / DAY);
const hourOf = (t) => new Date(entryAt(t)).getUTCHours();
const yearOf = (t) => new Date(entryAt(t)).getUTCFullYear();
function line(ts, c = 20) {
  const x = ts.map((t) => R(t, c));
  return { n: ts.length, mean: mean(x), se: seClustered(x, ts.map(dayKey)) };
}
const short = (l) => ({ n: l.n, mean: +l.mean.toFixed(3), se: +l.se.toFixed(3) });
const hashSeed = (s) => [...s].reduce((a, ch) => (Math.imul(a, 31) + ch.charCodeAt(0)) >>> 0, 7);

/** R7's clusters: each trade's component of the graph linking the same UTC entry day or overlapping [entry, exit]. */
export function clustersOf(ts) {
  const up = ts.map((_, i) => i);
  const find = (i) => {
    while (up[i] !== i) i = up[i] = up[up[i]];
    return i;
  };
  const join = (i, j) => void (up[find(i)] = find(j));
  const firstOfDay = new Map();
  ts.forEach((t, i) => (firstOfDay.has(dayKey(t)) ? join(i, firstOfDay.get(dayKey(t))) : firstOfDay.set(dayKey(t), i)));
  const order = ts.map((_, i) => i).sort((a, b) => entryAt(ts[a]) - entryAt(ts[b]));
  let reach = -1;
  for (const i of order) {
    if (reach >= 0 && entryAt(ts[i]) <= exitAt(ts[reach])) join(i, reach);
    if (reach < 0 || exitAt(ts[i]) > exitAt(ts[reach])) reach = i;
  }
  return ts.map((_, i) => find(i));
}

/** A line: n, m and SE with R7's clusters, of a value a trade (net(20) unless given). */
export function lineOf(ts, val = (t) => R(t)) {
  const x = ts.map(val);
  const keys = clustersOf(ts);
  return { n: ts.length, m: mean(x), se: seClustered(x, keys), clusters: new Set(keys).size };
}

/** R8. */
export const verdictOf = (m, se) => (m + Z * se < B ? "DROP" : m - Z * se > 0 ? "KEEP" : "TOO FEW TO TELL");

/** SCREEN-1's stats(), unchanged but for the segment's slots and ranges, its halves and the FILTER fields left out. */
function stats(ts, k, seedName, firstHalf) {
  const x = ts.map((t) => R(t));
  const wins = ts.filter((t) => t.kind === "win").length;
  const losses = ts.filter((t) => t.kind === "loss").length;
  const p0 = 1 / (k + 1);
  const resolved = wins + losses;
  const all = line(ts);
  // Null 2: the coin flip at the same instants (the opposite side, the same risk mirrored).
  const opp = ts.map((t) => priceTrade(t.seg.coins[t.coin], { ...t, side: -t.side, stop: t.entry + t.side * (t.entry - t.stop), target: t.entry - t.side * k * (t.side * (t.entry - t.stop)) }, [20]));
  const flipMean = mean(ts.map((t, i) => (R(t) + R(opp[i])) / 2));
  const rand = rng(hashSeed(`${seedName}|flip`));
  let atLeast = 0;
  for (let j = 0; j < FLIPS; j++) {
    let s = 0;
    for (let i = 0; i < ts.length; i++) s += rand() < 0.5 ? R(ts[i]) : R(opp[i]);
    if (s / ts.length >= all.mean) atLeast++;
  }
  // Null 3: the same side at random minutes of the same calendar month, inside the trade's own source.
  const rd = rng(hashSeed(`${seedName}|drift`));
  const reps = new Float64Array(DRAWS);
  for (const t of ts) {
    const G = t.seg.G;
    const src = t.seg.sources[t.src];
    const dt = new Date(entryAt(t));
    const m0 = Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth(), 1);
    const m1 = Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth() + 1, 1);
    const a = (Math.max(m0, src.from) - G) / MIN;
    const b = Math.min((m1 - G) / MIN, (src.until - G) / MIN - t.limitSlots - 6);
    const rel = (t.side * (t.entry - t.stop)) / t.entry;
    const ser = t.seg.coins[t.coin];
    for (let j = 0; j < DRAWS; j++) {
      let s = -1;
      for (let tries = 0; tries < 50 && s < 0; tries++) {
        const c = a + Math.floor(rd() * (b - a));
        if (ser.px[c] > 0) s = c;
      }
      if (s < 0) throw new Error("no row for the drift null");
      const e = ser.px[s];
      const stop = e - t.side * rel * e;
      const p = priceTrade(ser, { ...t, entrySlot: s, entry: e, stop, target: e + t.side * k * rel * e }, [20]);
      reps[j] += R(p) / ts.length;
    }
  }
  const driftMean = mean([...reps]);
  const driftSd = Math.sqrt(mean([...reps].map((v) => (v - driftMean) ** 2)) * (DRAWS / (DRAWS - 1)));
  const sub = (f) => short(line(ts.filter(f)));
  const inWindow = (t) => {
    const a = entryAt(t);
    const b = exitAt(t);
    for (let d0 = Math.floor(a / DAY) * DAY; d0 <= b; d0 += DAY) if (a < d0 + 23 * HOUR && b >= d0 + 21 * HOUR) return true;
    return false;
  };
  const tick = (t) => t.seg.ticks[t.src][t.coin];
  const byDay = new Map();
  ts.forEach((t) => byDay.set(dayKey(t), (byDay.get(dayKey(t)) ?? 0) + R(t)));
  const best2 = new Set([...byDay].sort((p, q) => q[1] - p[1]).slice(0, 2).map(([d]) => d));
  return {
    n: ts.length, wins, losses, timeouts: ts.length - wins - losses,
    winRate: wins / ts.length,
    resolvedWinRate: wins / resolved, nullWinRate: p0, winZ: (wins / resolved - p0) / Math.sqrt((p0 * (1 - p0)) / resolved),
    mean20: all.mean, mean10: mean(ts.map((t) => R(t, 10))), mean60: mean(ts.map((t) => R(t, 60))),
    median20: median(x), se20: all.se,
    grossMean: mean(ts.map((t) => t.gross)), fundingMeanR: mean(ts.map((t) => t.fundR)), costMeanR20: mean(ts.map((t) => (0.002 * t.entry) / t.risk)),
    flipNullMean: flipMean, flipP: atLeast / FLIPS,
    driftNullMean: driftMean, driftNullSd: driftSd, excess: all.mean - driftMean, excessSe: Math.sqrt(all.se ** 2 + driftSd ** 2),
    long: sub((t) => t.side > 0), short: sub((t) => t.side < 0),
    half1: sub(firstHalf), half2: sub((t) => !firstHalf(t)),
    awake: sub((t) => hourOf(t) >= 7 && hourOf(t) < 22), asleep: sub((t) => hourOf(t) < 7 || hourOf(t) >= 22),
    byCoin: Object.fromEntries([...new Set(ts.map((t) => t.coin))].map((c) => [c, sub((t) => t.coin === c)])),
    entries2123: ts.filter((t) => [21, 22].includes(hourOf(t))).length, heldAcross2123: ts.filter(inWindow).length,
    heldUnder120s: ts.filter((t) => t.exitSlot - t.entrySlot <= 1).length,
    nearStopOneMinute: ts.filter((t) => t.kind !== "loss" && t.nearStop <= tick(t)).length,
    nearTargetOneMinute: ts.filter((t) => t.kind !== "win" && t.nearTarget <= tick(t)).length,
    gapOver5: ts.filter((t) => t.maxGap > 5).length, gapStops: ts.filter((t) => t.gapStop).length,
    withoutBest2Days: mean(ts.filter((t) => !best2.has(dayKey(t))).map((t) => R(t))),
    medianHoldH: median(ts.map((t) => (t.exitSlot - t.entrySlot) / 60)),
    medianRiskPct: median(ts.map((t) => (100 * t.risk) / t.entry)),
  };
}

/** R13: 17:00 New York on the calendar day starting at d0 (00:00Z), as a UTC instant. */
export function nyFive(d0) {
  const d = new Date(d0);
  const [y, m, dd] = [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()];
  const sunday = (mon, from) => from + ((7 - new Date(Date.UTC(y, mon, from)).getUTCDay()) % 7);
  const summer = (m > 2 && m < 10) || (m === 2 && dd >= sunday(2, 8)) || (m === 10 && dd < sunday(10, 1));
  return d0 + (summer ? 21 : 22) * HOUR;
}
/** R13: the 17:00 New York instants in (a, b]. */
export function rollovers(a, b) {
  let n = 0;
  for (let d0 = Math.floor(a / DAY) * DAY - DAY; d0 <= b; d0 += DAY) {
    const x = nyFive(d0);
    if (x > a && x <= b) n++;
  }
  return n;
}

/** The longest run of slots without a row in a trade's 48 hours (entry + 1 … entry + 2,880); presence only. */
export function windowGap(px, entrySlot) {
  let run = 0;
  let worst = 0;
  for (let s = entrySlot + 1; s <= entrySlot + LIMIT && s < px.length; s++) {
    if (px[s] > 0) run = 0;
    else if (++run > worst) worst = run;
  }
  return worst;
}

/** R11's path, in exit order. */
export function pathOf(ts) {
  const ord = [...ts].sort((a, b) => exitAt(a) - exitAt(b));
  let cum = 0;
  let peak = 0;
  let deepest = 0;
  let run = 0;
  let longest = 0;
  const days = new Map();
  const weeks = new Map();
  for (const t of ord) {
    cum += R(t);
    peak = Math.max(peak, cum);
    deepest = Math.max(deepest, peak - cum);
    run = R(t) < 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
    const d = Math.floor(exitAt(t) / DAY);
    days.set(d, (days.get(d) ?? 0) + R(t));
    const w = Math.floor((d + 3) / 7);
    weeks.set(w, (weeks.get(w) ?? 0) + R(t));
  }
  const mostOpen = (xs) => {
    const ev = xs.flatMap((t) => [[entryAt(t), 1], [exitAt(t), -1]]).sort((p, q) => p[0] - q[0] || q[1] - p[1]);
    let open = 0;
    let most = 0;
    for (const [, e] of ev) most = Math.max(most, (open += e));
    return most;
  };
  return {
    deepestDrawdownR: deepest, longestLosingRun: longest, worstExitDayR: Math.min(...days.values()), worstWeekR: Math.min(...weeks.values()),
    mostOpenOneCoin: Math.max(...COINS.map((c) => mostOpen(ts.filter((t) => t.coin === c)))), mostOpenBoth: mostOpen(ts),
  };
}

/** R11's lines beside, each deciding nothing. */
function besideOf(D, X) {
  const L = lineOf;
  const cost = (t) => (20 / 10_000) * (t.entry / t.risk);
  const swap = (rate) => (t) => R(t) - (t.roll * rate * t.entry) / (365 * t.risk);
  const months = new Map();
  D.forEach((t) => months.set(iso(entryAt(t)).slice(0, 7), (months.get(iso(entryAt(t)).slice(0, 7)) ?? 0) + R(t)));
  const bestMonth = [...months].sort((p, q) => q[1] - p[1])[0]?.[0];
  const byDay = new Map();
  D.forEach((t) => byDay.set(dayKey(t), (byDay.get(dayKey(t)) ?? 0) + R(t)));
  const best2 = new Set([...byDay].sort((p, q) => q[1] - p[1]).slice(0, 2).map(([d]) => d));
  const opened = (t) => {
    const d0 = Math.floor(entryAt(t) / DAY) * DAY;
    return entryAt(t) >= d0 + 21 * HOUR && exitAt(t) < d0 + 23 * HOUR;
  };
  const sumAll = D.reduce((a, t) => a + R(t), 0);
  const sumOpened = D.filter(opened).reduce((a, t) => a + R(t), 0);
  const group = (key, ts = D) => Object.fromEntries([...new Set(ts.map(key))].sort().map((v) => [v, L(ts.filter((t) => key(t) === v))]));
  const withYears = (ts) => ({ ...L(ts), years: group(yearOf, ts) });
  const sources = [...new Set(D.map((t) => t.src))].sort();
  return {
    from2020: withYears(D.filter((t) => entryAt(t) >= Y2020)),
    y2017_19: withYears(D.filter((t) => entryAt(t) < Y2020)),
    V1: L(X.V1), V2: L(X.V2), exitBackIn: L(X.BACK),
    bps10: L(D, (t) => R(t, 10)),
    half1: L(X.half1), half2: L(D.filter((t) => !X.half1.includes(t))),
    coins: group((t) => t.coin),
    long: L(D.filter((t) => t.side > 0)), short: L(D.filter((t) => t.side < 0)),
    awake: L(D.filter((t) => hourOf(t) >= 7 && hourOf(t) < 22)), night: L(D.filter((t) => hourOf(t) < 7 || hourOf(t) >= 22)),
    delay15: L(X.d15), delay60: L(X.d60), k3: L(X.k3),
    sources: group((t) => t.src), years: group(yearOf),
    carry: {
      gross: L(D, (t) => t.gross), costR: mean(D.map(cost)),
      fundRBySource: Object.fromEntries(sources.map((s) => [s, mean(D.filter((t) => t.src === s).map((t) => t.fundR))])),
      noCarry: L(D, (t) => t.gross - cost(t)),
      swap: Object.fromEntries(SWAPS.map((r) => [`${r * 100}%`, L(D, swap(r))])),
      owner: "the owner's swap is zero (nightly fee paid): the owner's line is net(20)",
      rolloversMean: mean(D.map((t) => t.roll)),
      breakEvenSwapRate: (365 * mean(D.map((t) => R(t)))) / mean(D.map((t) => (t.roll * t.entry) / t.risk)),
    },
    path: pathOf(D),
    finotive: {
      openedAndClosed2123: { n: D.filter(opened).length, sumR: sumOpened, shareOfR: sumAll > 0 ? sumOpened / sumAll : null },
      heldAcross2123: X.screen1.heldAcross2123, heldUnder2Min: X.screen1.heldUnder120s,
    },
    data: {
      gapOver5: D.filter((t) => t.gap > 5).length, gapOver60: D.filter((t) => t.gap > 60).length,
      withoutGapOver5: L(D.filter((t) => t.gap <= 5)), withoutGapOver60: L(D.filter((t) => t.gap <= 60)),
      nearStopOneMinute: X.screen1.nearStopOneMinute, nearTargetOneMinute: X.screen1.nearTargetOneMinute,
    },
    concentration: { withoutBest2Days: L(D.filter((t) => !best2.has(dayKey(t)))), withoutBestMonth: { month: bestMonth, ...L(D.filter((t) => iso(entryAt(t)).slice(0, 7) !== bestMonth)) } },
    nulls: Object.fromEntries(["flipNullMean", "flipP", "driftNullMean", "driftNullSd", "excess", "excessSe"].map((f) => [f, X.screen1[f]])),
  };
}

/** Every line of a run on the given segments: D decides; the rest is beside. */
function analyse(segs, firstHalfOf) {
  const main = tradesOf(segs, { delay: 5, k: 2 });
  const D = main.ts;
  for (const t of D) {
    t.roll = rollovers(entryAt(t), exitAt(t));
    t.gap = windowGap(t.seg.coins[t.coin].px, t.entrySlot);
  }
  const firstHalf = firstHalfOf(D);
  const X = {
    V1: D.filter((t) => t.b.v1),
    V2: D.filter((t) => V2_SOURCES.has(t.src) && t.b.v2),
    BACK: main.raw.map(priceBackIn),
    d15: tradesOf(segs, { delay: 15, k: 2 }).ts,
    d60: tradesOf(segs, { delay: 60, k: 2 }).ts,
    k3: tradesOf(segs, { delay: 5, k: 3 }).ts,
    half1: D.filter(firstHalf),
    screen1: stats(D, 2, "COMPRESSION|D", firstHalf),
  };
  const d = lineOf(D);
  return { D, X, skipped: main.skipped, deciding: { ...d, low: d.m - Z * d.se, high: d.m + Z * d.se, verdict: verdictOf(d.m, d.se) }, beside: besideOf(D, X) };
}

const rowOf = (t) => ({
  seg: t.seg.name, src: t.src, coin: t.coin, side: t.side, sig: t.sig, entrySlot: t.entrySlot, entryAt: iso(entryAt(t)), entry: t.entry, stop: t.stop, target: t.target,
  kind: t.kind, exitSlot: t.exitSlot, exitAt: iso(exitAt(t)), exit: t.exit, gross: t.gross, fundR: t.fundR, net20: t.net[20], net10: t.net[10],
});
const writeJson = (dir, name, x) => {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, name), `${JSON.stringify(x, null, 1)}\n`);
};

// ---- check 2: E ----

async function runE() {
  const ref = JSON.parse(fs.readFileSync(path.join(HERE, "ref/e-ref.json"), "utf8"));
  const E = await loadSegment("E");
  const fails = [];
  const same = (what, a, b) => JSON.stringify(a) !== JSON.stringify(b) && fails.length < 40 && fails.push(`${what}: ${JSON.stringify(a)} vs ${JSON.stringify(b)}`);
  for (const c of COINS) for (const [f, k] of [["mid", "px"], ["oracle", "oracle"], ["fund", "fund"]]) same(`${c}.${f} SHA-256`, sha256(Buffer.from(E.coins[c][k].buffer)), ref.eArrays[c][f]);
  const run = analyse([E], () => (t) => entryAt(t) < HALF);
  const { D, X } = run;
  same("D's trades", D.length, ref.D.rows.length);
  D.forEach((t, i) => same(`D trade ${i}`, [t.coin, t.side, t.entrySlot, t.entry, t.stop, t.target, t.kind, t.exitSlot, t.exit, t.net[20]], ref.D.rows[i]));
  const fields = Object.keys(X.screen1);
  for (const f of fields) same(`stat ${f}`, X.screen1[f], ref.D.stats[f]);
  const delays = Object.fromEntries([["+15", X.d15], ["+60", X.d60]].map(([k, p]) => [k, { ...short(line(p)), mean10: +mean(p.map((t) => R(t, 10))).toFixed(3) }]));
  same("delays", delays, ref.D.stats.delays);
  same("skipped", Object.fromEntries(Object.entries(run.skipped).map(([k, v]) => [k.replace("E.beforeDecide", "beforeE").replace("E.", ""), v])), ref.D.stats.skipped);
  for (const name of ["V1", "V2"]) {
    same(`${name}'s trades`, X[name].length, ref[name].length);
    X[name].forEach((t, i) => {
      const r = ref[name][i] ?? {};
      same(`${name} trade ${i}`, [t.coin, t.side, `${t.coin}|${t.b.t}`, t.sig, t.entrySlot, t.entry, t.stop, t.target, t.kind, t.exitSlot, t.exit, t.net[20]], [r.coin, r.side, r.br, r.sig, r.entrySlot, r.entry, r.stop, r.target, r.kind, r.exitSlot, r.exit, r.R20]);
    });
  }
  same("1:3 (SCREEN-2's D beside)", short(line(X.k3)), ref.k3);
  const days = new Set(D.map(dayKey)).size;
  const rolls = D.map((t) => t.roll);
  const notes = {
    seR7: { clusters: run.deciding.clusters, se: run.deciding.se, dayClusters: days, daySe: X.screen1.se20, plan: ref.plan.seR7 },
    rollovers: { mean: mean(rolls), none: rolls.filter((r) => r === 0).length, one: rolls.filter((r) => r === 1).length, two: rolls.filter((r) => r === 2).length, more: rolls.filter((r) => r > 2).length, plan: ref.plan.rollovers },
    path: { ...run.beside.path, plan: ref.plan.path },
    windows: { openedAndClosed2123: run.beside.finotive.openedAndClosed2123.n, heldAcross: X.screen1.heldAcross2123, under2min: X.screen1.heldUnder120s, plan: ref.plan.windows },
  };
  const result = { written: new Date().toISOString(), check: "check 2: D, V1 and V2 on E", pass: fails.length === 0, fails, statsCompared: fields.length, notInCheck: ["filterIn", "filterOut", "filterUnknown", "volumeIn", "volumeOut"], read: E.read, deciding: run.deciding, notes, beside: run.beside };
  writeJson(`${OUT}/e`, "e-check.json", result);
  const lineRows = (ts) => ({ ...lineOf(ts), trades: ts.map(rowOf) });
  writeJson(`${OUT}/e`, "e-beside.json", {
    written: result.written, what: "COMP-H's E beside lines for COMPH-CHECK: EXIT-BACK-IN, +15, +60 and 1:3 (rules.md R10, R11), every trade; n, m and SE (R7)",
    exitBackIn: lineRows(X.BACK), delay15: lineRows(X.d15), delay60: lineRows(X.d60), k3: lineRows(X.k3), D: lineRows(D),
  });
  console.log(JSON.stringify({ pass: result.pass, fails: fails.slice(0, 5), D: D.length, V1: X.V1.length, V2: X.V2.length, statsCompared: fields.length, seR7: notes.seR7, out: `${OUT}/e` }));
  return result.pass ? 0 : 2;
}

// ---- check 1: the counts, without any price after a signal ----

/** The signals of a segment that are decide trades by R5, by row presence only (no entry price, no exit). */
function countRows(seg) {
  const rows = [];
  const skipped = {};
  for (const c of COINS) {
    const d = seg.coins[c];
    for (const b of d.signals) {
      let slot = -1;
      for (let k = b.sig + 5; k <= b.sig + 10 && k < seg.N && slot < 0; k++) if (d.px[k] > 0) slot = k;
      const why = slot < 0 ? "noEntryRow" : skipOf(seg, slot, b.boxFirst);
      if (why !== null) {
        skipped[why] = (skipped[why] ?? 0) + 1;
        continue;
      }
      const src = srcOf(seg, slot);
      rows.push({ coin: c, side: b.side, at: seg.G + slot * MIN, src, v1: b.v1, v2: V2_SOURCES.has(src) && b.v2, gap: windowGap(d.px, slot) });
    }
  }
  return { rows: rows.sort((a, b) => a.at - b.at), skipped };
}

const tally = (rows) => {
  const n = (f) => rows.filter(f).length;
  const hour = (r) => new Date(r.at).getUTCHours();
  return {
    signals: rows.length, binance: n((r) => r.src === "A1"), hyperliquid: n((r) => r.src !== "A1"), BTC: n((r) => r.coin === "BTC"), ETH: n((r) => r.coin === "ETH"),
    long: n((r) => r.side > 0), short: n((r) => r.side < 0), awake: n((r) => hour(r) >= 7 && hour(r) < 22),
    V1: n((r) => r.v1), V1binance: n((r) => r.v1 && r.src === "A1"), V1hyperliquid: n((r) => r.v1 && r.src !== "A1"), V2: n((r) => r.v2),
    gap5: n((r) => r.gap > 5), gap60: n((r) => r.gap > 60),
  };
};

/**
 * Check 1: every count of the plan against ours; for the skips and the years, ours that the plan lacks
 * too. A difference the plan's `explained` names, with both its numbers, is listed apart.
 */
export function countDiffs(plan, mine) {
  const diffs = [];
  const explained = [];
  const named = new Map((plan.explained?.fields ?? []).map((e) => [e.field, e]));
  for (const [k, want] of Object.entries(plan)) {
    if (k === "what" || k === "explained") continue;
    const got = mine[k];
    if (typeof want !== "object") {
      if (got !== want) diffs.push(`${k}: ${got} vs the plan's ${want}`);
      continue;
    }
    for (const f of new Set([...Object.keys(want), ...(k === "skippedA" || k === "byYear" ? Object.keys(got) : [])])) {
      if (JSON.stringify(got[f]) === JSON.stringify(want[f])) continue;
      const e = named.get(`${k}.${f}`);
      if (e !== undefined && e.plan === want[f] && e.rulesR11 === got[f]) explained.push(e);
      else diffs.push(`${k}.${f}: ${JSON.stringify(got[f])} vs the plan's ${JSON.stringify(want[f])}`);
    }
  }
  return { diffs, explained };
}

/** Check 5: moves over 10% between consecutive rows (instant and size only). */
function jumpsOf(seg) {
  const out = [];
  for (const c of COINS) {
    const px = seg.coins[c].px;
    let prev = NaN;
    for (let s = 0; s < px.length; s++) {
      if (!(px[s] > 0)) continue;
      if (prev > 0 && Math.abs(px[s] / prev - 1) > 0.1) out.push({ seg: seg.name, coin: c, at: iso(seg.G + s * MIN), move: +(px[s] / prev - 1).toFixed(4) });
      prev = px[s];
    }
  }
  return out;
}

async function runCounts() {
  const plan = JSON.parse(fs.readFileSync(path.join(HERE, "ref/plan-counts.json"), "utf8"));
  const A = await loadSegment("A");
  const a = countRows(A);
  const jumps = jumpsOf(A);
  const read = { A: A.read };
  A.coins = null;
  const S = await loadSegment("S");
  const s = countRows(S);
  jumps.push(...jumpsOf(S));
  read.S = S.read;
  const all = [...a.rows, ...s.rows];
  const y = (r) => new Date(r.at).getUTCFullYear();
  const mine = {
    pooled: tally(all), y2017_19: tally(a.rows.filter((r) => r.at < Y2020)), from2020A: tally(a.rows.filter((r) => r.at >= Y2020)), A: tally(a.rows), S: tally(s.rows),
    byYear: {
      binance: Object.fromEntries([...new Set(all.filter((r) => r.src === "A1").map(y))].map((k) => [k, all.filter((r) => r.src === "A1" && y(r) === k).length])),
      hyperliquid: Object.fromEntries([...new Set(all.filter((r) => r.src !== "A1").map(y))].map((k) => [k, all.filter((r) => r.src !== "A1" && y(r) === k).length])),
    },
    skippedA: a.skipped, firstEntryA: iso(a.rows[0].at),
    fromApril2020A: tally(a.rows.filter((r) => r.at >= day("2020-04-01"))),
  };
  const { diffs, explained } = countDiffs(plan, mine);
  const result = { written: new Date().toISOString(), check: "check 1: the counts, outcome-free; check 5: the jumps", pass: diffs.length === 0, diffs, explained, mine, skippedS: s.skipped, lastEntryA: iso(a.rows.at(-1).at), jumps, read };
  writeJson(`${OUT}/counts`, "counts.json", result);
  console.log(JSON.stringify({ pass: result.pass, diffs, explained: explained.map((e) => e.field), pooled: mine.pooled, jumps: jumps.length, out: `${OUT}/counts` }));
  return result.pass ? 0 : 2;
}

// ---- check 4: the placebo ----

/** A seeded random walk of n minutes: each minute's return normal with sd sigma. */
export function randomWalk(n, sigma, seed) {
  const r = rng(seed);
  const px = new Float64Array(n);
  let p = 100;
  for (let s = 0; s < n; s++) {
    const z = Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
    px[s] = p *= 1 + sigma * z;
  }
  return px;
}

/** A random-walk segment: each coin's minutes from its own seed, with oracle and funding from `fundFrom`. */
function syntheticSegment(def, sigma, fundFrom) {
  const seg = frameOf(def);
  seg.coins = {};
  for (const c of COINS) {
    const px = randomWalk(seg.N, sigma[c], hashSeed(`COMP-H|placebo|${def.name}|${c}`));
    const nan = () => new Float64Array(seg.N).fill(NaN);
    const [oracle, fund] = [nan(), nan()];
    for (let s = (fundFrom - def.G) / MIN; s < seg.N; s++) (oracle[s] = px[s]), (fund[s] = 0.00001);
    seg.coins[c] = { px, oracle, fund, vol: nan() };
    deriveCoin(c, seg.coins[c]);
  }
  seg.ticks = ticksOf(seg, seg.coins);
  return seg;
}
/** The first ⌈n/2⌉ trades in R5's order (R11's halves of the run). */
const firstHalfByCount = (D) => {
  const first = new Set(D.slice(0, Math.ceil(D.length / 2)));
  return (t) => first.has(t);
};

async function runPlacebo() {
  const E = await loadSegment("E");
  const sigma = {};
  for (const c of COINS) {
    const px = E.coins[c].px;
    const x = [];
    for (let s = E.decideSlot + 1; s < E.N; s++) if (px[s] > 0 && px[s - 1] > 0) x.push(px[s] / px[s - 1] - 1);
    const m = mean(x);
    sigma[c] = Math.sqrt(x.reduce((a, v) => a + (v - m) ** 2, 0) / (x.length - 1));
  }
  E.coins = null;
  const g = day("2001-01-01");
  const P = syntheticSegment({ name: "P", G: g, end: g + 5 * 365 * DAY, decide: g + 90 * DAY, parts: [{ src: "P", from: g }] }, sigma, Infinity);
  const gross = (o) => lineOf(tradesOf([P], o).ts, (t) => t.gross);
  const d = gross({ delay: 5, k: 2 });
  const control = gross({ delay: -55, k: 2 });
  // The decide path rehearsed end to end on random data: two segments, a join, two sources, funding, the report.
  const g2 = day("2010-01-01");
  const R1 = syntheticSegment({ name: "R1", G: g, end: g + 365 * DAY, decide: g + 90 * DAY, join: g + 180 * DAY, parts: [{ src: "R1a", from: g }, { src: "R1b", from: g + 180 * DAY }] }, sigma, g + 180 * DAY);
  const R2 = syntheticSegment({ name: "R2", G: g2, end: g2 + 365 * DAY, decide: g2 + 270 * DAY, parts: [{ src: "R2", from: g2 }, { src: "R2", from: g2 + 270 * DAY }] }, sigma, g2);
  const run = analyse([R1, R2], firstHalfByCount);
  const seen = [...new Set(run.D.map((t) => t.src))].sort();
  const rehearsal = {
    deciding: run.deciding, skipped: run.skipped, sources: seen, fundedTrades: run.D.filter((t) => t.fundR !== 0).length,
    ok: seen.join() === "R1a,R1b,R2" && run.D.every((t) => Number.isFinite(t.net[20])) && Number.isFinite(run.deciding.se),
  };
  const result = {
    written: new Date().toISOString(), check: "check 4: D on a seeded random walk, 5 years x 2 coins, no gaps, costs 0",
    sigma, D: d, pass: Math.abs(d.m) <= Z * d.se,
    control: { what: "a deliberate look-ahead: entry 55 minutes before the breakout's close; it must fail", ...control, caught: Math.abs(control.m) > Z * control.se },
    rehearsal,
  };
  writeJson(`${OUT}/placebo`, "placebo.json", result);
  fs.writeFileSync(`${OUT}/placebo/rehearsal-report.md`, reportOf(run, result.written));
  console.log(JSON.stringify({ ...result, rehearsal: { ...rehearsal, deciding: undefined } }));
  return result.pass && result.control.caught && rehearsal.ok ? 0 : 2;
}

// ---- the freeze and the one run ----

/** Every file FROZEN.sha256 must name: this folder's files but itself, the decoder and the four manifests. */
export function requiredFiles(dir) {
  const own = fs.readdirSync(dir, { recursive: true }).map((f) => path.join(dir, f)).filter((f) => fs.statSync(f).isFile() && path.basename(f) !== "FROZEN.sha256");
  return [...own, fileURLToPath(LZ4), ...Object.values(STORES).map((s) => s.manifest)];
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
      if (l !== `node ${process.version}`) why.push(`${l}, but this is node ${process.version}`);
      continue;
    }
    const m = /^([0-9a-f]{64}) [ *](.+)$/.exec(l);
    if (m === null) {
      why.push(`not a list line: ${l}`);
      continue;
    }
    named.add(key(m[2]));
    const f = path.resolve(repo, m[2]);
    if (!fs.existsSync(f) || sha256(fs.readFileSync(f)) !== m[1]) why.push(`${m[2]}: missing or its SHA-256 differs`);
  }
  if (!named.has("node")) why.push("the list names no node version");
  for (const f of required) if (!named.has(key(f))) why.push(`the list leaves out ${f}`);
  return why;
}

/** R14: the reasons --decide refuses: the tag, a dirty folder, the list. */
export function freezeProblems(repo, dir) {
  const why = [];
  const git = (...args) => execFileSync("git", args, { cwd: repo, encoding: "utf8" });
  if (!git("tag", "--points-at", "HEAD").split(/\r?\n/).includes(TAG)) why.push(`HEAD does not carry ${TAG}`);
  const rel = path.relative(repo, dir).split(path.sep).join("/");
  if (git("status", "--porcelain", "--untracked-files=all", "--", rel).trim() !== "") why.push(`${rel} is not clean`);
  return [...why, ...frozenListProblems(repo, dir, requiredFiles(dir))];
}

function reportOf(run, written) {
  const f = (x, d = 3) => (Number.isFinite(x) ? x.toFixed(d) : "—");
  const row = (name, l) => `| ${name} | ${l.n} | ${f(l.m)} | ${f(l.se)} | ${l.clusters} |`;
  const d = run.deciding;
  const b = run.beside;
  const carries = d.verdict === "KEEP" && !(b.from2020.m - Z * b.from2020.se > 0);
  const lines = [
    `# COMP-H — the one run (${written})`,
    "",
    "## Page 1",
    "",
    `**Verdict: ${d.verdict}** (rules.md R8: KEEP when m − 2.58·SE > 0; DROP when m + 2.58·SE < +0.15).`,
    "",
    `- n = ${d.n} decide trades (A1, A2 and S); m = ${f(d.m, 4)} R a trade, net of 20 bps and funding; SE = ${f(d.se, 4)} (R7, ${d.clusters} clusters).`,
    `- m − 2.58·SE = ${f(d.low, 4)}; m + 2.58·SE = ${f(d.high, 4)}.`,
    "- The owner's swap is zero (a nightly fee is paid), so this deciding line is the owner's account's line.",
    `- Beside, deciding nothing: **2020 onward** n ${b.from2020.n}, m ${f(b.from2020.m)}, SE ${f(b.from2020.se)}; **2017–19** n ${b.y2017_19.n}, m ${f(b.y2017_19.m)}, SE ${f(b.y2017_19.se)}.`,
    ...(carries ? ["- **The KEEP rests on 2017–19:** from 2020 on alone the result is not clear (its m − 2.58·SE ≤ 0). This decides nothing."] : []),
    `- The swap at 10, 20 and 30% a year (reference only): m ${SWAPS.slice(1).map((r) => f(b.carry.swap[`${r * 100}%`].m)).join(", ")}.`,
    "",
    "## The lines beside (each deciding nothing)",
    "",
    "| Line | n | m | SE | clusters |",
    "|---|---|---|---|---|",
    ...[
      ["2020 onward", b.from2020], ["2017–19", b.y2017_19], ["V1 TREND", b.V1], ["V2 CANDLE (A1)", b.V2], ["EXIT-BACK-IN", b.exitBackIn], ["10 bps", b.bps10],
      ["first half", b.half1], ["second half", b.half2], ["long", b.long], ["short", b.short], ["awake 07–22", b.awake], ["night", b.night],
      ["entry +15 min", b.delay15], ["entry +60 min", b.delay60], ["1:3", b.k3], ["gross", b.carry.gross], ["no carry", b.carry.noCarry],
      ...Object.entries(b.carry.swap).map(([k, l]) => [`swap ${k} a year`, l]), ...Object.entries(b.coins).map(([k, l]) => [k, l]),
      ...Object.entries(b.sources).map(([k, l]) => [`source ${k}`, l]), ...Object.entries(b.years).map(([k, l]) => [`year ${k}`, l]),
      ["without window gaps > 5 min", b.data.withoutGapOver5], ["without window gaps > 60 min", b.data.withoutGapOver60],
      ["without the best 2 days", b.concentration.withoutBest2Days], [`without the best month (${b.concentration.withoutBestMonth.month})`, b.concentration.withoutBestMonth],
    ].map(([n, l]) => row(n, l)),
    "",
    `- Break-even swap: ${f(100 * b.carry.breakEvenSwapRate, 1)}% a year; rollovers a trade ${f(b.carry.rolloversMean, 2)}; cost ${f(b.carry.costR)} R; funding R by source ${JSON.stringify(b.carry.fundRBySource)}.`,
    `- Nulls: ${JSON.stringify(b.nulls)}.`,
    `- Path: ${JSON.stringify(b.path)}.`,
    `- Finotive's windows: ${JSON.stringify(b.finotive)}. Data: gaps > 5 min ${b.data.gapOver5}, > 60 min ${b.data.gapOver60}; near stop ${b.data.nearStopOneMinute}, near target ${b.data.nearTargetOneMinute}.`,
    `- Skipped: ${JSON.stringify(run.skipped)}.`,
  ];
  return `${lines.join("\n")}\n`;
}

async function runDecide() {
  const why = freezeProblems(REPO, HERE);
  if (why.length > 0) {
    console.log(JSON.stringify({ refused: why }));
    return 3;
  }
  const segs = [await loadSegment("A"), await loadSegment("S")];
  const run = analyse(segs, firstHalfByCount);
  const written = new Date().toISOString();
  const dir = `${OUT}/decide-${written.replace(/[:.]/g, "-")}`;
  const { D, X } = run;
  writeJson(dir, "run.json", { written, deciding: run.deciding, beside: run.beside, screen1: X.screen1, skipped: run.skipped, read: Object.fromEntries(segs.map((s) => [s.name, s.read])), node: process.version });
  writeJson(dir, "trades.json", Object.fromEntries([["D", D], ["V1", X.V1], ["V2", X.V2], ["exitBackIn", X.BACK], ["delay15", X.d15], ["delay60", X.d60], ["k3", X.k3]].map(([k, ts]) => [k, ts.map(rowOf)])));
  fs.writeFileSync(path.join(dir, "report.md"), reportOf(run, written));
  console.log(JSON.stringify({ verdict: run.deciding.verdict, n: run.deciding.n, m: run.deciding.m, se: run.deciding.se, out: dir }));
  return 0;
}

const MODES = { "--e": runE, "--counts": runCounts, "--placebo": runPlacebo, "--decide": runDecide };

async function main(args) {
  const mode = MODES[args[0]];
  if (mode === undefined || args.length !== 1) {
    console.log(`usage: node --max-old-space-size=8192 comph.mjs ${Object.keys(MODES).join(" | ")}`);
    return 3;
  }
  if (v8.getHeapStatistics().heap_size_limit < 8 * 1024 ** 3) {
    console.log("refused: run with --max-old-space-size=8192");
    return 3;
  }
  os.setPriority(os.constants.priority.PRIORITY_LOW);
  return mode();
}

if (process.argv[1] !== undefined && path.resolve(process.argv[1]).toLowerCase() === fileURLToPath(import.meta.url).toLowerCase()) {
  main(process.argv.slice(2)).then(
    (code) => (process.exitCode = code),
    (e) => {
      console.error(e);
      process.exitCode = 1;
    },
  );
}
