// COMP-H's readers (rules.md R1, R2): Binance's monthly kline zips and Hyperliquid's asset_ctxs day
// files, each held to its manifest line, filled into a coin's minute slots on a segment's grid.
import { createHash } from "node:crypto";
import fs from "node:fs";
import zlib from "node:zlib";

export const MIN = 60_000;
export const LZ4 = new URL("../dist/polish/lz4.js", import.meta.url);
export const LZ4_SHA256 = "8291fcb8e1643959914ffce776e13d8e0272e23528797856bcced6f02125524f";
export const HEADER =
  "time,coin,funding,open_interest,prev_day_px,day_ntl_vlm,premium,oracle_px,mark_px,mid_px,impact_bid_px,impact_ask_px";
const STAMP = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})Z$/;
const DAY_KEY = /^asset_ctxs\/(\d{8})\.csv\.lz4$/;
const HEX64 = /^[0-9a-f]{64}$/;

export const sha256 = (b) => createHash("sha256").update(b).digest("hex");
const num = (s) => (s === "" ? NaN : Number(s));
const iso = (t) => new Date(t).toISOString();

/** A file's bytes, held to its SHA-256, and to its size when one is given. */
export function heldFile(file, sha, bytes) {
  const b = fs.readFileSync(file);
  if (bytes !== undefined && b.length !== bytes) throw new Error(`${file}: ${b.length} B, the manifest says ${bytes}`);
  if (sha256(b) !== sha) throw new Error(`${file}: SHA-256 differs`);
  return b;
}

/** The repository's LZ4 decoder, held to its SHA-256 before it is loaded. */
export async function loadDecoder() {
  heldFile(LZ4, LZ4_SHA256);
  return (await import(LZ4.href)).decodeAll;
}

/** A coin's empty series on a grid of n slots; `stamp` serves the Hyperliquid reader only. */
export function emptySeries(n) {
  const nan = () => new Float64Array(n).fill(NaN);
  return { px: nan(), oracle: nan(), fund: nan(), vol: nan(), stamp: new Float64Array(n).fill(-Infinity) };
}

/** Binance's manifest.tsv, held to its SHA-256: file name -> { bytes, sha256 }. */
export function binanceManifest(file, sha) {
  const lines = heldFile(file, sha).toString("utf8").split("\n").filter((l) => l !== "");
  if (lines[0] !== "file\tbytes\tsha256") throw new Error(`${file}: an unexpected header`);
  const out = new Map();
  for (const l of lines.slice(1)) {
    const [name, bytes, h, ...rest] = l.split("\t");
    if (rest.length > 0 || !/^\d+$/.test(bytes ?? "") || !HEX64.test(h ?? "") || out.has(name)) throw new Error(`${file}: a bad line: ${l}`);
    out.set(name, { bytes: Number(bytes), sha256: h });
  }
  return out;
}

/** A store's manifest.jsonl, held to its SHA-256: its asset_ctxs day files, YYYYMMDD -> { key, bytes, sha256 }. */
export function ctxsManifest(file, sha) {
  const out = new Map();
  for (const line of heldFile(file, sha).toString("utf8").split("\n")) {
    if (line === "") continue;
    const l = JSON.parse(line);
    const m = DAY_KEY.exec(l.key);
    if (m === null) continue;
    if (!Number.isInteger(l.bytes) || !HEX64.test(l.sha256) || out.has(m[1])) throw new Error(`${file}: a bad line for ${l.key}`);
    out.set(m[1], { key: l.key, bytes: l.bytes, sha256: l.sha256 });
  }
  return out;
}

/** The one entry of a zip, named `name`, inflated and held to the entry's CRC-32 and size. */
export function unzipOne(buf, name) {
  const e = buf.length - 22;
  if (e < 0 || buf.readUInt32LE(e) !== 0x06054b50) throw new Error(`${name}: no end-of-directory record at the end`);
  if (buf.readUInt16LE(e + 10) !== 1) throw new Error(`${name}: not one entry`);
  const c = buf.readUInt32LE(e + 16);
  if (buf.readUInt32LE(c) !== 0x02014b50) throw new Error(`${name}: no central directory entry`);
  const nameLen = buf.readUInt16LE(c + 28);
  if (buf.toString("latin1", c + 46, c + 46 + nameLen) !== name) throw new Error(`${name}: the entry has another name`);
  if (buf.readUInt16LE(c + 10) !== 8) throw new Error(`${name}: not deflated`);
  const local = buf.readUInt32LE(c + 42);
  if (buf.readUInt32LE(local) !== 0x04034b50) throw new Error(`${name}: no local header`);
  const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
  const out = zlib.inflateRawSync(buf.subarray(start, start + buf.readUInt32LE(c + 20)));
  if (out.length !== buf.readUInt32LE(c + 24) || zlib.crc32(out) !== buf.readUInt32LE(c + 16)) throw new Error(`${name}: CRC-32 or size differs`);
  return out;
}

/**
 * R1: one month's klines into a coin's series on grid g0. The open time is floored to its minute F;
 * the close goes to slot F + 1 min and the quote volume to slot F, for slots whose instant is before
 * `until`. Returns the klines dropped in a floored collision (an off-minute one beside an on-minute one).
 */
export function binanceInto(ser, csv, file, g0, until) {
  const m = /-(\d{4})-(\d{2})\.csv$/.exec(file);
  if (m === null) throw new Error(`${file}: no month in the name`);
  const m0 = Date.UTC(+m[1], +m[2] - 1, 1);
  const m1 = Date.UTC(+m[1], +m[2], 1);
  const hi = Math.min(ser.px.length, (until - g0) / MIN);
  const seen = new Map();
  let dropped = 0;
  for (const line of csv.toString("latin1").split("\n")) {
    if (line === "") continue;
    const c = line.split(",");
    if (c.length !== 12) throw new Error(`${file}: a line of ${c.length} cells`);
    const [t, o, h, l, cl, v] = c.slice(0, 6).map(num);
    const q = num(c[7]);
    if (![t, o, h, l, cl, v, q].every(Number.isFinite)) throw new Error(`${file}: a cell is not a number at ${c[0]}`);
    if (l > o || l > cl || o > h || cl > h) throw new Error(`${file}: low or high breaks the OHLC at ${c[0]}`);
    if (v < 0 || q < 0) throw new Error(`${file}: a negative volume at ${c[0]}`);
    const f = t - (t % MIN);
    if (f < m0 || f >= m1) throw new Error(`${file}: ${c[0]} lies outside the file's month`);
    const on = f === t;
    const before = seen.get(f);
    if (before !== undefined) {
      if (before === on) throw new Error(`${file}: two ${on ? "on" : "off"}-minute klines at ${iso(f)}`);
      dropped += 1;
      if (!on) continue;
    }
    seen.set(f, on);
    const s = (f - g0) / MIN;
    if (s >= 0 && s < hi) ser.vol[s] = q;
    if (s + 1 >= 0 && s + 1 < hi) ser.px[s + 1] = cl;
  }
  return dropped;
}

/**
 * R2: one asset_ctxs day file's text into the BTC and ETH series on grid g0, for slots whose instant
 * is in [from, until): the slot is the minute whose end is at or after the stamp, and the latest
 * stamp wins (on a tie the row read first stays). Returns the BTC and ETH rows dropped.
 */
export function ctxsInto(series, text, key, g0, from, until) {
  const nl = text.indexOf("\n");
  const head = nl === -1 ? text : text.slice(0, text.charCodeAt(nl - 1) === 13 ? nl - 1 : nl);
  if (head !== HEADER) throw new Error(`${key}: an unexpected header`);
  const lo = Math.max(0, (from - g0) / MIN);
  const hi = Math.min(series.BTC.px.length, (until - g0) / MIN);
  let dropped = 0;
  let p = nl === -1 ? text.length : nl + 1;
  while (p < text.length) {
    let e = text.indexOf("\n", p);
    if (e === -1) e = text.length;
    const line = text.slice(p, text.charCodeAt(e - 1) === 13 ? e - 1 : e);
    p = e + 1;
    const a = line.indexOf(",");
    const coin = line.slice(a + 1, line.indexOf(",", a + 1));
    if (coin !== "BTC" && coin !== "ETH") continue;
    const c = line.split(",");
    const m = STAMP.exec(c[0]);
    const fund = num(c[2]);
    const oi = num(c[3]);
    const oracle = num(c[7]);
    const mark = num(c[8]);
    const mid = num(c[9]);
    if (m === null || ![fund, oi, oracle, mark, mid].every(Number.isFinite)) {
      dropped += 1;
      continue;
    }
    const t = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]);
    const s = Math.ceil((t - g0) / MIN);
    if (s < lo || s >= hi) continue;
    const ser = series[coin];
    if (t <= ser.stamp[s]) continue;
    ser.stamp[s] = t;
    ser.px[s] = mid > 0 ? mid : NaN;
    ser.oracle[s] = oracle;
    ser.fund[s] = fund;
  }
  return dropped;
}
