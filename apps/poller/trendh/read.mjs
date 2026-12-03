// TREND-H's reader (rules.md R1, R2): Binance's monthly hourly-kline zips of the 17 coins, each held to
// manifest-h1.tsv and to its .CHECKSUM, its rows checked, its open times read in ms or µs.
// An error names the file and the row's place, never a price.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { COINS, unzipOne } from "./lib.mjs";

export const BINANCE = "F:/polymarket-follow-research/BINANCE";
export const MANIFEST = `${BINANCE}/manifest-h1.tsv`;
export const MANIFEST_SHA256 = "aa45c3b9d40e57d0d7a69e26d132d173b090f275357869e264eddce7cb4c4704";
export const H1 = `${BINANCE}/h1`;
/** XMR's last month (its delisting, 2024-02); every other coin runs to the run's last month. */
export const XMR_LAST = 202402;
const NAME = /^([A-Z]+)USDT-1h-(\d{4})-(\d{2})\.zip$/;
const HEX64 = /^[0-9a-f]{64}$/;
const DIGITS = /^[0-9]+$/;

export const sha256 = (b) => createHash("sha256").update(b).digest("hex");
const monthOf = (f) => f.y * 100 + f.m;
const nextMonth = (ym) => (ym % 100 === 12 ? ym + 89 : ym + 1);

/** R1: the manifest, held to its SHA-256: coin -> its files in month order. */
export function manifestOf(file = MANIFEST, sha = MANIFEST_SHA256) {
  const buf = fs.readFileSync(file);
  if (sha256(buf) !== sha) throw new Error(`${file}: SHA-256 differs from ${sha}`);
  const lines = buf.toString("utf8").split("\n").map((l) => l.replace(/\r$/, "")).filter((l) => l !== "");
  if (lines[0] !== "file\tbytes\tsha256") throw new Error(`${file}: an unexpected header`);
  const byCoin = new Map(COINS.map((c) => [c, []]));
  for (const l of lines.slice(1)) {
    const [name, bytes, hash, ...rest] = l.split("\t");
    const m = NAME.exec(name);
    if (m === null || !byCoin.has(m[1]) || rest.length > 0 || !DIGITS.test(bytes ?? "") || !HEX64.test(hash ?? "")) throw new Error(`${file}: a bad line: ${l}`);
    byCoin.get(m[1]).push({ file: name, bytes: Number(bytes), sha256: hash, y: Number(m[2]), m: Number(m[3]) });
  }
  for (const fl of byCoin.values()) fl.sort((a, b) => monthOf(a) - monthOf(b));
  return byCoin;
}

/** R1, the file gate: of each coin, its files to `lastMonth` (YYYYMM), months without a hole to the right last month. */
export function filesToOpen(byCoin, lastMonth) {
  const out = new Map();
  for (const [coin, all] of byCoin) {
    const fl = all.filter((f) => monthOf(f) <= lastMonth);
    const want = coin === "XMR" ? Math.min(lastMonth, XMR_LAST) : lastMonth;
    for (let j = 1; j < fl.length; j++) if (monthOf(fl[j]) !== nextMonth(monthOf(fl[j - 1]))) throw new Error(`${coin}: months not consecutive at ${fl[j].file}`);
    if (fl.length === 0 || monthOf(fl.at(-1)) !== want) throw new Error(`${coin}: its files do not run to ${want}`);
    out.set(coin, fl);
  }
  return out;
}

/** R1: one zip's CSV text, the zip held to its manifest line, its .CHECKSUM and its entry's CRC-32 and size. */
export function textOf(dir, f) {
  const file = path.join(dir, f.file);
  const buf = fs.readFileSync(file);
  if (buf.length !== f.bytes || sha256(buf) !== f.sha256) throw new Error(`${f.file}: bytes or SHA-256 differ from the manifest`);
  const ck = fs.readFileSync(`${file}.CHECKSUM`, "utf8").trim().split(/\s+/);
  if (ck.length !== 2 || ck[0] !== f.sha256 || ck[1] !== f.file) throw new Error(`${f.file}: its .CHECKSUM differs`);
  const z = unzipOne(buf);
  if (z.name !== f.file.replace(/\.zip$/, ".csv")) throw new Error(`${f.file}: its entry is ${z.name}`);
  return z.text;
}

/** R2: a month file's rows { t, o, h, l, c, v }, every row checked; stamps in ms before 2025-01, in µs from it. */
export function rowsOf(text, y, m, name = `${y}-${m}`) {
  const lo = Date.UTC(y, m - 1, 1);
  const hi = Date.UTC(y, m, 1);
  const us = y * 100 + m >= 202501;
  const rows = [];
  let prev = -Infinity;
  let line = 0;
  for (const raw of text.split("\n")) {
    line++;
    const s = raw.trim();
    if (s === "") continue;
    const c = s.split(",");
    if (c.length !== 12 || !DIGITS.test(c[0]) || !DIGITS.test(c[6])) throw new Error(`${name} line ${line}: not 12 cells with digit stamps`);
    if (c[0].length !== (us ? 16 : 13)) throw new Error(`${name} line ${line}: a ${c[0].length}-digit stamp`);
    const stamp = Number(c[0]);
    if (us && stamp % 1000 !== 0) throw new Error(`${name} line ${line}: a µs stamp not on a whole ms`);
    const t = us ? stamp / 1000 : stamp;
    const [o, h, l, cl, v] = [1, 2, 3, 4, 5].map((i) => Number(c[i]));
    if (![o, h, l, cl].every((x) => Number.isFinite(x) && x > 0) || !(v >= 0)) throw new Error(`${name} line ${line}: a bad price or volume`);
    if (l > Math.min(o, cl) || h < Math.max(o, cl)) throw new Error(`${name} line ${line}: low or high not around open and close`);
    if (!(t >= lo && t < hi)) throw new Error(`${name} line ${line}: an open time outside its month`);
    if (!(t > prev)) throw new Error(`${name} line ${line}: open times not increasing`);
    prev = t;
    rows.push({ t, o, h, l, c: cl, v });
  }
  return rows;
}

/** R1, R2: a coin's rows from its opened files, in order, with the files' names and units. */
export function readCoin(dir, files) {
  const rows = [];
  let usFiles = 0;
  let usRows = 0;
  for (const f of files) {
    const r = rowsOf(textOf(dir, f), f.y, f.m, f.file);
    if (f.y * 100 + f.m >= 202501) {
      usFiles++;
      usRows += r.length;
    }
    for (const x of r) rows.push(x);
  }
  return { rows, files: files.map((f) => f.file), usFiles, msFiles: files.length - usFiles, usRows };
}
