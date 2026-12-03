// TRENDH-CHECK: the independent checker of TREND-H, written on 2026-12-03 from apps/poller/trendh/rules.md
// (R1-R14) alone. It shares no code with trendh.mjs or lib.mjs and opens no file of the builder's outputs.
//
//   node --max-old-space-size=4096 check.mjs --screen [--out DIR]    2017-19 against ref/screen3-ref.json
//   node --max-old-space-size=4096 check.mjs --counts [--out DIR]    2020-26 counts against ref/plan-counts.json
//   node --max-old-space-size=4096 check.mjs --look 1|2 [--out DIR]  the supervisor's runs; refuse unless frozen
//
// --counts reads no price after a signal: it counts files, rows, hours, days and signals only.

import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import v8 from "node:v8";
import zlib from "node:zlib";

// ---------------------------------------------------------------- notation, runs (R3)

export const HOUR = 3_600_000;
export const DAY = 24 * HOUR;
export const LIMIT = 30 * DAY;
export const COINS = ["BTC", "ETH", "BNB", "XRP", "LTC", "TRX", "ETC", "XMR", "ZEC", "DASH", "LINK", "BCH", "IOST", "ALGO", "BAT", "ONT", "CHZ"];

const utc = (year, month, day = 1, hour = 0) => Date.UTC(year, month - 1, day, hour);

export const RUNS = {
  screen: { S: utc(2017, 9, 1), E: utc(2020, 1, 1), xmrE: utc(2020, 1, 1), lastMonth: "2019-12" },
  look1: { S: utc(2020, 1, 1), E: utc(2023, 1, 1), xmrE: utc(2023, 1, 1), lastMonth: "2022-12" },
  look2: { S: utc(2020, 1, 1), E: utc(2026, 11, 1), xmrE: utc(2024, 2, 20, 3), lastMonth: "2026-10" },
};
RUNS.counts = RUNS.look2;

export const endOf = (run, coin) => (coin === "XMR" ? run.xmrE : run.E);

const DATA_DIR = "F:/polymarket-follow-research/BINANCE";
const MANIFEST_SHA256 = "aa45c3b9d40e57d0d7a69e26d132d173b090f275357869e264eddce7cb4c4704";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "../../../..");
const OUT_ROOT = "F:/polymarket-follow-research/TREND-H/check";

const sha256 = (data) => createHash("sha256").update(data).digest("hex");
export const monthString = (t) => new Date(t).toISOString().slice(0, 7);
export const dayString = (day) => new Date(day * DAY).toISOString().slice(0, 10);

// ---------------------------------------------------------------- R1: the manifest, the zip

export function parseManifest(text) {
  const lines = text
    .split("\n")
    .map((line) => (line.endsWith("\r") ? line.slice(0, -1) : line))
    .filter((line) => line !== "");
  if (lines[0] !== "file\tbytes\tsha256") throw new Error("manifest: the first line is not file<TAB>bytes<TAB>sha256");
  const seen = new Set();
  return lines.slice(1).map((line) => {
    const cells = line.split("\t");
    const name = cells.length === 3 ? /^([A-Z]+)USDT-1h-(\d{4})-(\d{2})\.zip$/.exec(cells[0]) : null;
    const month = name === null ? 0 : Number(name[3]);
    if (
      name === null ||
      !COINS.includes(name[1]) ||
      month < 1 ||
      month > 12 ||
      !/^[0-9]+$/.test(cells[1]) ||
      !/^[0-9a-f]{64}$/.test(cells[2]) ||
      seen.has(cells[0])
    ) {
      throw new Error(`manifest: bad line ${JSON.stringify(line)}`);
    }
    seen.add(cells[0]);
    return { file: cells[0], coin: name[1], year: Number(name[2]), month, ym: `${name[2]}-${name[3]}`, bytes: Number(cells[1]), sha256: cells[2] };
  });
}

// Each coin's listed months up to the run's last month, in month order, without a hole, ending at the
// run's last month (XMR at 2024-02 when the run's last month is later).
export function runFiles(manifest, lastMonth) {
  const lists = new Map(COINS.map((coin) => [coin, []]));
  for (const f of manifest) if (f.ym <= lastMonth) lists.get(f.coin).push(f);
  for (const [coin, list] of lists) {
    list.sort((a, b) => (a.ym < b.ym ? -1 : 1));
    const last = coin === "XMR" && lastMonth > "2024-02" ? "2024-02" : lastMonth;
    if (list.length === 0 || list.at(-1).ym !== last) throw new Error(`${coin}: its files do not end at ${last}`);
    for (let i = 1; i < list.length; i++) {
      if (list[i].year * 12 + list[i].month !== list[i - 1].year * 12 + list[i - 1].month + 1) {
        throw new Error(`${coin}: a hole between ${list[i - 1].ym} and ${list[i].ym}`);
      }
    }
  }
  return lists;
}

const EOCD_SIG = 0x06054b50;
const CENTRAL_SIG = 0x02014b50;
const LOCAL_SIG = 0x04034b50;

// The one entry of a zip, named entryName, stored or deflated, held to its size and CRC-32.
export function unzipOne(zip, entryName) {
  let eocd = -1;
  for (let i = zip.length - 22; i >= 0 && i >= zip.length - 22 - 65535; i--) {
    if (zip.readUInt32LE(i) === EOCD_SIG && i + 22 + zip.readUInt16LE(i + 20) === zip.length) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error("zip: no end of central directory");
  const cdSize = zip.readUInt32LE(eocd + 12);
  const cdOffset = zip.readUInt32LE(eocd + 16);
  if (zip.readUInt16LE(eocd + 4) !== 0 || zip.readUInt16LE(eocd + 6) !== 0 || zip.readUInt16LE(eocd + 8) !== 1 || zip.readUInt16LE(eocd + 10) !== 1) {
    throw new Error("zip: not exactly one entry on one disk");
  }
  if (cdOffset + cdSize !== eocd || zip.readUInt32LE(cdOffset) !== CENTRAL_SIG) throw new Error("zip: bad central directory");
  const method = zip.readUInt16LE(cdOffset + 10);
  const crc = zip.readUInt32LE(cdOffset + 16);
  const packed = zip.readUInt32LE(cdOffset + 20);
  const size = zip.readUInt32LE(cdOffset + 24);
  const nameLen = zip.readUInt16LE(cdOffset + 28);
  const extraLen = zip.readUInt16LE(cdOffset + 30);
  const commentLen = zip.readUInt16LE(cdOffset + 32);
  const local = zip.readUInt32LE(cdOffset + 42);
  if (46 + nameLen + extraLen + commentLen !== cdSize) throw new Error("zip: the directory lists more than one entry");
  if (zip.toString("utf8", cdOffset + 46, cdOffset + 46 + nameLen) !== entryName) throw new Error("zip: the entry has another name");
  if (method !== 0 && method !== 8) throw new Error(`zip: method ${method}`);
  if (zip.readUInt32LE(local) !== LOCAL_SIG) throw new Error("zip: bad local header");
  const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
  if (start + packed > cdOffset) throw new Error("zip: the data runs past the directory");
  const bytes = zip.subarray(start, start + packed);
  const data = method === 8 ? zlib.inflateRawSync(bytes) : bytes;
  if (data.length !== size) throw new Error("zip: the inflated size is not the entry's");
  if (zlib.crc32(data) !== crc) throw new Error("zip: the CRC-32 is not the entry's");
  return data;
}

function readFileText(entry) {
  const zip = readFileSync(`${DATA_DIR}/h1/${entry.file}`);
  if (zip.length !== entry.bytes || sha256(zip) !== entry.sha256) throw new Error("differs from its manifest line");
  const words = readFileSync(`${DATA_DIR}/h1/${entry.file}.CHECKSUM`, "utf8").trim().split(/\s+/);
  if (words.length !== 2 || words[0] !== entry.sha256 || words[1] !== entry.file) throw new Error("its .CHECKSUM differs");
  return unzipOne(zip, entry.file.replace(/\.zip$/, ".csv")).toString("utf8");
}

export function loadManifest() {
  const bytes = readFileSync(`${DATA_DIR}/manifest-h1.tsv`);
  if (sha256(bytes) !== MANIFEST_SHA256) throw new Error("manifest-h1.tsv is not the frozen manifest");
  const manifest = parseManifest(bytes.toString("utf8"));
  if (manifest.length !== 1623) throw new Error(`manifest: ${manifest.length} files, not 1,623`);
  return manifest;
}

// ---------------------------------------------------------------- R2: rows, hours, days

// One file's rows as arrays. Every stop of R2 throws.
export function parseFile(text, year, month) {
  const first = Date.UTC(year, month - 1, 1);
  const next = Date.UTC(year, month, 1);
  const micro = year >= 2025;
  const rows = { t: [], o: [], h: [], l: [], c: [] };
  let last = -Infinity;
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (line === "") continue;
    const cells = line.split(",");
    if (cells.length !== 12 || !/^[0-9]+$/.test(cells[0]) || !/^[0-9]+$/.test(cells[6])) throw new Error(`row: bad line ${JSON.stringify(line)}`);
    if (cells[0].length !== (micro ? 16 : 13)) throw new Error(`row: a ${cells[0].length}-digit stamp in a ${year}-${month} file`);
    const stamp = Number(cells[0]);
    if (micro && stamp % 1000 !== 0) throw new Error(`row: a microsecond stamp that is not whole milliseconds: ${cells[0]}`);
    const t = micro ? stamp / 1000 : stamp;
    const [o, h, l, c] = [1, 2, 3, 4].map((j) => Number(cells[j]));
    const v = Number(cells[5]);
    if (![o, h, l, c].every((p) => Number.isFinite(p) && p > 0)) throw new Error(`row: a bad price in ${JSON.stringify(line)}`);
    if (!(v >= 0)) throw new Error(`row: a bad volume in ${JSON.stringify(line)}`);
    if (l > Math.min(o, c) || h < Math.max(o, c)) throw new Error(`row: low or high does not hold open and close in ${JSON.stringify(line)}`);
    if (t < first || t >= next) throw new Error(`row: ${t} is outside its file's month`);
    if (!(t > last)) throw new Error(`row: ${t} is not after the row before it`);
    last = t;
    rows.t.push(t);
    rows.o.push(o);
    rows.h.push(h);
    rows.l.push(l);
    rows.c.push(c);
  }
  return rows;
}

export const newHours = () => ({ t: [], o: [], h: [], l: [], c: [] });

// A row joins the last hour when it has the same hour, else it opens a new one. True when it merged.
export function addRow(H, t, o, h, l, c) {
  const hour = t - (t % HOUR);
  const n = H.t.length;
  if (n > 0 && hour < H.t[n - 1]) throw new Error(`hours: ${hour} is before the last hour`);
  if (n > 0 && hour === H.t[n - 1]) {
    if (h > H.h[n - 1]) H.h[n - 1] = h;
    if (l < H.l[n - 1]) H.l[n - 1] = l;
    H.c[n - 1] = c;
    return true;
  }
  H.t.push(hour);
  H.o.push(o);
  H.h.push(h);
  H.l.push(l);
  H.c.push(c);
  return false;
}

// Day bars: day d's bar is made of the hours whose open time is in d; a day with no hour has no bar.
export function toDays(H) {
  const B = { day: [], o: [], h: [], l: [], c: [] };
  for (let k = 0; k < H.t.length; k++) {
    const d = Math.floor(H.t[k] / DAY);
    const n = B.day.length;
    if (n > 0 && B.day[n - 1] === d) {
      if (H.h[k] > B.h[n - 1]) B.h[n - 1] = H.h[k];
      if (H.l[k] < B.l[n - 1]) B.l[n - 1] = H.l[k];
      B.c[n - 1] = H.c[k];
    } else {
      B.day.push(d);
      B.o.push(H.o[k]);
      B.h.push(H.h[k]);
      B.l.push(H.l[k]);
      B.c.push(H.c[k]);
    }
  }
  return B;
}

// The first index whose value is >= x in an ascending array; its length when there is none.
export function lowerBound(a, x) {
  let lo = 0;
  let hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// A coin's files, read and held to R1 and R2, with the counts check 1 wants.
export function loadCoin(coin, entries, S, E, readText) {
  const H = newHours();
  const n = { files: 0, files13: 0, files16: 0, rowsFromS: 0, usRows: 0, offHourFromS: 0, merged: 0 };
  for (const entry of entries) {
    let rows;
    try {
      rows = parseFile(readText(entry), entry.year, entry.month);
    } catch (error) {
      throw new Error(`${entry.file}: ${error.message}`);
    }
    n.files++;
    if (entry.year >= 2025) {
      n.files16++;
      n.usRows += rows.t.length;
    } else {
      n.files13++;
    }
    for (let r = 0; r < rows.t.length; r++) {
      const t = rows.t[r];
      if (t >= S) {
        n.rowsFromS++;
        if (t % HOUR !== 0) n.offHourFromS++;
      }
      if (addRow(H, t, rows.o[r], rows.h[r], rows.l[r], rows.c[r])) n.merged++;
    }
  }
  return { coin, H, B: toDays(H), S, E, n };
}

// ---------------------------------------------------------------- R4: the signal, the trade, the walk

// R4 step 1 on bar i (i >= 20): +1 long, -1 short, 0 none.
export function signalAt(B, i) {
  let hi = -Infinity;
  let lo = Infinity;
  for (let j = i - 20; j < i; j++) {
    if (B.c[j] > hi) hi = B.c[j];
    if (B.c[j] < lo) lo = B.c[j];
  }
  return B.c[i] > hi ? 1 : B.c[i] < lo ? -1 : 0;
}

// R4 step 4: the mean true range of bars i-19 .. i, each against the close of the bar before it.
export function atrAt(B, i) {
  let sum = 0;
  for (let j = i - 19; j <= i; j++) {
    const before = B.c[j - 1];
    sum += Math.max(B.h[j], before) - Math.min(B.l[j], before);
  }
  return sum / 20;
}

// R4 step 5: hour by hour from k0. The stop is checked before the target; the time limit last.
export function walk(H, k0, side, stop, target, t0) {
  const n = H.t.length;
  for (let k = k0; k < n; k++) {
    const end = H.t[k] + HOUR;
    if (side > 0 ? H.l[k] <= stop : H.h[k] >= stop) {
      const gap = side > 0 ? H.o[k] < stop : H.o[k] > stop;
      return { kind: "stop", price: gap ? H.o[k] : stop, exitT: end, gap };
    }
    if (side > 0 ? H.h[k] >= target : H.l[k] <= target) return { kind: "target", price: target, exitT: end, gap: false };
    if (end >= t0 + LIMIT) return { kind: "time", price: H.c[k], exitT: end, gap: false };
  }
  return { kind: "cut", price: H.c[n - 1], exitT: H.t[n - 1] + HOUR, gap: false };
}

// R9 step 0 and 1: the walk of V1, which has no target and no time limit; x is X or null.
export function walkV1(H, k0, side, stop, x, delay) {
  const n = H.t.length;
  for (let k = k0; k < n; k++) {
    if (x !== null && H.t[k] >= x + delay * HOUR) {
      const atStop = side > 0 ? H.o[k] <= stop : H.o[k] >= stop;
      return { kind: atStop ? "stop" : "exit", price: H.o[k], exitT: H.t[k], atOpen: true };
    }
    if (side > 0 ? H.l[k] <= stop : H.h[k] >= stop) {
      const gap = side > 0 ? H.o[k] < stop : H.o[k] > stop;
      return { kind: "stop", price: gap ? H.o[k] : stop, exitT: H.t[k] + HOUR, atOpen: false };
    }
  }
  return { kind: "cut", price: H.c[n - 1], exitT: H.t[n - 1] + HOUR, atOpen: false };
}

// R9's X: the close of the first day, from the entry day on (and from bar 10), whose close breaks the
// 10-bar closing range against the trade; null when there is none.
export function xOf(B, side, t0) {
  const e0 = lowerBound(B.day, Math.floor(t0 / DAY));
  for (let e = Math.max(e0, 10); e < B.day.length; e++) {
    let hi10 = -Infinity;
    let lo10 = Infinity;
    for (let j = e - 10; j < e; j++) {
      if (B.c[j] > hi10) hi10 = B.c[j];
      if (B.c[j] < lo10) lo10 = B.c[j];
    }
    if (side > 0 ? B.c[e] < lo10 : B.c[e] > hi10) return (B.day[e] + 1) * DAY;
  }
  return null;
}

// R4 step 7.
export function rValues(side, entry, risk, price) {
  const gross = (side * (price - entry)) / risk;
  return { gross, net20: gross - 20 * (entry / risk / 1e4) };
}

// R4 (v1 false) or R9 (v1 true) on one coin: its trades, in time order, and the counts of its signals.
export function runCoin(coin, H, B, S, E, delay, v1) {
  const trades = [];
  const counts = { signals: 0, ignored: 0, pastEnd: 0, beforeStart: 0, shifted: 0 };
  let freeFrom = -Infinity;
  for (let i = 20; i < B.day.length; i++) {
    const side = signalAt(B, i);
    if (side === 0) continue;
    const C = (B.day[i] + 1) * DAY;
    const T = C + delay * HOUR;
    if (T < S) {
      counts.beforeStart++;
      continue;
    }
    if (T >= E) continue;
    counts.signals++;
    if (C < freeFrom) {
      counts.ignored++;
      continue;
    }
    const k0 = lowerBound(H.t, T);
    if (k0 === H.t.length || H.t[k0] >= E) continue;
    const t0 = H.t[k0];
    if (!v1 && t0 + LIMIT > E) {
      counts.pastEnd++;
      continue;
    }
    if (t0 !== T) counts.shifted++;
    const entry = H.o[k0];
    const atr = atrAt(B, i);
    const risk = 2 * atr;
    const stop = entry - side * risk;
    const target = v1 ? null : entry + side * 3 * risk;
    let exit;
    if (v1) {
      const x = xOf(B, side, t0);
      exit = walkV1(H, k0, side, stop, x, delay);
      freeFrom = exit.atOpen ? Math.max(exit.exitT, x + 1) : exit.exitT;
    } else {
      exit = walk(H, k0, side, stop, target, t0);
      freeFrom = exit.exitT;
    }
    const { gross, net20 } = rValues(side, entry, risk, exit.price);
    trades.push({
      coin,
      side,
      signalDay: dayString(B.day[i]),
      t0,
      entry,
      atr,
      stop,
      target,
      kind: exit.kind,
      exitT: exit.exitT,
      price: exit.price,
      gross,
      net20,
      risk,
    });
  }
  return { trades, counts };
}

// ---------------------------------------------------------------- R8: the hindsight-free null

// The mean net(20) of the same side entered at 01:00 of each of the 30 days after the trade's entry day.
export function nullValue(H, E, trade) {
  const e = Math.floor(trade.t0 / DAY);
  const rho = trade.risk / trade.entry;
  let sum = 0;
  let candidates = 0;
  for (let d = e + 1; d <= e + 30; d++) {
    const T = d * DAY + HOUR;
    if (T + LIMIT > E) continue;
    const k = lowerBound(H.t, T);
    if (k === H.t.length || H.t[k] !== T) continue;
    const entry = H.o[k];
    const risk = rho * entry;
    const exit = walk(H, k, trade.side, entry - trade.side * risk, entry + trade.side * 3 * risk, T);
    sum += rValues(trade.side, entry, risk, exit.price).net20;
    candidates++;
  }
  return { value: candidates === 0 ? null : sum / candidates, candidates };
}

// ---------------------------------------------------------------- R5, R6, R7: the statistic and the verdict

const byR5 = (a, b) => a.t0 - b.t0 || COINS.indexOf(a.coin) - COINS.indexOf(b.coin);

// items: { t0, x } in R5's order. The mean and its SE clustered by the calendar month of t0.
export function stats(items) {
  const n = items.length;
  let sum = 0;
  for (const item of items) sum += item.x;
  const m = sum / n;
  const months = new Map();
  for (const item of items) {
    const g = monthString(item.t0);
    months.set(g, (months.get(g) ?? 0) + (item.x - m));
  }
  const G = months.size;
  if (G < 2) return { n, m, se: null, G };
  let squares = 0;
  for (const s of months.values()) squares += s * s;
  return { n, m, se: Math.sqrt((G / (G - 1)) * squares) / n, G };
}

export function verdict(m, se) {
  if (se === null) return "TOO FEW TO TELL";
  if (m - 3.0 * se > 0) return "KEEP";
  if (m + 3.0 * se < 0.3) return "DROP";
  return "TOO FEW TO TELL";
}

export function look1Decision(m, se) {
  return se !== null && m + 3.0 * se < 0.3 ? "DROP" : "CONTINUE";
}

// ---------------------------------------------------------------- the runs

const ROW_FIELDS = ["coin", "side", "signalDay", "t0", "entry", "atr", "stop", "target", "kind", "exitT", "price", "gross", "net20"];

export function toRow(trade, withNull) {
  const row = {};
  for (const f of ROW_FIELDS) row[f] = trade[f];
  if (withNull) {
    row.nullValue = trade.nullValue;
    row.candidates = trade.candidates;
  }
  return row;
}

const sumCounts = (list) => {
  const total = { signals: 0, ignored: 0, pastEnd: 0, beforeStart: 0, shifted: 0 };
  for (const c of list) for (const key of Object.keys(total)) total[key] += c[key];
  return total;
};

// D with R8's null values and V1, for every coin; the rows in R5's order.
export function runAll(coins, S) {
  const D = [];
  const V1 = [];
  const dCounts = [];
  const v1Counts = [];
  for (const { coin, H, B, E } of coins) {
    const d = runCoin(coin, H, B, S, E, 1, false);
    for (const trade of d.trades) {
      const r8 = nullValue(H, E, trade);
      trade.nullValue = r8.value;
      trade.candidates = r8.candidates;
    }
    D.push(...d.trades);
    dCounts.push(d.counts);
    const v = runCoin(coin, H, B, S, E, 1, true);
    V1.push(...v.trades);
    v1Counts.push(v.counts);
  }
  D.sort(byR5);
  V1.sort(byR5);
  return { D, V1, dCounts: sumCounts(dCounts), v1Counts: sumCounts(v1Counts) };
}

// R8's excess over the trades that have a null value, in R5's order.
export function excessOf(D) {
  const withNull = D.filter((t) => t.nullValue !== null);
  const s = stats(withNull.map((t) => ({ t0: t.t0, x: t.net20 - t.nullValue })));
  let sum = 0;
  for (const t of withNull) sum += t.nullValue;
  return { n: s.n, mean: s.m, se: s.se, G: s.G, meanNull: sum / withNull.length, withoutCandidate: D.length - withNull.length };
}

const netStats = (rows) => stats(rows.map((t) => ({ t0: t.t0, x: t.net20 })));

// ---------------------------------------------------------------- check 1: the counts

// A coin's hours with open time before `before`, serialized as check 2 says, and their SHA-256.
export function hoursSha256(coin, H, before) {
  const cut = lowerBound(H.t, before);
  const part = (a) => a.slice(0, cut);
  return sha256(JSON.stringify({ coin, t: part(H.t), o: part(H.o), h: part(H.h), l: part(H.l), c: part(H.c) }));
}

export function coinCounts(c) {
  const { H, B, S, E, n } = c;
  const hoursInRun = lowerBound(H.t, E) - lowerBound(H.t, S);
  const days = Math.ceil(E / DAY) - S / DAY;
  const daysInRun = lowerBound(B.day, Math.ceil(E / DAY)) - lowerBound(B.day, S / DAY);
  return {
    files: n.files,
    rowsDecide: n.rowsFromS,
    usRows: n.usRows,
    missingHours: (E - S) / HOUR - hoursInRun,
    missingDays: days - daysInRun,
    offHourDecide: n.offHourFromS,
    merged: n.merged,
  };
}

// D's counted signals (R4 with delay 1, whatever the positions), and look 1's.
export function signalCounts(coins, S, look1End) {
  const out = { all: 0, long: 0, short: 0, byYear: {}, byYearLong: {}, byCoin: {}, pastEnd: 0, hourMissing: 0, span20Not20: 0, atrZero: 0, wideShort: 0, wideLong: 0 };
  const look1 = { all: 0, long: 0, pastEnd: 0, wide: 0 };
  for (const { coin, H, B, E } of coins) {
    out.byCoin[coin] = 0;
    for (let i = 20; i < B.day.length; i++) {
      const side = signalAt(B, i);
      if (side === 0) continue;
      const T = (B.day[i] + 1) * DAY + HOUR;
      if (T < S || T >= E) continue;
      const atr = atrAt(B, i);
      const wide = (2 * atr) / B.c[i] > 1 / 3;
      const year = new Date(T).getUTCFullYear();
      out.all++;
      out.byCoin[coin]++;
      out.byYear[year] = (out.byYear[year] ?? 0) + 1;
      if (side > 0) {
        out.long++;
        out.byYearLong[year] = (out.byYearLong[year] ?? 0) + 1;
      } else {
        out.short++;
      }
      if (T + LIMIT > E) out.pastEnd++;
      const k = lowerBound(H.t, T);
      if (k === H.t.length || H.t[k] !== T) out.hourMissing++;
      if (B.day[i] - B.day[i - 20] !== 20) out.span20Not20++;
      if (atr === 0) out.atrZero++;
      if (wide) {
        if (side > 0) out.wideLong++;
        else out.wideShort++;
      }
      if (T < look1End) {
        look1.all++;
        if (side > 0) look1.long++;
        if (T + LIMIT > look1End) look1.pastEnd++;
        if (wide) look1.wide++;
      }
    }
  }
  return { signals: out, look1 };
}

// ---------------------------------------------------------------- comparisons with the ref files

// Every leaf of either side, compared bit for bit at the same path; the differences as strings.
export function diffs(mine, ref, where = "") {
  const isObject = (x) => x !== null && typeof x === "object";
  if (isObject(mine) || isObject(ref)) {
    const keys = new Set([...Object.keys(isObject(ref) ? ref : {}), ...Object.keys(isObject(mine) ? mine : {})]);
    return [...keys].flatMap((key) => diffs(mine?.[key], ref?.[key], `${where}.${key}`));
  }
  return Object.is(mine, ref) ? [] : [`${where}: mine ${mine}, ref ${ref}`];
}

const EXACT_FIELDS = ["coin", "side", "signalDay", "t0", "kind", "exitT"];
const NEAR_FIELDS = ["entry", "atr", "stop", "target", "price", "gross", "net20"];

// Rows matched by (coin, t0): the exact fields equal, the others within tol; bit-equal rows counted.
export function compareRows(mine, ref, tol = 1e-9) {
  const key = (r) => `${r.coin}|${r.t0}`;
  const refByKey = new Map(ref.map((r) => [key(r), r]));
  const result = { nMine: mine.length, nRef: ref.length, bitEqual: 0, maxDiff: 0, problems: [] };
  const seen = new Set();
  for (const r of mine) {
    const other = refByKey.get(key(r));
    seen.add(key(r));
    if (other === undefined) {
      result.problems.push(`only mine: ${key(r)}`);
      continue;
    }
    let bit = true;
    for (const f of EXACT_FIELDS) {
      if (!Object.is(r[f], other[f])) {
        result.problems.push(`${key(r)} ${f}: mine ${r[f]}, ref ${other[f]}`);
        bit = false;
      }
    }
    for (const f of NEAR_FIELDS) {
      if (Object.is(r[f], other[f])) continue;
      bit = false;
      const d = r[f] === null || other[f] === null ? Infinity : Math.abs(r[f] - other[f]);
      if (d > result.maxDiff) result.maxDiff = d;
      if (!(d <= tol)) result.problems.push(`${key(r)} ${f}: mine ${r[f]}, ref ${other[f]}`);
    }
    if (bit) result.bitEqual++;
  }
  for (const r of ref) if (!seen.has(key(r))) result.problems.push(`only ref: ${key(r)}`);
  return result;
}

// ---------------------------------------------------------------- the guards

export function inWindow(now, windows) {
  const minute = now.getUTCHours() * 60 + now.getUTCMinutes();
  return windows.some(([from, to]) => minute >= from && minute < to);
}

export const WINDOWS_SECONDS = [[3 * 60 + 50, 4 * 60 + 40], [10 * 60 + 25, 11 * 60 + 15]];
export const WINDOWS_LONG = [[2 * 60 + 30, 6 * 60], [10 * 60 + 25, 11 * 60 + 15]];

// The looks run only the frozen code: HEAD carries the tag, the folder is clean, node is v24.13.0.
export function assertFrozen(git, version = process.version) {
  if (version !== "v24.13.0") throw new Error(`node ${version} is not v24.13.0`);
  if (!git(["tag", "--points-at", "HEAD"]).split("\n").includes("trendh-freeze-1")) throw new Error("HEAD does not carry the tag trendh-freeze-1");
  if (git(["status", "--porcelain", "--untracked-files=all", "--", "apps/poller/trendh"]).trim() !== "") throw new Error("apps/poller/trendh is not clean");
}

export function parseArgs(argv) {
  const args = { mode: null, look: null, out: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--screen" || argv[i] === "--counts") args.mode = argv[i].slice(2);
    else if (argv[i] === "--look") {
      args.mode = "look";
      args.look = Number(argv[++i]);
      if (args.look !== 1 && args.look !== 2) throw new Error("--look takes 1 or 2");
    } else if (argv[i] === "--out") {
      args.out = argv[++i];
      if (!args.out) throw new Error("--out takes a folder");
    } else throw new Error(`unknown argument ${argv[i]}`);
  }
  if (args.mode === null) throw new Error("usage: check.mjs --screen | --counts | --look 1|2 [--out DIR]");
  return args;
}

// ---------------------------------------------------------------- the modes

export function loadRun(run, manifest) {
  const lists = runFiles(manifest, run.lastMonth);
  const opened = [];
  const readText = (entry) => {
    opened.push(entry.file);
    return readFileText(entry);
  };
  const coins = COINS.map((coin) => loadCoin(coin, lists.get(coin), run.S, endOf(run, coin), readText));
  if (run.lastMonth > "2024-02" && coins[COINS.indexOf("XMR")].H.t.at(-1) !== utc(2024, 2, 20, 2)) {
    throw new Error("XMR's last hour does not open at 2024-02-20 02:00Z");
  }
  return { coins, files: { count: opened.length, sha256: sha256(opened.join("\n")) } };
}

function writeOut(dir, name, text) {
  mkdirSync(dir, { recursive: true });
  const file = path.join(dir, name);
  writeFileSync(file, text);
  return `${file} sha256 ${sha256(text)}`;
}

const rowsJson = (rows) => `[\n${rows.map((r) => JSON.stringify(r)).join(",\n")}\n]`;
const readRef = (name) => JSON.parse(readFileSync(path.join(HERE, "../ref", name), "utf8"));

function screenMode(out) {
  const ref = readRef("screen3-ref.json");
  const { coins, files } = loadRun(RUNS.screen, loadManifest());
  const lines = [`files opened: ${files.count} (${files.sha256.slice(0, 8)})`];
  let ok = true;
  const check = (pass, line) => {
    ok &&= pass;
    lines.push(`${pass ? "ok  " : "FAIL"} ${line}`);
  };
  const hashed = coins.filter((c) => hoursSha256(c.coin, c.H, RUNS.screen.E) === ref.cacheSha256[c.coin]).length;
  check(hashed === 17, `hours equal SCREEN-3's cache for ${hashed} of 17 coins`);
  const run = runAll(coins, RUNS.screen.S);
  const rows = { D: run.D.map((t) => toRow(t, false)), V1: run.V1.map((t) => toRow(t, false)) };
  for (const name of ["D", "V1"]) {
    const cmp = compareRows(rows[name], ref[name].rows);
    check(cmp.problems.length === 0 && cmp.nMine === cmp.nRef, `${name}: ${cmp.nMine} rows against ${cmp.nRef}; bit-equal rows ${cmp.bitEqual}; largest difference ${cmp.maxDiff}; problems ${cmp.problems.length}`);
    for (const p of cmp.problems.slice(0, 5)) lines.push(`     ${p}`);
    // D's m and SE by month are bit-equal to the ref. V1's SE is beside, and the ref's value sums V1's trades
    // in coin-name order, not R5's: it differs by about 1e-16 (2026-12-03, one ulp).
    const s = netStats(rows[name]);
    const want = ref[name].stats;
    const seEqual = name === "D" ? Object.is(s.se, want.se20Month) : Math.abs(s.se - want.se20Month) <= 1e-12;
    check(Object.is(s.m, want.mean20) && seEqual, `${name}: m ${s.m} (ref ${want.mean20}), SE by month ${s.se} (ref ${want.se20Month}), G ${s.G}`);
    const kinds = (kind) => rows[name].filter((r) => r.kind === kind).length;
    check(kinds("target") === want.W && kinds("stop") === want.L && kinds("time") === want.T && kinds("exit") === want.X && kinds("cut") === want.C, `${name}: kinds target ${kinds("target")}, stop ${kinds("stop")}, time ${kinds("time")}, exit ${kinds("exit")}, cut ${kinds("cut")}`);
  }
  check(diffs(run.dCounts, ref.D.counts).length === 0, `D's signal counts ${JSON.stringify(run.dCounts)}`);
  check(diffs(run.v1Counts, ref.V1.counts).length === 0, `V1's signal counts ${JSON.stringify(run.v1Counts)}`);
  const excess = excessOf(run.D);
  check(Object.is(excess.mean, ref.r8Excess), `R8's excess ${excess.mean} (ref ${ref.r8Excess}); without a candidate ${excess.withoutCandidate}`);
  lines.push(ok ? "SCREEN: PASS" : "SCREEN: FAIL");
  lines.push(writeOut(out, "check-screen-trades.json", `{"D":${rowsJson(run.D.map((t) => toRow(t, true)))},"V1":${rowsJson(rows.V1)}}\n`));
  process.exitCode = ok ? 0 : 1;
  return lines;
}

function countsMode(out) {
  const ref = readRef("plan-counts.json");
  const screen = readRef("screen3-ref.json");
  const manifest = loadManifest();
  const { coins, files } = loadRun(RUNS.counts, manifest);
  const cacheEqual = coins.filter((c) => hoursSha256(c.coin, c.H, RUNS.screen.E) === screen.cacheSha256[c.coin]).length;
  const { signals, look1 } = signalCounts(coins, RUNS.counts.S, RUNS.look1.E);
  const filesTo = (last) => [...runFiles(manifest, last).values()].reduce((sum, list) => sum + list.length, 0);
  const mine = {
    files: { all: files.count, to201912: filesTo("2019-12"), to202212: filesTo("2022-12") },
    units: { msFiles: coins.reduce((a, c) => a + c.n.files13, 0), usFiles: coins.reduce((a, c) => a + c.n.files16, 0) },
    cacheEqual,
    coins: Object.fromEntries(coins.map((c) => [c.coin, coinCounts(c)])),
    signals,
    look1,
  };
  const { files: refFiles, units, cacheEqual: refCache, coins: refCoins, signals: refSignals, look1: refLook1 } = ref;
  const problems = diffs(mine, { files: refFiles, units, cacheEqual: refCache, coins: refCoins, signals: refSignals, look1: refLook1 });
  const lines = [`files opened: ${files.count} (${files.sha256.slice(0, 8)})`, `signals ${signals.all} (long ${signals.long}), look 1 ${look1.all}, cacheEqual ${cacheEqual}`];
  lines.push(...problems.map((p) => `FAIL ${p}`));
  lines.push(problems.length === 0 ? "COUNTS: all equal to ref/plan-counts.json" : `COUNTS: ${problems.length} differences`);
  lines.push(writeOut(out, "check-counts.json", `${JSON.stringify(mine, null, 1)}\n`));
  process.exitCode = problems.length === 0 ? 0 : 1;
  return lines;
}

const repoGit = (args) => execFileSync("git", args, { cwd: REPO, encoding: "utf8" });

// A look: D with R8's null values and V1, in R14's trade rows, with D's and R8's statistics. `run` and `git`
// are the look's own unless a pre-flight on 2017-19 passes others.
export function lookMode(look, out, run = look === 1 ? RUNS.look1 : RUNS.look2, git = repoGit) {
  assertFrozen(git);
  const { coins, files } = loadRun(run, loadManifest());
  const result = runAll(coins, run.S);
  const d = netStats(result.D);
  const v1 = netStats(result.V1);
  const r8 = excessOf(result.D);
  const decision = look === 1 ? look1Decision(d.m, d.se) : verdict(d.m, d.se);
  const summary = {
    what: `TRENDH-CHECK's look ${look} (rules.md R14, check 3); the supervisor compares it with the builder's`,
    look,
    instant: new Date().toISOString(),
    commit: git(["rev-parse", "HEAD"]).trim(),
    node: process.version,
    run: { S: new Date(run.S).toISOString(), E: new Date(run.E).toISOString(), xmrE: new Date(run.xmrE).toISOString(), lastMonth: run.lastMonth },
    files,
    D: { n: d.n, m: d.m, se: d.se, G: d.G, lo: d.se === null ? null : d.m - 3.0 * d.se, hi: d.se === null ? null : d.m + 3.0 * d.se, decision },
    R8: { n: r8.n, mean: r8.mean, se: r8.se, G: r8.G, meanNull: r8.meanNull, withoutCandidate: r8.withoutCandidate },
    V1: { n: v1.n, m: v1.m, se: v1.se, G: v1.G },
    counts: { D: result.dCounts, V1: result.v1Counts },
  };
  const lines = [
    `look ${look}: ${files.count} files; D n ${d.n}, m ${d.m}, SE ${d.se}, G ${d.G}: ${decision}`,
    `R8 excess n ${r8.n}, mean ${r8.mean}, SE ${r8.se}; V1 n ${v1.n}, m ${v1.m}, SE ${v1.se}`,
  ];
  lines.push(writeOut(out, "check-trades.json", `{"D":${rowsJson(result.D.map((t) => toRow(t, true)))},"V1":${rowsJson(result.V1.map((t) => toRow(t, false)))}}\n`));
  lines.push(writeOut(out, "check-run.json", `${JSON.stringify(summary, null, 1)}\n`));
  return lines;
}

export function main(argv) {
  const args = parseArgs(argv);
  if (v8.getHeapStatistics().heap_size_limit < 4096 * 1024 * 1024) throw new Error("the heap limit is below 4 GB: run node with --max-old-space-size=4096");
  os.setPriority(os.constants.priority.PRIORITY_LOW);
  const windows = args.mode === "look" ? WINDOWS_LONG : WINDOWS_SECONDS;
  if (inWindow(new Date(), windows)) throw new Error("not now: the time is in a window this run avoids");
  const out = args.out ?? path.join(OUT_ROOT, args.mode === "look" ? `look${args.look}` : args.mode);
  const lines = args.mode === "screen" ? screenMode(out) : args.mode === "counts" ? countsMode(out) : lookMode(args.look, out);
  console.log(lines.join("\n"));
}

if (process.argv[1] && path.resolve(process.argv[1]).toLowerCase() === fileURLToPath(import.meta.url).toLowerCase()) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(`TRENDH-CHECK stopped: ${error.message}`);
    process.exitCode = 2;
  }
}
