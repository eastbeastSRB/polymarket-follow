// SCREEN-2's new pieces (decisions 2026-12-02, COMPRESSION THE OWNER'S WAY; the
// plan approved 2026-12-02): EMAs and the stack, narrowing, the breakout
// candle, the retest scan, the scaled exit and volume bars. Pure; no I/O.

/** EMA of closes, alpha 2/(n+1). Seed "sma": the mean of the first n valid closes (the plan's R2); "first": the first close (the seed check). A NaN close carries the EMA. */
export function emaOf(c, n, seed = "sma") {
  const out = new Float64Array(c.length).fill(NaN);
  const a = 2 / (n + 1);
  let e = NaN;
  let s = 0;
  let k = 0;
  for (let i = 0; i < c.length; i++) {
    const x = c[i];
    if (!Number.isNaN(x)) {
      if (!Number.isNaN(e)) e = a * x + (1 - a) * e;
      else if (seed === "first") e = x;
      else {
        s += x;
        k += 1;
        if (k === n) e = s / n;
      }
    }
    out[i] = e;
  }
  return out;
}

/** The stack at each bar: +1 when close > E1 > E2 > E3 and each EMA is above its previous bar's value; -1 mirrored; else 0 (NaN anywhere gives 0). */
export function stackOf(c, ns, seed = "sma") {
  const [e1, e2, e3] = ns.map((n) => emaOf(c, n, seed));
  const st = new Int8Array(c.length);
  for (let b = 1; b < c.length; b++) {
    const x = c[b];
    if (x > e1[b] && e1[b] > e2[b] && e2[b] > e3[b] && e1[b] > e1[b - 1] && e2[b] > e2[b - 1] && e3[b] > e3[b - 1]) st[b] = 1;
    else if (x < e1[b] && e1[b] < e2[b] && e2[b] < e3[b] && e1[b] < e1[b - 1] && e2[b] < e2[b - 1] && e3[b] < e3[b - 1]) st[b] = -1;
  }
  return { st, e1, e2, e3 };
}

/** The span (highest high - lowest low) of bars [a, b]; NaN if a bar has no rows. */
export function spanOf(h, l, a, b) {
  let hi = -Infinity;
  let lo = Infinity;
  for (let j = a; j <= b; j++) {
    if (Number.isNaN(h[j])) return NaN;
    if (h[j] > hi) hi = h[j];
    if (l[j] < lo) lo = l[j];
  }
  return hi - lo;
}

/** The box of bars [t-Z+1, t] narrows: its last half spans less than its first half. */
export const narrowing = (h, l, t, Z) => spanOf(h, l, t - Z / 2 + 1, t) < spanOf(h, l, t - Z + 1, t - Z / 2);

/** The box [t-Z+1, t] lies wholly beyond the EMA over its span: long, its low above the EMA's highest value there; short mirrored. */
export function boxBeyond(e, t, Z, side, lo, hi) {
  let x = side > 0 ? -Infinity : Infinity;
  for (let j = t - Z + 1; j <= t; j++) {
    if (Number.isNaN(e[j])) return false;
    x = side > 0 ? Math.max(x, e[j]) : Math.min(x, e[j]);
  }
  return side > 0 ? lo > x : hi < x;
}

/** The breakout bar b's range is at least 2x the mean range of the box's Z bars before it. */
export function candleRange(h, l, b, Z) {
  let s = 0;
  for (let j = b - Z; j < b; j++) s += h[j] - l[j];
  return h[b] - l[b] >= (2 * s) / Z;
}

/** Bar b's volume is at least m x the mean of the 20 bars before it (a missing volume fails). */
export function candleVolume(v, b, m) {
  if (b < 20) return false;
  let s = 0;
  for (let j = b - 20; j < b; j++) s += v[j];
  return v[b] >= (m * s) / 20; // NaN anywhere: false
}

/**
 * The retest on the finer bars i0 .. i0+n-1 (those after the breakout's close):
 * in order, a close not beyond the broken edge cancels; else a bar that touches
 * the edge and closes in the trade's direction (close > open for a long) is the
 * trigger; else the scan goes on. Bars without rows are passed over.
 */
export function retestOf(fb, i0, side, edge, n = 16) {
  for (let i = i0; i < i0 + n && i < fb.n; i++) {
    const c = fb.c[i];
    if (Number.isNaN(c)) continue;
    if (side * (c - edge) <= 0) return { kind: "cancel", i };
    const touch = side > 0 ? fb.l[i] <= edge : fb.h[i] >= edge;
    if (touch && side * (c - fb.o[i]) > 0) return { kind: "trigger", i };
  }
  return { kind: "none", i: -1 };
}

/**
 * The scaled exit: half at +1R (then the stop to entry), a quarter at +2R, the
 * last quarter trailed `trail` price units behind the best price after +2R (the
 * trail only tightens, never below entry); what is left exits at the time
 * limit. Fills as lib.simulate: a stop at the stop, or at the row's own price
 * after a gap (a missing minute); a target at the target. Returns the parts
 * (fraction, exit price, exit slot) and the gross R.
 */
export function simulateScaled(px, entrySlot, side, entry, stop, trail, limitSlots) {
  const risk = side * (entry - stop);
  const t1 = entry + side * risk;
  const t2 = entry + 2 * side * risk;
  const end = entrySlot + limitSlots;
  const parts = [];
  let left = 1;
  let st = stop;
  let stage = 0;
  let best = NaN;
  let last = entrySlot;
  for (let s = entrySlot + 1; s <= end + 5 && s < px.length; s++) {
    const p = px[s];
    if (!(p > 0)) continue;
    const gap = s - last - 1;
    if (side * (p - st) <= 0) {
      parts.push({ frac: left, exit: gap > 0 ? p : st, exitSlot: s });
      left = 0;
      break;
    }
    if (stage === 0 && side * (p - t1) >= 0) {
      parts.push({ frac: 0.5, exit: t1, exitSlot: s });
      (left = 0.5), (stage = 1), (st = entry);
    }
    if (stage === 1 && side * (p - t2) >= 0) {
      parts.push({ frac: 0.25, exit: t2, exitSlot: s });
      (left = 0.25), (stage = 2), (best = p);
    }
    if (stage === 2) {
      if (side * (p - best) > 0) best = p;
      const tr = best - side * trail;
      if (side * (tr - st) > 0) st = tr;
    }
    if (s >= end) {
      parts.push({ frac: left, exit: p, exitSlot: s });
      left = 0;
      break;
    }
    last = s;
  }
  if (left > 0) parts.push({ frac: left, exit: px[last], exitSlot: last });
  const gross = parts.reduce((a, q) => a + q.frac * side * (q.exit - entry), 0) / risk;
  return { parts, gross, stage };
}

/** Volume bars of `len` minutes: the sum of the minute volumes (NaN if any minute is missing). */
export function volumeBars(v, len) {
  const nb = Math.floor(v.length / len);
  const out = new Float64Array(nb);
  for (let b = 0; b < nb; b++) {
    let s = 0;
    for (let j = b * len; j < (b + 1) * len; j++) s += v[j];
    out[b] = s;
  }
  return out;
}
