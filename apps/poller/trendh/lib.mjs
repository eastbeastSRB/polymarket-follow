// SCREEN-3's library (TREND-D screen, decisions 2026-12-02): zip reading, hourly and daily bars,
// the signal, ATR, the hour walk, one line's simulation, and the statistics. Plain Node, no packages.
import zlib from 'node:zlib';

export const HOUR = 3_600_000;
export const DAY = 86_400_000;
export const LIMIT = 30 * DAY;
export const START = Date.UTC(2017, 8, 1); // first entry allowed: 2017-09-01 00:00Z
export const END = Date.UTC(2020, 0, 1); //   nothing at or after 2020-01-01 00:00Z is read
export const ROOT = 'F:/polymarket-follow-research/BINANCE';
// SCREEN3_DIR only for the smoke run on made-up data (smoke.mjs); the real run uses the scratch folder
export const SCR = process.env.SCREEN3_DIR || 'C:/Users/grozd/AppData/Local/Temp/claude/2256ffbe4c0a36f2/9cbe93cb-5fba-423e-b557-5312fd58a0a7/scratchpad/SCREEN-3';
export const COINS = ['BTC', 'ETH', 'BNB', 'XRP', 'LTC', 'TRX', 'ETC', 'XMR', 'ZEC', 'DASH', 'LINK', 'BCH', 'IOST', 'ALGO', 'BAT', 'ONT', 'CHZ'];

// THE GATE: a zip is opened only when this returns its coin and month (the 17 coins, 2017-08 .. 2019-12)
export function allowed(name) {
  const m = /^([A-Z]+)USDT-1h-(\d{4})-(\d{2})\.zip$/.exec(name);
  if (!m || !COINS.includes(m[1])) return null;
  const ym = +m[2] * 100 + +m[3];
  return ym >= 201708 && ym <= 201912 ? { coin: m[1], y: +m[2], m: +m[3] } : null;
}

// ---------- zip: the single entry of a Binance monthly zip, its size and CRC-32 checked ----------
export function unzipOne(buf) {
  let e = buf.length - 22;
  while (e >= 0 && buf.readUInt32LE(e) !== 0x06054b50) e--;
  if (e < 0) throw new Error('zip: no end record');
  if (buf.readUInt16LE(e + 10) !== 1) throw new Error('zip: not exactly one entry');
  const cd = buf.readUInt32LE(e + 16);
  if (buf.readUInt32LE(cd) !== 0x02014b50) throw new Error('zip: bad central entry');
  const method = buf.readUInt16LE(cd + 10);
  const crc = buf.readUInt32LE(cd + 16);
  const csize = buf.readUInt32LE(cd + 20);
  const usize = buf.readUInt32LE(cd + 24);
  const nlen = buf.readUInt16LE(cd + 28);
  const name = buf.toString('utf8', cd + 46, cd + 46 + nlen);
  const lh = buf.readUInt32LE(cd + 42);
  if (buf.readUInt32LE(lh) !== 0x04034b50) throw new Error('zip: bad local header');
  const start = lh + 30 + buf.readUInt16LE(lh + 26) + buf.readUInt16LE(lh + 28);
  const raw = buf.subarray(start, start + csize);
  const data = method === 8 ? zlib.inflateRawSync(raw) : method === 0 ? raw : null;
  if (!data) throw new Error('zip: compression method ' + method);
  if (data.length !== usize || zlib.crc32(data) !== crc) throw new Error('zip: size or CRC mismatch');
  return { name, text: data.toString('utf8') };
}

// ---------- Binance kline CSV: 12 columns, open time in ms first; a header line, if any, is counted ----------
export function parseKlines(text) {
  const rows = [];
  let header = 0;
  for (const line of text.split('\n')) {
    const s = line.trim();
    if (!s) continue;
    const f = s.split(',');
    if (!/^\d+$/.test(f[0])) { header++; continue; }
    if (f.length !== 12) throw new Error('kline: ' + f.length + ' columns');
    rows.push({ t: Number(f[0]), o: +f[1], h: +f[2], l: +f[3], c: +f[4], v: +f[5], ct: Number(f[6]) });
  }
  return { rows, header };
}

// ---------- hours: open times floored to the hour; two rows in one hour merge ----------
export function toHours(rows) {
  const H = { t: [], o: [], h: [], l: [], c: [] };
  let off = 0, merged = 0;
  const offsets = {};
  for (const r of rows) {
    const t = r.t - (r.t % HOUR);
    if (t !== r.t) { off++; offsets[r.t - t] = (offsets[r.t - t] || 0) + 1; }
    const n = H.t.length;
    if (n && H.t[n - 1] > t) throw new Error('hours out of order at ' + new Date(r.t).toISOString());
    if (n && H.t[n - 1] === t) {
      merged++;
      H.h[n - 1] = Math.max(H.h[n - 1], r.h);
      H.l[n - 1] = Math.min(H.l[n - 1], r.l);
      H.c[n - 1] = r.c;
      continue;
    }
    H.t.push(t); H.o.push(r.o); H.h.push(r.h); H.l.push(r.l); H.c.push(r.c);
  }
  return { H, off, merged, offsets };
}

// ---------- daily bars, closing at 00:00Z: the hours opening in [d, d+1); a day with no hour has no bar ----------
export function toDays(H) {
  const D = { day: [], o: [], h: [], l: [], c: [] };
  for (let k = 0; k < H.t.length; k++) {
    const d = Math.floor(H.t[k] / DAY);
    const n = D.day.length;
    if (n && D.day[n - 1] === d) {
      D.h[n - 1] = Math.max(D.h[n - 1], H.h[k]);
      D.l[n - 1] = Math.min(D.l[n - 1], H.l[k]);
      D.c[n - 1] = H.c[k];
    } else {
      D.day.push(d); D.o.push(H.o[k]); D.h.push(H.h[k]); D.l.push(H.l[k]); D.c.push(H.c[k]);
    }
  }
  return D;
}

// the first index with a[i] >= x (a sorted ascending)
export function lowerBound(a, x) {
  let lo = 0, hi = a.length;
  while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] < x) lo = m + 1; else hi = m; }
  return lo;
}

// ---------- the signal at day i's close: beyond the highest / lowest close of bars i-20..i-1 ----------
export function signal(D, i) {
  if (i < 20) return 0;
  let hi = -Infinity, lo = Infinity;
  for (let j = i - 20; j < i; j++) { if (D.c[j] > hi) hi = D.c[j]; if (D.c[j] < lo) lo = D.c[j]; }
  return D.c[i] > hi ? 1 : D.c[i] < lo ? -1 : 0;
}

// ATR(20) at entry: the simple mean true range of bars i-19..i (the signal day included); needs i >= 20
export function atr(D, i) {
  let s = 0;
  for (let j = i - 19; j <= i; j++) s += Math.max(D.h[j], D.c[j - 1]) - Math.min(D.l[j], D.c[j - 1]);
  return s / 20;
}

// V1: the time of the first close, from bar e0 on, beyond the 10-day opposite extreme of closes (null if none)
export function v1Trigger(D, e0, side) {
  for (let e = Math.max(e0, 10); e < D.day.length; e++) {
    let hi = -Infinity, lo = Infinity;
    for (let j = e - 10; j < e; j++) { if (D.c[j] > hi) hi = D.c[j]; if (D.c[j] < lo) lo = D.c[j]; }
    if (side > 0 ? D.c[e] < lo : D.c[e] > hi) return (D.day[e] + 1) * DAY;
  }
  return null;
}

// ---------- the hour walk from hour k0 (entry at its open) ----------
// A stop fills at the stop, or at the hour's open when the open is past it; a target fills at the target;
// one hour reaching both is a loss. limitT: out at the close of the first hour ending at or after it.
// exitAtT (V1): out at the open of the first hour at or after it. Data that ends first: cut at the last close.
export function walk(H, k0, side, stop, target, limitT, exitAtT) {
  const n = H.t.length;
  for (let k = k0; k < n; k++) {
    const o = H.o[k];
    if (exitAtT != null && H.t[k] >= exitAtT) {
      const past = side > 0 ? o <= stop : o >= stop;
      return { kind: past ? 'stop' : 'exit', price: o, k, exitT: H.t[k], gap: past && o !== stop, atOpen: true };
    }
    if (side > 0 ? H.l[k] <= stop : H.h[k] >= stop) {
      const gap = side > 0 ? o < stop : o > stop;
      return { kind: 'stop', price: gap ? o : stop, k, exitT: H.t[k] + HOUR, gap };
    }
    if (target != null && (side > 0 ? H.h[k] >= target : H.l[k] <= target))
      return { kind: 'target', price: target, k, exitT: H.t[k] + HOUR, gap: false };
    if (limitT != null && H.t[k] + HOUR >= limitT)
      return { kind: 'time', price: H.c[k], k, exitT: H.t[k] + HOUR, gap: false };
  }
  return { kind: 'cut', price: H.c[n - 1], k: n - 1, exitT: H.t[n - 1] + HOUR, gap: false };
}

// One position: entry at the open of hour k0, side, risk; spec.k = target in R (null: V1), spec.delay (hours).
// cost1 is one basis point of the entry notional in R. freeFrom: the first close at which the coin is free.
export function position(H, D, k0, side, risk, spec) {
  const entry = H.o[k0], t0 = H.t[k0];
  const stop = entry - side * risk;
  const target = spec.k == null ? null : entry + side * spec.k * risk;
  let trig = null, exitAtT = null;
  if (spec.k == null) {
    trig = v1Trigger(D, lowerBound(D.day, Math.floor(t0 / DAY)), side);
    if (trig != null) exitAtT = trig + spec.delay * HOUR;
  }
  const x = walk(H, k0, side, stop, target, spec.k == null ? null : t0 + LIMIT, exitAtT);
  return {
    t0, entry, stop, target, trig, ...x,
    gross: (side * (x.price - entry)) / risk,
    cost1: entry / risk / 1e4,
    // a V1 exit decided at a close leaves that close's own signal ignored (the position was open at it)
    freeFrom: x.atOpen ? Math.max(x.exitT, trig + 1) : x.exitT,
  };
}
export const netR = (p, bps) => p.gross - bps * p.cost1;

// ---------- one line on one coin ----------
// spec: { k, longOnly, delay }; cfg: { start, end }. Lines with a time limit skip entries whose 30 days pass cfg.end.
export function runCoin(H, D, spec, cfg) {
  const trades = [];
  const n = { signals: 0, ignored: 0, pastEnd: 0, beforeStart: 0, shifted: 0 };
  let freeFrom = -Infinity;
  for (let i = 20; i < D.day.length; i++) {
    const s = signal(D, i);
    if (!s || (spec.longOnly && s < 0)) continue;
    const closeT = (D.day[i] + 1) * DAY;
    const entryT = closeT + spec.delay * HOUR;
    if (entryT < cfg.start) { n.beforeStart++; continue; }
    if (entryT >= cfg.end) continue;
    n.signals++;
    if (closeT < freeFrom) { n.ignored++; continue; }
    const k0 = lowerBound(H.t, entryT);
    if (k0 >= H.t.length || H.t[k0] >= cfg.end) continue;
    if (spec.k != null && H.t[k0] + LIMIT > cfg.end) { n.pastEnd++; continue; }
    if (H.t[k0] !== entryT) n.shifted++;
    const a = atr(D, i);
    const p = position(H, D, k0, s, 2 * a, spec);
    trades.push({ i, side: s, closeT, atr: a, risk: 2 * a, k0, ...p });
    freeFrom = p.freeFrom;
  }
  return { trades, n };
}

// ---------- statistics ----------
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
// mulberry32: a small seeded PRNG, so every null is reproducible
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
