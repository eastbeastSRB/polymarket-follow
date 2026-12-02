// SCREEN-1's bench library (decisions 2026-12-02, THREE CHEAP SCREENS ON E):
// the minute grid, bars, ATR, trailing quantiles, the trade simulator, costs
// and funding in R, statistics and a seeded RNG. Pure functions; no I/O.
export const MIN = 60_000;
export const HOUR = 3_600_000;
export const DAY = 86_400_000;
/** The grid: the warm-up's first minute (2025-05-25, pre-E, windows only) to E's end. */
export const GRID0 = Date.parse("2025-05-25T00:00:00Z");
export const E_START = Date.parse("2025-06-30T00:00:00Z");
export const E_END = Date.parse("2026-05-29T00:00:00Z");
/** E's halves: 166 days, then 167. */
export const HALF = Date.parse("2025-12-13T00:00:00Z");
export const N = (E_END - GRID0) / MIN;
export const slotOf = (t) => (t - GRID0) / MIN;
export const timeOf = (s) => GRID0 + s * MIN;
export const iso = (t) => new Date(t).toISOString().slice(0, 16) + "Z";

/** OHLC bars of `len` slots from a minute series (NaN = no row); close = the bar's last row. */
export function barsOf(px, len) {
  const nb = Math.floor(px.length / len);
  const o = new Float64Array(nb).fill(NaN);
  const h = new Float64Array(nb).fill(NaN);
  const l = new Float64Array(nb).fill(NaN);
  const c = new Float64Array(nb).fill(NaN);
  for (let b = 0; b < nb; b++) {
    for (let s = b * len; s < (b + 1) * len; s++) {
      const p = px[s];
      if (!(p > 0)) continue;
      if (Number.isNaN(o[b])) o[b] = p;
      if (!(h[b] >= p)) h[b] = p;
      if (!(l[b] <= p)) l[b] = p;
      c[b] = p;
    }
  }
  return { len, o, h, l, c, n: nb };
}

/** ATR at bar b: the mean true range of bars b-n..b-1 (at least n-4 valid), else NaN. */
export function atrOf(bars, n = 24) {
  const { h, l, c } = bars;
  const tr = new Float64Array(bars.n).fill(NaN);
  for (let b = 0; b < bars.n; b++) {
    if (Number.isNaN(h[b])) continue;
    const pc = b > 0 ? c[b - 1] : NaN;
    tr[b] = Number.isNaN(pc) ? h[b] - l[b] : Math.max(h[b] - l[b], Math.abs(h[b] - pc), Math.abs(l[b] - pc));
  }
  const out = new Float64Array(bars.n).fill(NaN);
  for (let b = n; b < bars.n; b++) {
    let s = 0;
    let k = 0;
    for (let i = b - n; i < b; i++) if (!Number.isNaN(tr[i])) (s += tr[i]), k++;
    if (k >= n - 4) out[b] = s / k;
  }
  return out;
}

/** Type-7 quantile of a sorted array. */
export function quantileSorted(a, q) {
  if (a.length === 0) return NaN;
  const x = (a.length - 1) * q;
  const i = Math.floor(x);
  return i + 1 < a.length ? a[i] + (x - i) * (a[i + 1] - a[i]) : a[i];
}

/** At each index i: the q-quantile of x over [i-w, i-1] (valid values only, at least minN), else NaN. */
export function trailingQuantile(x, w, q, minN) {
  const out = new Float64Array(x.length).fill(NaN);
  for (let i = 0; i < x.length; i++) {
    const win = [];
    for (let j = Math.max(0, i - w); j < i; j++) if (!Number.isNaN(x[j])) win.push(x[j]);
    if (win.length < minN) continue;
    win.sort((a, b) => a - b);
    out[i] = quantileSorted(win, q);
  }
  return out;
}

/** At each index i: the sample sd of x over [i-w, i-1] (at least minN valid), else NaN. */
export function trailingSd(x, w, minN) {
  const out = new Float64Array(x.length).fill(NaN);
  for (let i = 0; i < x.length; i++) {
    let s = 0;
    let s2 = 0;
    let k = 0;
    for (let j = Math.max(0, i - w); j < i; j++) if (!Number.isNaN(x[j])) (s += x[j]), (s2 += x[j] * x[j]), k++;
    if (k >= minN) out[i] = Math.sqrt(Math.max(0, (s2 - (s * s) / k) / (k - 1)));
  }
  return out;
}

/** The first slot in [s, s+5] with a price: the follower's entry, or null. */
export function priceAt(px, s) {
  for (let k = s; k <= s + 5 && k < px.length; k++) if (px[k] > 0) return { slot: k, price: px[k] };
  return null;
}

/** The extreme (side -1: max, side 1: min) of px over slots [a, b]. */
export function extremeOf(px, a, b, side) {
  let x = NaN;
  for (let s = a; s <= b; s++) {
    const p = px[s];
    if (!(p > 0)) continue;
    if (Number.isNaN(x) || (side < 0 ? p > x : p < x)) x = p;
  }
  return x;
}

/**
 * One trade on a minute series, from the entry slot to the time limit.
 * Each later row, up to and including the first row at or after the limit,
 * is checked: at or beyond the stop is a loss, filled at the stop, or at the
 * row's own (worse) price when the row follows a gap (a missing minute); at
 * or beyond the target is a win, filled at the target. Otherwise the first
 * row at or after the limit (within 5 slots; else the last row before) is the
 * time exit at its price. Also returned: the largest gap crossed (slots
 * without a row), and how close the path came to the stop and to the target.
 */
export function simulate(px, entrySlot, side, entry, stop, target, limitSlots) {
  const end = entrySlot + limitSlots;
  let last = entrySlot;
  let maxGap = 0;
  let nearStop = side * (entry - stop);
  let nearTarget = side * (target - entry);
  for (let s = entrySlot + 1; s <= end + 5 && s < px.length; s++) {
    const p = px[s];
    if (!(p > 0)) continue;
    const gap = s - last - 1;
    if (gap > maxGap) maxGap = gap;
    if (side * (p - stop) <= 0)
      return { kind: "loss", exitSlot: s, exit: gap > 0 ? p : stop, gapStop: gap > 0, maxGap, nearStop: 0, nearTarget };
    if (side * (p - target) >= 0) return { kind: "win", exitSlot: s, exit: target, gapStop: false, maxGap, nearStop, nearTarget: 0 };
    nearStop = Math.min(nearStop, side * (p - stop));
    nearTarget = Math.min(nearTarget, side * (target - p));
    if (s >= end) return { kind: "time", exitSlot: s, exit: p, gapStop: false, maxGap, nearStop, nearTarget };
    last = s;
  }
  // No row at or after the limit within 5 slots: the last row before it.
  return { kind: "time", exitSlot: last, exit: px[last], gapStop: false, maxGap, nearStop, nearTarget };
}

/** Funding in price units paid by the side over the hour boundaries in (entrySlot, exitSlot]: rate (the hour's :59 cell) x oracle at the boundary. */
export function fundingPaid(fund, oracle, entrySlot, exitSlot, side) {
  let paid = 0;
  const first = Math.floor(entrySlot / 60) * 60 + 60;
  for (let b = first; b <= exitSlot; b += 60) {
    let rate = NaN;
    for (let s = b - 1; s >= b - 60 && Number.isNaN(rate); s--) if (Number.isFinite(fund[s])) rate = fund[s];
    let o = oracle[b];
    for (let s = b; !(o > 0) && s > b - 60; s--) o = oracle[s];
    if (Number.isFinite(rate) && o > 0) paid += side * rate * o;
  }
  return paid;
}

/**
 * A priced trade: R gross, the cost in R at each round-trip rate in `costs`,
 * funding in R, and R net at each cost. R = side x (exit - entry) / risk.
 */
export function priceTrade(series, t, costs) {
  const { px, fund, oracle } = series;
  const risk = t.side * (t.entry - t.stop);
  const sim = simulate(px, t.entrySlot, t.side, t.entry, t.stop, t.target, t.limitSlots);
  const gross = (t.side * (sim.exit - t.entry)) / risk;
  const fundR = fundingPaid(fund, oracle, t.entrySlot, sim.exitSlot, t.side) / risk;
  const net = {};
  for (const c of costs) net[c] = gross - (c / 10_000) * (t.entry / risk) - fundR;
  return { ...t, risk, ...sim, gross, fundR, net };
}

/** Build a trade from side, entry, stop and k; null if the stop is already passed at entry. */
export function tradeOf(f) {
  const risk = f.side * (f.entry - f.stop);
  if (!(risk > 0)) return null;
  return { ...f, target: f.entry + f.side * f.k * risk };
}

// ---- statistics ----
export const mean = (x) => (x.length === 0 ? NaN : x.reduce((a, b) => a + b, 0) / x.length);
export function median(x) {
  if (x.length === 0) return NaN;
  const a = [...x].sort((p, q) => p - q);
  return quantileSorted(a, 0.5);
}
/** The SE of the mean, clustered by a key (the entry's UTC day): sqrt(G/(G-1) sum_g (sum_i e_i)^2) / n. */
export function seClustered(x, keys) {
  const n = x.length;
  if (n < 2) return NaN;
  const m = mean(x);
  const g = new Map();
  x.forEach((v, i) => g.set(keys[i], (g.get(keys[i]) ?? 0) + (v - m)));
  const G = g.size;
  if (G < 2) return NaN;
  let s = 0;
  for (const v of g.values()) s += v * v;
  return Math.sqrt((G / (G - 1)) * s) / n;
}

/** mulberry32: a seeded RNG in [0, 1). */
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
