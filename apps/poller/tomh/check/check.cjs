"use strict";
// TOMH-CHECK: the independent checker of TOM-H. Written from apps/poller/tomh/rules.md alone (R1-R13), starting from the
// supervisor's check-toms-clean.cjs. It shares no code with the engine (tomh.mjs, read.mjs) or with the byte copies
// (SCREEN-5/lib.mjs, SCREEN-5/bars.mjs, SCREEN-6/lib6.mjs): every rule below is rebuilt from rules.md's own words, and
// each section names the rule it follows. A rule's order of arithmetic is kept as written (R-notation: left to right).
//
// Usage (the supervisor runs --look; never run it by hand):
//   node --max-old-space-size=4096 check.cjs --check2 | --placebo | --sunday [--against ENGINE_FOLDER] [--out DIR]
//       the explore years (year gate 2011); --against compares with a run folder of the engine's, row by row
//   node --max-old-space-size=4096 check.cjs --look L
//       behind R13's gate, after the engine's look; its output is added to the engine's look folder

const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const v8 = require("node:v8");
const crypto = require("node:crypto");
const { execFileSync } = require("node:child_process");

// ---------------------------------------------------------------------------------------------------------------------
// R1. The instruments, the files, the paths
// ---------------------------------------------------------------------------------------------------------------------

// The table's order is the order of trades of the same day (R1, R4).
const INSTRUMENTS = [
  { name: "US500", id: "USA500IDXUSD", first: 1980, role: "judged" },
  { name: "US100", id: "USATECHIDXUSD", first: 1990, role: "judged" },
  { name: "UK100", id: "GBRIDXGBP", first: 1988, role: "judged" },
  { name: "FRA40", id: "FRAIDXEUR", first: 1987, role: "judged" },
  { name: "JPN225", id: "JPNIDXJPY", first: 1986, role: "judged" },
  { name: "US30", id: "USA30IDXUSD", first: 2013, role: "beside" },
  { name: "GER40", id: "DEUIDXEUR", first: 2013, role: "beside" },
  { name: "HK50", id: "HKGIDXHKD", first: 2013, role: "beside" },
  { name: "AUS200", id: "AUSIDXAUD", first: 2014, role: "beside" },
  { name: "EU50", id: "EUSIDXEUR", first: 2014, role: "beside" },
  { name: "ESP35", id: "ESPIDXEUR", first: 2014, role: "beside" },
  { name: "CHINA50", id: "CHIIDXUSD", first: 2017, role: "beside" },
  { name: "XAUUSD", id: "XAUUSD", first: 1999, role: "sunday" },
  { name: "EURUSD", id: "EURUSD", first: 1999, role: "sunday" },
];
const JUDGED = INSTRUMENTS.filter((i) => i.role === "judged");
const BESIDE = INSTRUMENTS.filter((i) => i.role === "beside");
const SUNDAY = INSTRUMENTS.filter((i) => i.role === "sunday");
const TWELVE = [...JUDGED, ...BESIDE];

const REPO = path.resolve(__dirname, "..", "..", "..", "..");
const TOMH = path.join(REPO, "apps", "poller", "tomh");
const MANIFEST_FILE = path.join(TOMH, "ref", "data-manifest.tsv");
const SCREEN6_FILE = path.join(TOMH, "ref", "screen6-trades.json");
const DAY_DIR = "F:\\polymarket-follow-research\\DUKASCOPY\\day";
const OUT_ROOT = "F:\\polymarket-follow-research\\TOM-H";
const XZ = "C:\\Program Files\\Git\\mingw64\\bin\\xz.exe";
const LIBLZMA = "C:\\Program Files\\Git\\mingw64\\bin\\liblzma-5.dll";
const NODE_VERSION = "v24.13.0";
const XZ_VERSION = "5.8.2";

// R1: the year gate is 2011 in every explore mode; a look sets it to 2024 + L, only after R13's checks pass.
const EXPLORE_Y = 2011;

const FILE_RE = new RegExp("^(" + INSTRUMENTS.map((i) => i.id).join("|") + ")-(\\d{4})-BID_candles_day_1\\.bi5$");

// R1's manifest: lines split on \n, a final \r removed, empty lines skipped; anything else stops the run.
function parseManifest(text) {
  const lines = text
    .split("\n")
    .map((l) => (l.endsWith("\r") ? l.slice(0, -1) : l))
    .filter((l) => l !== "");
  if (lines[0] !== "file\tbytes\tsha256") throw new Error("manifest: the first line is not file<TAB>bytes<TAB>sha256");
  const map = new Map();
  lines.slice(1).forEach((line, i) => {
    const f = line.split("\t");
    const at = `manifest line ${i + 2}`;
    if (f.length !== 3) throw new Error(`${at}: not three tab-separated fields`);
    if (!FILE_RE.test(f[0])) throw new Error(`${at}: file name not of the form <ID>-<YYYY>-BID_candles_day_1.bi5`);
    if (!/^\d+$/.test(f[1])) throw new Error(`${at}: bytes are not digits`);
    if (!/^[0-9a-f]{64}$/.test(f[2])) throw new Error(`${at}: sha256 is not 64 lower-case hex digits`);
    if (map.has(f[0])) throw new Error(`${at}: ${f[0]} twice`);
    map.set(f[0], { bytes: Number(f[1]), sha256: f[2] });
  });
  return map;
}

// The files a mode opens: of each instrument in the table's order, every year from its first year to Y, in year order.
function planFiles(instruments, Y, manifest, dayDir) {
  const plan = [];
  for (const inst of instruments) {
    for (let year = inst.first; year <= Y; year++) {
      const file = `${inst.id}-${year}-BID_candles_day_1.bi5`;
      if (!manifest.has(file)) throw new Error(`no manifest line for ${file}`);
      plan.push({ inst, year, file, filePath: path.join(dayDir, file) });
    }
  }
  return plan;
}

// ---------------------------------------------------------------------------------------------------------------------
// Calendar (R-notation): a day number d counts whole days since 1970-01-01 UTC
// ---------------------------------------------------------------------------------------------------------------------

const MS_DAY = 86400000;
const dayNumber = (year, month0, dom) => Date.UTC(year, month0, dom) / MS_DAY;
const dateOf = (d) => new Date(d * MS_DAY).toISOString().slice(0, 10);
const weekdayOf = (d) => (d + 4) % 7;
const monthOf = (d) => {
  const t = new Date(d * MS_DAY);
  return 12 * t.getUTCFullYear() + t.getUTCMonth();
};
const SAMPLE_START = dayNumber(2012, 0, 1); // R3: the look's sample holds trades whose ke is dated 2012-01-01 or later
const EXPLORE_END_MONTH = 12 * 2012; // R3: January 2012

const sha256 = (buf) => crypto.createHash("sha256").update(buf).digest("hex");

// ---------------------------------------------------------------------------------------------------------------------
// R1. Reading a file
// ---------------------------------------------------------------------------------------------------------------------

// The decoded bytes into rows. A failure names the file and the record, never a price.
function decodeRecords(raw, year, file) {
  if (raw.length === 0 || raw.length % 24 !== 0) throw new Error(`${file}: decoded length is not a positive multiple of 24`);
  const d0 = dayNumber(year, 0, 1);
  const d1 = dayNumber(year + 1, 0, 1);
  const n = raw.length / 24;
  const rows = new Array(n);
  let prev = null;
  for (let r = 0; r < n; r++) {
    const at = 24 * r;
    const t = raw.readInt32BE(at);
    if (t % 86400 !== 0) throw new Error(`${file} record ${r}: the time is not a whole number of days`);
    const d = d0 + t / 86400;
    if (!(d >= d0 && d < d1)) throw new Error(`${file} record ${r}: the day is outside the file's year`);
    if (prev !== null && d !== prev + 1) throw new Error(`${file} record ${r}: the day is not the previous record's day + 1`);
    // record layout: int32 t, open, close, low, high (big-endian), float32 volume (not used)
    rows[r] = { d, o: raw.readInt32BE(at + 4), c: raw.readInt32BE(at + 8), l: raw.readInt32BE(at + 12), h: raw.readInt32BE(at + 16) };
    prev = d;
  }
  if (year > 2025 && n !== 365 && n !== 366) throw new Error(`${file}: a file of a year after 2025 must hold a whole year`);
  return rows;
}

// Before a file is opened: a name of the form, an ID of the mode's instruments, a year <= Y, a path in the directory, and a
// manifest line. Its bytes are read once; count and SHA-256 must equal the manifest line; the same bytes are decoded.
function openDataFile(entry, ctx) {
  const m = FILE_RE.exec(entry.file);
  if (!m) throw new Error(`refused: ${entry.file} is not a data file name`);
  if (!ctx.instruments.some((i) => i.id === m[1])) throw new Error(`refused: ${entry.file} is not of this mode's instruments`);
  if (Number(m[2]) > ctx.Y) throw new Error(`refused: ${entry.file} is above the year gate ${ctx.Y}`);
  if (path.dirname(entry.filePath) !== ctx.dayDir || path.basename(entry.filePath) !== entry.file) {
    throw new Error(`refused: ${entry.file} is not in ${ctx.dayDir}`);
  }
  const line = ctx.manifest.get(entry.file);
  if (!line) throw new Error(`refused: no manifest line for ${entry.file}`);
  const buf = fs.readFileSync(entry.filePath);
  const hash = sha256(buf);
  if (buf.length !== line.bytes || hash !== line.sha256) throw new Error(`${entry.file}: bytes or SHA-256 differ from the manifest`);
  const raw = execFileSync(ctx.xz ?? XZ, ["--format=lzma", "-dc"], { input: buf, maxBuffer: 1 << 26 });
  return { rows: decodeRecords(raw, Number(m[2]), entry.file), record: { file: entry.file, bytes: buf.length, sha256: hash } };
}

// An instrument's rows: its records, files in year order; a file after the first is consecutive with the file before.
function readInstruments(instruments, ctx) {
  const plan = planFiles(instruments, ctx.Y, ctx.manifest, ctx.dayDir);
  const rowsBy = new Map();
  const opened = [];
  for (const entry of plan) {
    const { rows, record } = openDataFile(entry, ctx);
    const have = rowsBy.get(entry.inst.name) ?? [];
    if (have.length > 0 && rows[0].d !== have[have.length - 1].d + 1) {
      throw new Error(`${entry.file}: the first day is not the previous file's last day + 1`);
    }
    for (const r of rows) have.push(r);
    rowsBy.set(entry.inst.name, have);
    opened.push(record);
  }
  return { rowsBy, opened };
}

// ---------------------------------------------------------------------------------------------------------------------
// R2. Bars
// ---------------------------------------------------------------------------------------------------------------------

const isFlat = (r) => r.o === r.h && r.h === r.l && r.l === r.c;

// The fold: only Sunday rows fold into the next row; flat rows are not trading days.
function foldRows(rows) {
  const bars = [];
  let held = null;
  for (const r of rows) {
    if (held !== null && r.d !== held.d + 1) throw new Error(`the row after a held Sunday row is not its next day (day ${dateOf(r.d)})`);
    const flat = isFlat(r);
    if (weekdayOf(r.d) === 0) {
      if (!flat) held = r;
      continue;
    }
    let bar = flat ? null : r;
    if (held !== null) {
      bar =
        bar === null
          ? { d: r.d, o: held.o, h: held.h, l: held.l, c: held.c }
          : { d: r.d, o: held.o, h: Math.max(held.h, r.h), l: Math.min(held.l, r.l), c: r.c };
      held = null;
    }
    if (bar !== null) bars.push(bar);
  }
  return bars; // a Sunday row still held after the last row makes no bar
}

// The cleaning rule, T = 1 and K = 20; a bar is judged against the last kept bar once 21 are kept.
function cleanBars(folded) {
  const T = 1;
  const K = 20;
  const kept = [];
  const trs = [];
  const drops = [];
  for (const r of folded) {
    const m = kept.length;
    const P = m > 0 ? kept[m - 1].c : null;
    if (m >= 21) {
      let s = 0;
      for (let j = m - 20; j < m; j++) s += trs[j];
      const A = s / 20;
      const out = Math.max(0, Math.max(r.o, r.c) - r.h, r.l - Math.min(r.o, r.c));
      const far = Math.max(Math.abs(r.o - P), Math.abs(r.h - P), Math.abs(r.l - P), Math.abs(r.c - P));
      if (out > T * A) {
        drops.push({ d: r.d, rule: "out" });
        continue;
      }
      if (far > K * A) {
        drops.push({ d: r.d, rule: "far" });
        continue;
      }
    }
    const H = Math.max(r.h, r.o, r.c);
    const L = Math.min(r.l, r.o, r.c);
    trs.push(m === 0 ? H - L : Math.max(H, P) - Math.min(L, P));
    kept.push({ d: r.d, o: r.o, h: H, l: L, c: r.c });
  }
  return { bars: kept, drops };
}

// The bars B of an index, as parallel arrays; byDay finds the bar of a day; mo is month(day(k)).
function makeSeries(name, bars) {
  const day = bars.map((b) => b.d);
  return {
    name,
    N: bars.length,
    day,
    o: bars.map((b) => b.o),
    h: bars.map((b) => b.h),
    l: bars.map((b) => b.l),
    c: bars.map((b) => b.c),
    mo: day.map(monthOf),
    byDay: new Map(day.map((d, k) => [d, k])),
  };
}

// R10: the same bars with their day numbers moved; prices are unchanged.
function shiftDays(S, shift) {
  const day = S.day.map((d) => d + shift);
  return { ...S, day, mo: day.map(monthOf), byDay: new Map(day.map((d, k) => [d, k])) };
}

function buildSeries(instruments, ctx) {
  const { rowsBy, opened } = readInstruments(instruments, ctx);
  const series = instruments.map((inst) => {
    const { bars, drops } = cleanBars(foldRows(rowsBy.get(inst.name)));
    return { ...makeSeries(inst.name, bars), drops };
  });
  return { series, opened };
}

// ---------------------------------------------------------------------------------------------------------------------
// R3. The lines
// ---------------------------------------------------------------------------------------------------------------------

// Two consecutive bars among a..b more than 7 calendar days apart.
function hole(S, a, b) {
  for (let j = a + 1; j <= b; j++) if (S.day[j] - S.day[j - 1] > 7) return true;
  return false;
}

// R3 step 3: ATR over the 20 bars before k0, summed oldest first, from 0.
function atrBefore(S, k0) {
  let s = 0;
  for (let j = k0 - 20; j <= k0 - 1; j++) s += Math.max(S.h[j], S.c[j - 1]) - Math.min(S.l[j], S.c[j - 1]);
  return s / 20;
}

// R3 step 4 and the net: the stop (when the line has one) walked from k0 to ke; gross, cost1 and net(c) as written.
function tomTrade(S, k0, ke, entry, risk, withStop) {
  let kind = "time";
  let exitK = ke;
  let price = S.c[ke];
  let gap = false;
  if (withStop) {
    const stop = entry - risk;
    for (let k = k0; k <= ke; k++) {
      if (S.l[k] <= stop) {
        gap = S.o[k] < stop;
        kind = "stop";
        exitK = k;
        price = gap ? S.o[k] : stop;
        break;
      }
    }
  }
  const gross = (price - entry) / risk;
  const cost1 = entry / risk / 1e4;
  return { kind, exitK, price, gap, gross, net1: gross - 1 * cost1, net5: gross - 5 * cost1 };
}

// R3 runTom: one line on one index. endMonth is the month number from which a turn would run past the data.
function runTom(S, withStop, endMonth) {
  const counts = { months: 0, early: 0, ignored: 0, pastEnd: 0, short: 0, hole: 0 };
  const holeDays = [];
  const trades = [];
  let lastExit = -1;
  for (let k0 = 0; k0 < S.N; k0++) {
    const M = S.mo[k0];
    if (k0 + 1 < S.N && S.mo[k0 + 1] === M) continue; // not its month's last bar
    counts.months++;
    if (k0 < 21) {
      counts.early++;
      continue;
    }
    if (k0 <= lastExit) {
      counts.ignored++;
      continue;
    }
    if (M + 1 >= endMonth) {
      counts.pastEnd++;
      continue;
    }
    const ke = k0 + 3;
    if (ke >= S.N || S.mo[k0 + 1] !== M + 1 || S.mo[ke] !== M + 1) {
      counts.short++;
      continue;
    }
    if (hole(S, k0 - 1, ke)) {
      counts.hole++;
      holeDays.push(S.day[k0]);
      continue;
    }
    const risk = 2 * atrBefore(S, k0);
    const entry = S.o[k0];
    trades.push({ S, k0, ke, t0: S.day[k0], mo: M, entry, risk, rho: risk / entry, ...tomTrade(S, k0, ke, entry, risk, withStop) });
    lastExit = ke;
  }
  return { trades, counts, holeDays };
}

// ---------------------------------------------------------------------------------------------------------------------
// R4. The clean null and the statistic
// ---------------------------------------------------------------------------------------------------------------------

// Every month's last bar e marks bars e .. e + 3 (those that exist) as window bars.
function windowFlags(S) {
  const w = new Uint8Array(S.N);
  for (let e = 0; e < S.N; e++) {
    if (e === S.N - 1 || S.mo[e + 1] !== S.mo[e]) for (let j = e; j <= Math.min(e + 3, S.N - 1); j++) w[j] = 1;
  }
  return w;
}

// Any of the bars k .. k + 3 is a window bar (isWindow says which bars are): R4's "left out" and R10's "skipped".
const touchesWindow = (isWindow, k) => isWindow(k) || isWindow(k + 1) || isWindow(k + 2) || isWindow(k + 3);

// The candidates of a trade entered on day t0 with risk fraction rho, and the clean null over the kept ones. isWindow(k)
// says whether bar k is a window bar to leave out. allMean (the candidates all, windows ignored) is SCREEN-6's old null.
function nullFor(S, t0, rho, withStop, isWindow) {
  let all = 0;
  let sumAll = 0;
  let sumKept = 0;
  const keptDays = [];
  for (let d = t0 + 1; d <= t0 + 30; d++) {
    const k = S.byDay.get(d);
    if (k === undefined || k + 3 >= S.N || hole(S, k - 1, k + 3)) continue;
    const entry = S.o[k];
    const net5 = tomTrade(S, k, k + 3, entry, rho * entry, withStop).net5;
    all++;
    sumAll += net5;
    if (touchesWindow(isWindow, k)) continue;
    keptDays.push(d);
    sumKept += net5;
  }
  return { all, keptDays, value: keptDays.length > 0 ? sumKept / keptDays.length : null, allMean: all > 0 ? sumAll / all : null };
}

// One line on one index with its clean nulls attached.
function lineFor(S, ix, withStop, endMonth) {
  const run = runTom(S, withStop, endMonth);
  const win = windowFlags(S);
  for (const t of run.trades) {
    t.ix = ix;
    t.nul = nullFor(S, t.t0, t.rho, withStop, (k) => win[k] === 1);
  }
  return run;
}

// R4's order: by t0, then by R1's order of the instrument.
const poolTrades = (runs) => runs.flatMap((r) => r.trades).sort((a, b) => a.t0 - b.t0 || a.ix - b.ix);

// m and the month-clustered SE of R4 (lib.clusterSE): s_g <- (s_g + x_i) - m in each month's first-trade order.
function clusterStat(xs, keys) {
  const n = xs.length;
  if (n === 0) return { n, m: null, G: 0, se: null, t: null };
  let sum = 0;
  for (const x of xs) sum += x;
  const m = sum / n;
  const s = new Map();
  for (let i = 0; i < n; i++) s.set(keys[i], ((s.get(keys[i]) ?? 0) + xs[i]) - m);
  const G = s.size;
  if (G < 2) return { n, m, G, se: null, t: null };
  let S2 = 0;
  for (const v of s.values()) S2 += v * v;
  const se = Math.sqrt((G / (G - 1)) * S2) / n;
  return { n, m, G, se, t: m / se };
}

// The excess: x_i = net(5)_i - null_i over the trades with a null value, clustered by the entry month (t.mo).
function excessStat(trades) {
  const w = trades.filter((t) => t.nul.value !== null);
  return clusterStat(
    w.map((t) => t.net5 - t.nul.value),
    w.map((t) => t.mo),
  );
}

// A value of all the trades (no null needed), e.g. R8's m at 1 bp: net1 or net5.
const valueStat = (trades, field) =>
  clusterStat(
    trades.map((t) => t[field]),
    trades.map((t) => t.mo),
  );

const noNull = (trades) => trades.filter((t) => t.nul.value === null).map((t) => ({ index: t.S.name, entryDate: dateOf(t.t0) }));

// ---------------------------------------------------------------------------------------------------------------------
// R5, R7. The verdict and page 1
// ---------------------------------------------------------------------------------------------------------------------

const K_BARS = [2.79, 2.99, 3.03, 3.05, 3.05, 3.05];
const D_BARS = [2.69, 2.89, 2.93, 2.95, 2.95, 2.95];
const B_LEVEL = 0.15;

function verdictOf(L, m, se) {
  const wait = L === 6 ? "TOO FEW TO TELL" : "WAIT";
  if (se === null) return wait;
  if (m - K_BARS[L - 1] * se > 0) return "KEEP"; // where both hold, KEEP
  if (m + D_BARS[L - 1] * se < B_LEVEL) return "DROP";
  return wait;
}

// R7's two fixed sentences. An estimate clears when estimate - k_L x SE > 0.
const clears = (L, stat) => stat.se !== null && stat.m - K_BARS[L - 1] * stat.se > 0;
function sentenceFor(L, excess, m1) {
  const ex = clears(L, excess);
  const bp = clears(L, m1);
  if (bp && !ex) return "being long those 4 days paid, but the turn did not clearly beat the rest of the month";
  if (ex && !bp) return "the turn beat the rest of the month, but the trade did not clearly pay after costs";
  return null;
}

// ---------------------------------------------------------------------------------------------------------------------
// R10. The placebo
// ---------------------------------------------------------------------------------------------------------------------

// TOMS on the bars with their days moved 10 days earlier; a made-up trade that touches a real window bar is skipped; the
// null is R4's from the real entry day, leaving out real and made-up window bars. Each trade's month is the made-up month.
function placeboFor(S, ix, endMonth) {
  const Sm = shiftDays(S, -10);
  const run = runTom(Sm, true, endMonth);
  const realWin = windowFlags(S);
  const madeWin = windowFlags(Sm);
  const trades = [];
  let skipped = 0;
  for (const t of run.trades) {
    if (touchesWindow((j) => realWin[j] === 1, t.k0)) {
      skipped++;
      continue;
    }
    const real = { ...t, S, ix, t0: S.day[t.k0], madeUp: Sm.day[t.k0] };
    real.nul = nullFor(S, real.t0, t.rho, true, (k) => realWin[k] === 1 || madeWin[k] === 1);
    trades.push(real);
  }
  return { trades, counts: run.counts, skipped };
}

// ---------------------------------------------------------------------------------------------------------------------
// R13. The trade row
// ---------------------------------------------------------------------------------------------------------------------

function rowOf(t) {
  const S = t.S;
  const row = {
    index: S.name,
    entryDate: dateOf(t.t0),
    entry: t.entry,
    risk: t.risk,
    kind: t.kind,
    exitDate: dateOf(S.day[t.exitK]),
    price: t.price,
    gap: t.gap,
    gross: t.gross,
    net5: t.net5,
    net1: t.net1,
    nullValue: t.nul.value,
    kept: t.nul.keptDays.length,
    all: t.nul.all,
    keptDays: t.nul.keptDays.map(dateOf),
  };
  if (t.madeUp !== undefined) row.madeUpEntryDate = dateOf(t.madeUp);
  return row;
}

// ---------------------------------------------------------------------------------------------------------------------
// Explore modes (Y 2011): --check2, --placebo, --sunday
// ---------------------------------------------------------------------------------------------------------------------

const sgn4 = (x) => (x >= 0 ? "+" : "") + x.toFixed(4);
const statLine = (s) =>
  s.se === null ? `n ${s.n} m ${s.m === null ? "-" : sgn4(s.m)} (SE empty)` : `n ${s.n} m ${sgn4(s.m)} SE ${s.se.toFixed(4)} t ${s.t.toFixed(2)} G ${s.G}`;

function exploreCtx(instruments) {
  return {
    instruments,
    Y: EXPLORE_Y,
    manifest: parseManifest(fs.readFileSync(MANIFEST_FILE, "utf8")),
    dayDir: DAY_DIR,
  };
}

const countsText = (S, c, holeDays) =>
  `${S.name.padEnd(6)} bars ${S.N} months ${c.months} early ${c.early} ignored ${c.ignored} past the end ${c.pastEnd} short ${c.short} hole ${c.hole}` +
  (holeDays.length > 0 ? ` (hole days ${holeDays.map(dateOf).join(" ")})` : "");

// SCREEN-6's rows against mine, field by field and exactly (R12 Check 2). entryDay/exitDay/kind/price are SCREEN-6's names.
function compareScreen6(trades, ref, hasNull) {
  const bad = [];
  let exactNet = 0;
  if (trades.length !== ref.length) bad.push(`row count ${trades.length} against ${ref.length}`);
  for (let i = 0; i < Math.min(trades.length, ref.length); i++) {
    const t = trades[i];
    const r = ref[i];
    const mine = { inst: t.S.name, entryDay: dateOf(t.t0), entry: t.entry, risk: t.risk, kind: t.kind, exitDay: dateOf(t.S.day[t.exitK]), price: t.price, gap: t.gap, gross: t.gross, net5: t.net5 };
    const off = Object.keys(mine).filter((f) => mine[f] !== r[f]);
    if (hasNull) {
      if (t.nul.all !== r.candidates) off.push("candidates");
      if (!(Math.abs(t.nul.allMean - r.nullValue) <= 1e-9)) off.push("nullValue");
    }
    if (mine.net5 === r.net5) exactNet++;
    if (off.length > 0 && bad.length < 20) bad.push(`row ${i} (${mine.inst} ${mine.entryDay}): ${off.join(", ")}`);
  }
  return { rows: trades.length, exactNet, bad };
}

function runCheck2() {
  const ctx = exploreCtx(JUDGED);
  const { series, opened } = buildSeries(JUDGED, ctx);
  const ref = JSON.parse(fs.readFileSync(SCREEN6_FILE, "utf8"));
  const expect = { TOMS: ["0.1413", "0.0352"], TOM: ["0.1374", "0.0371"] };
  const out = { files: opened, lines: {} };
  const checks = [];
  const rows = {};
  const stats = {};
  console.log(`check2: ${opened.length} files opened (Y ${EXPLORE_Y}), every hash equal to the manifest`);
  for (const [label, withStop] of [["TOMS", true], ["TOM", false]]) {
    const runs = series.map((S, ix) => lineFor(S, ix, withStop, EXPLORE_END_MONTH));
    if (label === "TOMS") runs.forEach((r, ix) => console.log("  " + countsText(series[ix], r.counts, r.holeDays)));
    const trades = poolTrades(runs);
    const cmp = compareScreen6(trades, ref[label], !withStop);
    const stat = excessStat(trades);
    const withClean = trades.filter((t) => t.nul.value !== null);
    const dirty = clusterStat(
      withClean.map((t) => t.net5 - t.nul.allMean),
      withClean.map((t) => t.mo),
    );
    console.log(`${label}: ${trades.length} trades; against SCREEN-6's ${ref[label].length} rows: ${cmp.bad.length === 0 ? "equal" : "DIFFERENT"}, net5 bit-identical ${cmp.exactNet} of ${cmp.rows}`);
    cmp.bad.forEach((b) => console.log("    " + b));
    console.log(`${label}: clean excess ${statLine(stat)}; expected ${expect[label][0]} (SE ${expect[label][1]}), n 1503; trades with no kept candidate: ${JSON.stringify(noNull(trades))}`);
    console.log(`${label}: (info) excess over SCREEN-6's own null ${statLine(dirty)}`);
    checks.push({ name: `${label} rows equal SCREEN-6's`, ok: cmp.bad.length === 0 && cmp.exactNet === cmp.rows });
    checks.push({ name: `${label} clean excess`, ok: stat.n === 1503 && stat.m.toFixed(4) === expect[label][0] && stat.se.toFixed(4) === expect[label][1] });
    out.lines[label] = { n: trades.length, excess: stat, dirtyExcess: dirty, compare: cmp, noNull: noNull(trades) };
    rows[label] = trades.map(rowOf);
    stats[label] = stat;
  }
  return { out, rows, stats, checks };
}

function runPlacebo() {
  const ctx = exploreCtx(JUDGED);
  const { series, opened } = buildSeries(JUDGED, ctx);
  const runs = series.map((S, ix) => placeboFor(S, ix, EXPLORE_END_MONTH));
  runs.forEach((r, ix) => console.log("  " + countsText(series[ix], r.counts, []) + ` skipped (real window) ${r.skipped}`));
  const trades = poolTrades(runs);
  const stat = excessStat(trades);
  console.log(`placebo: ${opened.length} files; ${trades.length} made-up trades, skipped ${runs.reduce((s, r) => s + r.skipped, 0)}; ${statLine(stat)}`);
  console.log(`placebo: expected +0.0310 (SE 0.0368, t 0.84, n 1501); trades with no kept candidate: ${JSON.stringify(noNull(trades))}`);
  const ok = stat.n === 1501 && stat.m.toFixed(4) === "0.0310" && stat.se.toFixed(4) === "0.0368" && stat.t.toFixed(2) === "0.84";
  return {
    out: { files: opened, placebo: { n: trades.length, excess: stat } },
    rows: { PLACEBO: trades.map(rowOf) },
    stats: { PLACEBO: stat },
    checks: [{ name: "placebo", ok }],
  };
}

function runSunday() {
  const ctx = exploreCtx(SUNDAY);
  const { series, opened } = buildSeries(SUNDAY, ctx);
  const runs = series.map((S, ix) => lineFor(S, ix, true, EXPLORE_END_MONTH));
  runs.forEach((r, ix) => console.log("  " + countsText(series[ix], r.counts, r.holeDays)));
  const trades = poolTrades(runs);
  const stat = excessStat(trades);
  console.log(`sunday: ${opened.length} files; ${trades.length} TOMS trades of XAUUSD and EURUSD; clean excess ${statLine(stat)}; no kept candidate: ${JSON.stringify(noNull(trades))}`);
  return {
    out: { files: opened, sunday: { n: trades.length, excess: stat } },
    rows: { TOMS: trades.map(rowOf) },
    stats: { TOMS: stat },
    checks: [],
  };
}

// ---------------------------------------------------------------------------------------------------------------------
// R12, R13. Comparing with the engine
// ---------------------------------------------------------------------------------------------------------------------

// The engine's JSON names, agreed with TOMH-BUILD on 2026-12-04 (the supervisor's relay). A name missing from what R12
// requires stops the comparison, naming it; a line beside whose name is missing is reported as "not compared".
const ENGINE_KEYS = {
  trades: { TOMS: "TOMS", TOM: "TOM", TOMS7: "TOMS7", PLACEBO: "PLACEBO" },
  run: { verdict: "verdict", excess: "excess", opened: "opened", sentence: "sentence" },
  stat: { n: "n", m: "m", se: "se", G: "G" },
  log: {
    mode: "mode",
    look: "look",
    folder: "folder",
    commit: "commit",
    verdict: "verdict",
    runSha: "runJsonSha256",
    tradesSha: "tradesJsonSha256",
  },
};
// What an explore run of the engine writes (seen in its 2026-12-04 15:29Z outputs): its lines in trades.json, its statistic
// in run.json.
const EXPLORE_ENGINE = {
  "--check2": { lines: ["TOMS", "TOM"], stat: (run, line) => (run[line] ?? {}).excess },
  "--placebo": { lines: ["PLACEBO"], stat: (run) => run.placebo },
  "--sunday": { lines: ["TOMS"], stat: (run) => run.excess },
};

const TOL_ROW = 1e-9; // R12: net(5) and the null value to 1e-9
const TOL_STAT = 1e-12; // a statistic's rounding is not a disagreement (code rules, TRENDH-FINAL N1)
const EXACT_FIELDS = ["index", "entryDate", "entry", "risk", "kind", "exitDate", "price", "gap", "kept", "all", "madeUpEntryDate"];
const LOOSE_FIELDS = ["gross", "net1", "net5", "nullValue"];

// Row by row in R4's order: the exact fields equal, the others to 1e-9, and the kept candidates' days equal.
function compareRows(name, mine, theirs) {
  const bad = [];
  let identical = 0;
  let within = 0;
  if (mine.length !== theirs.length) bad.push(`${mine.length} rows against ${theirs.length}`);
  for (let i = 0; i < Math.min(mine.length, theirs.length); i++) {
    const a = mine[i];
    const b = theirs[i];
    const off = EXACT_FIELDS.filter((f) => (f in a || f in b) && a[f] !== b[f]);
    let loose = false;
    for (const f of LOOSE_FIELDS) {
      if (a[f] === b[f]) continue;
      if (typeof a[f] === "number" && typeof b[f] === "number" && Math.abs(a[f] - b[f]) <= TOL_ROW) loose = true;
      else off.push(f);
    }
    if (JSON.stringify(a.keptDays) !== JSON.stringify(b.keptDays)) off.push("keptDays");
    if (off.length > 0) {
      if (bad.length < 10) bad.push(`row ${i} (${a.index} ${a.entryDate}): ${off.join(", ")}`);
    } else if (loose) within++;
    else identical++;
  }
  const ok = bad.length === 0;
  return { name, ok, detail: ok ? `${mine.length} rows, ${identical} bit-identical, ${within} within 1e-9` : bad.join("; ") };
}

// n and G exactly; m and SE to 1e-12 (both empty is equal).
function compareStat(name, mine, theirs) {
  const K = ENGINE_KEYS.stat;
  const bad = [];
  for (const k of ["n", "G"]) if (mine[k] !== theirs[K[k]]) bad.push(`${k} ${mine[k]} against ${theirs[K[k]]}`);
  for (const k of ["m", "se"]) {
    const a = mine[k];
    const b = theirs[K[k]] ?? null;
    if (a === null || b === null) {
      if (a !== b) bad.push(`${k} ${a} against ${b}`);
    } else if (!(Math.abs(a - b) <= TOL_STAT)) bad.push(`${k} ${a} against ${b}`);
  }
  const ok = bad.length === 0;
  return { name, ok, detail: ok ? `n ${mine.n}, G ${mine.G}, m ${mine.m}, SE ${mine.se}` : bad.join("; ") };
}

const sameJson = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// An explore run of mine against an engine run's folder (--against): its lines, its statistic, the files it opened.
function compareExplore(mode, rows, stats, engineDir, files) {
  const spec = EXPLORE_ENGINE[mode];
  const trades = JSON.parse(fs.readFileSync(path.join(engineDir, "trades.json"), "utf8"));
  const run = JSON.parse(fs.readFileSync(path.join(engineDir, "run.json"), "utf8"));
  // the engine has written its mode with the dashes ("--check2", 15:29Z) and without ("check2", 16:07Z): both are this mode
  const bare = (m) => String(m).replace(/^--/, "");
  const items = [{ name: "the engine's run is this mode", ok: bare(run.mode) === bare(mode), detail: `the engine's mode is ${run.mode}` }];
  for (const line of spec.lines) {
    if (!(line in trades)) {
      items.push({ name: `${line} rows`, ok: false, detail: `the engine's trades.json has no "${line}"` });
    } else {
      items.push(compareRows(`${line} rows`, rows[line], trades[line]));
    }
    const st = spec.stat(run, line);
    items.push(st ? compareStat(`${line} statistic`, stats[line], st) : { name: `${line} statistic`, ok: false, detail: "the engine's run.json has none" });
  }
  items.push({ name: "files opened", ok: sameJson(files, run.opened), detail: `${files.length} files against ${(run.opened ?? []).length}` });
  return items;
}

// R12's checker comparison for a look: the judged TOMS rows with their kept days, n, m, SE, G and the verdict; the lines
// beside and the files opened too, when the engine has them.
function compareLook(mine, engine) {
  const T = ENGINE_KEYS.trades;
  const R = ENGINE_KEYS.run;
  const need = (obj, key, what) => {
    if (obj === null || typeof obj !== "object" || !(key in obj)) throw new Error(`the engine's ${what} has no "${key}"`);
    return obj[key];
  };
  const verdict = need(engine.run, R.verdict, "run.json");
  const excess = need(engine.run, R.excess, "run.json");
  for (const k of Object.values(ENGINE_KEYS.stat)) need(excess, k, "run.json's excess");
  const toms = need(engine.trades, T.TOMS, "trades.json");
  const items = [
    { name: "verdict", ok: verdict === mine.verdict, detail: `checker ${mine.verdict}, engine ${verdict}`, judged: true },
    { ...compareStat("n, m, SE, G", mine.excess, excess), judged: true },
    { ...compareRows("TOMS rows, kept days", mine.rows.TOMS, toms), judged: true },
  ];
  const notes = [];
  for (const [key, label] of [["TOM", "TOM rows (beside)"], ["TOMS7", "TOMS rows of the 7 (beside)"], ["PLACEBO", "placebo rows (beside)"]]) {
    if (T[key] in engine.trades) items.push({ ...compareRows(label, mine.rows[key], engine.trades[T[key]]), judged: false });
    else notes.push(`not compared: the engine's trades.json has no "${T[key]}"`);
  }
  if (R.opened in engine.run) {
    items.push({ name: "files opened (beside)", ok: sameJson(mine.files, engine.run[R.opened]), detail: `${mine.files.length} files against ${engine.run[R.opened].length}`, judged: false });
  } else notes.push(`not compared: the engine's run.json has no "${R.opened}"`);
  if (R.sentence in engine.run) {
    const theirs = engine.run[R.sentence] === "" ? null : (engine.run[R.sentence] ?? null); // none is null or empty
    items.push({ name: "page 1 sentence (beside)", ok: theirs === mine.sentence, detail: `checker ${JSON.stringify(mine.sentence)}, engine ${JSON.stringify(theirs)}`, judged: false });
  } else notes.push(`not compared: the engine's run.json has no "${R.sentence}"`);
  return { agree: items.every((i) => i.ok), agreeJudged: items.filter((i) => i.judged).every((i) => i.ok), items, notes };
}

// ---------------------------------------------------------------------------------------------------------------------
// R13. The freeze gate and the engine's look
// ---------------------------------------------------------------------------------------------------------------------

const FREEZE_LIST = "FROZEN.sha256";
const stripCR = (l) => (l.endsWith("\r") ? l.slice(0, -1) : l);
const textLines = (text) => text.split("\n").map(stripCR).filter((l) => l !== "");

function filesUnder(dir, repo) {
  const out = [];
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, e.name);
      if (e.isDirectory()) walk(full);
      else out.push(path.relative(repo, full).split(path.sep).join("/"));
    }
  };
  walk(dir);
  return out;
}

// The freeze holds, or the run is refused (every failed check named). Reads no data file; returns HEAD's commit. R13:
// HEAD carries the look's tag; the folder is clean (untracked files included); every line of FROZEN.sha256 matches and it
// names every file of the folder; Node, xz and liblzma-5.dll are the list's, and xz --version says 5.8.2 for both.
function checkFreeze(L, o = {}) {
  const repo = o.repo ?? REPO;
  const folder = o.folder ?? TOMH;
  const xz = o.xz ?? XZ;
  const dll = o.dll ?? LIBLZMA;
  const nodeVersion = o.nodeVersion ?? process.version;
  const git = (...args) => execFileSync("git", args, { cwd: repo, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  const rel = (p) => path.relative(repo, p).split(path.sep).join("/");
  const problems = [];

  const head = git("rev-parse", "HEAD").trim();
  const tags = git("tag", "--points-at", "HEAD").split("\n").map((s) => s.trim());
  if (!tags.includes(`tomh-freeze-${L}`)) problems.push(`HEAD carries no tag tomh-freeze-${L}`);
  if (git("status", "--porcelain", "--untracked-files=all", "--", rel(folder)).trim() !== "") problems.push(`${rel(folder)} is not clean`);

  const listed = new Map();
  let nodeLine = null;
  let xzLine = null;
  let dllLine = null;
  for (const line of textLines(fs.readFileSync(path.join(folder, FREEZE_LIST), "utf8"))) {
    let m;
    if ((m = /^([0-9a-f]{64}) {2}(\S.*)$/.exec(line))) {
      if (listed.has(m[2])) problems.push(`${m[2]} is on the list twice`);
      listed.set(m[2], m[1]);
    } else if ((m = /^node (v\d+\.\d+\.\d+)$/.exec(line))) nodeLine = m[1];
    else if ((m = /^xz (\d+\.\d+\.\d+) ([0-9a-f]{64})$/.exec(line))) xzLine = { version: m[1], sha: m[2] };
    else if ((m = /^liblzma-5\.dll ([0-9a-f]{64})$/.exec(line))) dllLine = m[1];
    else problems.push("a line of the list is not of a known form");
  }
  const self = rel(path.join(folder, FREEZE_LIST));
  for (const p of filesUnder(folder, repo)) if (p !== self && !listed.has(p)) problems.push(`${p} is not on the list`);
  for (const [p, sha] of listed) {
    const full = path.join(repo, ...p.split("/"));
    if (!p.startsWith(rel(folder) + "/") || p === self) problems.push(`${p} is not a file of the frozen folder`);
    else if (!fs.existsSync(full)) problems.push(`${p} is on the list but missing`);
    else if (sha256(fs.readFileSync(full)) !== sha) problems.push(`${p} differs from the list`);
  }
  if (nodeLine === null) problems.push("the list has no node line");
  else if (nodeLine !== NODE_VERSION || nodeVersion !== NODE_VERSION) problems.push(`Node is ${nodeVersion}, the list says ${nodeLine}, the rules say ${NODE_VERSION}`);
  if (xzLine === null) problems.push("the list has no xz line");
  else {
    if (xzLine.version !== XZ_VERSION) problems.push(`the list's xz is ${xzLine.version}, the rules say ${XZ_VERSION}`);
    if (sha256(fs.readFileSync(xz)) !== xzLine.sha) problems.push("xz.exe differs from the list");
  }
  if (dllLine === null) problems.push("the list has no liblzma-5.dll line");
  else if (sha256(fs.readFileSync(dll)) !== dllLine) problems.push("liblzma-5.dll differs from the list");
  const reported = (o.versionText ?? execFileSync(xz, ["--version"], { encoding: "utf8" })).split(/\r?\n/);
  if (reported[0] !== `xz (XZ Utils) ${XZ_VERSION}` || reported[1] !== `liblzma ${XZ_VERSION}`) problems.push(`xz --version does not report ${XZ_VERSION} for xz and liblzma`);

  if (problems.length > 0) throw new Error(`refused: ${problems.join("; ")}`);
  return { head };
}

// R13's runs.log, read for the checker: Check 1's PASSED line for this look at HEAD (and look L - 1's WAIT line when L >= 2),
// each with its run.json at the recorded SHA-256; then the engine's own look L line, exactly one, with its run.json and
// trades.json at the recorded SHA-256s. The checker's output must not be there yet. Reads no data file.
function findEngineRun(L, head, o = {}) {
  const outRoot = path.resolve(o.outRoot ?? OUT_ROOT);
  const K = ENGINE_KEYS.log;
  const entries = textLines(fs.readFileSync(path.join(outRoot, "runs.log"), "utf8")).map((line, i) => {
    try {
      return JSON.parse(line);
    } catch {
      throw new Error(`refused: runs.log line ${i + 1} is not JSON`);
    }
  });
  const modeIs = (e, name) => e[K.mode] === name || e[K.mode] === `--${name}`;
  const folderOf = (e, prefix) => {
    if (typeof e[K.folder] !== "string") return null;
    const full = path.resolve(path.isAbsolute(e[K.folder]) ? e[K.folder] : path.join(outRoot, e[K.folder]));
    return path.dirname(full).toLowerCase() === outRoot.toLowerCase() && path.basename(full).startsWith(prefix) ? full : null;
  };
  const runFileOk = (e, prefix) => {
    const dir = folderOf(e, prefix);
    return dir !== null && fs.existsSync(path.join(dir, "run.json")) && sha256(fs.readFileSync(path.join(dir, "run.json"))) === e[K.runSha];
  };

  const check1 = entries.filter((e) => modeIs(e, "check1") && Number(e[K.look]) === L && e[K.commit] === head && e[K.verdict] === "PASSED");
  if (!check1.some((e) => runFileOk(e, "check1-"))) throw new Error("refused: no PASSED Check 1 line for this look at HEAD, with its run.json at the recorded SHA-256");
  if (L >= 2) {
    const prev = entries.filter((e) => modeIs(e, "look") && Number(e[K.look]) === L - 1);
    if (prev.length !== 1 || prev[0][K.verdict] !== "WAIT" || !runFileOk(prev[0], `look${L - 1}-`)) {
      throw new Error(`refused: look ${L - 1} has not exactly one runs.log line with its verdict WAIT and its run.json at the recorded SHA-256`);
    }
  }
  const lines = entries.filter((e) => modeIs(e, "look") && Number(e[K.look]) === L);
  if (lines.length !== 1) throw new Error(`refused: runs.log has ${lines.length} lines of the engine's look ${L}, not one`);
  const line = lines[0];
  if (line[K.commit] !== head) throw new Error("refused: the engine's look was not run at HEAD's commit");
  const dir = folderOf(line, `look${L}-`);
  if (dir === null) throw new Error(`refused: the engine's look folder is not a look${L}-* folder of ${outRoot}`);
  const runBytes = fs.readFileSync(path.join(dir, "run.json"));
  const tradesBytes = fs.readFileSync(path.join(dir, "trades.json"));
  if (sha256(runBytes) !== line[K.runSha] || sha256(tradesBytes) !== line[K.tradesSha]) throw new Error("refused: the engine's run.json or trades.json differs from runs.log's SHA-256");
  if (fs.existsSync(path.join(dir, "check-run.json"))) throw new Error("refused: the checker's output is already in the engine's look folder");
  return { folder: dir, line, run: JSON.parse(runBytes.toString("utf8")), trades: JSON.parse(tradesBytes.toString("utf8")) };
}

// ---------------------------------------------------------------------------------------------------------------------
// R3-R8, R10. One look, computed
// ---------------------------------------------------------------------------------------------------------------------

// series: the 12 indices' bars in R1's order, the judged 5 first. Every number and row of look L (endMonth = January Y + 1).
function computeLook(series, L, endMonth) {
  const judged = series.slice(0, JUDGED.length);
  const beside = series.slice(JUDGED.length);
  const inSample = (t) => t.S.day[t.ke] >= SAMPLE_START; // R3: ke dated 2012-01-01 or later (real days)
  const tomsRuns = judged.map((S, ix) => lineFor(S, ix, true, endMonth));
  const besideRuns = beside.map((S, i) => lineFor(S, JUDGED.length + i, true, endMonth));
  const toms = poolTrades(tomsRuns).filter(inSample);
  const tom = poolTrades(judged.map((S, ix) => lineFor(S, ix, false, endMonth))).filter(inSample);
  const toms7 = poolTrades(besideRuns).filter(inSample);
  const placebo = poolTrades(judged.map((S, ix) => placeboFor(S, ix, endMonth))).filter(inSample);
  const excess = excessStat(toms);
  const m1 = valueStat(toms, "net1");
  const kL = K_BARS[L - 1];
  const dL = D_BARS[L - 1];
  return {
    L,
    endMonth,
    verdict: verdictOf(L, excess.m, excess.se),
    excess,
    m5: valueStat(toms, "net5"),
    m1,
    bars: { k: kL, d: dL, B: B_LEVEL },
    keepEdge: excess.se === null ? null : excess.m - kL * excess.se,
    dropEdge: excess.se === null ? null : excess.m + dL * excess.se,
    sentence: sentenceFor(L, excess, m1),
    expectedG: 168 + 12 * (L - 1),
    beside: { tomExcess: excessStat(tom), toms7Excess: excessStat(toms7), placeboExcess: excessStat(placebo) },
    counts: [...tomsRuns, ...besideRuns].map((r, i) => ({ index: series[i].name, ...r.counts, holeDays: r.holeDays.map(dateOf) })),
    noNull: noNull(toms),
    rows: { TOMS: toms.map(rowOf), TOM: tom.map(rowOf), TOMS7: toms7.map(rowOf), PLACEBO: placebo.map(rowOf) },
  };
}

function reportText(mine, cmp, meta) {
  const e = mine.excess;
  const num = (x) => (x === null ? "-" : x.toFixed(4));
  const status = cmp.agree ? "AGREE" : cmp.agreeJudged ? "AGREE on the judged lines, DIFFERENT beside" : "DISAGREE";
  return (
    [
      `# TOMH-CHECK, look ${meta.look}`,
      "",
      `**${status}** with the engine's look (${meta.engineFolder}).`,
      "",
      `Checker's verdict: **${mine.verdict}**. m ${num(e.m)}, SE ${num(e.se)}, n ${e.n}, G ${e.G} (expected ${mine.expectedG}).`,
      `Bars k ${mine.bars.k}, d ${mine.bars.d}, B ${mine.bars.B}; m - k x SE ${num(mine.keepEdge)}, m + d x SE ${num(mine.dropEdge)}.`,
      `m at 1 bp ${num(mine.m1.m)} (SE ${num(mine.m1.se)}), at 5 bps ${num(mine.m5.m)} (SE ${num(mine.m5.se)}). Fixed sentence: ${mine.sentence ?? "none"}.`,
      `Beside, the checker's own: TOM's excess ${num(mine.beside.tomExcess.m)} (SE ${num(mine.beside.tomExcess.se)}, n ${mine.beside.tomExcess.n}); TOMS of the 7 ${num(mine.beside.toms7Excess.m)} (n ${mine.beside.toms7Excess.n}); placebo ${num(mine.beside.placeboExcess.m)} (n ${mine.beside.placeboExcess.n}).`,
      "",
      "| Item | Result | Detail |",
      "|---|---|---|",
      ...cmp.items.map((i) => `| ${i.name} | ${i.ok ? "equal" : "DIFFERENT"} | ${i.detail} |`),
      "",
      ...cmp.notes,
      `Trades with no kept candidate: ${JSON.stringify(mine.noNull)}.`,
    ].join("\n") + "\n"
  );
}

const xzVersionText = () => execFileSync(XZ, ["--version"], { encoding: "utf8" }).trim();

// R13, the checker's look. The gate, then the engine's runs.log lines, and only then any data file: the year gate is set
// after both pass. deps lets a test pass stand-ins for the gate, the engine's files and the data reader.
function runLook(L, deps = {}) {
  if (!Number.isInteger(L) || L < 1 || L > 6) throw new Error("usage: --look L, with L from 1 to 6");
  const { head } = (deps.gate ?? checkFreeze)(L);
  const engine = (deps.engine ?? findEngineRun)(L, head);
  const Y = 2024 + L;
  const endMonth = 12 * (Y + 1);
  const manifest = deps.manifest ?? parseManifest(fs.readFileSync(MANIFEST_FILE, "utf8"));
  const { series, opened } = (deps.read ?? buildSeries)(TWELVE, { instruments: TWELVE, Y, manifest, dayDir: DAY_DIR });
  const mine = { ...computeLook(series, L, endMonth), files: opened };
  let cmp;
  try {
    cmp = compareLook(mine, engine);
  } catch (e) {
    cmp = { agree: false, agreeJudged: false, items: [{ name: "comparison", ok: false, detail: e.message, judged: true }], notes: [] };
  }
  if (mine.excess.G !== mine.expectedG) cmp.notes.push(`G found ${mine.excess.G}, expected ${mine.expectedG}`);
  const meta = { look: L, instant: new Date().toISOString(), commit: head, node: process.version, xz: deps.xzVersion ?? xzVersionText(), Y, engineFolder: engine.folder };
  const { rows, ...summary } = mine;
  const tradesText = JSON.stringify(rows);
  fs.writeFileSync(path.join(engine.folder, "check-trades.json"), tradesText);
  fs.writeFileSync(path.join(engine.folder, "check-report.md"), reportText(mine, cmp, meta));
  fs.writeFileSync(path.join(engine.folder, "check-run.json"), JSON.stringify({ tool: "TOMH-CHECK", ...meta, ...summary, comparison: cmp, checkTradesSha256: sha256(Buffer.from(tradesText)) }, null, 1));
  console.log(`look ${L}: checker's verdict ${mine.verdict}, n ${mine.excess.n}, G ${mine.excess.G} (expected ${mine.expectedG}); ${cmp.agree ? "AGREE" : cmp.agreeJudged ? "AGREE on the judged lines, DIFFERENT beside" : "DISAGREE"}`);
  for (const i of cmp.items) console.log(`${i.ok ? "OK  " : "FAIL"} ${i.name}: ${i.detail}`);
  cmp.notes.forEach((n) => console.log(`NOTE ${n}`));
  return cmp;
}

// ---------------------------------------------------------------------------------------------------------------------
// The run's guard and the command line
// ---------------------------------------------------------------------------------------------------------------------

// R13: a heap limit of 4 GB or more, low priority, and not in 02:30-06:00Z or 10:25-11:15Z.
function refusedWindow(now) {
  const min = now.getUTCHours() * 60 + now.getUTCMinutes();
  return (min >= 150 && min < 360) || (min >= 625 && min < 675);
}
function guardRun(now = new Date()) {
  if (v8.getHeapStatistics().heap_size_limit < 4096 * 1024 * 1024) throw new Error("refused: heap limit below 4 GB (run with --max-old-space-size=4096)");
  if (refusedWindow(now)) throw new Error("refused: not in 02:30-06:00Z or 10:25-11:15Z");
  os.setPriority(0, os.constants.priority.PRIORITY_LOW);
}

function writeOutputs(dir, parts) {
  fs.mkdirSync(dir, { recursive: true });
  const hashes = {};
  for (const [name, obj] of Object.entries(parts)) {
    const text = JSON.stringify(obj);
    fs.writeFileSync(path.join(dir, name), text);
    hashes[name] = sha256(Buffer.from(text));
  }
  return hashes;
}

const USAGE = "usage: check.cjs --check2 | --placebo | --sunday [--against ENGINE_FOLDER] [--out DIR] | --look L";

function headCommit() {
  return execFileSync("git", ["rev-parse", "HEAD"], { cwd: REPO, encoding: "utf8" }).trim();
}

function main(argv) {
  const mode = argv[0];
  const opt = (name) => {
    if (!argv.includes(name)) return null;
    const value = argv[argv.indexOf(name) + 1];
    if (value === undefined || value.startsWith("--")) throw new Error(USAGE);
    return value;
  };
  if (mode === "--look") {
    guardRun();
    process.exitCode = runLook(Number(argv[1])).agree ? 0 : 1;
    return;
  }
  const runners = { "--check2": runCheck2, "--placebo": runPlacebo, "--sunday": runSunday };
  if (!runners[mode]) throw new Error(USAGE);
  guardRun();
  const { out, rows, stats, checks } = runners[mode]();
  if (opt("--against") !== null) {
    for (const i of compareExplore(mode, rows, stats, opt("--against"), out.files)) checks.push({ name: `against the engine: ${i.name}`, ok: i.ok, detail: i.detail });
  }
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const dir = opt("--out") ?? path.join(OUT_ROOT, "checker", `${mode.slice(2)}-${stamp}`);
  const meta = { tool: "TOMH-CHECK", mode, commit: headCommit(), node: process.version, xz: xzVersionText(), instant: new Date().toISOString() };
  const hashes = writeOutputs(dir, { "check-trades.json": rows, "check-run.json": { ...meta, ...out, checks } });
  console.log(`output ${dir}; check-trades.json sha256 ${hashes["check-trades.json"]}`);
  for (const c of checks) console.log(`${c.ok ? "OK  " : "FAIL"} ${c.name}${c.detail ? `: ${c.detail}` : ""}`);
  process.exitCode = checks.every((c) => c.ok) ? 0 : 1;
}

module.exports = {
  INSTRUMENTS, JUDGED, BESIDE, SUNDAY, TWELVE, FILE_RE, K_BARS, D_BARS, B_LEVEL, SAMPLE_START, EXPLORE_END_MONTH, ENGINE_KEYS,
  parseManifest, planFiles, decodeRecords, openDataFile, readInstruments, buildSeries,
  dayNumber, dateOf, monthOf, weekdayOf, foldRows, cleanBars, makeSeries, shiftDays, hole, atrBefore, tomTrade, runTom,
  windowFlags, touchesWindow, nullFor, lineFor, poolTrades, clusterStat, excessStat, valueStat, noNull, verdictOf, clears, sentenceFor,
  placeboFor, rowOf, computeLook, compareRows, compareStat, compareLook, compareExplore, checkFreeze, findEngineRun, runLook,
  reportText, refusedWindow, sha256, exploreCtx, EXPLORE_Y,
};

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (e) {
    console.error(String(e && e.message ? e.message : e));
    process.exitCode = 2;
  }
}
