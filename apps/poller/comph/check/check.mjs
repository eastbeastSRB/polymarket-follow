// COMPH-CHECK: COMP-H's independent checker, written from rules.md (R1-R14) alone.
//   node check.mjs --e         E only: D, V1, V2, EXIT-BACK-IN, +15, +60, 1:3 against ../ref/e-ref.json
//   node check.mjs --counts    the decide sample's signals, no outcome, against ../ref/plan-counts.json
//   node check.mjs --decide    the decide sample (the supervisor's one run)
// Options: --out DIR (default F:/polymarket-follow-research/COMP-H/check).
// It shares nothing with the build but the repository's LZ4 decoder.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { decodeAll } from "../../dist/polish/lz4.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REF = path.join(HERE, "..", "ref");
const RESEARCH = "F:/polymarket-follow-research";
const MIN = 60000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const COINS = ["BTC", "ETH"];
const JOIN = Date.UTC(2023, 4, 20);
const Z = 2.58;
const B_LINE = 0.15;
const DECODER_SHA = "8291fcb8e1643959914ffce776e13d8e0272e23528797856bcced6f02125524f";
const BINANCE_MANIFEST_SHA = "94e0934fe23e1f845d004f36bcb09d811fef04a91f24ee46ca3cb606db03311c";
const HEADER =
  "time,coin,funding,open_interest,prev_day_px,day_ntl_vlm,premium,oracle_px,mark_px,mid_px,impact_bid_px,impact_ask_px";

const STORES = {
  WAVEH: {
    dir: `${RESEARCH}/WAVE-H/store`,
    sha: "5e4bd9e9fcdd5e5a70c7387c74c480263a2227b949447da5179185c36b082b0b",
  },
  EARLY: {
    dir: `${RESEARCH}/EARLY/store`,
    sha: "e2b1f213f2c78becfcf5021c5f0595cb6c340857fa266f4e1e2e3d6587c102d4",
  },
  FRESH: {
    dir: `${RESEARCH}/FRESH/store`,
    sha: "6ed21b8ddef2eb4cd47e1574c3f47faa20955bab4372612c0bfcf47e8ebb7aed",
  },
};

const WAVEH_PART = { store: "WAVEH", from: "2025-05-25", to: "2026-05-28", files: 369, holes: [] };
export const SEGMENTS = {
  E: {
    G: Date.UTC(2025, 4, 25),
    end: Date.UTC(2026, 4, 29),
    decide: Date.UTC(2025, 5, 30),
    parts: [WAVEH_PART],
  },
  A: {
    G: Date.UTC(2017, 7, 17),
    end: Date.UTC(2025, 4, 25),
    decide: Date.UTC(2017, 10, 15),
    binance: true,
    parts: [{ store: "EARLY", from: "2023-05-20", to: "2025-05-24", files: 736, holes: [] }],
  },
  S: {
    G: Date.UTC(2025, 4, 25),
    end: Date.UTC(2026, 8, 15),
    decide: Date.UTC(2026, 4, 29),
    parts: [
      WAVEH_PART,
      { store: "FRESH", from: "2026-05-29", to: "2026-09-14", files: 108, holes: ["2026-07-08"] },
    ],
  },
};

const sha256 = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
const iso = (ms) => new Date(ms).toISOString();

// ---------------------------------------------------------------- R1 Binance

// A zip of one deflated entry named like the zip with .csv; CRC-32 and size are checked.
export function readZip(buf, zipName) {
  let e = buf.length - 22;
  while (e >= 0 && buf.readUInt32LE(e) !== 0x06054b50) e--;
  if (e < 0) throw new Error(`${zipName}: no end of central directory`);
  if (buf.readUInt16LE(e + 10) !== 1) throw new Error(`${zipName}: not one entry`);
  const cd = buf.readUInt32LE(e + 16);
  if (buf.readUInt32LE(cd) !== 0x02014b50) throw new Error(`${zipName}: bad central directory`);
  const method = buf.readUInt16LE(cd + 10);
  const crc = buf.readUInt32LE(cd + 16);
  const csize = buf.readUInt32LE(cd + 20);
  const usize = buf.readUInt32LE(cd + 24);
  const nameLen = buf.readUInt16LE(cd + 28);
  const lho = buf.readUInt32LE(cd + 42);
  const name = buf.toString("latin1", cd + 46, cd + 46 + nameLen);
  if (!zipName.endsWith(".zip") || name !== zipName.slice(0, -4) + ".csv") {
    throw new Error(`${zipName}: entry named ${name}`);
  }
  if (method !== 8) throw new Error(`${zipName}: not deflated`);
  if (buf.readUInt32LE(lho) !== 0x04034b50) throw new Error(`${zipName}: bad local header`);
  const start = lho + 30 + buf.readUInt16LE(lho + 26) + buf.readUInt16LE(lho + 28);
  const data = zlib.inflateRawSync(buf.subarray(start, start + csize));
  if (data.length !== usize) throw new Error(`${zipName}: size differs`);
  if (zlib.crc32(data) !== crc) throw new Error(`${zipName}: CRC-32 differs`);
  return data;
}

// Lines of text, a final \r removed, empty lines skipped.
function eachLine(text, fn) {
  const n = text.length;
  let pos = 0;
  while (pos <= n) {
    let nl = text.indexOf("\n", pos);
    if (nl < 0) nl = n;
    let end = nl;
    if (end > pos && text.charCodeAt(end - 1) === 13) end--;
    if (end > pos) fn(text.slice(pos, end));
    pos = nl + 1;
  }
}

// One month's klines by floored minute; the on-minute kline wins a collision.
export function parseBinanceMonth(text, year, month, label) {
  const lo = Date.UTC(year, month - 1, 1);
  const hi = Date.UTC(year, month, 1);
  const byMinute = new Map();
  let dropped = 0;
  eachLine(text, (line) => {
    const c = line.split(",");
    if (c.length !== 12) throw new Error(`${label}: a line of ${c.length} cells`);
    const [T, open, high, low, close, volume, quote] = [0, 1, 2, 3, 4, 5, 7].map((i) => Number(c[i]));
    if (![T, open, high, low, close, volume, quote].every(Number.isFinite)) {
      throw new Error(`${label}: a used cell is not a number: ${line}`);
    }
    if (low > open || low > close || open > high || close > high) throw new Error(`${label}: bad OHLC at ${T}`);
    if (volume < 0 || quote < 0) throw new Error(`${label}: negative volume at ${T}`);
    const F = T - (T % MIN);
    if (F < lo || F >= hi) throw new Error(`${label}: ${T} outside the month`);
    const onMinute = F === T;
    const prev = byMinute.get(F);
    if (prev === undefined) {
      byMinute.set(F, { onMinute, close, quote });
      return;
    }
    if (prev.onMinute === onMinute) throw new Error(`${label}: two klines in minute ${F}`);
    dropped++;
    if (onMinute) byMinute.set(F, { onMinute, close, quote });
  });
  return { byMinute, dropped };
}

// A kline's close goes to the slot at its minute's end, its quote volume to the slot at its start,
// each only when that slot's instant is before the join.
export function placeBinance(byMinute, ser, G) {
  for (const [F, k] of byMinute) {
    if (F < G) throw new Error(`a kline at ${iso(F)} before the grid`);
    if (F + MIN < JOIN) ser.price[(F + MIN - G) / MIN] = k.close;
    if (F < JOIN) ser.qv[(F - G) / MIN] = k.quote;
  }
}

function binanceManifest() {
  const raw = fs.readFileSync(`${RESEARCH}/BINANCE/manifest.tsv`);
  if (sha256(raw) !== BINANCE_MANIFEST_SHA) throw new Error("the Binance manifest's SHA-256 differs");
  const lines = raw.toString("utf8").split("\n").filter((l) => l !== "");
  if (lines[0] !== "file\tbytes\tsha256") throw new Error("the Binance manifest's header differs");
  const map = new Map();
  for (const l of lines.slice(1)) {
    const [file, bytes, sha] = l.split("\t");
    map.set(file, { bytes: Number(bytes), sha });
  }
  if (map.size !== 140) throw new Error(`the Binance manifest holds ${map.size} files`);
  return map;
}

// The months 2017-08 ... 2023-05.
const binanceMonths = () =>
  [2017, 2018, 2019, 2020, 2021, 2022, 2023].flatMap((y) =>
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((m) => !(y === 2017 && m < 8) && !(y === 2023 && m > 5)).map((m) => [y, m]),
  );

function loadBinance(seg, report) {
  const manifest = binanceManifest();
  const symbols = { BTC: "BTCUSDT", ETH: "ETHUSDT" };
  report.binance = { BTC: { klines: 0, dropped: 0 }, ETH: { klines: 0, dropped: 0 } };
  let files = 0;
  for (const [y, m] of binanceMonths()) {
    for (const coin of COINS) {
      const name = `${symbols[coin]}-1m-${y}-${String(m).padStart(2, "0")}.zip`;
      const want = manifest.get(name);
      if (want === undefined) throw new Error(`${name} is not in the manifest`);
      const buf = fs.readFileSync(`${RESEARCH}/BINANCE/zips/${name}`);
      if (buf.length !== want.bytes || sha256(buf) !== want.sha) throw new Error(`${name} differs from its manifest line`);
      const { byMinute, dropped } = parseBinanceMonth(readZip(buf, name).toString("latin1"), y, m, name);
      placeBinance(byMinute, seg.ser[coin], seg.G);
      report.binance[coin].klines += byMinute.size;
      report.binance[coin].dropped += dropped;
      files++;
    }
  }
  if (files !== 140) throw new Error(`${files} Binance files read`);
}

// ------------------------------------------------------------ R2 Hyperliquid

export function newSeries(N) {
  return {
    price: new Float64Array(N),
    oracle: new Float64Array(N),
    fund: new Float64Array(N),
    stamp: new Float64Array(N),
    qv: new Float64Array(N).fill(NaN),
  };
}

export const newStats = () => ({ read: 0, kept: 0, badTime: 0, badNumber: 0, outside: 0 });

const TIME = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})Z$/;
const timeMs = (s) => {
  const m = TIME.exec(s);
  return m === null ? NaN : Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]);
};
const cellNumber = (s) => (s === undefined || s === "" ? NaN : Number(s));

// One day file's text into the slots of rows whose slot instant lies in [lo, hi).
export function parseAssetCtxs(text, into) {
  const { G, N, lo, hi, ser, stats } = into;
  let header = true;
  eachLine(text, (line) => {
    if (header) {
      if (line !== HEADER) throw new Error(`asset_ctxs header differs: ${line.slice(0, 80)}`);
      header = false;
      return;
    }
    const c1 = line.indexOf(",");
    const c2 = line.indexOf(",", c1 + 1);
    const coin = c1 < 0 ? "" : line.slice(c1 + 1, c2 < 0 ? line.length : c2);
    if (coin !== "BTC" && coin !== "ETH") return;
    stats[coin].read++;
    const c = line.split(",");
    const t = timeMs(c[0]);
    if (Number.isNaN(t)) {
      stats[coin].badTime++;
      return;
    }
    const funding = cellNumber(c[2]);
    const oi = cellNumber(c[3]);
    const oracle = cellNumber(c[7]);
    const mark = cellNumber(c[8]);
    const mid = cellNumber(c[9]);
    if (![funding, oi, oracle, mark, mid].every(Number.isFinite)) {
      stats[coin].badNumber++;
      return;
    }
    const slot = Math.ceil((t - G) / MIN) + 0;
    if (slot < 0 || slot >= N || G + slot * MIN < lo || G + slot * MIN >= hi) {
      stats[coin].outside++;
      return;
    }
    const s = ser[coin];
    if (t > s.stamp[slot]) {
      s.price[slot] = mid > 0 ? mid : 0;
      s.oracle[slot] = oracle;
      s.fund[slot] = funding;
      s.stamp[slot] = t;
    }
    stats[coin].kept++;
  });
  if (header) throw new Error("an empty asset_ctxs file");
}

function storeManifest(name) {
  const store = STORES[name];
  const raw = fs.readFileSync(`${store.dir}/manifest.jsonl`);
  if (sha256(raw) !== store.sha) throw new Error(`${name}'s manifest SHA-256 differs`);
  const map = new Map();
  for (const l of raw.toString("utf8").split("\n")) {
    if (l === "") continue;
    const o = JSON.parse(l);
    map.set(o.key, { bytes: o.bytes, sha: o.sha256 });
  }
  return map;
}

function loadPart(seg, part, report) {
  const manifest = storeManifest(part.store);
  const lo = Date.parse(`${part.from}T00:00:00Z`);
  const hi = Date.parse(`${part.to}T00:00:00Z`) + DAY;
  const stats = { BTC: newStats(), ETH: newStats() };
  let files = 0;
  for (let day = lo; day < hi; day += DAY) {
    const date = iso(day).slice(0, 10);
    const key = `asset_ctxs/${date.replaceAll("-", "")}.csv.lz4`;
    const want = manifest.get(key);
    if (want === undefined) {
      if (part.holes.includes(date)) continue;
      throw new Error(`${part.store}: ${key} is not in the manifest`);
    }
    const buf = fs.readFileSync(`${STORES[part.store].dir}/${key}`);
    if (buf.length !== want.bytes || sha256(buf) !== want.sha) throw new Error(`${key} differs from its manifest line`);
    const text = decodeAll(buf).toString("latin1");
    parseAssetCtxs(text, { G: seg.G, N: seg.N, lo, hi, ser: seg.ser, stats });
    files++;
  }
  if (files !== part.files) throw new Error(`${part.store}: ${files} files read, ${part.files} expected`);
  report[`${part.store}:${part.from}`] = { files, BTC: stats.BTC, ETH: stats.ETH };
}

export function loadSegment(name) {
  const def = SEGMENTS[name];
  const N = (def.end - def.G) / MIN;
  const seg = {
    name,
    G: def.G,
    N,
    decide: def.decide,
    joinSlot: def.binance ? (JOIN - def.G) / MIN : undefined,
    ser: { BTC: newSeries(N), ETH: newSeries(N) },
    report: {},
  };
  if (def.binance) loadBinance(seg, seg.report);
  for (const part of def.parts) loadPart(seg, part, seg.report);
  return seg;
}

// ------------------------------------------------------------ R4 bars, boxes, D

export function bars(price, len) {
  const B = Math.floor(price.length / len);
  const hi = new Float64Array(B).fill(NaN);
  const lo = new Float64Array(B).fill(NaN);
  const cl = new Float64Array(B).fill(NaN);
  for (let b = 0; b < B; b++) {
    for (let s = b * len; s < (b + 1) * len; s++) {
      const p = price[s];
      if (!(p > 0)) continue;
      if (Number.isNaN(cl[b])) {
        hi[b] = p;
        lo[b] = p;
      } else {
        if (p > hi[b]) hi[b] = p;
        if (p < lo[b]) lo[b] = p;
      }
      cl[b] = p;
    }
  }
  return { hi, lo, cl };
}

export function boxes(b1) {
  const B = b1.cl.length;
  const zh = new Float64Array(B).fill(NaN);
  const zl = new Float64Array(B).fill(NaN);
  const width = new Float64Array(B).fill(NaN);
  for (let t = 23; t < B; t++) {
    let h = -Infinity;
    let l = Infinity;
    let whole = true;
    for (let j = t - 23; j <= t; j++) {
      if (Number.isNaN(b1.cl[j])) {
        whole = false;
        break;
      }
      if (b1.hi[j] > h) h = b1.hi[j];
      if (b1.lo[j] < l) l = b1.lo[j];
    }
    if (whole) {
      zh[t] = h;
      zl[t] = l;
      width[t] = (h - l) / b1.cl[t];
    }
  }
  return { zh, zl, width };
}

const WORK = new Float64Array(2160);

// The type-7 20th percentile of the valid widths of bars t-2160 ... t-1; NaN under 720 of them.
export function p20At(width, t) {
  let n = 0;
  for (let j = Math.max(0, t - 2160); j < t; j++) if (!Number.isNaN(width[j])) WORK[n++] = width[j];
  if (n < 720) return NaN;
  const a = WORK.subarray(0, n).sort();
  const x = (n - 1) * 0.2;
  const i = Math.floor(x);
  return i + 1 < n ? a[i] + (x - i) * (a[i + 1] - a[i]) : a[i];
}

export function scan(b1, box) {
  const B = b1.cl.length;
  const signals = [];
  let armed = true;
  for (let t = 24; t + 1 < B; t++) {
    const w = box.width[t];
    const compressed = !Number.isNaN(w) && w <= p20At(box.width, t);
    if (!compressed) {
      armed = true;
      continue;
    }
    if (!armed) continue;
    const close = b1.cl[t + 1];
    const side = close > box.zh[t] ? 1 : close < box.zl[t] ? -1 : 0;
    if (side === 0) continue;
    armed = false;
    signals.push({
      t,
      side,
      sig: (t + 2) * 60,
      boxFirst: (t - 23) * 60,
      zh: box.zh[t],
      zl: box.zl[t],
      stop: side > 0 ? box.zl[t] : box.zh[t],
    });
  }
  return signals;
}

export function entryRow(price, N, sig, d) {
  for (let s = sig + d; s <= sig + d + 5 && s < N; s++) if (price[s] > 0) return s;
  return -1;
}

// R5's skips in R5's order.
export function skipReason(seg, sg, entrySlot) {
  if (seg.G + entrySlot * MIN < seg.decide) return "beforeDecide";
  if (entrySlot + 2885 >= seg.N) return "pastEnd";
  if (seg.joinSlot !== undefined && sg.boxFirst < seg.joinSlot && seg.joinSlot <= entrySlot + 2885) return "acrossJoin";
  return null;
}

// SCREEN-1's simulate: the stop, the target, the back-in exit when due, the time exit.
export function walk(price, N, entrySlot, side, stop, target, due) {
  const end = entrySlot + 2880;
  let last = entrySlot;
  for (let s = entrySlot + 1; s <= end + 5 && s < N; s++) {
    const p = price[s];
    if (!(p > 0)) continue;
    if (side * (p - stop) <= 0) return { outcome: "loss", slot: s, price: price[s - 1] > 0 ? stop : p };
    if (side * (p - target) >= 0) return { outcome: "win", slot: s, price: target };
    if (s >= due) return { outcome: "back", slot: s, price: p };
    if (s >= end) return { outcome: "time", slot: s, price: p };
    last = s;
  }
  return { outcome: "time", slot: last, price: price[last] };
}

// R10: the slot from which the back-in exit is due, Infinity when no 15-minute bar closes back inside.
export function backDue(price, N, entrySlot, sg) {
  for (let i = Math.floor(entrySlot / 15) + 1; (i + 1) * 15 <= N; i++) {
    if (15 * i + 20 > entrySlot + 2885) return Infinity;
    let close = NaN;
    for (let s = 15 * i + 14; s >= 15 * i; s--) {
      if (price[s] > 0) {
        close = price[s];
        break;
      }
    }
    if (Number.isNaN(close)) continue;
    if (sg.side > 0 ? close <= sg.zh : close >= sg.zl) return 15 * i + 20;
  }
  return Infinity;
}

// ------------------------------------------------------------ R6 funding

export function fundingR(ser, side, entrySlot, exitSlot, risk) {
  let sum = 0;
  for (let b = 60 * Math.floor(entrySlot / 60) + 60; b <= exitSlot; b += 60) {
    let rate = NaN;
    for (let s = b - 1; s >= b - 60; s--) {
      if (ser.stamp[s] > 0) {
        rate = ser.fund[s];
        break;
      }
    }
    let oracle = NaN;
    for (let s = b; s >= b - 59; s--) {
      if (ser.stamp[s] > 0 && ser.oracle[s] > 0) {
        oracle = ser.oracle[s];
        break;
      }
    }
    if (Number.isNaN(rate) || Number.isNaN(oracle)) continue;
    sum += side * rate * oracle;
  }
  return sum / risk;
}

// ------------------------------------------------------------ R9 V1 and V2

export function emaSeries(cl, n) {
  const out = new Float64Array(cl.length).fill(NaN);
  const alpha = 2 / (n + 1);
  let e = NaN;
  let count = 0;
  let sum = 0;
  for (let b = 0; b < cl.length; b++) {
    const x = cl[b];
    if (!Number.isNaN(x)) {
      if (count < n) {
        sum += x;
        count++;
        if (count === n) e = sum / n;
      } else {
        e = alpha * x + (1 - alpha) * e;
      }
    }
    out[b] = e;
  }
  return out;
}

export function stackSeries(cl) {
  const E1 = emaSeries(cl, 21);
  const E2 = emaSeries(cl, 50);
  const E3 = emaSeries(cl, 200);
  const st = new Int8Array(cl.length);
  for (let b = 1; b < cl.length; b++) {
    const c = cl[b];
    if (c > E1[b] && E1[b] > E2[b] && E2[b] > E3[b] && E1[b] > E1[b - 1] && E2[b] > E2[b - 1] && E3[b] > E3[b - 1]) {
      st[b] = 1;
    } else if (
      c < E1[b] &&
      E1[b] < E2[b] &&
      E2[b] < E3[b] &&
      E1[b] < E1[b - 1] &&
      E2[b] < E2[b - 1] &&
      E3[b] < E3[b - 1]
    ) {
      st[b] = -1;
    }
  }
  return st;
}

// An hour's volume: its 60 minute quote volumes summed in time order; NaN when any minute is empty.
export function hourVolume(qv) {
  const H = Math.floor(qv.length / 60);
  const v = new Float64Array(H);
  for (let h = 0; h < H; h++) {
    let s = 0;
    for (let j = 60 * h; j < 60 * h + 60; j++) s += qv[j];
    v[h] = s;
  }
  return v;
}

export function v2Test(b1, vol, b) {
  let s = 0;
  for (let j = b - 24; j <= b - 1; j++) s += b1.hi[j] - b1.lo[j];
  if (!(b1.hi[b] - b1.lo[b] >= (2 * s) / 24)) return false;
  let s2 = 0;
  for (let j = b - 20; j <= b - 1; j++) s2 += vol[j];
  return vol[b] >= (1.5 * s2) / 20;
}

// ------------------------------------------------------------ the trades

export function analyse(ser, vol1h) {
  const b1 = bars(ser.price, 60);
  const b4 = bars(ser.price, 240);
  const box = boxes(b1);
  return { b1, box, signals: scan(b1, box), st1: stackSeries(b1.cl), st4: stackSeries(b4.cl), vol1h };
}

export const sourceOf = (seg, entrySlot) =>
  seg.name === "A" ? (seg.G + entrySlot * MIN < JOIN ? "A1" : "A2") : seg.name;

// The signals that survive the entry row and R5's skips (no price used but its presence), with their V1 and V2 flags.
export function candidates(seg, coin, an, d) {
  const ser = seg.ser[coin];
  const out = [];
  const skipped = { noEntryRow: 0, beforeDecide: 0, pastEnd: 0, acrossJoin: 0, stopPassed: 0 };
  for (const sg of an.signals) {
    const entrySlot = entryRow(ser.price, seg.N, sg.sig, d);
    if (entrySlot < 0) {
      skipped.noEntryRow++;
      continue;
    }
    const why = skipReason(seg, sg, entrySlot);
    if (why !== null) {
      skipped[why]++;
      continue;
    }
    const source = sourceOf(seg, entrySlot);
    const v1 = an.st1[sg.t + 1] === sg.side && an.st4[Math.floor(sg.sig / 240) - 1] === sg.side;
    const v2 = (source === "E" || source === "A1") && v2Test(an.b1, an.vol1h, sg.t + 1);
    out.push({ coin, sg, entrySlot, source, v1, v2 });
  }
  return { out, skipped };
}

export function priceTrade(seg, c, k, back) {
  const { price } = seg.ser[c.coin];
  const { side, stop } = c.sg;
  const entry = price[c.entrySlot];
  const risk = side * (entry - stop);
  if (risk <= 0) return null;
  const target = entry + side * k * risk;
  const due = back ? backDue(price, seg.N, c.entrySlot, c.sg) : Infinity;
  const ex = walk(price, seg.N, c.entrySlot, side, stop, target, due);
  const rGross = (side * (ex.price - entry)) / risk;
  const fundR = fundingR(seg.ser[c.coin], side, c.entrySlot, ex.slot, risk);
  const net = (bps) => rGross - ((bps / 1e4) * entry) / risk - fundR;
  return {
    coin: c.coin,
    side,
    source: c.source,
    t: c.sg.t,
    sig: c.sg.sig,
    entrySlot: c.entrySlot,
    entry,
    stop,
    target,
    risk,
    outcome: ex.outcome,
    exitSlot: ex.slot,
    exit: ex.price,
    rGross,
    fundR,
    net20: net(20),
    net10: net(10),
    entryMs: seg.G + c.entrySlot * MIN,
    exitMs: seg.G + ex.slot * MIN,
    v1: c.v1,
    v2: c.v2,
  };
}

// Every decide trade of a segment in R5's order: by entry instant, BTC before ETH.
export function buildTrades(seg, an, { d = 5, k = 2, back = false } = {}) {
  const trades = [];
  const skipped = { noEntryRow: 0, beforeDecide: 0, pastEnd: 0, acrossJoin: 0, stopPassed: 0 };
  for (const coin of COINS) {
    const cand = candidates(seg, coin, an[coin], d);
    for (const key of Object.keys(cand.skipped)) skipped[key] += cand.skipped[key];
    for (const c of cand.out) {
      const trade = priceTrade(seg, c, k, back);
      if (trade === null) skipped.stopPassed++;
      else trades.push(trade);
    }
  }
  trades.sort((a, b) => a.entryMs - b.entryMs || COINS.indexOf(a.coin) - COINS.indexOf(b.coin));
  return { trades, skipped };
}

// ------------------------------------------------------------ R7, R8 the statistic

// The clusters: trades entering on one UTC day, or with overlapping [entry, exit] intervals, ends included.
export function clusterIds(trades, dayOnly = false) {
  const parent = trades.map((_, i) => i);
  const find = (i) => {
    while (parent[i] !== i) {
      parent[i] = parent[parent[i]];
      i = parent[i];
    }
    return i;
  };
  const union = (a, b) => {
    parent[find(a)] = find(b);
  };
  const firstOfDay = new Map();
  trades.forEach((t, i) => {
    const day = Math.floor(t.entryMs / DAY);
    if (firstOfDay.has(day)) union(i, firstOfDay.get(day));
    else firstOfDay.set(day, i);
  });
  if (!dayOnly) {
    const order = trades.map((_, i) => i).sort((a, b) => trades[a].entryMs - trades[b].entryMs);
    let maxEnd = -Infinity;
    let maxAt = -1;
    for (const i of order) {
      if (trades[i].entryMs <= maxEnd) union(i, maxAt);
      if (trades[i].exitMs > maxEnd) {
        maxEnd = trades[i].exitMs;
        maxAt = i;
      }
    }
  }
  return trades.map((_, i) => find(i));
}

export function summarize(trades, dayOnly = false) {
  const n = trades.length;
  let total = 0;
  for (const t of trades) total += t.net20;
  const m = n > 0 ? total / n : NaN;
  const ids = clusterIds(trades, dayOnly);
  const sums = new Map();
  trades.forEach((t, i) => sums.set(ids[i], (sums.get(ids[i]) ?? 0) + (t.net20 - m)));
  const G = sums.size;
  let sq = 0;
  for (const s of sums.values()) sq += s * s;
  const se = n < 2 || G < 2 ? NaN : Math.sqrt((G / (G - 1)) * sq) / n;
  return { n, m, se, clusters: G };
}

export function verdictOf(m, se) {
  if (m + Z * se < B_LINE) return "DROP";
  if (m - Z * se > 0) return "KEEP";
  return "TOO FEW TO TELL";
}

// ------------------------------------------------------------ reports

const minuteStamp = (ms) => iso(ms).slice(0, 16) + "Z";

// The build's field names, so that two files compare by key.
const tradeRow = (t) => ({
  seg: t.source.slice(0, 1),
  src: t.source,
  coin: t.coin,
  side: t.side,
  sig: t.sig,
  entrySlot: t.entrySlot,
  entryAt: minuteStamp(t.entryMs),
  entry: t.entry,
  stop: t.stop,
  target: t.target,
  kind: t.outcome,
  exitSlot: t.exitSlot,
  exitAt: minuteStamp(t.exitMs),
  exit: t.exit,
  gross: t.rGross,
  fundR: t.fundR,
  net20: t.net20,
  net10: t.net10,
});

const line = (trades) => ({ ...summarize(trades), trades: trades.map(tradeRow) });

// JSON with one trade a line (a file of thousands of trades is never one string).
function writeJson(file, obj) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const put = (v, indent) => {
    if (Array.isArray(v) && v.length > 0 && typeof v[0] === "object" && v[0] !== null) {
      return `[\n${v.map((x) => `${indent}  ${JSON.stringify(x)}`).join(",\n")}\n${indent}]`;
    }
    if (v !== null && typeof v === "object" && !Array.isArray(v)) {
      const inner = Object.entries(v).map(([k, x]) => `${indent}  ${JSON.stringify(k)}: ${put(x, `${indent}  `)}`);
      return `{\n${inner.join(",\n")}\n${indent}}`;
    }
    return JSON.stringify(v);
  };
  fs.writeFileSync(file, put(obj, "") + "\n");
}

function analyseSegment(seg, vol1h) {
  const an = {};
  for (const coin of COINS) an[coin] = analyse(seg.ser[coin], vol1h?.[coin] ?? hourVolume(seg.ser[coin].qv));
  return an;
}

// Records compared field by field: exact fields must be ===, the others within 1e-9.
function compareRecords(label, mine, ref, exact, close) {
  const out = { label, n: mine.length, nRef: ref.length, exactMismatches: 0, maxDiff: 0, firstMismatches: [] };
  for (let i = 0; i < Math.max(mine.length, ref.length); i++) {
    const a = mine[i];
    const b = ref[i];
    if (a === undefined || b === undefined) {
      out.exactMismatches++;
      if (out.firstMismatches.length < 5) out.firstMismatches.push({ i, mine: a ?? null, ref: b ?? null });
      continue;
    }
    const bad = exact.filter((f) => a[f] !== b[f]);
    for (const f of close) {
      const diff = Math.abs(a[f] - b[f]);
      if (!(diff <= 1e-9)) bad.push(f);
      if (diff > out.maxDiff) out.maxDiff = diff;
    }
    if (bad.length > 0) {
      out.exactMismatches++;
      if (out.firstMismatches.length < 5) {
        out.firstMismatches.push({ i, fields: bad, mine: Object.fromEntries(bad.map((f) => [f, a[f]])), ref: Object.fromEntries(bad.map((f) => [f, b[f]])) });
      }
    }
  }
  return out;
}

const D_FIELDS = ["coin", "side", "entrySlot", "entry", "stop", "target", "outcome", "exitSlot", "exit"];
const refDRow = (r) => ({ coin: r[0], side: r[1], entrySlot: r[2], entry: r[3], stop: r[4], target: r[5], outcome: r[6], exitSlot: r[7], exit: r[8], net20: r[9] });
const refVRow = (r) => ({ coin: r.coin, side: r.side, br: r.br, sig: r.sig, entrySlot: r.entrySlot, entry: r.entry, stop: r.stop, target: r.target, outcome: r.kind, exitSlot: r.exitSlot, exit: r.exit, net20: r.R20 });
const V_FIELDS = ["coin", "side", "br", "sig", ...D_FIELDS.slice(2)];

// ------------------------------------------------------------ --e

function arrayHashes(ser) {
  const hash = (a) => sha256(Buffer.from(a.buffer, a.byteOffset, a.byteLength));
  const withNaN = (a, keep) => Float64Array.from(a, (v, i) => (keep(i) ? v : NaN));
  return {
    zeroEmpty: { mid: hash(ser.price), oracle: hash(ser.oracle), fund: hash(ser.fund) },
    nanEmpty: {
      mid: hash(withNaN(ser.price, (i) => ser.price[i] > 0)),
      oracle: hash(withNaN(ser.oracle, (i) => ser.stamp[i] > 0)),
      fund: hash(withNaN(ser.fund, (i) => ser.stamp[i] > 0)),
    },
  };
}

function runE(outDir) {
  const ref = JSON.parse(fs.readFileSync(path.join(REF, "e-ref.json"), "utf8"));
  const volFile = JSON.parse(fs.readFileSync(path.join(REF, "e-vol1h.json"), "utf8"));
  const seg = loadSegment("E");
  const an = analyseSegment(seg, { BTC: Float64Array.from(volFile.BTC), ETH: Float64Array.from(volFile.ETH) });
  const D = buildTrades(seg, an);
  const V1 = D.trades.filter((t) => t.v1);
  const V2 = D.trades.filter((t) => t.v2);
  const withBr = (list) => list.map((t) => ({ ...t, br: `${t.coin}|${t.t}` }));
  const report = {
    what: "COMPH-CHECK's E run (check 3): D, V1, V2, EXIT-BACK-IN, +15, +60, 1:3, each with n, m, SE (R7) and every trade",
    written: iso(Date.now()),
    readers: seg.report,
    skippedD: D.skipped,
    arrayHashes: { BTC: arrayHashes(seg.ser.BTC), ETH: arrayHashes(seg.ser.ETH), ref: ref.eArrays },
    compare: {
      D: compareRecords("D", D.trades, ref.D.rows.map(refDRow), D_FIELDS, ["net20"]),
      V1: compareRecords("V1", withBr(V1), ref.V1.map(refVRow), V_FIELDS, ["net20"]),
      V2: compareRecords("V2", withBr(V2), ref.V2.map(refVRow), V_FIELDS, ["net20"]),
    },
    sanity: {
      refStats: { n: ref.D.stats.n, mean20: ref.D.stats.mean20, mean10: ref.D.stats.mean10, se20: ref.D.stats.se20, delays: ref.D.stats.delays, k3: ref.k3, plan: ref.plan.seR7 },
      dayOnlySE: summarize(D.trades, true),
      mean10: D.trades.reduce((s, t) => s + t.net10, 0) / D.trades.length,
    },
    D: line(D.trades),
    V1: line(V1),
    V2: line(V2),
    exitBackIn: line(buildTrades(seg, an, { back: true }).trades),
    delay15: line(buildTrades(seg, an, { d: 15 }).trades),
    delay60: line(buildTrades(seg, an, { d: 60 }).trades),
    k3: line(buildTrades(seg, an, { k: 3 }).trades),
  };
  writeJson(path.join(outDir, "check-e.json"), report);
  const c = report.compare;
  console.log(`D  ${c.D.n}/${c.D.nRef} mismatches ${c.D.exactMismatches} maxDiff(net20) ${c.D.maxDiff}`);
  console.log(`V1 ${c.V1.n}/${c.V1.nRef} mismatches ${c.V1.exactMismatches} maxDiff ${c.V1.maxDiff}`);
  console.log(`V2 ${c.V2.n}/${c.V2.nRef} mismatches ${c.V2.exactMismatches} maxDiff ${c.V2.maxDiff}`);
  for (const k of ["D", "V1", "V2", "exitBackIn", "delay15", "delay60", "k3"]) console.log(k, report[k].n, report[k].m, report[k].se, report[k].clusters);
  console.log("written", path.join(outDir, "check-e.json"));
}

// ------------------------------------------------------------ --counts and --decide

export const awake = (c) => Math.floor((c.entrySlot % 1440) / 60) >= 7 && Math.floor((c.entrySlot % 1440) / 60) < 22;
const yearOf = (seg, c) => new Date(seg.G + c.entrySlot * MIN).getUTCFullYear();

// The longest run of slots without a row in entry + 1 ... entry + 2,880 (presence only).
export function longestGap(price, entrySlot) {
  let run = 0;
  let max = 0;
  for (let s = entrySlot + 1; s <= entrySlot + 2880; s++) {
    if (price[s] > 0) run = 0;
    else if (++run > max) max = run;
  }
  return max;
}

function tally(list) {
  const count = (f) => list.filter(f).length;
  return {
    signals: list.length,
    BTC: count((c) => c.coin === "BTC"),
    ETH: count((c) => c.coin === "ETH"),
    long: count((c) => c.sg.side > 0),
    short: count((c) => c.sg.side < 0),
    awake: count(awake),
    V1: count((c) => c.v1),
    V2: count((c) => c.v2),
    gap5: count((c) => c.gap > 5),
    gap60: count((c) => c.gap > 60),
  };
}

function compareCounts(mine, ref, prefix = "") {
  const diffs = [];
  for (const key of new Set([...Object.keys(ref), ...Object.keys(mine)])) {
    const a = mine[key];
    const b = ref[key];
    if (typeof b === "object" && b !== null) {
      diffs.push(...compareCounts(a ?? {}, b, `${prefix}${key}.`));
    } else if (a !== b && !(b === undefined && a === 0)) {
      diffs.push({ at: `${prefix}${key}`, mine: a ?? null, ref: b ?? null });
    }
  }
  return diffs;
}

function runCounts(outDir) {
  const result = { what: "COMPH-CHECK's counts (check 1), outcome-free", written: iso(Date.now()), readers: {} };
  const all = { A: [], S: [] };
  const skipped = {};
  for (const name of ["A", "S"]) {
    const seg = loadSegment(name);
    result.readers[name] = seg.report;
    const an = analyseSegment(seg, null);
    skipped[name] = { noEntryRow: 0, beforeDecide: 0, pastEnd: 0, acrossJoin: 0 };
    for (const coin of COINS) {
      const cand = candidates(seg, coin, an[coin], 5);
      for (const key of Object.keys(skipped[name])) skipped[name][key] += cand.skipped[key];
      for (const c of cand.out) {
        c.gap = longestGap(seg.ser[coin].price, c.entrySlot);
        c.year = yearOf(seg, c);
        c.ms = seg.G + c.entrySlot * MIN;
        all[name].push(c);
      }
    }
    all[name].sort((a, b) => a.ms - b.ms || COINS.indexOf(a.coin) - COINS.indexOf(b.coin));
  }
  const A = all.A;
  const S = all.S;
  const y2020 = Date.UTC(2020, 0, 1);
  const apr2020 = Date.UTC(2020, 3, 1);
  const bin = (l) => l.filter((c) => c.source === "A1");
  const hl = (l) => l.filter((c) => c.source === "A2");
  const withSides = (l) => ({ ...tally(l), binance: bin(l).length, hyperliquid: hl(l).length });
  const early = A.filter((c) => c.ms < y2020);
  const late = A.filter((c) => c.ms >= y2020);
  const byYear = { binance: {}, hyperliquid: {} };
  for (const c of [...A, ...S]) {
    const bucket = byYear[c.source === "A1" ? "binance" : "hyperliquid"];
    bucket[c.year] = (bucket[c.year] ?? 0) + 1;
  }
  result.counts = {
    pooled: tally([...A, ...S]),
    y2017_19: withSides(early),
    from2020A: { ...withSides(late), V1binance: bin(late).filter((c) => c.v1).length, V1hyperliquid: hl(late).filter((c) => c.v1).length },
    A: withSides(A),
    S: tally(S),
    byYear,
    skippedA: skipped.A,
    firstEntryA: iso(A[0].ms).slice(0, 16) + "Z",
    fromApril2020A: (({ signals, binance, hyperliquid }) => ({ signals, binance, hyperliquid }))(withSides(A.filter((c) => c.ms >= apr2020))),
  };
  const { what, explained, ...refCounts } = JSON.parse(fs.readFileSync(path.join(REF, "plan-counts.json"), "utf8"));
  result.differences = compareCounts(result.counts, refCounts).map((d) => ({
    ...d,
    explained: (explained?.fields ?? []).some((f) => f.field === d.at && f.plan === d.ref && f.rulesR11 === d.mine),
  }));
  writeJson(path.join(outDir, "check-counts.json"), result);
  console.log(JSON.stringify(result.counts.pooled));
  const open = result.differences.filter((d) => !d.explained);
  console.log(`differences from plan-counts.json: ${result.differences.length} (${open.length} not explained there)`);
  for (const d of result.differences) console.log(JSON.stringify(d));
}

// The decide sample's report from the two loaded segments (the supervisor's one run).
export function decideReport(A, S) {
  const an = { A: analyseSegment(A, null), S: analyseSegment(S, null) };
  const run = (opts) => {
    const a = buildTrades(A, an.A, opts);
    const s = buildTrades(S, an.S, opts);
    return { trades: [...a.trades, ...s.trades], skipped: { A: a.skipped, S: s.skipped } };
  };
  const D = run({});
  const back = run({ back: true });
  const y2020 = Date.UTC(2020, 0, 1);
  const pooled = summarize(D.trades);
  const verdict = verdictOf(pooled.m, pooled.se);
  const from2020 = summarize(D.trades.filter((t) => t.entryMs >= y2020));
  const upTo2019 = summarize(D.trades.filter((t) => t.entryMs < y2020));
  return {
    what: "COMPH-CHECK's decide run (check 3): the verdict, the owner's two lines, D, V1, V2 and EXIT-BACK-IN, each with n, m, SE (R7) and every trade",
    written: iso(Date.now()),
    readers: { A: A.report, S: S.report },
    skipped: D.skipped,
    verdict: { ...pooled, z: Z, B: B_LINE, lower: pooled.m - Z * pooled.se, upper: pooled.m + Z * pooled.se, verdict },
    owner: {
      from2020: { ...from2020, lower: from2020.m - Z * from2020.se },
      y2017_19: { ...upTo2019, lower: upTo2019.m - Z * upTo2019.se },
      carries2017_19: verdict === "KEEP" && !(from2020.m - Z * from2020.se > 0),
    },
    D: line(D.trades),
    V1: line(D.trades.filter((t) => t.v1)),
    V2: line(D.trades.filter((t) => t.v2)),
    exitBackIn: line(back.trades),
  };
}

function runDecide(outDir) {
  console.log(`${iso(Date.now())} reading A (Binance, then EARLY)`);
  const A = loadSegment("A");
  console.log(`${iso(Date.now())} reading S (WAVE-H, then FRESH)`);
  const S = loadSegment("S");
  console.log(`${iso(Date.now())} bars, boxes, signals and trades`);
  const report = decideReport(A, S);
  writeJson(path.join(outDir, "check-decide.json"), report);
  console.log(JSON.stringify(report.verdict));
  console.log("written", path.join(outDir, "check-decide.json"));
}

function main() {
  const args = process.argv.slice(2);
  const mode = ["--e", "--counts", "--decide"].find((m) => args.includes(m));
  if (mode === undefined) {
    console.error("usage: node check.mjs --e | --counts | --decide [--out DIR]");
    process.exit(2);
  }
  const at = args.indexOf("--out");
  const outDir = at >= 0 ? args[at + 1] : `${RESEARCH}/COMP-H/check`;
  const decoder = fs.readFileSync(fileURLToPath(new URL("../../dist/polish/lz4.js", import.meta.url)));
  if (sha256(decoder) !== DECODER_SHA) throw new Error("the LZ4 decoder's SHA-256 differs");
  if (mode === "--e") runE(outDir);
  else if (mode === "--counts") runCounts(outDir);
  else runDecide(outDir);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
