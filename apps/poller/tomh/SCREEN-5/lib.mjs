// SCREEN-5's library: TREND-D on daily bars (decisions 2026-12-03; TREND-H's R4, R8, R9 adapted). SCREEN-4's lib.mjs
// adapted: bars are { day, o, h, l, c } (day = whole days since 1970-01-01 UTC), instants are in days: a bar opens at
// day(k) and closes at day(k) + 1. The bars passed in end before 2012-01-01, so "the end" is the last bar. Plain Node.
export const SPAN = 30; // the time limit, in calendar days
export const D_SPEC = { k: 3 }; // a 3R target and the 30-day limit
export const V1_SPEC = { k: null }; // R9: no target, no time limit, the 10-day opposite close

/** The signal at bar i's close: beyond the highest (long, +1) or lowest (short, −1) close of bars i−20 … i−1; else 0. */
export function signal(B, i) {
  if (i < 20) return 0;
  let hi = -Infinity, lo = Infinity;
  for (let j = i - 20; j < i; j++) { if (B.c[j] > hi) hi = B.c[j]; if (B.c[j] < lo) lo = B.c[j]; }
  return B.c[i] > hi ? 1 : B.c[i] < lo ? -1 : 0;
}

/** ATR(20) at entry: the mean true range of bars i−19 … i (the signal bar's included), each with its previous close. */
export function atr(B, i) {
  let s = 0;
  for (let j = i - 19; j <= i; j++) s += Math.max(B.h[j], B.c[j - 1]) - Math.min(B.l[j], B.c[j - 1]);
  return s / 20;
}

// the first index with a[i] >= x (a ascending)
export function lowerBound(a, x) {
  let lo = 0, hi = a.length;
  while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] < x) lo = m + 1; else hi = m; }
  return lo;
}

/** D's walk, bar by bar from k0: (1) the stop, filled at the open when the open is past it (a gap stop), else at the
 *  stop; (2) else the target, at the target; (3) else, on the first bar dated on or after endDay, out at its close.
 *  A bar reaching both stop and target is a loss. Exit instant: the bar's close. No bar left: cut at the last close. */
export function walk(B, k0, side, stop, target, endDay) {
  const n = B.day.length;
  for (let k = k0; k < n; k++) {
    const o = B.o[k];
    if (side > 0 ? B.l[k] <= stop : B.h[k] >= stop) {
      const gap = side > 0 ? o < stop : o > stop;
      return { kind: "stop", price: gap ? o : stop, k, exitT: B.day[k] + 1, gap };
    }
    if (side > 0 ? B.h[k] >= target : B.l[k] <= target) return { kind: "target", price: target, k, exitT: B.day[k] + 1, gap: false };
    if (B.day[k] >= endDay) return { kind: "time", price: B.c[k], k, exitT: B.day[k] + 1, gap: false };
  }
  return { kind: "cut", price: B.c[n - 1], k: n - 1, exitT: B.day[n - 1] + 1, gap: false };
}

/** V1's walk (R9 on daily bars), bar by bar from k0: (0) after a close beyond the opposite extreme of the 10 prior
 *  closes (bar e, from the entry bar on), out at the next bar's open: a 'stop' when that open is at or past the stop,
 *  else an 'exit'; exit instant the bar's open; (1) else D's stop. No target, no time limit; no bar left: cut. */
export function v1Walk(B, k0, side, stop) {
  const n = B.day.length;
  let X = null; // the trigger close's instant
  for (let k = k0; k < n; k++) {
    const o = B.o[k];
    if (X !== null) {
      const past = side > 0 ? o <= stop : o >= stop;
      return { kind: past ? "stop" : "exit", price: o, k, exitT: B.day[k], gap: past && o !== stop, X };
    }
    if (side > 0 ? B.l[k] <= stop : B.h[k] >= stop) {
      const gap = side > 0 ? o < stop : o > stop;
      return { kind: "stop", price: gap ? o : stop, k, exitT: B.day[k] + 1, gap, X };
    }
    if (k >= 10) {
      let hi = -Infinity, lo = Infinity;
      for (let j = k - 10; j < k; j++) { if (B.c[j] > hi) hi = B.c[j]; if (B.c[j] < lo) lo = B.c[j]; }
      if (side > 0 ? B.c[k] < lo : B.c[k] > hi) X = B.day[k] + 1;
    }
  }
  return { kind: "cut", price: B.c[n - 1], k: n - 1, exitT: B.day[n - 1] + 1, gap: false, X };
}

/** One position: entry at bar k0's open, side, risk. cost1 = one basis point of the entry in R. freeFrom: the first
 *  close at which the instrument is free (after an exit at an open, past the trigger close X too). */
export function position(B, k0, side, risk, spec) {
  const entry = B.o[k0], t0 = B.day[k0];
  const stop = entry - side * risk;
  const target = spec.k == null ? null : entry + side * spec.k * risk;
  const x = spec.k == null ? v1Walk(B, k0, side, stop) : walk(B, k0, side, stop, target, t0 + SPAN);
  const atOpen = x.exitT === B.day[x.k]; // only V1's exits at an open leave at the bar's start
  return {
    t0, entry, stop, target, ...x,
    gross: (side * (x.price - entry)) / risk,
    cost1: entry / risk / 1e4,
    freeFrom: atOpen ? Math.max(x.exitT, x.X + 0.5) : x.exitT,
  };
}
export const netR = (p, bps) => p.gross - bps * p.cost1;

/** D's past-the-end rule: no bar dated on or after day + 30 (the bars end before 2012-01-01). */
export const pastEnd = (B, day) => B.day[B.day.length - 1] < day + SPAN;

/** One instrument's signals, in order: [{ i, side }]. */
export function signalsOf(B) {
  const out = [];
  for (let i = 20; i < B.day.length; i++) {
    const s = signal(B, i);
    if (s) out.push({ i, side: s });
  }
  return out;
}

/** The checks on one signal (TREND-H R4 step 3 on daily bars), in order; returns the trade or the reason it is not one.
 *  - The next bar (the entry) is missing (it would be in 2012): 'none', not counted.
 *  - Its close before freeFrom: 'ignored' (a position is open).
 *  - D: no bar dated on or after the entry day + 30: 'pastEnd' (blocks nothing). V1 has no such rule. */
export function tryTrade(B, sig, spec, freeFrom) {
  const k0 = sig.i + 1;
  if (k0 >= B.day.length) return { why: "none" };
  const closeT = B.day[sig.i] + 1;
  if (closeT < freeFrom) return { why: "ignored" };
  if (spec.k != null && pastEnd(B, B.day[k0])) return { why: "pastEnd" };
  const a = atr(B, sig.i);
  if (!(a > 0)) throw new Error(`ATR ${a} at bar ${sig.i}`);
  const p = position(B, k0, sig.side, 2 * a, spec);
  return { why: "trade", trade: { i: sig.i, side: sig.side, closeT, atr: a, risk: 2 * a, k0, late: B.day[k0] - B.day[sig.i] > 4, ...p } };
}

/** One line on one instrument: one position at a time. */
export function runInstrument(B, spec) {
  const trades = [];
  const n = { signals: 0, ignored: 0, pastEnd: 0, late: 0 };
  let freeFrom = -Infinity;
  for (const sig of signalsOf(B)) {
    const r = tryTrade(B, sig, spec, freeFrom);
    if (r.why === "none") continue;
    n.signals++;
    if (r.why !== "trade") { n[r.why]++; continue; }
    if (r.trade.late) n.late++;
    trades.push(r.trade);
    freeFrom = r.trade.freeFrom;
  }
  return { trades, n };
}

// ---------- statistics (SCREEN-4's, unchanged) ----------
export const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : NaN);
export function median(x) {
  if (!x.length) return NaN;
  const s = [...x].sort((a, b) => a - b), m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}
// SE of the mean, clustered by group (CR1): sqrt(G/(G-1) * sum_g (sum_i in g (x_i - mean))^2) / n
export function clusterSE(x, groups) {
  const n = x.length, m = mean(x), sums = new Map();
  for (let i = 0; i < n; i++) sums.set(groups[i], (sums.get(groups[i]) || 0) + x[i] - m);
  const G = sums.size;
  if (G < 2) return NaN;
  let s = 0;
  for (const v of sums.values()) s += v * v;
  return Math.sqrt((G / (G - 1)) * s) / n;
}
// mulberry32: a small seeded PRNG, so every draw is reproducible
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
