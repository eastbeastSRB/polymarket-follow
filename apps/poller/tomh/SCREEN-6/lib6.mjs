// SCREEN-6's library (decisions 2026-12-03 "SCREEN-6 YES", 2026-12-04 the data rules and the hole rule): the four lines
// on SCREEN-5's daily bars. SCREEN-5's lib.mjs is imported unchanged (ATR, D's walk, position, netR, lowerBound).
// Bars are { day, o, h, l, c }; a bar opens at day(k) and closes at day(k) + 1; the bars end before 2012-01-01.
import * as L from "../SCREEN-5/lib.mjs";

const { D_SPEC } = L;
export const GAP = 7; // the hole rule: consecutive bars more than 7 calendar days apart
export const DIP_MAX = 10; // IDX-DIP's last exit: the 10th bar, the entry bar the 1st
export const TOM_BARS = 4; // IDX-TOM's hold: the month's last bar and the next month's first 3

/** The hole rule: true when two consecutive bars among bars a … b are more than 7 calendar days apart. */
export function hole(B, a, b) {
  for (let k = Math.max(a, 0) + 1; k <= b; k++) if (B.day[k] - B.day[k - 1] > GAP) return true;
  return false;
}
const tradeOf = (B, k0, side, risk, x) => ({
  t0: B.day[k0], k0, side, risk, entry: B.o[k0], ...x, gross: (side * (x.price - B.o[k0])) / risk, cost1: B.o[k0] / risk / 1e4,
});

// ---------- TREND-50 and TREND-100: D with the window changed ----------

/** close(i) beyond the highest (+1) or lowest (−1) of the n prior closes; else 0. */
export function signalN(B, i, n) {
  if (i < n) return 0;
  let hi = -Infinity, lo = Infinity;
  for (let j = i - n; j < i; j++) { if (B.c[j] > hi) hi = B.c[j]; if (B.c[j] < lo) lo = B.c[j]; }
  return B.c[i] > hi ? 1 : B.c[i] < lo ? -1 : 0;
}
export function trendSignals(B, n) {
  const out = [];
  for (let i = n; i < B.day.length; i++) { const s = signalN(B, i, n); if (s) out.push({ i, side: s }); }
  return out;
}
/** The last bar of D's longest walk from the bar dated `day`: the first bar dated on or after day + 30 (−1: none). */
export function timeBar(B, day) {
  const k = L.lowerBound(B.day, day + L.SPAN);
  return k < B.day.length ? k : -1;
}
/** One trend signal's checks, in order: none (no next bar), ignored, past the end, hole; else D's trade. */
export function tryTrend(B, sig, freeFrom) {
  const k0 = sig.i + 1;
  if (k0 >= B.day.length) return { why: "none" };
  const closeT = B.day[sig.i] + 1;
  if (closeT < freeFrom) return { why: "ignored" };
  const kt = timeBar(B, B.day[k0]);
  if (kt < 0) return { why: "pastEnd" };
  if (hole(B, sig.i, kt)) return { why: "hole" };
  const a = L.atr(B, sig.i);
  if (!(a > 0)) throw new Error(`ATR ${a} at bar ${sig.i}`);
  const p = L.position(B, k0, sig.side, 2 * a, D_SPEC);
  return { why: "trade", trade: { i: sig.i, side: sig.side, closeT, atr: a, risk: 2 * a, k0, late: B.day[k0] - B.day[sig.i] > 4, ...p } };
}
/** D's candidate at bar k (R8): the same side, risk ρ × open(k); null when past the end or across a hole. */
export function trendCandidate(B, k, side, rho) {
  const kt = timeBar(B, B.day[k]);
  if (kt < 0 || hole(B, k - 1, kt)) return null;
  return L.position(B, k, side, rho * B.o[k], D_SPEC);
}

// ---------- IDX-DIP ----------

/** close(d) below each of the 5 prior closes and above the mean of the 200 closes of bars d−199 … d (strictly). */
export function dipSignal(B, d) {
  if (d < 199) return false;
  for (let j = 1; j <= 5; j++) if (!(B.c[d] < B.c[d - j])) return false;
  let s = 0;
  for (let j = d - 199; j <= d; j++) s += B.c[j];
  return B.c[d] > s / 200;
}
/** DIP's walk from k0 (the 1st trading day): per bar, the stop when given (a gap fills at the open), then at the
 *  close the exit when close(k) > the mean of close(k−4 … k); at the latest the close of bar k0 + 9. */
export function dipWalk(B, k0, stop = null) {
  if (k0 + DIP_MAX - 1 >= B.day.length || k0 < 4) throw new Error(`DIP walk from ${k0} has no bar ${k0 + DIP_MAX - 1} or fewer than 4 before it`);
  for (let k = k0; k <= k0 + DIP_MAX - 1; k++) {
    if (stop !== null && B.l[k] <= stop) {
      const gap = B.o[k] < stop;
      return { kind: "stop", price: gap ? B.o[k] : stop, k, exitT: B.day[k] + 1, gap };
    }
    let s = 0;
    for (let j = k - 4; j <= k; j++) s += B.c[j];
    if (B.c[k] > s / 5) return { kind: "exit", price: B.c[k], k, exitT: B.day[k] + 1, gap: false };
  }
  const k = k0 + DIP_MAX - 1;
  return { kind: "time", price: B.c[k], k, exitT: B.day[k] + 1, gap: false };
}
export const dipTrade = (B, k0, risk, withStop) => tradeOf(B, k0, 1, risk, dipWalk(B, k0, withStop ? B.o[k0] - risk : null));
/** A DIP-shaped trade from bar k (the null, the drift): null when bar k + 9 is missing or a hole is crossed. */
export function dipFrom(B, k, risk) {
  if (k + DIP_MAX - 1 >= B.day.length || hole(B, k - 1, k + DIP_MAX - 1)) return null;
  return dipTrade(B, k, risk, false);
}
/** IDX-DIP on one index: one position; checks none, ignored, past the end (no bar d + 10), hole (bars d … d + 10). */
export function runDip(B, withStop) {
  const trades = [];
  const n = { signals: 0, ignored: 0, pastEnd: 0, hole: 0 };
  const holes = [];
  let freeFrom = -Infinity;
  for (let d = 199; d < B.day.length; d++) {
    if (!dipSignal(B, d)) continue;
    const k0 = d + 1;
    if (k0 >= B.day.length) continue;
    n.signals++;
    if (B.day[d] + 1 < freeFrom) { n.ignored++; continue; }
    if (k0 + DIP_MAX - 1 >= B.day.length) { n.pastEnd++; continue; }
    if (hole(B, d, k0 + DIP_MAX - 1)) { n.hole++; holes.push(B.day[k0]); continue; }
    const a = L.atr(B, d);
    const t = { i: d, closeT: B.day[d] + 1, atr: a, ...dipTrade(B, k0, 2 * a, withStop) };
    trades.push(t);
    freeFrom = t.exitT;
  }
  return { trades, n, holes };
}

// ---------- IDX-TOM ----------

const monthOf = (day) => { const x = new Date(day * 86_400_000); return x.getUTCFullYear() * 12 + x.getUTCMonth(); };
const tomWalk = (B, k0, ke, stop) => {
  for (let k = k0; k <= ke; k++) {
    if (stop !== null && B.l[k] <= stop) {
      const gap = B.o[k] < stop;
      return { kind: "stop", price: gap ? B.o[k] : stop, k, exitT: B.day[k] + 1, gap };
    }
  }
  return { kind: "time", price: B.c[ke], k: ke, exitT: B.day[ke] + 1, gap: false };
};
export const tomTrade = (B, k0, ke, risk, withStop) => tradeOf(B, k0, 1, risk, tomWalk(B, k0, ke, withStop ? B.o[k0] - risk : null));
/** A 4-bar hold from bar k (the null, the drift): null when bar k + 3 is missing or a hole is crossed. */
export function tomFrom(B, k, risk) {
  if (k + TOM_BARS - 1 >= B.day.length || hole(B, k - 1, k + TOM_BARS - 1)) return null;
  return tomTrade(B, k, k + TOM_BARS - 1, risk, false);
}
/** IDX-TOM on one index: for each month with bars, entry at the open of its last bar, exit at the close of the next
 *  month's 3rd bar. Not taken (counted): fewer than 20 bars before the entry (no ATR), position open, past the end
 *  (the next month in 2012), the next month with fewer than 3 bars, a hole (bar before entry … exit bar). */
export function runTom(B, withStop, endMonth) {
  const trades = [];
  const n = { months: 0, early: 0, ignored: 0, pastEnd: 0, short: 0, hole: 0 };
  const holes = [];
  const N = B.day.length;
  let lastExit = -1;
  for (let k0 = 0; k0 < N; k0++) {
    const m = monthOf(B.day[k0]);
    if (k0 + 1 < N && monthOf(B.day[k0 + 1]) === m) continue; // not the month's last bar
    n.months++;
    if (k0 < 21) { n.early++; continue; }
    if (k0 <= lastExit) { n.ignored++; continue; }
    if (m + 1 >= endMonth) { n.pastEnd++; continue; }
    const ke = k0 + 3;
    if (ke >= N || !(monthOf(B.day[k0 + 1]) === m + 1 && monthOf(B.day[ke]) === m + 1)) { n.short++; continue; }
    if (hole(B, k0 - 1, ke)) { n.hole++; holes.push(B.day[k0]); continue; }
    const a = L.atr(B, k0 - 1);
    const t = { i: k0 - 1, closeT: B.day[k0], atr: a, ...tomTrade(B, k0, ke, 2 * a, withStop) };
    trades.push(t);
    lastExit = ke;
  }
  return { trades, n, holes };
}
export const END_MONTH = 2012 * 12; // January 2012: a TOM trade exiting in it is past the end
