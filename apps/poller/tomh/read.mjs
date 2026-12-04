// TOM-H's reader (rules.md R1): Dukascopy's yearly daily BID candle files of the 14 instruments, SCREEN-5's read.mjs
// logic (4403e0b1…) with the year gate set per mode and every file held to ref/data-manifest.tsv. Each file is read
// once, its bytes hashed, and decoded from those same bytes by Git's xz. An error names the file and the record,
// never a price.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const DIR = "F:/polymarket-follow-research/DUKASCOPY/day";
export const XZ = "C:/Program Files/Git/mingw64/bin/xz.exe";
export const MANIFEST = path.join(HERE, "ref", "data-manifest.tsv");
export const EXPLORE_LAST = 2011; // the year gate of every mode but --check1 and --look L
export const WHOLE_YEAR_AFTER = 2025; // a file of a later year must hold the whole year (R1, R6)
export const DAY_MS = 86_400_000;

/** R1's table, in its order: name, Dukascopy id, first year, role. */
export const INSTRUMENTS = [
  ["US500", "USA500IDXUSD", 1980, "judged"], ["US100", "USATECHIDXUSD", 1990, "judged"], ["UK100", "GBRIDXGBP", 1988, "judged"],
  ["FRA40", "FRAIDXEUR", 1987, "judged"], ["JPN225", "JPNIDXJPY", 1986, "judged"],
  ["US30", "USA30IDXUSD", 2013, "beside"], ["GER40", "DEUIDXEUR", 2013, "beside"], ["HK50", "HKGIDXHKD", 2013, "beside"],
  ["AUS200", "AUSIDXAUD", 2014, "beside"], ["EU50", "EUSIDXEUR", 2014, "beside"], ["ESP35", "ESPIDXEUR", 2014, "beside"],
  ["CHINA50", "CHIIDXUSD", 2017, "beside"],
  ["XAUUSD", "XAUUSD", 1999, "cross"], ["EURUSD", "EURUSD", 1999, "cross"],
].map(([name, id, first, role]) => ({ name, id, first, role }));
export const byName = (name) => INSTRUMENTS.find((i) => i.name === name);

const NAME = /^([A-Z0-9]+)-(\d{4})-BID_candles_day_1\.bi5$/;
const IDS = new Set(INSTRUMENTS.map((i) => i.id));
const HEX64 = /^[0-9a-f]{64}$/;
const DIGITS = /^[0-9]+$/;
export const fileName = (id, y) => `${id}-${y}-BID_candles_day_1.bi5`;
export const sha256 = (b) => createHash("sha256").update(b).digest("hex");

/** R1: the manifest: file name -> { bytes, sha256 }. Any line out of form stops the run. */
export function manifestOf(file = MANIFEST) {
  const lines = fs.readFileSync(file, "utf8").split("\n").map((l) => l.replace(/\r$/, "")).filter((l) => l !== "");
  if (lines[0] !== "file\tbytes\tsha256") throw new Error(`${file}: an unexpected header`);
  const out = new Map();
  for (const l of lines.slice(1)) {
    const [name, bytes, hash, ...rest] = l.split("\t");
    const m = NAME.exec(name);
    if (m === null || !IDS.has(m[1]) || rest.length > 0 || !DIGITS.test(bytes ?? "") || !HEX64.test(hash ?? "") || out.has(name)) throw new Error(`${file}: a bad line: ${l}`);
    out.set(name, { bytes: Number(bytes), sha256: hash });
  }
  return out;
}

/** R1, THE GATE, before any fs call on a data file: a name of the form, an id of `ids`, a year ≤ Y, a path in `dir`,
 *  a manifest line. Anything else is refused. */
export function gate(p, Y, ids, manifest, dir = DIR) {
  const base = path.basename(String(p));
  const m = NAME.exec(base);
  if (m === null || !ids.has(m[1]) || !(Number(m[2]) <= Y) || path.resolve(String(p)) !== path.resolve(dir, base) || !manifest.has(base)) throw new Error(`gate: refused ${base}`);
  return p;
}

/** One year file's records from its decoded bytes (R1): whole records, one a calendar day at 00:00Z, consecutive, in
 *  the year; a year after 2025 whole. */
export function recordsOf(b, y, name) {
  if (b.length === 0 || b.length % 24 !== 0) throw new Error(`${name}: ${b.length} bytes, not whole 24-byte records`);
  const d0 = Date.UTC(y, 0, 1) / DAY_MS;
  const d1 = Date.UTC(y + 1, 0, 1) / DAY_MS;
  const out = { day: [], o: [], h: [], l: [], c: [] };
  for (let k = 0; k < b.length; k += 24) {
    const day = d0 + b.readInt32BE(k) / 86400;
    if (!Number.isInteger(day) || day < d0 || day >= d1) throw new Error(`${name} record ${k / 24}: a stamp not at 00:00Z of its year`);
    if (out.day.length > 0 && day !== out.day.at(-1) + 1) throw new Error(`${name} record ${k / 24}: days not consecutive`);
    out.day.push(day);
    out.o.push(b.readInt32BE(k + 4));
    out.c.push(b.readInt32BE(k + 8));
    out.l.push(b.readInt32BE(k + 12));
    out.h.push(b.readInt32BE(k + 16));
  }
  if (y > WHOLE_YEAR_AFTER && out.day.length !== d1 - d0) throw new Error(`${name}: ${out.day.length} records, not the whole year`);
  return out;
}

export const decode = (raw) => execFileSync(XZ, ["--format=lzma", "-dc"], { input: raw, maxBuffer: 1 << 24 });

/** An instrument's rows from its first year to Y (R1), files in year order and consecutive across years, each held to
 *  its manifest line. `ids` are the mode's instruments' ids. */
export function readInstrument(inst, Y, ids, manifest, dir = DIR) {
  const rows = { day: [], o: [], h: [], l: [], c: [] };
  const files = [];
  for (let y = inst.first; y <= Y; y++) {
    const name = fileName(inst.id, y);
    const raw = fs.readFileSync(gate(`${dir}/${name}`, Y, ids, manifest, dir));
    const want = manifest.get(name);
    const hash = sha256(raw);
    if (raw.length !== want.bytes || hash !== want.sha256) throw new Error(`${name}: its bytes or SHA-256 differ from the manifest`);
    files.push({ file: name, bytes: raw.length, sha256: hash });
    const r = recordsOf(decode(raw), y, name);
    if (rows.day.length > 0 && r.day[0] !== rows.day.at(-1) + 1) throw new Error(`${name}: does not follow the year before`);
    for (const k of Object.keys(rows)) for (const v of r[k]) rows[k].push(v);
  }
  return { rows, files };
}
