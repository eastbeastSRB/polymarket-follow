// TOM-H's tests (node:test; rules.md R12), on made-up data only: no test opens a Dukascopy file.
//   node --test apps/poller/tomh/tests.mjs
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";
import { foldRows } from "./SCREEN-5/bars.mjs";
import * as lib from "./SCREEN-5/lib.mjs";
import { DAY_MS, DIR, XZ, byName, fileName, gate, manifestOf, readInstrument, recordsOf, sha256 } from "./read.mjs";
import {
  BESIDE, B_DROP, D_BARS, JUDGED, K_BARS, LIBLZMA, SEALED_FROM, SENTENCES, TWELVE, analyse, check1Of, check1Report, cleanNull, dayOf, excessOf,
  finotiveOf, freezeProblems, frozenListProblems, gateYear, iso, loadSeries, lookOfTags, lookProblems, modeOf, monthOf, p3Of,
  lookReport, placeboOf, rowDiffs, sentenceOf, statOf, stopsOf, swapOf, timeProblems, tomTrades, tradesTextOf, verdictOf, windowMarks,
  xzVersionProblems,
} from "./tomh.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "tomh-tests-"));
after(() => fs.rmSync(ROOT, { recursive: true, force: true }));
const tmp = () => fs.mkdtempSync(path.join(ROOT, "t-"));
const wd = (d) => (d + 4) % 7;

// ---- made-up bars and files ----

/** Bars on every day from `from` to `to` (or weekdays only), each [o, h, l, c] from fn(day, j). */
function barsOf(from, to, fn, weekdaysOnly = false) {
  const B = { day: [], o: [], h: [], l: [], c: [] };
  for (let d = dayOf(from); d <= dayOf(to); d++) {
    if (weekdaysOnly && (wd(d) === 0 || wd(d) === 6)) continue;
    const [o, h, l, c] = fn(d, B.day.length);
    B.day.push(d); B.o.push(o); B.h.push(h); B.l.push(l); B.c.push(c);
  }
  return B;
}
/** A made-up year file: one record a day, [o, h, l, c] from fn(day), LZMA-encoded by the same xz. */
function yearFile(y, fn, days = null) {
  const d0 = Date.UTC(y, 0, 1) / DAY_MS;
  const n = days ?? Date.UTC(y + 1, 0, 1) / DAY_MS - d0;
  const b = Buffer.alloc(24 * n);
  for (let j = 0; j < n; j++) {
    const [o, h, l, c] = fn(d0 + j);
    b.writeInt32BE(j * 86400, 24 * j); b.writeInt32BE(o, 24 * j + 4); b.writeInt32BE(c, 24 * j + 8); b.writeInt32BE(l, 24 * j + 12); b.writeInt32BE(h, 24 * j + 16); b.writeFloatBE(0, 24 * j + 20);
  }
  return execFileSync(XZ, ["--format=lzma", "-c"], { input: b });
}
/** Files of `id` for years a … b in a new folder, and their manifest. */
function filesOf(id, a, b, fn) {
  const dir = tmp();
  const manifest = new Map();
  for (let y = a; y <= b; y++) {
    const raw = yearFile(y, fn);
    fs.writeFileSync(path.join(dir, fileName(id, y)), raw);
    manifest.set(fileName(id, y), { bytes: raw.length, sha256: sha256(raw) });
  }
  return { dir, manifest };
}
/** A row: weekends flat but Sundays (an evening session), weekdays a small range around 1000 + (d mod 50). */
const rowFn = (d) => { const p = 1000 + (d % 50); return wd(d) === 6 ? [p, p, p, p] : [p, p + 4, p - 4, p + 1]; };

// ---- R1: the reader ----

test("R1: the manifest's form", () => {
  const dir = tmp();
  const write = (t) => { const p = path.join(dir, "m.tsv"); fs.writeFileSync(p, t); return p; };
  const ok = `file\tbytes\tsha256\n${fileName("XAUUSD", 2000)}\t10\t${"a".repeat(64)}\r\n\n`;
  assert.deepEqual([...manifestOf(write(ok))], [[fileName("XAUUSD", 2000), { bytes: 10, sha256: "a".repeat(64) }]]);
  assert.throws(() => manifestOf(write(ok.replace("file\t", "name\t"))), /unexpected header/);
  assert.throws(() => manifestOf(write(`${ok}${fileName("XAUUSD", 2000)}\t10\t${"a".repeat(64)}\n`)), /a bad line/);
  assert.throws(() => manifestOf(write(ok.replace("XAUUSD", "XAGUSD"))), /a bad line/);
  assert.throws(() => manifestOf(write(ok.replace("\t10\t", "\t1x\t"))), /a bad line/);
  assert.throws(() => manifestOf(write(ok.replace("a".repeat(64), "A".repeat(64)))), /a bad line/);
  assert.equal(manifestOf().size, 309);
});

test("R1: the gate refuses a later year, another id, another folder or an unlisted file", () => {
  const ids = new Set(["XAUUSD"]);
  const m = new Map([[fileName("XAUUSD", 2011), {}], [fileName("XAUUSD", 2012), {}], [fileName("EURUSD", 2011), {}]]);
  assert.equal(gate(`${DIR}/${fileName("XAUUSD", 2011)}`, 2011, ids, m), `${DIR}/${fileName("XAUUSD", 2011)}`);
  assert.throws(() => gate(`${DIR}/${fileName("XAUUSD", 2012)}`, 2011, ids, m), /gate: refused/);
  assert.doesNotThrow(() => gate(`${DIR}/${fileName("XAUUSD", 2012)}`, 2012, ids, m));
  assert.throws(() => gate(`${DIR}/${fileName("EURUSD", 2011)}`, 2011, ids, m), /gate: refused/);
  assert.throws(() => gate(`${DIR}/${fileName("XAUUSD", 2010)}`, 2011, ids, m), /gate: refused/);
  assert.throws(() => gate(`C:/elsewhere/${fileName("XAUUSD", 2011)}`, 2011, ids, m), /gate: refused/);
  assert.throws(() => gate(`${DIR}/XAUUSD-2011-BID_candles_hour_1.bi5`, 2011, ids, m), /gate: refused/);
});

test("R1: records: whole, at 00:00Z, in the year, consecutive; a year after 2025 whole", () => {
  const rec = (days) => { const b = Buffer.alloc(24 * days.length); days.forEach((s, j) => { b.writeInt32BE(s, 24 * j); b.writeInt32BE(7, 24 * j + 4); }); return b; };
  const r = recordsOf(rec([0, 86400, 172800]), 2011, "x");
  assert.deepEqual(r.day, [dayOf("2011-01-01"), dayOf("2011-01-02"), dayOf("2011-01-03")]);
  assert.deepEqual(r.o, [7, 7, 7]);
  assert.throws(() => recordsOf(Buffer.alloc(0), 2011, "x"), /not whole/);
  assert.throws(() => recordsOf(Buffer.alloc(25), 2011, "x"), /not whole/);
  assert.throws(() => recordsOf(rec([0, 86401]), 2011, "x"), /record 1: a stamp/);
  assert.throws(() => recordsOf(rec([-86400]), 2011, "x"), /record 0: a stamp/);
  assert.throws(() => recordsOf(rec([365 * 86400]), 2011, "x"), /record 0: a stamp/);
  assert.throws(() => recordsOf(rec([0, 172800]), 2011, "x"), /record 1: days not consecutive/);
  assert.doesNotThrow(() => recordsOf(rec([0, 86400]), 2025, "x"));
  assert.throws(() => recordsOf(rec([0, 86400]), 2026, "x"), /not the whole year/);
  assert.equal(recordsOf(rec(Array.from({ length: 365 }, (_, j) => j * 86400)), 2026, "x").day.length, 365);
});

test("R1: a file is held to its manifest line and follows the year before", () => {
  const inst = { id: "XAUUSD", first: 2010 };
  const ids = new Set(["XAUUSD"]);
  const { dir, manifest } = filesOf("XAUUSD", 2010, 2011, rowFn);
  const r = readInstrument(inst, 2011, ids, manifest, dir);
  assert.equal(r.rows.day.length, 730);
  assert.deepEqual(r.files.map((x) => x.file), [fileName("XAUUSD", 2010), fileName("XAUUSD", 2011)]);
  assert.equal(r.files[1].sha256, manifest.get(fileName("XAUUSD", 2011)).sha256);
  assert.equal(readInstrument(inst, 2010, ids, manifest, dir).rows.day.length, 365);
  const bad = new Map(manifest);
  bad.set(fileName("XAUUSD", 2011), { ...manifest.get(fileName("XAUUSD", 2011)), sha256: "0".repeat(64) });
  assert.throws(() => readInstrument(inst, 2011, ids, bad, dir), /XAUUSD-2011.*differ from the manifest/);
  const short = new Map(manifest);
  short.set(fileName("XAUUSD", 2011), { ...manifest.get(fileName("XAUUSD", 2011)), bytes: 1 });
  assert.throws(() => readInstrument(inst, 2011, ids, short, dir), /differ from the manifest/);
  const raw = yearFile(2011, rowFn, 300);
  fs.writeFileSync(path.join(dir, fileName("XAUUSD", 2011)), raw);
  manifest.set(fileName("XAUUSD", 2011), { bytes: raw.length, sha256: sha256(raw) });
  fs.writeFileSync(path.join(dir, fileName("XAUUSD", 2012)), yearFile(2012, rowFn));
  const r2 = yearFile(2012, rowFn);
  manifest.set(fileName("XAUUSD", 2012), { bytes: r2.length, sha256: sha256(r2) });
  assert.throws(() => readInstrument(inst, 2012, ids, manifest, dir), /XAUUSD-2012.*does not follow the year before/);
});

test("R2: the fold: a Sunday row joins Monday's, or is re-dated to a flat Monday; flat rows and a last Sunday go", () => {
  const R = { day: [], o: [], h: [], l: [], c: [] };
  const rows = [
    ["2011-12-03", 5, 5, 5, 5], ["2011-12-04", 10, 14, 9, 12], ["2011-12-05", 12, 13, 8, 11], ["2011-12-06", 11, 12, 10, 11],
    ["2011-12-07", 6, 6, 6, 6], ["2011-12-08", 6, 6, 6, 6], ["2011-12-09", 6, 6, 6, 6], ["2011-12-10", 3, 4, 2, 3],
    ["2011-12-11", 20, 22, 19, 21], ["2011-12-12", 7, 7, 7, 7], ["2011-12-13", 21, 23, 20, 22], ["2011-12-14", 6, 6, 6, 6],
    ["2011-12-15", 6, 6, 6, 6], ["2011-12-16", 6, 6, 6, 6], ["2011-12-17", 6, 6, 6, 6], ["2011-12-18", 30, 31, 29, 30],
  ];
  for (const [s, o, h, l, c] of rows) { R.day.push(dayOf(s)); R.o.push(o); R.h.push(h); R.l.push(l); R.c.push(c); }
  const { B, n } = foldRows(R);
  const bars = B.day.map((d, k) => [iso(d), B.o[k], B.h[k], B.l[k], B.c[k]]);
  assert.deepEqual(bars, [["2011-12-05", 10, 14, 8, 11], ["2011-12-06", 11, 12, 10, 11], ["2011-12-10", 3, 4, 2, 3], ["2011-12-12", 20, 22, 19, 21], ["2011-12-13", 21, 23, 20, 22]]);
  assert.deepEqual(n, { flat: 9, sunday: 3, sundayAlone: 1, sundayAtEnd: 1, saturday: 1 });
  const gap = { day: [dayOf("2011-12-04"), dayOf("2011-12-06")], o: [1, 1], h: [2, 2], l: [0, 0], c: [1, 1] };
  assert.throws(() => foldRows(gap), /not consecutive after a Sunday/);
});

test("R1, R2: loadSeries reads, folds Sunday rows and cleans", () => {
  const { dir, manifest } = filesOf("XAUUSD", 1999, 2011, rowFn);
  const { series, opened } = loadSeries(["XAUUSD"], 2011, manifest, dir);
  const s = series.XAUUSD;
  assert.equal(opened.length, 13);
  assert.equal(s.rows.day.length, 4748);
  assert.ok(s.B.day.every((d) => wd(d) >= 1 && wd(d) <= 5));
  const count = (w) => { let n = 0; for (let d = dayOf("1999-01-01"); d <= dayOf("2011-12-31"); d++) if (wd(d) === w) n++; return n; };
  assert.equal(s.fold.sunday, count(0));
  assert.equal(s.fold.flat, count(6));
  assert.equal(s.B.day.length, s.rows.day.length - count(0) - count(6));
  const k = s.B.day.indexOf(dayOf("2011-12-05"));
  assert.equal(s.B.o[k], rowFn(dayOf("2011-12-04"))[0]);
  assert.equal(s.B.c[k], rowFn(dayOf("2011-12-05"))[3]);
  assert.equal(s.B.h[k], Math.max(rowFn(dayOf("2011-12-04"))[1], rowFn(dayOf("2011-12-05"))[1]));
  assert.throws(() => loadSeries(["XAUUSD"], 2012, manifest, dir), /gate: refused XAUUSD-2012/);
});

// ---- R4: the windows and the clean null ----

test("R4: the windows mark a month's last bar and the next 3, and the series' last bar", () => {
  const B = barsOf("2011-01-28", "2011-02-08", () => [1, 1, 1, 1]);
  assert.deepEqual([...windowMarks(B)], [0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 1]);
  assert.deepEqual([...windowMarks(B, 2)], [0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 1]);
});

/** A ramp: o = 1000 + 10 j, c = o + 5, h = c + 1, l = o − 1 on every day, `gone` days left out. */
const ramp = (from, to, gone = []) => {
  const B = barsOf(from, to, (_, j) => [1000 + 10 * j, 1006 + 10 * j, 999 + 10 * j, 1005 + 10 * j]);
  const keep = B.day.map((d) => !gone.includes(iso(d)));
  for (const k of Object.keys(B)) B[k] = B[k].filter((_, j) => keep[j]);
  return B;
};
/** A 4-bar hold from bar k at risk ρ·o(k), net of 5 bps, computed here as the rules spell it. */
const hold = (B, k, rho) => { const R = rho * B.o[k]; return (B.c[k + 3] - B.o[k]) / R - 5 * (B.o[k] / R / 1e4); };

test("R4: candidates t0 + 1 … t0 + 30 with a bar, bar k + 3 and no hole; window ones left out", () => {
  const B = ramp("2011-03-01", "2011-05-31");
  const t0 = dayOf("2011-03-20");
  const r = cleanNull(B, t0, 0.01, false, [windowMarks(B)]);
  const want = [...Array.from({ length: 7 }, (_, j) => `2011-03-${21 + j}`), ...Array.from({ length: 16 }, (_, j) => `2011-04-${String(4 + j).padStart(2, "0")}`)];
  assert.deepEqual(r.keptDays.map(iso), want);
  assert.equal(r.all, 30);
  assert.equal(r.kept, 23);
  const ks = r.keptDays.map((d) => B.day.indexOf(d));
  assert.ok(Math.abs(r.nullValue - lib.mean(ks.map((k) => hold(B, k, 0.01)))) < 1e-12);
  assert.equal(cleanNull(B, t0, 0.01, false, []).kept, 30);
  const H = ramp("2011-03-01", "2011-05-31", ["2011-04-08", "2011-04-09", "2011-04-10", "2011-04-11", "2011-04-12", "2011-04-13", "2011-04-14", "2011-04-15"]);
  const h = cleanNull(H, t0, 0.01, false, [windowMarks(H)]);
  assert.equal(h.all, 18);
  assert.deepEqual(h.keptDays.map(iso), [...want.slice(0, 7), "2011-04-04", "2011-04-17", "2011-04-18", "2011-04-19"]);
  const E = ramp("2011-03-01", "2011-04-05");
  assert.deepEqual(cleanNull(E, t0, 0.01, false, []).keptDays.map(iso).slice(-1), ["2011-04-02"]);
  assert.equal(cleanNull(B, dayOf("2011-05-28"), 0.01, false, []).kept, 0);
  assert.equal(cleanNull(B, dayOf("2011-05-28"), 0.01, false, []).nullValue, null);
});

test("R4: the hole rule: a gap of 7 days passes, 8 does not", () => {
  const t0 = dayOf("2011-03-09");
  const days = (a, b) => Array.from({ length: b - a + 1 }, (_, j) => `2011-03-${String(a + j).padStart(2, "0")}`);
  const seven = ramp("2011-03-01", "2011-04-30", days(15, 20));
  const eight = ramp("2011-03-01", "2011-04-30", days(15, 21));
  assert.ok(cleanNull(seven, t0, 0.01, false, []).keptDays.map(iso).includes("2011-03-12"));
  assert.ok(!cleanNull(eight, t0, 0.01, false, []).keptDays.map(iso).includes("2011-03-12"));
  assert.ok(cleanNull(eight, t0, 0.01, false, []).keptDays.map(iso).includes("2011-03-11"));
});

test("R4: a candidate carries its line's stop", () => {
  const B = ramp("2011-03-01", "2011-04-30");
  const k = B.day.indexOf(dayOf("2011-03-10"));
  B.l[k + 1] = B.o[k] - 50;
  const t0 = dayOf("2011-03-09");
  const free = cleanNull(B, t0, 0.003, false, []);
  const stop = cleanNull(B, t0, 0.003, true, []);
  const stopped = (j) => { const R = 0.003 * B.o[j]; return (B.o[j] - R - B.o[j]) / R - 5 * (B.o[j] / R / 1e4); };
  assert.equal(stop.stops, 2);
  assert.equal(stop.gaps, 0);
  assert.equal(free.stops, 0);
  assert.equal(stop.kept, free.kept);
  const moved = stopped(k) - hold(B, k, 0.003) + stopped(k + 1) - hold(B, k + 1, 0.003);
  assert.ok(Math.abs(stop.nullValue * stop.kept - free.nullValue * free.kept - moved) < 1e-9);
  const G = ramp("2011-03-01", "2011-04-30");
  G.o[k + 1] = G.o[k] - 40;
  G.l[k + 1] = G.o[k] - 50;
  assert.equal(cleanNull(G, t0, 0.003, true, []).gaps, 1);
});

// ---- R3, R4: the lines ----

/** Weekday bars from 2011-09-05 (September early) with h − l = 2 and o = c = 100, a gap down on 2011-12-01. */
const flat = (from = "2011-09-05", to = "2012-01-31") => barsOf(from, to, (d) => (iso(d) === "2011-12-01" ? [90, 91, 89, 90] : [100, 101, 99, 100]), true);

test("R3: TOMS's stop at entry − 2·ATR, a gap filled at the open; TOM to the 3rd bar; R4's order", () => {
  const series = { UK100: { B: flat() }, US500: { B: flat() } };
  const S = tomTrades(series, ["UK100", "US500"], true, 2012 * 12);
  const T = tomTrades(series, ["UK100", "US500"], false, 2012 * 12);
  assert.deepEqual(S.trades.map((t) => `${t.inst} ${iso(t.t0)}`), ["US500 2011-10-31", "UK100 2011-10-31", "US500 2011-11-30", "UK100 2011-11-30"]);
  const s = S.trades[2];
  assert.equal(s.risk, 4);
  assert.equal(s.kind, "stop");
  assert.equal(s.gap, true);
  assert.equal(s.price, 90);
  assert.equal(iso(s.exitDay), "2011-12-01");
  assert.equal(iso(s.keDay), "2011-12-05");
  assert.equal(s.gross, -2.5);
  assert.equal(s.net5, -2.5 - 5 * (100 / 4 / 1e4));
  assert.equal(s.net1, -2.5 - 100 / 4 / 1e4);
  assert.equal(T.trades[2].kind, "time");
  assert.equal(T.trades[2].price, 100);
  assert.equal(iso(T.trades[2].exitDay), "2011-12-05");
  assert.equal(S.counts.US500.pastEnd, 2);
  assert.ok(S.trades.every((t) => t.nullValue !== null && t.kept > 0));
});

// ---- R4, R5, R7: the statistic, the verdict, page 1's sentence ----

test("R4: m and the month-clustered SE", () => {
  const trs = [["2012-01-03", 1], ["2012-01-20", 2], ["2012-02-01", 3], ["2012-03-01", 6]].map(([d, x]) => ({ t0: dayOf(d), net5: x, nullValue: 0 }));
  const s = excessOf(trs);
  assert.equal(s.n, 4);
  assert.equal(s.m, 3);
  assert.equal(s.G, 3);
  assert.equal(s.se, Math.sqrt((3 / 2) * 18) / 4);
  assert.equal(s.lo, 3 - 1.96 * s.se);
  const one = excessOf([...trs, { t0: dayOf("2012-04-01"), net5: 100, nullValue: null }]);
  assert.equal(one.n, 4);
  assert.equal(one.m, 3);
  assert.equal(excessOf(trs.slice(0, 2)).se, null);
});

test("R5: the bars at each look, KEEP over DROP, WAIT and TOO FEW TO TELL", () => {
  assert.deepEqual(K_BARS, [2.79, 2.99, 3.03, 3.05, 3.05, 3.05]);
  assert.deepEqual(D_BARS, [2.69, 2.89, 2.93, 2.95, 2.95, 2.95]);
  assert.equal(B_DROP, 0.15);
  const none = (L) => (L === 6 ? "TOO FEW TO TELL" : "WAIT");
  for (let L = 1; L <= 6; L++) {
    const k = K_BARS[L - 1];
    const d = D_BARS[L - 1];
    assert.equal(verdictOf(L, { m: 1, se: 1 / k - 1e-6 }), "KEEP");
    assert.equal(verdictOf(L, { m: 1, se: 1 / k + 1e-6 }), none(L));
    assert.equal(verdictOf(L, { m: 0.15 - d * 0.05 - 1e-6, se: 0.05 }), "DROP");
    assert.equal(verdictOf(L, { m: 0.15 - d * 0.05 + 1e-6, se: 0.05 }), none(L));
    assert.equal(verdictOf(L, { m: 0.05, se: 0.01 }), "KEEP");
    assert.equal(verdictOf(L, { m: 0.05, se: null }), none(L));
  }
});

test("R7: the fixed sentence", () => {
  const yes = { m: 1, se: 0.1 };
  const no = { m: 0.1, se: 0.1 };
  assert.equal(sentenceOf(1, no, yes), SENTENCES.paid);
  assert.equal(sentenceOf(1, yes, no), SENTENCES.beat);
  assert.equal(sentenceOf(1, yes, yes), null);
  assert.equal(sentenceOf(1, no, no), null);
  assert.equal(sentenceOf(1, { m: 0.278, se: 0.1 }, no), null);
  assert.equal(sentenceOf(1, { m: 0.28, se: 0.1 }, yes), null);
  assert.equal(sentenceOf(4, { m: 0.3, se: 0.1 }, no), null);
  assert.equal(sentenceOf(1, { m: 0.3, se: 0.1 }, no), SENTENCES.beat);
});

// ---- beside: P3, the placebo, the stops, swap and Finotive ----

test("R9: Friday entries against the rest", () => {
  const t = (d, x) => ({ t0: dayOf(d), net5: x, nullValue: 0 });
  const trs = [t("2012-01-06", 1), t("2012-02-03", 3), t("2012-03-02", 5), t("2012-01-05", 2), t("2012-02-07", 4), t("2012-03-07", 9), { ...t("2012-04-06", 50), nullValue: null }];
  const p = p3Of(trs);
  assert.equal(p.friday.n, 3);
  assert.equal(p.friday.m, 3);
  assert.equal(p.other.m, 5);
  assert.equal(p.difference.m, -2);
  assert.equal(p.difference.se, Math.sqrt(p.friday.se ** 2 + p.other.se ** 2));
});

test("R10: made-up turns 10 days late, real windows skipped, both windows out of the null", () => {
  const B = barsOf("2011-01-01", "2011-12-31", (_, j) => [1000 + (j % 7), 1010 + (j % 7), 990 + (j % 7), 1002 + (j % 7)]);
  const P = placeboOf({ US500: { B } }, ["US500"], 2012 * 12);
  assert.ok(P.trades.length >= 9);
  for (const t of P.trades) {
    assert.equal(t.madeUp, t.t0 - 10);
    assert.equal(iso(t.t0).slice(8), "10");
    assert.equal(monthOf(t.madeUp), monthOf(t.t0) - 1);
  }
  const real = windowMarks(B);
  const fake = windowMarks(B, 10);
  for (const t of P.trades) for (const d of t.keptDays) { const k = B.day.indexOf(d); for (let j = k; j <= k + 3; j++) assert.ok(!real[j] && !fake[j]); }
  const Bw = barsOf("2011-01-01", "2011-12-31", (_, j) => [1000 + (j % 5), 1010, 990, 1002 + (j % 3)]);
  const august = ["01", "02", "03", "10", "17", "24", "31"].map((x) => `2011-08-${x}`);
  const gone = Bw.day.map((d) => (iso(d) >= "2011-06-01" && iso(d) <= "2011-06-07") || (iso(d).startsWith("2011-08") && !august.includes(iso(d))));
  for (const k of Object.keys(Bw)) Bw[k] = Bw[k].filter((_, j) => !gone[j]);
  const Q = placeboOf({ US500: { B: Bw } }, ["US500"], 2012 * 12);
  assert.deepEqual(Q.skipped.map((t) => iso(t.t0)), ["2011-06-10", "2011-08-10"]);
  assert.ok(!Q.trades.some((t) => iso(t.t0) === "2011-06-10"));
  assert.ok(Q.trades.some((t) => iso(t.t0) === "2011-07-10"));
  const s = excessOf(P.trades, (t) => monthOf(t.madeUp));
  assert.equal(s.G, P.trades.length);
});

/** Two hand-made trades on 6 daily bars (R11's arithmetic is checked against hand values). */
function twoTrades() {
  const B = { day: [], o: [100, 100, 100, 100, 100, 100], h: [101, 101, 101, 101, 101, 101], l: [95, 90, 99, 81, 99, 99], c: [100, 98, 100, 97, 100, 100] };
  for (let j = 0; j < 6; j++) B.day.push(dayOf("2012-01-02") + j);
  const d = B.day;
  const A = { inst: "US500", t0: d[0], k0: 0, k: 3, exitDay: d[3], entry: 100, risk: 10, kind: "time", price: 97, gap: false, cost1: 0.001, net5: -0.305, net1: -0.301, kept: 10, stops: 2, gaps: 1 };
  const S = { inst: "US100", t0: d[1], k0: 1, k: 1, exitDay: d[1], entry: 100, risk: 8, kind: "stop", price: 92, gap: false, cost1: 0.00125, net5: -1.00625, net1: -1.00125, kept: 5, stops: 1, gaps: 0 };
  return { series: { US500: { B }, US100: { B } }, trs: [A, S], d };
}

test("R11: the worst day with a stop at its fill, the floating loss, the drawdown, inactivity", () => {
  const { series, trs, d } = twoTrades();
  const f = finotiveOf(series, trs, 2012);
  assert.equal(f.worstDayR, -2);
  assert.equal(f.worstDayDate, iso(d[1]));
  assert.equal(f.breaksAbove, 2.25);
  assert.ok(Math.abs(f.drawdown - 1.31125) < 1e-12);
  assert.ok(Math.abs(f.r9.risk - 9 / 1.31125) < 1e-9);
  assert.ok(Math.abs(f.r18.risk - 9 / 2.6225) < 1e-9);
  assert.ok(Math.abs(f.r9.worstFloat - 1.9 * f.r9.risk) < 1e-9);
  assert.equal(f.r9.strikes, 2);
  assert.equal(f.perMonth, 2);
  assert.ok(Math.abs(f.r9.returnAMonth - ((-0.305 - 1.00625) / 2) * 2 * f.r9.risk) < 1e-12);
  assert.ok(Math.abs(f.r9.notional5 - (5 * f.r9.risk) / ((0.1 + 0.08) / 2)) < 1e-9);
  assert.deepEqual(f.inactivity, { longestStretch: 2, longestFrom: iso(d[1]), openingsApart30: 0, openings: 1 });
});

test("R11: the swap line; R8: the stops", () => {
  const { trs } = twoTrades();
  const sw = swapOf(trs);
  assert.deepEqual(sw.map((x) => x.rate), [0.025, 0.05, 0.08]);
  assert.ok(Math.abs(sw[1].meanCharge - (0.05 * 3) / 365 * 10 / 2) < 1e-15);
  assert.ok(Math.abs(sw[1].after.m - (-0.301 - (0.05 * 3) / 365 * 10 - 1.00125) / 2) < 1e-15);
  assert.deepEqual(stopsOf(trs), { trades: 2, stopped: 1, gapped: 0, shareStopped: 0.5, shareGapped: 0, candidates: 15, candidatesStopped: 3, candidatesGapped: 1, candShareStopped: 0.2, candShareGapped: 1 / 15 });
});

// ---- a look on made-up bars ----

/** The 12 on weekday bars 2011-01-03 → 2013-12-31, a seeded walk; US500's 2011-12-30 bar falls through its stop. */
function madeUpTwelve() {
  const series = {};
  TWELVE.forEach((name, i) => {
    const r = lib.rng(100 + i);
    let p = 1000;
    const B = barsOf("2011-01-03", "2013-12-31", () => {
      const o = p * (1 + (r() - 0.5) * 0.004);
      const c = o * (1 + (r() - 0.49) * 0.02);
      p = c;
      return [o, Math.max(o, c) * (1 + r() * 0.005), Math.min(o, c) * (1 - r() * 0.005), c];
    }, true);
    if (name === "US500") { const k = B.day.indexOf(dayOf("2011-12-30")); B.l[k] = B.o[k] * 0.8; }
    series[name] = { B, drops: [] };
  });
  return series;
}

test("R3, R6, R8: a look's sample, lines and rows (made-up bars, Y 2013)", () => {
  const a = analyse(madeUpTwelve(), 1, 2013);
  const T = a.rows.TOMS;
  assert.equal(T.length, 120);
  assert.ok(T.every((t) => t.keDay >= SEALED_FROM && JUDGED.includes(t.inst)));
  assert.equal(iso(Math.min(...T.map((t) => t.t0))), "2011-12-30");
  assert.equal(iso(Math.max(...T.map((t) => t.t0))), "2013-11-29");
  const first = T.find((t) => t.inst === "US500" && iso(t.t0) === "2011-12-30");
  assert.equal(first.kind, "stop");
  assert.equal(iso(first.exitDay), "2011-12-30");
  assert.deepEqual(a.rows.TOM.map((t) => `${t.inst} ${t.t0}`), T.map((t) => `${t.inst} ${t.t0}`));
  assert.ok(a.rows.TOM.every((t) => t.kind === "time"));
  assert.equal(a.rows.TOMS7.length, 168);
  assert.ok(a.rows.TOMS7.every((t) => BESIDE.includes(t.inst) && t.keDay >= SEALED_FROM));
  assert.ok(a.rows.PLACEBO.length > 0 && a.rows.PLACEBO.every((t) => t.madeUp === t.t0 - 10 && t.keDay >= SEALED_FROM && JUDGED.includes(t.inst)));
  assert.deepEqual(a.excess, excessOf(T));
  assert.equal(a.verdict, verdictOf(1, a.excess));
  assert.deepEqual(a.bars, { k: 2.79, d: 2.69, B: 0.15 });
  assert.equal(a.expectedG, 168);
  assert.equal(a.excess.G, 24);
  assert.deepEqual(a.beside.m1, statOf(T, (t) => t.net1));
  assert.equal(a.beside.twelve.n, [...T, ...a.rows.TOMS7].filter((t) => t.nullValue !== null).length);
  assert.deepEqual(Object.keys(a.beside.byYears), ["2012–2019", "2020–2013"]);
  assert.equal(a.beside.byYears["2012–2019"].n, a.excess.n);
  assert.deepEqual(Object.keys(a.beside.formats), ["2012–2013", "2014–2015", "2016–2017", "2018–2013"]);
  assert.equal(a.beside.formats["2012–2013"].n, a.excess.n);
  assert.deepEqual(Object.keys(a.beside.byIndex), JUDGED);
  assert.equal(a.beside.byIndex.US500.n, T.filter((t) => t.inst === "US500" && t.nullValue !== null).length);
  assert.deepEqual(a.beside.tom.excess, excessOf(a.rows.TOM));
  assert.equal(a.beside.placebo.m, excessOf(a.rows.PLACEBO, (t) => monthOf(t.madeUp)).m);
  assert.equal(a.beside.placebo.se, excessOf(a.rows.PLACEBO, (t) => monthOf(t.madeUp)).se);
  const w12 = madeUpTwelve();
  for (const [rows, stop] of [[a.rows.TOMS, true], [a.rows.TOM, false], [a.rows.TOMS7, true]]) {
    for (const t of rows) {
      const B = w12[t.inst].B;
      const want = cleanNull(B, t.t0, t.risk / t.entry, stop, [windowMarks(B)]);
      assert.deepEqual([t.nullValue, t.keptDays], [want.nullValue, want.keptDays]);
    }
  }
  assert.ok(a.rows.TOMS.some((t) => t.stops > 0));
  assert.ok(a.rows.TOM.every((t) => t.stops === 0));
  const text = tradesTextOf(a.rows);
  assert.equal(text, tradesTextOf(analyse(madeUpTwelve(), 1, 2013).rows));
  const j = JSON.parse(text);
  assert.deepEqual(Object.keys(j), ["TOMS", "TOM", "TOMS7", "PLACEBO"]);
  assert.deepEqual(Object.keys(j.TOMS[0]), ["index", "entryDate", "entry", "risk", "kind", "exitDate", "price", "gap", "gross", "net5", "net1", "nullValue", "kept", "all", "keptDays"]);
  assert.equal(j.PLACEBO[0].madeUpEntryDate, iso(a.rows.PLACEBO[0].madeUp));
  assert.equal(j.TOMS[0].keptDays.length, j.TOMS[0].kept);
  const page = lookReport(a, "rehearsal");
  assert.ok(page.startsWith(`# TOM-H — rehearsal\n\n## Page 1: **${a.verdict}**`));
  for (const x of ["TOM without the stop, clean excess", "TOMS m at 1 bp", "TOMS CHINA50 (the 7)", "the 12 pooled", "format period 2016–2017", "P3: Friday − other", "the placebo", "after swap at 8.0%", "Finotive", "Inactivity", "The stops"]) assert.ok(page.includes(x), x);
  assert.ok(!page.includes("NaN") && !page.includes("undefined"));
  assert.doesNotThrow(() => JSON.stringify({ ...a, rows: undefined }));
});

// ---- Check 1 ----

/** The 12's rows 2011-12-01 → 2014-12-31: weekends flat, 25 December flat; bars = the non-flat rows. */
function check1World() {
  const series = {};
  for (const name of TWELVE) {
    const rows = barsOf("2011-12-01", "2014-12-31", (d) => (wd(d) === 0 || wd(d) === 6 || iso(d).endsWith("12-25") ? [100, 100, 100, 100] : [100, 102, 98, 101]));
    if (name === "UK100") rows.o[rows.day.indexOf(dayOf("2012-01-02"))] = 303;
    if (name === "US30") rows.o[rows.day.indexOf(dayOf("2014-01-01"))] = 303;
    const nf = rows.day.map((_, k) => !(rows.o[k] === rows.h[k] && rows.h[k] === rows.l[k] && rows.l[k] === rows.c[k]) && !(name === "US100" && iso(rows.day[k]) >= "2012-03-01" && iso(rows.day[k]) <= "2012-03-05"));
    const B = {};
    for (const k of Object.keys(rows)) B[k] = rows[k].filter((_, j) => nf[j]);
    const drops = [];
    const n = { US500: 6, FRA40: 5, US30: 6 }[name] ?? 0;
    for (let j = 0; j < n; j++) drops.push({ day: dayOf("2012-06-01") + j, why: j % 2 ? "far" : "out", size: 99 });
    drops.push({ day: dayOf("2011-12-15"), why: "out", size: 99 });
    series[name] = { rows, B, drops };
  }
  return series;
}

test("R12: Check 1's lists and its tripwire on the 5 only", () => {
  const w = check1World();
  const c = check1Of(w, 1, 2013);
  assert.deepEqual(c.years, [2012, 2013]);
  assert.equal(c.drops.length, 17);
  assert.deepEqual(c.drops[0], { index: "US500", date: "2012-06-01", why: "out" });
  assert.equal(c.verdict, "TRIPPED");
  assert.deepEqual(c.tripped, ["US500", "UK100"]);
  assert.deepEqual(c.holidays.filter((x) => x.index === "US500").map((x) => x.date), ["2012-01-02", "2012-12-26", "2013-01-01", "2013-01-02", "2013-12-26"]);
  assert.equal(c.holidays.length, 60);
  assert.deepEqual(c.spans, [{ index: "US100", entry: "2012-02-29", ke: "2012-03-08" }]);
  assert.deepEqual(c.firstOpens.filter((x) => x.index === "UK100"), [{ index: "UK100", year: 2012, level: "no" }, { index: "UK100", year: 2013, level: "yes" }]);
  assert.equal(c.firstOpens.length, 10);
  assert.ok(!JSON.stringify(c).includes("size"));
  const page = check1Report(c, 1);
  assert.ok(page.includes("**TRIPPED** on US500, UK100") && page.includes("US100 2012-02-29 → 2012-03-08"));
  assert.ok(page.includes("1 \"no\" (UK100 2012) of 10") && page.includes("US500 2012-06-01 out"));
  const later = check1Of(w, 2, 2014);
  assert.deepEqual(later.years, [2014, 2014]);
  assert.equal(later.drops.length, 0);
  assert.deepEqual(later.firstOpens.filter((x) => x.level === "no"), [{ index: "US30", year: 2014, level: "no" }]);
  assert.equal(later.firstOpens.length, 8);
  assert.equal(later.verdict, "PASSED");
  const five = check1World();
  five.US500.drops.pop();
  five.US500.drops.shift();
  five.UK100.rows.o[five.UK100.rows.day.indexOf(dayOf("2012-01-02"))] = 101;
  assert.equal(check1Of(five, 1, 2013).verdict, "PASSED");
  five.UK100.rows.o[five.UK100.rows.day.indexOf(dayOf("2012-01-02"))] = 49;
  assert.deepEqual(check1Of(five, 1, 2013).tripped, ["UK100"]);
  five.UK100.rows.o[five.UK100.rows.day.indexOf(dayOf("2012-01-02"))] = 51;
  assert.equal(check1Of(five, 1, 2013).verdict, "PASSED");
});

// ---- R13: the freeze, the gate, the runs ----

const XZ_TEXT = "xz (XZ Utils) 5.8.2\nliblzma 5.8.2\n";
test("R13: xz and liblzma 5.8.2", () => {
  assert.deepEqual(xzVersionProblems(XZ_TEXT), []);
  assert.deepEqual(xzVersionProblems(execFileSync(XZ, ["--version"], { encoding: "utf8" })), []);
  assert.equal(xzVersionProblems("xz (XZ Utils) 5.8.1\nliblzma 5.8.2\n").length, 1);
  assert.equal(xzVersionProblems("xz (XZ Utils) 5.8.2\nliblzma 5.8.1\n").length, 1);
});

/** A repository with a frozen folder `tomh`: one file, a complete list, committed and tagged tomh-freeze-1. */
function frozenRepo() {
  const repo = tmp();
  const dir = path.join(repo, "tomh");
  fs.mkdirSync(path.join(dir, "sub"), { recursive: true });
  fs.writeFileSync(path.join(dir, "a.mjs"), "a");
  fs.writeFileSync(path.join(dir, "sub", "b.json"), "b");
  const sha = (p) => sha256(fs.readFileSync(p));
  const list = [`${sha(path.join(dir, "a.mjs"))}  tomh/a.mjs`, `${sha(path.join(dir, "sub", "b.json"))}  tomh/sub/b.json`, "node v24.13.0", `xz 5.8.2 ${sha(XZ)}`, `liblzma-5.dll ${sha(LIBLZMA)}`];
  fs.writeFileSync(path.join(dir, "FROZEN.sha256"), `${list.join("\n")}\n`);
  const g = (...a) => execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@t", "-c", "commit.gpgsign=false", ...a], { cwd: repo, encoding: "utf8" });
  g("init", "-q");
  g("add", ".");
  g("commit", "-q", "-m", "x");
  g("tag", "tomh-freeze-1");
  return { repo, dir, list, g };
}

test("R13: the freeze list: every file, node, xz and liblzma lines, each hash", () => {
  const { repo, dir, list } = frozenRepo();
  const req = [path.join(dir, "a.mjs"), path.join(dir, "sub", "b.json")];
  assert.deepEqual(frozenListProblems(repo, dir, req), []);
  const withList = (l) => { fs.writeFileSync(path.join(dir, "FROZEN.sha256"), `${l.join("\n")}\n`); return frozenListProblems(repo, dir, req); };
  assert.ok(withList(list.filter((l) => !l.startsWith("liblzma"))).includes("the list has no liblzma line"));
  assert.ok(withList(list.filter((l) => !l.startsWith("xz"))).includes("the list has no xz line"));
  assert.ok(withList(list.filter((l) => !l.startsWith("node"))).includes("the list has no node line"));
  assert.equal(withList(list.map((l) => (l.startsWith("node") ? "node v24.13.1" : l))).length, 1);
  assert.equal(withList(list.map((l) => (l.startsWith("xz") ? l.replace("5.8.2", "5.8.3") : l))).length, 1);
  assert.equal(withList(list.map((l) => (l.startsWith("liblzma") ? `liblzma-5.dll ${"0".repeat(64)}` : l))).length, 1);
  assert.equal(withList(list.map((l) => (l.endsWith("a.mjs") ? `${"0".repeat(64)}  tomh/a.mjs` : l))).length, 1);
  assert.ok(withList(list.filter((l) => !l.endsWith("b.json")))[0].includes("leaves out"));
  assert.deepEqual(withList([...list, "junk"]), ["not a list line: junk"]);
  withList(list);
  const other = path.join(tmp(), "liblzma-5.dll");
  fs.writeFileSync(other, "x");
  assert.equal(frozenListProblems(repo, dir, req, { xz: XZ, liblzma: other }).length, 1);
  fs.rmSync(path.join(dir, "FROZEN.sha256"));
  assert.deepEqual(frozenListProblems(repo, dir, req), ["FROZEN.sha256 is missing"]);
});

test("R1, R13: the gate year opens only at a frozen, tagged, clean folder", () => {
  const { repo, dir, g } = frozenRepo();
  assert.deepEqual(gateYear(null), { Y: 2011, why: [] });
  assert.deepEqual(gateYear(1, repo, dir), { Y: 2025, why: [] });
  assert.deepEqual(gateYear(2, repo, dir), { Y: null, why: ["HEAD does not carry tomh-freeze-2"] });
  g("tag", "tomh-freeze-2");
  assert.equal(gateYear(2, repo, dir).Y, 2026);
  fs.writeFileSync(path.join(dir, "c.mjs"), "c");
  assert.ok(freezeProblems(repo, dir, 1).includes("tomh is not clean"));
  assert.equal(gateYear(1, repo, dir).Y, null);
  fs.rmSync(path.join(dir, "c.mjs"));
  fs.writeFileSync(path.join(dir, "a.mjs"), "changed");
  assert.equal(gateYear(1, repo, dir).Y, null);
});

test("R13: --check1's look from the one tag at HEAD", () => {
  assert.equal(lookOfTags(["tomh-freeze-1"]), 1);
  assert.equal(lookOfTags(["x", "tomh-freeze-3"]), 3);
  assert.equal(lookOfTags([]), null);
  assert.equal(lookOfTags(["tomh-freeze-1", "tomh-freeze-2"]), null);
  assert.equal(lookOfTags(["tomh-freeze-7"]), null);
  assert.equal(lookOfTags(["trendh-freeze-1"]), null);
});

test("R13: no mode in 02:30–06:00Z or 10:25–11:15Z", () => {
  const at = (hm) => new Date(`2026-12-04T${hm}:00Z`);
  for (const hm of ["02:29", "06:00", "10:24", "11:15", "15:00"]) assert.deepEqual(timeProblems(at(hm)), [], hm);
  for (const hm of ["02:30", "04:00", "05:59", "10:25", "11:14"]) assert.equal(timeProblems(at(hm)).length, 1, hm);
});

test("R13: a look needs Check 1 PASSED at HEAD, look L − 1 WAIT, and no look L yet", () => {
  const out = tmp();
  const log = path.join(out, "runs.log");
  const runDir = (name, text) => { const d = path.join(out, name); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, "run.json"), text); return d; };
  const line = (o) => fs.appendFileSync(log, `${JSON.stringify(o)}\n`);
  assert.ok(lookProblems(log, out, 1, "H").includes("runs.log has no Check 1 line for look 1"));
  const c1 = runDir("check1-a", "c1");
  line({ mode: "check1", look: 1, folder: c1, commit: "H", verdict: "PASSED", runJsonSha256: sha256(Buffer.from("c1")) });
  assert.deepEqual(lookProblems(log, out, 1, "H"), []);
  assert.equal(lookProblems(log, out, 1, "G").length, 1);
  fs.writeFileSync(path.join(c1, "run.json"), "c1!");
  assert.equal(lookProblems(log, out, 1, "H").length, 1);
  fs.writeFileSync(path.join(c1, "run.json"), "c1");
  const l1 = runDir("look1-a", "l1");
  assert.deepEqual(lookProblems(log, out, 1, "H"), ["a look1-* folder holds a run.json"]);
  line({ mode: "look", look: 1, folder: l1, commit: "H", verdict: "WAIT", runJsonSha256: sha256(Buffer.from("l1")) });
  assert.ok(lookProblems(log, out, 1, "H").includes("runs.log already has look 1"));
  assert.deepEqual(lookProblems(log, out, 2, "H2"), ["runs.log has no Check 1 line for look 2"]);
  line({ mode: "check1", look: 2, folder: c1, commit: "H2", verdict: "PASSED", runJsonSha256: sha256(Buffer.from("c1")) });
  assert.deepEqual(lookProblems(log, out, 2, "H2"), []);
  line({ mode: "check1", look: 2, folder: c1, commit: "H2", verdict: "TRIPPED", runJsonSha256: sha256(Buffer.from("c1")) });
  assert.deepEqual(lookProblems(log, out, 2, "H2"), ["Check 1 says TRIPPED"]);
  line({ mode: "check1", look: 2, folder: c1, commit: "H2", verdict: "PASSED", runJsonSha256: sha256(Buffer.from("c1")) });
  line({ mode: "look", look: 1, folder: l1, commit: "H", verdict: "KEEP", runJsonSha256: sha256(Buffer.from("l1")) });
  assert.deepEqual(lookProblems(log, out, 2, "H2"), ["look 1 says KEEP"]);
  assert.ok(lookProblems(log, out, 3, "H2").includes("runs.log has no line for look 2"));
});

test("R13: the command line; the heap and usage refusals", () => {
  assert.notEqual(modeOf(["--check2"]), null);
  assert.notEqual(modeOf(["--check1"]), null);
  assert.equal(modeOf(["--look", "6"]).arg, 6);
  for (const a of [[], ["--look"], ["--look", "0"], ["--look", "7"], ["--check1", "1"], ["--checks"], ["--placebo", "x"]]) assert.equal(modeOf(a), null, a.join(" "));
  const run = (args) => spawnSync(process.execPath, args, { encoding: "utf8", timeout: 60_000 });
  const small = run(["--max-old-space-size=1024", path.join(HERE, "tomh.mjs"), "--check2"]);
  assert.equal(small.status, 3);
  assert.match(small.stdout, /max-old-space-size=4096/);
  assert.equal(run([path.join(HERE, "tomh.mjs")]).status, 3);
});

test("R12: Check 2 compares index, entry date and net(5) exactly, row by row", () => {
  const ref = [{ inst: "US500", entryDay: "2011-10-31", net5: 0.1 }, { inst: "UK100", entryDay: "2011-10-31", net5: 0.2 }];
  const mine = [{ inst: "US500", t0: dayOf("2011-10-31"), net5: 0.1 }, { inst: "UK100", t0: dayOf("2011-10-31"), net5: 0.2 }];
  assert.deepEqual(rowDiffs(mine, ref), []);
  assert.equal(rowDiffs([mine[0], { ...mine[1], net5: 0.2 + 1e-15 }], ref).length, 1);
  assert.equal(rowDiffs([mine[1], mine[0]], ref).length, 2);
  assert.equal(rowDiffs(mine.slice(0, 1), ref).length, 1);
  const s6 = JSON.parse(fs.readFileSync(path.join(HERE, "ref", "screen6-trades.json"), "utf8"));
  assert.equal(s6.TOM.length, 1504);
  assert.equal(s6.TOMS.length, 1504);
});

test("the byte copies and the data manifest are the plan's", () => {
  const sha = (p) => sha256(fs.readFileSync(path.join(HERE, p)));
  assert.equal(sha("SCREEN-5/lib.mjs"), "2e7aa295310c0527b44447a5dd4813e1d9805934efe068b268522d64ddc1b80a");
  assert.equal(sha("SCREEN-5/bars.mjs"), "2c37f15e76bfb764d5709ea7d692729107cd2c98943d3618287a7e214968010e");
  assert.equal(sha("SCREEN-6/lib6.mjs"), "3a5978965b306b02a75e7be27bdcd98695db051f1e3bae09e22e049daddc3d54");
  assert.equal(sha("ref/screen6-trades.json"), "3d28f03c9da4f2b104911b437e6858692727be084b1e57013165b175625e64e0");
  const m = manifestOf();
  const count = (re) => [...m.keys()].filter((k) => re.test(k)).length;
  assert.equal(count(/^(USA500IDXUSD|USATECHIDXUSD|GBRIDXGBP|FRAIDXEUR|JPNIDXJPY)-(19|200|201[01])/), 129);
  assert.equal(count(/^(XAUUSD|EURUSD)-/), 26);
  assert.equal(count(/-20(1[2-9]|2[0-5])-/), 154);
  assert.equal(byName("JPN225").first, 1986);
});
