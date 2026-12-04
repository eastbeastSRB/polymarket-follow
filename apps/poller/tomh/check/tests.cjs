"use strict";
// TOMH-CHECK's tests: small made-up cases with answers worked out by hand from rules.md (R1-R13). They touch no data file
// of the research folder: files are made up in a temporary folder, and the gate runs in a temporary git repository.
// Run: node --test apps/poller/tomh/check/tests.cjs   (Node 24 needs a glob or a file, not a directory)

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync } = require("node:child_process");
const c = require("./check.cjs");

const XZ = "C:\\Program Files\\Git\\mingw64\\bin\\xz.exe";
const DLL = "C:\\Program Files\\Git\\mingw64\\bin\\liblzma-5.dll";
const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
const near = (a, b, tol = 1e-12) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);
const tmp = (prefix) => fs.mkdtempSync(path.join(os.tmpdir(), `tomh-check-${prefix}-`));

// A day number from "YYYY-MM-DD", and the weekdays between two dates, with the calendar done here and not by check.cjs.
const D = (iso) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / 86400000;
const ISO = (d) => new Date(d * 86400000).toISOString().slice(0, 10);
const weekdays = (a, b) => {
  const out = [];
  for (let d = D(a); d <= D(b); d++) if ((d + 4) % 7 >= 1 && (d + 4) % 7 <= 5) out.push(d);
  return out;
};
// Bars with o = 100 + k, h = o + 2, l = o - 2, c = o + 1: every true range is 4, so ATR 4 and risk 8 once k0 >= 21.
const formulaBars = (days) => days.map((d, k) => ({ d, o: 100 + k, h: 102 + k, l: 98 + k, c: 101 + k }));
const formulaSeries = (name, days) => c.makeSeries(name, formulaBars(days));
const MAY_2000 = 12 * 2000 + 4; // month(2000-05-01)

// ---------------------------------------------------------------------------------------------------------------------
// Calendar, constants
// ---------------------------------------------------------------------------------------------------------------------

test("calendar: day numbers, weekdays and months as the rules' notation says", () => {
  assert.equal(c.dateOf(0), "1970-01-01");
  assert.equal(c.weekdayOf(0), 4); // a Thursday
  assert.equal(c.dateOf(15340), "2012-01-01");
  assert.equal(c.SAMPLE_START, 15340);
  assert.equal(c.weekdayOf(15340), 0); // 2012-01-01 was a Sunday
  assert.equal(c.weekdayOf(D("2024-02-29")), 4); // a Thursday
  assert.equal(c.monthOf(D("2012-01-15")), 24144); // January 2012
  assert.equal(c.monthOf(D("2011-12-31")), 24143);
  assert.equal(c.EXPLORE_END_MONTH, 24144);
  assert.equal(c.dayNumber(2012, 0, 1), 15340);
});

test("R5's bars are the table's", () => {
  assert.deepEqual(c.K_BARS, [2.79, 2.99, 3.03, 3.05, 3.05, 3.05]);
  assert.deepEqual(c.D_BARS, [2.69, 2.89, 2.93, 2.95, 2.95, 2.95]);
  assert.equal(c.B_LEVEL, 0.15);
});

// ---------------------------------------------------------------------------------------------------------------------
// R1. The manifest, the files, the records
// ---------------------------------------------------------------------------------------------------------------------

const H64 = "a".repeat(64);
const HEADER = "file\tbytes\tsha256";
const LINE1 = `USA500IDXUSD-1980-BID_candles_day_1.bi5\t3100\t${H64}`;

test("R1 manifest: CRLF, empty lines and a valid line are read", () => {
  const m = c.parseManifest(`${HEADER}\r\n\r\n${LINE1}\r\nXAUUSD-1999-BID_candles_day_1.bi5\t5\t${"b".repeat(64)}\n`);
  assert.equal(m.size, 2);
  assert.deepEqual(m.get("USA500IDXUSD-1980-BID_candles_day_1.bi5"), { bytes: 3100, sha256: H64 });
});

test("R1 manifest: each malformed line stops the run", () => {
  const bad = {
    "a header that is not exact": `file\tbytes\tsha\n${LINE1}\n`,
    "no header": `${LINE1}\n`,
    "an empty manifest": "",
    "two fields": `${HEADER}\nUSA500IDXUSD-1980-BID_candles_day_1.bi5\t3100\n`,
    "four fields": `${HEADER}\n${LINE1}\tx\n`,
    "an ID not in the table": `${HEADER}\nUSA600IDXUSD-1980-BID_candles_day_1.bi5\t3100\t${H64}\n`,
    "a year of three digits": `${HEADER}\nUSA500IDXUSD-198-BID_candles_day_1.bi5\t3100\t${H64}\n`,
    "the hour file's name": `${HEADER}\nUSA500IDXUSD-1980-BID_candles_hour_1.bi5\t3100\t${H64}\n`,
    "bytes that are not digits": `${HEADER}\nUSA500IDXUSD-1980-BID_candles_day_1.bi5\t31x0\t${H64}\n`,
    "a SHA-256 of 63 digits": `${HEADER}\nUSA500IDXUSD-1980-BID_candles_day_1.bi5\t3100\t${"a".repeat(63)}\n`,
    "a SHA-256 in capitals": `${HEADER}\nUSA500IDXUSD-1980-BID_candles_day_1.bi5\t3100\t${"A".repeat(64)}\n`,
    "a name twice": `${HEADER}\n${LINE1}\n${LINE1}\n`,
  };
  for (const [what, text] of Object.entries(bad)) assert.throws(() => c.parseManifest(text), /manifest/, what);
});

test("R1: the real manifest lists 309 files and each mode opens the counts the rules give", () => {
  const manifest = c.parseManifest(fs.readFileSync(path.join(__dirname, "..", "ref", "data-manifest.tsv"), "utf8"));
  assert.equal(manifest.size, 309);
  const n = (insts, Y) => c.planFiles(insts, Y, manifest, "X:\\d").length;
  assert.equal(n(c.JUDGED, 2011), 129); // --check2 and --placebo
  assert.equal(n(c.SUNDAY, 2011), 26); // --sunday
  assert.equal(n(c.TWELVE, 2025), 283); // --check1 and --look 1
  assert.equal(n(c.TWELVE, 2025) - n(c.JUDGED, 2011), 154); // the 12 for 2012-2025
  const plan = c.planFiles(c.JUDGED, 2011, manifest, "X:\\d");
  assert.equal(plan[0].file, "USA500IDXUSD-1980-BID_candles_day_1.bi5");
  assert.equal(plan[31].file, "USA500IDXUSD-2011-BID_candles_day_1.bi5"); // US500's 32 files, then US100
  assert.equal(plan[32].file, "USATECHIDXUSD-1990-BID_candles_day_1.bi5");
  assert.ok(plan.every((p) => p.year <= 2011));
  assert.deepEqual(
    c.planFiles(c.SUNDAY, 2011, manifest, "X:\\d").map((p) => p.file).filter((f, i) => i === 0 || i === 13),
    ["XAUUSD-1999-BID_candles_day_1.bi5", "EURUSD-1999-BID_candles_day_1.bi5"],
  );
  assert.throws(() => c.planFiles(c.JUDGED, 2012, new Map(), "X:\\d"), /no manifest line/);
});

// One record: int32 t, open, close, low, high, float32 volume, big-endian.
const rec = (t, o, cl, l, h) => {
  const b = Buffer.alloc(24);
  [t, o, cl, l, h].forEach((v, i) => b.writeInt32BE(v, 4 * i));
  b.writeFloatBE(1, 20);
  return b;
};
const DAY = 86400;

test("R1 records: fields, order and the day from the year's start", () => {
  // 1980 starts at day 3652 (10 years of 365 days and the leap days of 1972 and 1976)
  const rows = c.decodeRecords(Buffer.concat([rec(0, 11, 12, 9, 13), rec(DAY, 12, 14, 10, 15)]), 1980, "f");
  assert.deepEqual(rows, [
    { d: 3652, o: 11, c: 12, l: 9, h: 13 },
    { d: 3653, o: 12, c: 14, l: 10, h: 15 },
  ]);
  assert.equal(c.dateOf(3652), "1980-01-01");
});

test("R1 records: every failure names the file and the record and never a price", () => {
  const ok0 = rec(0, 123456, 123457, 123450, 123460);
  const cases = {
    "an empty decode": [Buffer.alloc(0), /multiple of 24/],
    "a length that is not a multiple of 24": [Buffer.concat([ok0, Buffer.alloc(1)]), /multiple of 24/],
    "a time that is not whole days": [Buffer.concat([ok0, rec(DAY + 1, 1, 1, 1, 1)]), /record 1.*whole number of days/],
    "a day after the year's end": [Buffer.concat([ok0, rec(366 * DAY, 1, 1, 1, 1)]), /record 1.*outside the file's year/],
    "a day before the year": [Buffer.concat([ok0, rec(-DAY, 1, 1, 1, 1)]), /record 1.*outside the file's year/],
    "a repeated day": [Buffer.concat([ok0, rec(0, 1, 1, 1, 1)]), /record 1.*previous record's day \+ 1/],
    "a skipped day": [Buffer.concat([ok0, rec(2 * DAY, 1, 1, 1, 1)]), /record 1.*previous record's day \+ 1/],
  };
  for (const [what, [buf, re]] of Object.entries(cases)) {
    assert.throws(() => c.decodeRecords(buf, 1980, "FILE-1980"), (e) => re.test(e.message) && /FILE-1980/.test(e.message) && !/12345/.test(e.message), what);
  }
});

test("R1 records: a file of a year after 2025 must hold 365 or 366 whole days", () => {
  const year = (n) => Buffer.concat(Array.from({ length: n }, (_, i) => rec(i * DAY, 5, 6, 4, 7)));
  assert.equal(c.decodeRecords(year(365), 2026, "f").length, 365);
  assert.throws(() => c.decodeRecords(year(364), 2026, "f"), /whole year/);
  assert.throws(() => c.decodeRecords(year(366), 2026, "f"), /outside the file's year/); // 2026 has 365 days
  assert.equal(c.decodeRecords(year(366), 2028, "f").length, 366); // a leap year
  assert.equal(c.decodeRecords(year(300), 2025, "f").length, 300); // 2025 and before: no length rule
});

// Made-up files, compressed by the real xz as the data files are, in a temporary folder.
function madeUpFiles(spec) {
  const dir = tmp("data");
  const manifest = new Map();
  for (const [file, raw] of Object.entries(spec)) {
    const bytes = execFileSync(XZ, ["--format=lzma", "-c"], { input: raw });
    fs.writeFileSync(path.join(dir, file), bytes);
    manifest.set(file, { bytes: bytes.length, sha256: sha(bytes) });
  }
  return { dir, manifest };
}
const US500 = c.INSTRUMENTS[0];

test("R1 reading: the bytes are held to the manifest, then decoded; the gate, the mode's instruments and the folder are checked first", () => {
  const f80 = "USA500IDXUSD-1980-BID_candles_day_1.bi5";
  const f81 = "USA500IDXUSD-1981-BID_candles_day_1.bi5";
  const f82 = "USA500IDXUSD-1982-BID_candles_day_1.bi5";
  const { dir, manifest } = madeUpFiles({
    [f80]: Buffer.concat([rec(364 * DAY, 10, 11, 9, 12), rec(365 * DAY, 11, 12, 10, 13)]), // 1980-12-30 and 12-31
    [f81]: Buffer.concat([rec(0, 12, 13, 11, 14), rec(DAY, 13, 14, 12, 15)]), // 1981-01-01 and 01-02
    [f82]: Buffer.concat([rec(DAY, 1, 1, 1, 2)]), // starts on 1982-01-02: not consecutive
  });
  const ctx = { instruments: [US500], Y: 1981, manifest, dayDir: dir };
  const one = c.openDataFile({ file: f80, year: 1980, filePath: path.join(dir, f80) }, ctx);
  assert.equal(one.rows.length, 2);
  assert.deepEqual(one.record, { file: f80, bytes: manifest.get(f80).bytes, sha256: manifest.get(f80).sha256 });
  const both = c.readInstruments([US500], ctx);
  assert.deepEqual(both.rowsBy.get("US500").map((r) => c.dateOf(r.d)), ["1980-12-30", "1980-12-31", "1981-01-01", "1981-01-02"]);
  assert.deepEqual(both.opened.map((o) => o.file), [f80, f81]);
  // a year above the gate is refused before the file is touched (the file does not even exist)
  assert.throws(() => c.openDataFile({ file: f82, year: 1982, filePath: path.join(dir, f82) }, ctx), /above the year gate 1981/);
  assert.throws(() => c.openDataFile({ file: "USA500IDXUSD-2012-BID_candles_day_1.bi5", year: 2012, filePath: path.join(dir, "USA500IDXUSD-2012-BID_candles_day_1.bi5") }, { ...ctx, Y: 2011 }), /above the year gate 2011/);
  // not of this mode's instruments (US100 in a US500-only mode), and not a data file name
  assert.throws(() => c.openDataFile({ file: "USATECHIDXUSD-1990-BID_candles_day_1.bi5", year: 1990, filePath: path.join(dir, "x") }, ctx), /not of this mode's instruments/);
  assert.throws(() => c.openDataFile({ file: "notes.txt", year: 1980, filePath: path.join(dir, "notes.txt") }, ctx), /not a data file name/);
  // a path outside the directory, and no manifest line
  assert.throws(() => c.openDataFile({ file: f80, year: 1980, filePath: path.join(os.tmpdir(), f80) }, ctx), /is not in/);
  assert.throws(() => c.openDataFile({ file: f80, year: 1980, filePath: path.join(dir, f80) }, { ...ctx, manifest: new Map() }), /no manifest line/);
  // a changed byte count or hash
  const changed = new Map(manifest).set(f80, { ...manifest.get(f80), sha256: "0".repeat(64) });
  assert.throws(() => c.openDataFile({ file: f80, year: 1980, filePath: path.join(dir, f80) }, { ...ctx, manifest: changed }), /differ from the manifest/);
  const shorter = new Map(manifest).set(f80, { ...manifest.get(f80), bytes: manifest.get(f80).bytes + 1 });
  assert.throws(() => c.openDataFile({ file: f80, year: 1980, filePath: path.join(dir, f80) }, { ...ctx, manifest: shorter }), /differ from the manifest/);
  // two files that are not consecutive: 1981's last day, then 1982 starting on the 2nd
  assert.throws(() => c.readInstruments([US500], { ...ctx, Y: 1982 }), /previous file's last day \+ 1/);
  fs.rmSync(dir, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------------------------------------------------
// R2. Bars
// ---------------------------------------------------------------------------------------------------------------------

const row = (iso, o, h, l, cl) => ({ d: D(iso), o, h, l, c: cl });
const flat = (iso, p) => row(iso, p, p, p, p);

test("R2 fold: a Sunday row joins the next row; flat rows are no day; Saturdays stay", () => {
  // 2011-12-30 Fri, 12-31 Sat (flat), 2012-01-01 Sun, 01-02 Mon, 01-03 Tue
  const bars = c.foldRows([
    row("2011-12-30", 100, 110, 90, 105),
    flat("2011-12-31", 105),
    row("2012-01-01", 106, 112, 104, 108),
    row("2012-01-02", 108, 115, 107, 111),
    row("2012-01-03", 111, 113, 109, 112),
  ]);
  assert.deepEqual(bars, [
    { d: D("2011-12-30"), o: 100, h: 110, l: 90, c: 105 },
    { d: D("2012-01-02"), o: 106, h: 115, l: 104, c: 111 }, // open from Sunday, close from Monday, high and low the extremes
    { d: D("2012-01-03"), o: 111, h: 113, l: 109, c: 112 },
  ]);
  // a non-flat Saturday row is a bar like any other
  assert.equal(c.foldRows([row("2012-01-07", 5, 6, 4, 5)]).length, 1);
  // the merged high and low are the larger high and the smaller low, whichever row holds them
  assert.deepEqual(
    c.foldRows([
      row("2012-02-05", 200, 230, 190, 210), // Sunday: the higher high and the lower low
      row("2012-02-06", 210, 220, 205, 215),
      row("2012-02-12", 300, 310, 295, 305), // Sunday: the lower high and the higher low
      row("2012-02-13", 305, 320, 280, 290),
    ]),
    [
      { d: D("2012-02-06"), o: 200, h: 230, l: 190, c: 215 },
      { d: D("2012-02-13"), o: 300, h: 320, l: 280, c: 290 },
    ],
  );
});

test("R2 fold: the re-date branch (a held Sunday row, then a flat row) is the Sunday row dated the flat row's day", () => {
  const bars = c.foldRows([
    row("2012-01-07", 118, 119, 117, 118), // Saturday: a bar of its own
    row("2012-01-08", 120, 125, 118, 122), // Sunday, not flat: held
    flat("2012-01-09", 122), // Monday, flat (a holiday): no bar of its own
    row("2012-01-10", 123, 126, 121, 124), // Tuesday
  ]);
  assert.deepEqual(bars, [
    { d: D("2012-01-07"), o: 118, h: 119, l: 117, c: 118 },
    { d: D("2012-01-09"), o: 120, h: 125, l: 118, c: 122 }, // the Sunday row, re-dated to Monday
    { d: D("2012-01-10"), o: 123, h: 126, l: 121, c: 124 },
  ]);
});

test("R2 fold: a flat Sunday row makes no bar and holds nothing; a Sunday row held at the end makes none", () => {
  const bars = c.foldRows([flat("2012-01-15", 130), row("2012-01-16", 131, 133, 130, 132), row("2012-01-22", 140, 141, 139, 140)]);
  assert.deepEqual(bars, [{ d: D("2012-01-16"), o: 131, h: 133, l: 130, c: 132 }]);
});

test("R2 fold: a row after a held Sunday row that is not its next day stops the run", () => {
  assert.throws(() => c.foldRows([row("2012-01-01", 106, 112, 104, 108), row("2012-01-03", 111, 113, 109, 112)]), /not its next day/);
});

// 21 identical kept bars (true range 4 each), then the cases of the cleaning rule.
const calm = (n) => Array.from({ length: n }, (_, i) => ({ d: 1000 + i, o: 100, h: 102, l: 98, c: 100 }));
const extra = (i, o, h, l, cl) => ({ d: 1000 + i, o, h, l, c: cl });

test("R2 cleaning: out (T x A) and far (K x A), judged against the last kept bar, hand-worked", () => {
  const bars = [
    ...calm(21),
    extra(21, 100, 106, 94, 100), // A = 4: out 0, far 6 <= 80: kept, H 106, L 94, true range 12
    extra(22, 110, 105, 98, 100), // A = (19 x 4 + 12) / 20 = 4.4: out = 110 - 105 = 5 > 4.4: dropped "out"
    extra(23, 100, 300, 100, 100), // out 0; far = 200 > 20 x 4.4 = 88: dropped "far"
    extra(24, 101, 103, 99, 101), // far 3: kept; true range max(103, 100) - min(99, 100) = 4
    extra(25, 101, 103, 100, 104), // A = (18 x 4 + 12 + 4) / 20 = 4.4; out = 104 - 103 = 1: kept, widened to H 104
  ];
  const { bars: kept, drops } = c.cleanBars(bars);
  assert.equal(kept.length, 24);
  assert.deepEqual(drops, [{ d: 1022, rule: "out" }, { d: 1023, rule: "far" }]);
  assert.deepEqual(kept[21], { d: 1021, o: 100, h: 106, l: 94, c: 100 });
  assert.deepEqual(kept[22], { d: 1024, o: 101, h: 103, l: 99, c: 101 });
  assert.deepEqual(kept[23], { d: 1025, o: 101, h: 104, l: 100, c: 104 }); // high widened to the close
});

test("R2 cleaning: the first 21 kept bars are only widened; out equal to T x A is kept", () => {
  const wild = [{ d: 1, o: 100, h: 100, l: 50, c: 100 }, { d: 2, o: 100, h: 5000, l: 100, c: 100 }, { d: 3, o: 30, h: 31, l: 29, c: 30 }];
  const { bars, drops } = c.cleanBars(wild);
  assert.equal(drops.length, 0);
  assert.deepEqual(bars[0], { d: 1, o: 100, h: 100, l: 50, c: 100 });
  // out exactly A (= 4) is not dropped: open 104 over a high of 100
  const edge = c.cleanBars([...calm(21), extra(21, 104, 100, 98, 100)]);
  assert.equal(edge.drops.length, 0);
  assert.equal(edge.bars.length, 22);
  assert.equal(edge.bars[21].h, 104);
  // far exactly K x A (80) is not dropped either: high at 180 from a last close of 100, open and close inside
  const far = c.cleanBars([...calm(21), extra(21, 100, 180, 100, 100)]);
  assert.equal(far.drops.length, 0);
  // and one point further is
  assert.equal(c.cleanBars([...calm(21), extra(21, 100, 181, 100, 100)]).drops.length, 1);
});

test("R2 cleaning: far looks at the open, the high, the low and the close; each is held to K x A = 80 from the last close", () => {
  const judged = (bar) => c.cleanBars([...calm(21), bar]).drops.map((d) => d.rule); // A = 4, last close 100
  // only the open is far (out = 184 - 180 = 4 is not more than A), only the close, only the low
  assert.deepEqual(judged(extra(21, 184, 180, 100, 100)), ["far"]);
  assert.deepEqual(judged(extra(21, 100, 180, 100, 184)), ["far"]);
  assert.deepEqual(judged(extra(21, 100, 100, 19, 100)), ["far"]);
  // and each at exactly 80 is kept
  assert.deepEqual(judged(extra(21, 180, 180, 100, 100)), []);
  assert.deepEqual(judged(extra(21, 100, 180, 100, 180)), []);
  assert.deepEqual(judged(extra(21, 100, 100, 20, 100)), []);
});

test("R2 cleaning: a bar is judged once 21 are kept; the low is widened to the open; the true range runs to the last close", () => {
  // the 21st bar (20 kept so far) is only widened, whatever its size
  const early = c.cleanBars([...calm(20), extra(20, 110, 105, 98, 100)]);
  assert.deepEqual([early.drops.length, early.bars.length], [0, 21]);
  // out = 100 - 99 = 1 <= 4: kept, low widened to the open's 99
  assert.deepEqual(c.cleanBars([...calm(21), extra(21, 99, 103, 100, 102)]).bars[21], { d: 1021, o: 99, h: 103, l: 99, c: 102 });
  // 21 bars of range 40 (A = 40), then a bar above the last close (1000) with range 50: its true range is max(1100, 1000) -
  // min(1050, 1000) = 100, so the next bar sees A = (19 x 40 + 100) / 20 = 43 and its out of 42 is kept (A would be 40.5 at 50)
  const steady = Array.from({ length: 21 }, (_, i) => ({ d: 1000 + i, o: 1000, h: 1020, l: 980, c: 1000 }));
  const above = { d: 1021, o: 1050, h: 1100, l: 1050, c: 1080 };
  const next = { d: 1022, o: 1080, h: 1038, l: 1000, c: 1080 }; // out = 1080 - 1038 = 42
  const { bars, drops } = c.cleanBars([...steady, above, next]);
  assert.deepEqual(drops, []);
  assert.equal(bars.length, 23);
});

// ---------------------------------------------------------------------------------------------------------------------
// R3. The lines
// ---------------------------------------------------------------------------------------------------------------------

// Jan 3 - Apr 28 2000, every weekday: Jan k 0-20, Feb 21-41, Mar 42-64, Apr 65-84 (N 85).
const DENSE_DAYS = weekdays("2000-01-03", "2000-04-28");

test("the made-up calendar is the one worked by hand", () => {
  assert.equal(DENSE_DAYS.length, 85);
  assert.equal(ISO(DENSE_DAYS[20]), "2000-01-31");
  assert.equal(ISO(DENSE_DAYS[41]), "2000-02-29");
  assert.equal(ISO(DENSE_DAYS[44]), "2000-03-03");
  assert.equal(ISO(DENSE_DAYS[64]), "2000-03-31");
  assert.equal(ISO(DENSE_DAYS[84]), "2000-04-28");
});

test("R3 tomTrade: time exit, stop exit, gap stop, the entry bar's low, a low equal to the stop", () => {
  // entry 100, risk 5 (stop 95): bars k0 = 0 .. ke = 3
  const mk = (rows) => c.makeSeries("T", rows.map((r, k) => ({ d: k, o: r[0], h: r[1], l: r[2], c: r[3] })));
  const calmRows = [[100, 103, 98, 101], [101, 104, 99, 102], [102, 105, 100, 103], [103, 106, 101, 104]];
  const time = c.tomTrade(mk(calmRows), 0, 3, 100, 5, true);
  assert.equal(time.kind, "time");
  assert.equal(time.exitK, 3);
  assert.equal(time.price, 104);
  near(time.gross, 0.8); // (104 - 100) / 5
  near(time.net5, 0.8 - 5 * 0.002); // cost1 = 100 / 5 / 1e4 = 0.002
  near(time.net1, 0.8 - 0.002);
  const stopRows = calmRows.map((r) => r.slice());
  stopRows[2] = [100, 101, 94, 99];
  const stop = c.tomTrade(mk(stopRows), 0, 3, 100, 5, true);
  assert.deepEqual([stop.kind, stop.exitK, stop.price, stop.gap], ["stop", 2, 95, false]);
  near(stop.gross, -1);
  near(stop.net5, -1.01);
  // the same bars without the stop run to the time exit
  const noStop = c.tomTrade(mk(stopRows), 0, 3, 100, 5, false);
  assert.deepEqual([noStop.kind, noStop.exitK, noStop.price], ["time", 3, 104]);
  // a gap: bar 1 opens at 93, under the stop: filled at the open
  const gapRows = calmRows.map((r) => r.slice());
  gapRows[1] = [93, 94, 92, 93];
  const gap = c.tomTrade(mk(gapRows), 0, 3, 100, 5, true);
  assert.deepEqual([gap.kind, gap.exitK, gap.price, gap.gap], ["stop", 1, 93, true]);
  near(gap.gross, -1.4);
  near(gap.net5, -1.41);
  // the entry bar's own low can stop it (not a gap: it opened at the entry)
  const entryRows = calmRows.map((r) => r.slice());
  entryRows[0] = [100, 103, 90, 101];
  const entry = c.tomTrade(mk(entryRows), 0, 3, 100, 5, true);
  assert.deepEqual([entry.kind, entry.exitK, entry.price, entry.gap], ["stop", 0, 95, false]);
  // a low equal to the stop stops it; an open equal to the stop is not a gap
  const eqRows = calmRows.map((r) => r.slice());
  eqRows[2] = [95, 99, 95, 97];
  const eq = c.tomTrade(mk(eqRows), 0, 3, 100, 5, true);
  assert.deepEqual([eq.kind, eq.exitK, eq.price, eq.gap], ["stop", 2, 95, false]);
});

test("R3 runTom: two turns, the counts, ATR, entry, risk and the exit, hand-worked", () => {
  const S = formulaSeries("T", DENSE_DAYS);
  const run = c.runTom(S, true, MAY_2000);
  assert.deepEqual(run.counts, { months: 4, early: 1, ignored: 0, pastEnd: 1, short: 0, hole: 0 });
  assert.equal(run.trades.length, 2);
  const [feb, mar] = run.trades;
  // February's last bar k0 = 41 (2000-02-29), ke = 44 (03-03): ATR 4, risk 8, entry 141, time exit at close(44) = 145
  assert.deepEqual([feb.k0, feb.ke, feb.entry, feb.risk, feb.kind, feb.exitK, feb.price, feb.gap], [41, 44, 141, 8, "time", 44, 145, false]);
  assert.equal(c.dateOf(feb.t0), "2000-02-29");
  near(feb.gross, 0.5);
  near(feb.net5, 0.5 - 5 * (141 / 8 / 1e4)); // 0.4911875
  near(feb.net1, 0.5 - 141 / 8 / 1e4);
  near(feb.rho, 8 / 141);
  // March's last bar k0 = 64 (03-31), ke = 67: entry 164
  assert.deepEqual([mar.k0, mar.ke, mar.entry, mar.risk, mar.price], [64, 67, 164, 8, 168]);
  near(mar.net5, 0.5 - 5 * (164 / 8 / 1e4)); // 0.48975
});

test("R3 runTom: a stop and a gap stop inside the turn", () => {
  const bars = formulaBars(DENSE_DAYS);
  const stopped = bars.map((b) => ({ ...b }));
  stopped[43].l = 130; // bar 43 (03-02): low 130 <= stop 133, open 143: filled at the stop
  const a = c.runTom(c.makeSeries("T", stopped), true, MAY_2000).trades[0];
  assert.deepEqual([a.kind, a.exitK, a.price, a.gap], ["stop", 43, 133, false]);
  near(a.gross, -1);
  near(a.net5, -1 - 5 * (141 / 8 / 1e4)); // -1.0088125
  const gapped = bars.map((b) => ({ ...b }));
  gapped[43].o = 128;
  gapped[43].l = 127; // opens at 128, under the stop 133
  const g = c.runTom(c.makeSeries("T", gapped), true, MAY_2000).trades[0];
  assert.deepEqual([g.kind, g.exitK, g.price, g.gap], ["stop", 43, 128, true]);
  near(g.gross, -1.625);
  // TOM (no stop) ignores both
  const tom = c.runTom(c.makeSeries("T", gapped), false, MAY_2000).trades[0];
  assert.deepEqual([tom.kind, tom.exitK, tom.price], ["time", 44, 145]);
});

test("R3 runTom: short, hole and ignored turns", () => {
  // the series ends on 03-02 (k 43): February's turn would need bar 44; March's last bar is the series' last
  const short = c.runTom(formulaSeries("T", DENSE_DAYS.slice(0, 44)), true, MAY_2000);
  assert.deepEqual(short.counts, { months: 3, early: 1, ignored: 0, pastEnd: 0, short: 2, hole: 0 });
  assert.equal(short.trades.length, 0);
  // March 1-10 are missing: 02-29 to 03-13 is 13 days, a hole in the turn that begins 02-29
  const holey = DENSE_DAYS.filter((d) => d < D("2000-03-01") || d > D("2000-03-10"));
  const h = c.runTom(formulaSeries("T", holey), true, MAY_2000);
  assert.equal(h.counts.hole, 1);
  assert.deepEqual(h.holeDays.map(c.dateOf), ["2000-02-29"]);
  // March has only three bars (03-01 to 03-03), so its last bar is the turn's last bar: ignored
  const ign = DENSE_DAYS.filter((d) => d <= D("2000-03-03") || d >= D("2000-04-03"));
  const i = c.runTom(formulaSeries("T", ign), true, MAY_2000);
  assert.deepEqual(i.counts, { months: 4, early: 1, ignored: 1, pastEnd: 1, short: 0, hole: 0 });
  assert.equal(i.trades.length, 1);
  // a series whose months are not consecutive: the bar after February's last is in April: short
  const skip = DENSE_DAYS.filter((d) => d <= D("2000-02-29") || d >= D("2000-04-03"));
  assert.equal(c.runTom(formulaSeries("T", skip), true, MAY_2000).counts.short, 1);
  // March has two bars (03-01, 03-02): February's third bar is in April, so short; March's own turn spans 03-02 to 04-03: a hole
  const two = DENSE_DAYS.filter((d) => d <= D("2000-03-02") || d >= D("2000-04-03"));
  assert.deepEqual(c.runTom(formulaSeries("T", two), true, MAY_2000).counts, { months: 4, early: 1, ignored: 0, pastEnd: 1, short: 1, hole: 1 });
});

test("R3 runTom: a gap of exactly 7 days is no hole, 8 days is, and the pair before the entry bar counts", () => {
  const holes = (days) => c.runTom(formulaSeries("T", days), true, MAY_2000).counts.hole;
  assert.equal(holes(DENSE_DAYS.filter((d) => d <= D("2000-02-29") || d >= D("2000-03-07"))), 0); // 02-29 to 03-07: 7 days
  assert.equal(holes(DENSE_DAYS.filter((d) => d <= D("2000-02-29") || d >= D("2000-03-08"))), 1); // 8 days
  // 02-18 to 02-29 is 11 days, between the bar before the entry bar and the entry bar itself
  const before = c.runTom(formulaSeries("T", DENSE_DAYS.filter((d) => d <= D("2000-02-18") || d >= D("2000-02-29"))), true, MAY_2000);
  assert.equal(before.counts.hole, 1);
  assert.deepEqual(before.holeDays.map(c.dateOf), ["2000-02-29"]);
});

test("R4 any of the bars k .. k + 3 touching a window leaves the candidate out (and skips a made-up turn)", () => {
  for (const p of [10, 11, 12, 13, 14, 15]) {
    const flagged = (j) => j === p;
    assert.deepEqual([9, 10, 11, 12].map((k) => c.touchesWindow(flagged, k)), [p >= 9 && p <= 12, p >= 10 && p <= 13, p >= 11 && p <= 14, p >= 12 && p <= 15]);
  }
  assert.equal(c.touchesWindow(() => false, 5), false);
});

// ---------------------------------------------------------------------------------------------------------------------
// R4. The clean null, the statistic
// ---------------------------------------------------------------------------------------------------------------------

test("R4 windows: a month's last bar and the next three, those that exist", () => {
  const w = c.windowFlags(formulaSeries("T", DENSE_DAYS));
  const flagged = [...w.keys()].filter((k) => w[k] === 1);
  assert.deepEqual(flagged, [20, 21, 22, 23, 41, 42, 43, 44, 64, 65, 66, 67, 84]);
});

test("R4 the null of the February turn: 22 candidates, 16 kept, and their mean, hand-worked", () => {
  const S = formulaSeries("T", DENSE_DAYS);
  const trade = c.runTom(S, true, MAY_2000).trades[0];
  const nul = c.nullFor(S, trade.t0, trade.rho, true, (() => { const w = c.windowFlags(S); return (k) => w[k] === 1; })());
  assert.equal(nul.all, 22); // 03-01 .. 03-30 (t0 + 30), every weekday: bars 42 .. 63
  assert.deepEqual(nul.keptDays.map(c.dateOf), [
    "2000-03-06", "2000-03-07", "2000-03-08", "2000-03-09", "2000-03-10", "2000-03-13", "2000-03-14", "2000-03-15",
    "2000-03-16", "2000-03-17", "2000-03-20", "2000-03-21", "2000-03-22", "2000-03-23", "2000-03-24", "2000-03-27",
  ]); // bars 45 .. 60: bars 42-44 and 61-63 touch a window
  // candidate k: entry 100 + k, risk = rho x entry, exit at close(k + 3) = 104 + k: net5 = 70.5 / (100 + k) - 5 x 141 / 8 / 1e4
  let sum = 0;
  for (let k = 45; k <= 60; k++) sum += 70.5 / (100 + k) - 0.0088125;
  near(nul.value, sum / 16);
  // SCREEN-6's old null is the mean of all 22
  let all = 0;
  for (let k = 42; k <= 63; k++) all += 70.5 / (100 + k) - 0.0088125;
  near(nul.allMean, all / 22);
});

test("R4 the null: a candidate across a gap of more than 7 days is not a candidate; the window set follows the bars", () => {
  const days = DENSE_DAYS.filter((d) => d < D("2000-03-20") || d > D("2000-03-24")); // 03-17 to 03-27 is 10 days
  const S = formulaSeries("T", days);
  assert.equal(S.N, 80);
  const trade = c.runTom(S, true, MAY_2000).trades[0]; // February's turn, k0 = 41
  const w = c.windowFlags(S); // windows 20-23, 41-44, 59-62, 79
  const nul = c.nullFor(S, trade.t0, trade.rho, true, (k) => w[k] === 1);
  // bars 42 .. 58 are in 03-01 .. 03-30; the pair (54, 55) is the gap, so the candidates 52, 53, 54, 55 have a hole
  assert.equal(nul.all, 13);
  assert.deepEqual(nul.keptDays.map(c.dateOf), ["2000-03-06", "2000-03-07", "2000-03-08", "2000-03-09", "2000-03-10", "2000-03-13", "2000-03-14"]);
});

test("R4 the null: no kept candidate gives no null, and the trade is named and left out of the statistic", () => {
  const S = formulaSeries("T", DENSE_DAYS.slice(0, 48)); // ends 03-08: candidates 42, 43, 44 only, all in a window
  const run = c.lineFor(S, 0, true, MAY_2000);
  assert.equal(run.trades.length, 1);
  assert.equal(run.trades[0].nul.all, 3);
  assert.equal(run.trades[0].nul.value, null);
  assert.deepEqual(c.noNull(run.trades), [{ index: "T", entryDate: "2000-02-29" }]);
  const stat = c.excessStat(run.trades);
  assert.equal(stat.n, 0);
  assert.equal(stat.m, null);
});

test("R4 the statistic: m and the month-clustered SE, hand-worked", () => {
  // x 1, 3 | 2, 6 in two months: m 3, s = -2 and 2, S = 8, SE = sqrt(2 / 1 x 8) / 4 = 1
  const a = c.clusterStat([1, 3, 2, 6], ["A", "A", "B", "B"]);
  assert.deepEqual([a.n, a.m, a.G, a.se, a.t], [4, 3, 2, 1, 3]);
  // x 1 | 2 | 3, 6 in three months: m 3, s = -2, -1, 3, S = 14, SE = sqrt(3 / 2 x 14) / 4
  const b = c.clusterStat([1, 2, 3, 6], ["A", "B", "C", "C"]);
  assert.equal(b.G, 3);
  near(b.se, Math.sqrt(21) / 4);
  near(b.t, 3 / (Math.sqrt(21) / 4));
  // one month: the SE is empty
  const one = c.clusterStat([1, 2], ["A", "A"]);
  assert.deepEqual([one.n, one.m, one.G, one.se, one.t], [2, 1.5, 1, null, null]);
  // the first-trade order of the months does not change S
  near(c.clusterStat([2, 6, 1, 3], ["B", "B", "A", "A"]).se, 1);
});

test("R4 the excess uses only the trades with a null value, and R4's order is by day, then by instrument", () => {
  const t = (net5, value, mo) => ({ net5, nul: { value }, mo });
  const s = c.excessStat([t(2, 1, 1), t(9, null, 1), t(4, 1, 2), t(3, 2, 2)]); // x = 1, 3, 1: months 1 | 2, 2
  assert.equal(s.n, 3);
  near(s.m, 5 / 3);
  assert.equal(s.G, 2);
  const mk = (t0, ix) => ({ t0, ix });
  assert.deepEqual(c.poolTrades([{ trades: [mk(5, 1), mk(3, 1)] }, { trades: [mk(5, 0), mk(9, 0)] }]).map((x) => [x.t0, x.ix]), [[3, 1], [5, 0], [5, 1], [9, 0]]);
});

test("the value statistic (R8's m at 1 and 5 bps) counts every trade, null or not", () => {
  const t = (net1, mo) => ({ net1, nul: { value: null }, mo });
  const s = c.valueStat([t(1, 1), t(3, 1), t(2, 2), t(6, 2)], "net1");
  assert.deepEqual([s.n, s.m, s.G, s.se], [4, 3, 2, 1]);
});

// ---------------------------------------------------------------------------------------------------------------------
// R5, R7. The verdict and page 1
// ---------------------------------------------------------------------------------------------------------------------

test("R5 verdict: KEEP, DROP, both (KEEP), WAIT, an empty SE, and look 6", () => {
  // look 1: k 2.79, d 2.69, B 0.15; SE 0.05: KEEP needs m > 0.1395, DROP needs m < 0.15 - 0.1345 = 0.0155
  assert.equal(c.verdictOf(1, 0.14, 0.05), "KEEP");
  assert.equal(c.verdictOf(1, 0.139, 0.05), "WAIT");
  assert.equal(c.verdictOf(1, 0.01, 0.05), "DROP");
  assert.equal(c.verdictOf(1, 0.02, 0.05), "WAIT");
  // both hold when SE is small: SE 0.01: m > 0.0279 and m + 0.0269 < 0.15
  assert.equal(c.verdictOf(1, 0.05, 0.01), "KEEP");
  assert.equal(c.verdictOf(1, -0.2, 0.01), "DROP");
  // an empty SE, and look 6's words
  assert.equal(c.verdictOf(1, 5, null), "WAIT");
  assert.equal(c.verdictOf(6, 5, null), "TOO FEW TO TELL");
  assert.equal(c.verdictOf(6, 0.1, 0.05), "TOO FEW TO TELL");
  assert.equal(c.verdictOf(6, 0.16, 0.05), "KEEP"); // 0.16 - 3.05 x 0.05 = 0.0075 > 0
  assert.equal(c.verdictOf(6, 0.15, 0.05), "TOO FEW TO TELL"); // 0.15 - 0.1525 < 0
  // look 3's bars: k 3.03, d 2.93
  assert.equal(c.verdictOf(3, 0.1516, 0.05), "KEEP");
  assert.equal(c.verdictOf(3, 0.1514, 0.05), "WAIT");
  assert.equal(c.verdictOf(3, 0.0034, 0.05), "DROP"); // 0.0034 + 0.1465 = 0.1499 < 0.15
  assert.equal(c.verdictOf(3, 0.0036, 0.05), "WAIT");
  // exactly on a bar is no KEEP and no DROP: m - k x SE = 0 for 2.79 and SE 1; m + d x SE = B for m = B - 2.69 x 0.125
  assert.equal(c.verdictOf(1, 2.79, 1), "WAIT");
  const onDrop = 0.15 - 2.69 * 0.125;
  assert.equal(onDrop + 2.69 * 0.125, 0.15); // exact in doubles
  assert.equal(c.verdictOf(1, onDrop, 0.125), "WAIT");
  assert.equal(c.verdictOf(1, onDrop - 1e-9, 0.125), "DROP");
});

test("R7 the fixed sentence: when m at 1 bp clears and the excess does not, and the reverse", () => {
  const big = { m: 0.5, se: 0.1 }; // clears at look 1: 0.5 - 0.279 > 0
  const small = { m: 0.2, se: 0.1 }; // does not: 0.2 - 0.279 < 0
  assert.equal(c.sentenceFor(1, small, big), "being long those 4 days paid, but the turn did not clearly beat the rest of the month");
  assert.equal(c.sentenceFor(1, big, small), "the turn beat the rest of the month, but the trade did not clearly pay after costs");
  assert.equal(c.sentenceFor(1, big, big), null);
  assert.equal(c.sentenceFor(1, small, small), null);
  assert.equal(c.sentenceFor(1, small, { m: 5, se: null }), null); // an empty SE clears nothing
});

// ---------------------------------------------------------------------------------------------------------------------
// R10. The placebo
// ---------------------------------------------------------------------------------------------------------------------

test("R10 placebo on the dense calendar: three made-up turns, their nulls and the statistic, hand-worked", () => {
  const S = formulaSeries("T", DENSE_DAYS);
  const p = c.placeboFor(S, 0, MAY_2000);
  // made-up months (days - 10) end at bars 5, 28, 49, 70, 84; turns at 28, 49, 70; none touches a real window (20-23, 41-44, 64-67, 84)
  assert.deepEqual(p.counts, { months: 5, early: 1, ignored: 0, pastEnd: 1, short: 0, hole: 0 });
  assert.equal(p.skipped, 0);
  assert.deepEqual(p.trades.map((t) => [t.k0, t.entry, t.risk]), [[28, 128, 8], [49, 149, 8], [70, 170, 8]]);
  assert.deepEqual(p.trades.map((t) => c.dateOf(t.t0)), ["2000-02-10", "2000-03-10", "2000-04-10"]); // the real entry days
  assert.deepEqual(p.trades.map((t) => c.dateOf(t.madeUp)), ["2000-01-31", "2000-02-29", "2000-03-31"]);
  // the null of the first turn: candidates 02-11 .. 03-11 are bars 29-49 (21); real windows 20-23, 41-44, 64-67 and made-up
  // windows 5-8, 28-31, 49-52, 70-73, 84 leave bars 32-37 and 45
  const [t1, t2, t3] = p.trades;
  assert.equal(t1.nul.all, 21);
  assert.deepEqual(t1.nul.keptDays.map(c.dateOf), ["2000-02-16", "2000-02-17", "2000-02-18", "2000-02-21", "2000-02-22", "2000-02-23", "2000-03-06"]);
  const net = (k, gross, cost5) => gross / (100 + k) - cost5;
  const null1 = [32, 33, 34, 35, 36, 37, 45].reduce((s, k) => s + net(k, 64, 0.008), 0) / 7; // rho 8/128: gross 64/(100+k), 5 x 16/1e4
  near(t1.nul.value, null1);
  assert.equal(t2.nul.all, 20); // 03-11 .. 04-09: bars 50-69
  assert.deepEqual(t2.nul.keptDays.map(c.dateOf), ["2000-03-16", "2000-03-17", "2000-03-20", "2000-03-21", "2000-03-22", "2000-03-23", "2000-03-24", "2000-03-27"]);
  const null2 = [53, 54, 55, 56, 57, 58, 59, 60].reduce((s, k) => s + net(k, 74.5, 0.0093125), 0) / 8; // rho 8/149
  near(t2.nul.value, null2);
  assert.equal(t3.nul.all, 11); // 04-11 .. 05-10: bars 71-84 with k + 3 < 85 gives 71-81
  assert.deepEqual(t3.nul.keptDays.map(c.dateOf), ["2000-04-14", "2000-04-17", "2000-04-18", "2000-04-19", "2000-04-20", "2000-04-21", "2000-04-24"]);
  const null3 = [74, 75, 76, 77, 78, 79, 80].reduce((s, k) => s + net(k, 85, 0.010625), 0) / 7; // rho 8/170
  near(t3.nul.value, null3);
  // the turns' own values: gross 0.5, cost1 = entry / 8 / 1e4
  near(t1.net5, 0.5 - 5 * (128 / 8 / 1e4)); // 0.492
  near(t2.net5, 0.5 - 5 * (149 / 8 / 1e4)); // 0.4906875
  near(t3.net5, 0.5 - 5 * (170 / 8 / 1e4)); // 0.489375
  // the statistic: x = net5 - null, one trade in each made-up month (Jan, Feb, Mar 2000)
  const x = [t1.net5 - null1, t2.net5 - null2, t3.net5 - null3];
  const m = (x[0] + x[1] + x[2]) / 3;
  const stat = c.excessStat(p.trades);
  assert.equal(stat.n, 3);
  assert.equal(stat.G, 3);
  near(stat.m, m);
  near(stat.se, Math.sqrt((3 / 2) * x.reduce((s, v) => s + (v - m) * (v - m), 0)) / 3);
  assert.deepEqual(p.trades.map((t) => t.mo), [24000, 24001, 24002]); // made-up months: January, February, March 2000
});

test("R10 placebo: a made-up turn that touches a real window bar is skipped and counted", () => {
  // a bar every 5 days from 2000-01-01: the real month ends 6, 11, 18, 24, 30, 36, 42 have windows 6-9, 11-14, 18-21, 24-27,
  // 30-33, 36-39, 42; the made-up month ends at bars 1, 8, 13, 20, 26, 32, 38, 42, and the turns at 26, 32 and 38 touch them
  const days = Array.from({ length: 43 }, (_, i) => D("2000-01-01") + 5 * i);
  assert.equal(c.dateOf(days[42]), "2000-07-29");
  const S = formulaSeries("T", days);
  const p = c.placeboFor(S, 0, 12 * 2000 + 7); // endMonth: August 2000
  assert.deepEqual(p.counts, { months: 8, early: 4, ignored: 0, pastEnd: 1, short: 0, hole: 0 });
  assert.equal(p.skipped, 3);
  assert.equal(p.trades.length, 0);
  // the same turns are real trades of the line itself (no skip there)
  assert.equal(c.runTom(S, true, 12 * 2000 + 7).trades.length > 0, true);
});

// ---------------------------------------------------------------------------------------------------------------------
// R13. The trade row
// ---------------------------------------------------------------------------------------------------------------------

test("R13 the trade row: the fields, in order, with the dates as text and the null as null", () => {
  const S = formulaSeries("T", DENSE_DAYS);
  const t = c.lineFor(S, 0, true, MAY_2000).trades[0];
  const r = c.rowOf(t);
  assert.deepEqual(Object.keys(r), ["index", "entryDate", "entry", "risk", "kind", "exitDate", "price", "gap", "gross", "net5", "net1", "nullValue", "kept", "all", "keptDays"]);
  assert.deepEqual([r.index, r.entryDate, r.entry, r.risk, r.kind, r.exitDate, r.price, r.gap, r.kept, r.all], ["T", "2000-02-29", 141, 8, "time", "2000-03-03", 145, false, 16, 22]);
  assert.equal(r.keptDays.length, 16);
  assert.equal(r.keptDays[0], "2000-03-06");
  const p = c.rowOf(c.placeboFor(S, 0, MAY_2000).trades[0]);
  assert.equal(Object.keys(p).at(-1), "madeUpEntryDate");
  assert.equal(p.madeUpEntryDate, "2000-01-31");
  const none = c.rowOf(c.lineFor(formulaSeries("T", DENSE_DAYS.slice(0, 48)), 0, true, MAY_2000).trades[0]);
  assert.equal(none.nullValue, null);
  assert.deepEqual([none.kept, none.all, none.keptDays], [0, 3, []]);
});

// ---------------------------------------------------------------------------------------------------------------------
// One look, computed on made-up series: the sample, the order, the lines
// ---------------------------------------------------------------------------------------------------------------------

// Weekday bars 2011-06-01 .. 2012-03-30 on 7 made-up indices (the first 5 judged): the turns whose ke is 2012-01-01 or later
// are those entered 2011-12-30 (ke 2012-01-04) and 2012-01-31 (ke 2012-02-03); endMonth March 2012 ends the series' turns there.
const LOOK_DAYS = weekdays("2011-06-01", "2012-03-30");
const LOOK_END = 12 * 2012 + 2;
const lookSeries = () => ["A", "B", "C", "D", "E", "X", "Y"].map((n) => formulaSeries(n, LOOK_DAYS));

test("a look's sample is the turns whose ke is dated 2012-01-01 or later, in R4's order, for each line", () => {
  const look = c.computeLook(lookSeries(), 1, LOOK_END);
  const toms = look.rows.TOMS;
  assert.deepEqual(toms.map((r) => `${r.entryDate} ${r.index}`), [
    ...["A", "B", "C", "D", "E"].map((n) => `2011-12-30 ${n}`),
    ...["A", "B", "C", "D", "E"].map((n) => `2012-01-31 ${n}`),
  ]);
  assert.deepEqual(look.rows.TOM.map((r) => r.entryDate), toms.map((r) => r.entryDate));
  assert.deepEqual(look.rows.TOMS7.map((r) => `${r.entryDate} ${r.index}`), ["2011-12-30 X", "2011-12-30 Y", "2012-01-31 X", "2012-01-31 Y"]);
  assert.equal(toms[0].exitDate, "2012-01-04");
  assert.equal(look.rows.PLACEBO.every((r) => r.madeUpEntryDate !== undefined), true);
  // the placebo's sample is by the real day of ke too
  // the placebo's sample is by the real day of ke too: the made-up December ends on 2012-01-10 (made-up 2011-12-31), January
  // on 02-10; the made-up turns of 2011 end before 2012 and the made-up February's turn is past the end
  assert.deepEqual(
    look.rows.PLACEBO.map((r) => `${r.entryDate} ${r.madeUpEntryDate}`),
    [...Array(5).fill("2012-01-10 2011-12-31"), ...Array(5).fill("2012-02-10 2012-01-31")],
  );
  assert.equal(look.excess.n, 10);
  assert.equal(look.excess.G, 2);
  assert.equal(look.expectedG, 168);
  assert.equal(look.verdict, c.verdictOf(1, look.excess.m, look.excess.se));
  assert.deepEqual(look.bars, { k: 2.79, d: 2.69, B: 0.15 });
  assert.equal(c.computeLook(lookSeries(), 3, LOOK_END).expectedG, 192);
  assert.equal(look.counts.length, 7);
  assert.deepEqual(look.counts.map((x) => x.index), ["A", "B", "C", "D", "E", "X", "Y"]);
  near(look.m5.m, toms.reduce((s, r) => s + r.net5, 0) / 10);
  near(look.m1.m, toms.reduce((s, r) => s + r.net1, 0) / 10);
});

test("the sample is by the turn's last bar ke, not by the exit bar: a stop on the entry bar before 2012 keeps the turn in", () => {
  const bars = formulaBars(LOOK_DAYS);
  const kDec = LOOK_DAYS.indexOf(D("2011-12-30"));
  bars[kDec].l = bars[kDec].o - 50; // far under the stop (entry - 8): the entry bar itself stops the turn
  const series = [c.makeSeries("A", bars), ...lookSeries().slice(1)];
  const look = c.computeLook(series, 1, LOOK_END);
  const a = look.rows.TOMS[0];
  assert.deepEqual([a.index, a.entryDate, a.kind, a.exitDate], ["A", "2011-12-30", "stop", "2011-12-30"]);
  assert.equal(look.rows.TOMS.length, 10); // still in the sample: its ke is 2012-01-04
  assert.deepEqual([look.rows.TOM[0].kind, look.rows.TOM[0].exitDate], ["time", "2012-01-04"]);
});

// ---------------------------------------------------------------------------------------------------------------------
// The comparison with the engine
// ---------------------------------------------------------------------------------------------------------------------

// What the engine would write for the same look, made from the checker's own rows and numbers.
function engineFor(look, files) {
  const e = look.excess;
  return {
    run: { verdict: look.verdict, excess: { n: e.n, m: e.m, se: e.se, G: e.G, t: e.t, lo: 0, hi: 0 }, opened: files, sentence: look.sentence },
    trades: JSON.parse(JSON.stringify(look.rows)),
  };
}
const FILES = [{ file: "f1", bytes: 1, sha256: "a".repeat(64) }];

test("the comparison: agreement, a difference in each judged field, and the lines beside", () => {
  const look = { ...c.computeLook(lookSeries(), 1, LOOK_END), files: FILES };
  const same = c.compareLook(look, engineFor(look, FILES));
  assert.equal(same.agree, true);
  assert.equal(same.agreeJudged, true);
  assert.equal(same.items.length, 8);
  assert.deepEqual(same.notes, []);
  // within 1e-9 is agreement; 1e-7 is not
  const near1 = engineFor(look, FILES);
  near1.trades.TOMS[3].net5 += 1e-10;
  near1.trades.TOMS[3].nullValue += 1e-10;
  assert.equal(c.compareLook(look, near1).agree, true);
  const far1 = engineFor(look, FILES);
  far1.trades.TOMS[3].net5 += 1e-7;
  const r = c.compareLook(look, far1);
  assert.equal(r.agreeJudged, false);
  assert.match(r.items.find((i) => !i.ok).detail, /row 3 .*net5/);
  // every other field of a judged row
  for (const [field, value] of [["index", "Z"], ["entryDate", "2011-12-29"], ["entry", 1], ["risk", 1], ["kind", "stop"], ["exitDate", "2012-01-05"], ["price", 1], ["gap", true], ["kept", 1], ["all", 1], ["keptDays", []], ["nullValue", null], ["gross", 9], ["net1", 9]]) {
    const e = engineFor(look, FILES);
    e.trades.TOMS[0][field] = value;
    assert.equal(c.compareLook(look, e).agreeJudged, false, field);
  }
  // exact fields are exact: an entry off by 1e-10 is a difference, a net5 off by 1e-10 is not
  const e2 = engineFor(look, FILES);
  e2.trades.TOMS[0].entry += 1e-10;
  assert.equal(c.compareLook(look, e2).agreeJudged, false);
  // a row missing, an extra row, the verdict, n, G, m, SE
  const e3 = engineFor(look, FILES);
  e3.trades.TOMS.pop();
  assert.equal(c.compareLook(look, e3).agreeJudged, false);
  for (const [k, v] of [["verdict", "KEEP"]]) {
    const e = engineFor(look, FILES);
    e.run[k] = look.verdict === v ? "DROP" : v;
    assert.equal(c.compareLook(look, e).agreeJudged, false, k);
  }
  for (const [k, v] of [["n", 11], ["G", 3], ["m", look.excess.m + 1e-9], ["se", look.excess.se + 1e-9]]) {
    const e = engineFor(look, FILES);
    e.run.excess[k] = v;
    assert.equal(c.compareLook(look, e).agreeJudged, false, k);
  }
  const e4 = engineFor(look, FILES);
  e4.run.excess.m += 1e-13; // a statistic's rounding is not a difference
  assert.equal(c.compareLook(look, e4).agree, true);
  // a difference beside the judged lines: not agreement, but the judged lines agree
  const e5 = engineFor(look, FILES);
  e5.trades.TOM[0].net5 += 1;
  const r5 = c.compareLook(look, e5);
  assert.deepEqual([r5.agree, r5.agreeJudged], [false, true]);
  const e6 = engineFor(look, [{ file: "other", bytes: 1, sha256: "b".repeat(64) }]);
  assert.deepEqual([c.compareLook(look, e6).agree, c.compareLook(look, e6).agreeJudged], [false, true]);
  // page 1's fixed sentence: the engine's none (null or empty) is the checker's none; a sentence the checker does not have is a difference
  const e7 = engineFor(look, FILES);
  e7.run.sentence = "";
  assert.equal(look.sentence === null ? c.compareLook(look, e7).agree : c.compareLook(look, e7).agreeJudged, true);
  const s1 = "being long those 4 days paid, but the turn did not clearly beat the rest of the month";
  e7.run.sentence = look.sentence === s1 ? "the turn beat the rest of the month, but the trade did not clearly pay after costs" : s1;
  const r7 = c.compareLook(look, e7);
  assert.deepEqual([r7.agree, r7.agreeJudged], [false, true]);
  assert.match(r7.items.find((i) => !i.ok).name, /sentence/);
});

test("the comparison: a name missing from what R12 requires stops it; one beside is a note", () => {
  const look = { ...c.computeLook(lookSeries(), 1, LOOK_END), files: FILES };
  const noVerdict = engineFor(look, FILES);
  delete noVerdict.run.verdict;
  assert.throws(() => c.compareLook(look, noVerdict), /run\.json has no "verdict"/);
  const noExcess = engineFor(look, FILES);
  delete noExcess.run.excess.se;
  assert.throws(() => c.compareLook(look, noExcess), /excess has no "se"/);
  const noToms = engineFor(look, FILES);
  delete noToms.trades.TOMS;
  assert.throws(() => c.compareLook(look, noToms), /trades\.json has no "TOMS"/);
  const noBeside = engineFor(look, FILES);
  delete noBeside.trades.TOMS7;
  delete noBeside.trades.PLACEBO;
  delete noBeside.run.opened;
  const r = c.compareLook(look, noBeside);
  assert.equal(r.agree, true);
  assert.equal(r.notes.length, 3);
  assert.match(r.notes.join(" "), /TOMS7/);
});

test("an empty SE agrees with an empty SE", () => {
  const st = c.compareStat("s", { n: 1, G: 1, m: 0.5, se: null }, { n: 1, G: 1, m: 0.5, se: null });
  assert.equal(st.ok, true);
  assert.equal(c.compareStat("s", { n: 1, G: 1, m: 0.5, se: null }, { n: 1, G: 1, m: 0.5, se: 0.1 }).ok, false);
});

test("the explore comparison reads an engine folder (--against) and refuses another mode's", () => {
  const dir = tmp("engine");
  const S = formulaSeries("T", DENSE_DAYS);
  const trades = c.poolTrades([c.lineFor(S, 0, true, MAY_2000)]);
  const rows = trades.map(c.rowOf);
  const stat = c.excessStat(trades);
  fs.writeFileSync(path.join(dir, "trades.json"), JSON.stringify({ TOMS: rows }));
  fs.writeFileSync(path.join(dir, "run.json"), JSON.stringify({ mode: "--sunday", excess: { n: stat.n, m: stat.m, se: stat.se, G: stat.G }, opened: FILES }));
  const items = c.compareExplore("--sunday", { TOMS: rows }, { TOMS: stat }, dir, FILES);
  assert.equal(items.every((i) => i.ok), true);
  const wrong = c.compareExplore("--check2", { TOMS: rows, TOM: rows }, { TOMS: stat, TOM: stat }, dir, FILES);
  assert.equal(wrong.find((i) => i.name === "the engine's run is this mode").ok, false);
  assert.equal(wrong.some((i) => !i.ok), true);
  // the engine's newest explore runs write the mode without the dashes ("sunday"): the same mode
  fs.writeFileSync(path.join(dir, "run.json"), JSON.stringify({ mode: "sunday", excess: { n: stat.n, m: stat.m, se: stat.se, G: stat.G }, opened: FILES }));
  assert.equal(c.compareExplore("--sunday", { TOMS: rows }, { TOMS: stat }, dir, FILES).every((i) => i.ok), true);
  assert.equal(c.compareExplore("--check2", { TOMS: rows, TOM: rows }, { TOMS: stat, TOM: stat }, dir, FILES).find((i) => i.name === "the engine's run is this mode").ok, false);
  fs.rmSync(dir, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------------------------------------------------
// R13. The gate, in a made-up git repository
// ---------------------------------------------------------------------------------------------------------------------

const gitIn = (root, ...args) =>
  execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@t.t", "-c", "commit.gpgsign=false", ...args], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });

// A repository with apps/poller/tomh holding two files, a FROZEN.sha256 that is right, one commit and the tag tomh-freeze-1.
function makeRepo() {
  const root = tmp("repo");
  gitIn(root, "init", "-q");
  gitIn(root, "config", "core.autocrlf", "false"); // the real folder is -text in .gitattributes: its bytes are never converted
  const folder = path.join(root, "apps", "poller", "tomh");
  fs.mkdirSync(path.join(folder, "check"), { recursive: true });
  fs.writeFileSync(path.join(folder, "rules.md"), "the rules\n");
  fs.writeFileSync(path.join(folder, "check", "check.cjs"), "// the checker\n");
  const list = [
    ...["apps/poller/tomh/check/check.cjs", "apps/poller/tomh/rules.md"].map((f) => `${sha(fs.readFileSync(path.join(root, ...f.split("/"))))}  ${f}`),
    "node v24.13.0",
    `xz 5.8.2 ${sha(fs.readFileSync(XZ))}`,
    `liblzma-5.dll ${sha(fs.readFileSync(DLL))}`,
  ];
  fs.writeFileSync(path.join(folder, "FROZEN.sha256"), list.join("\n") + "\n");
  gitIn(root, "add", "-A");
  gitIn(root, "commit", "-q", "-m", "freeze");
  gitIn(root, "tag", "tomh-freeze-1");
  return { root, folder };
}

test("the gate passes on a clean, tagged, listed folder and returns HEAD, and refuses each way it can fail", () => {
  const repo = makeRepo();
  const listPath = path.join(repo.folder, "FROZEN.sha256");
  const original = fs.readFileSync(listPath, "utf8");
  const head = gitIn(repo.root, "rev-parse", "HEAD").trim();
  const gate = (L = 1, extra = {}) => c.checkFreeze(L, { repo: repo.root, folder: repo.folder, ...extra });
  const refused = (what, re, L = 1, extra = {}) => assert.throws(() => gate(L, extra), (e) => /^refused: /.test(e.message) && re.test(e.message), what);
  const git = (...args) => gitIn(repo.root, ...args);
  const commitAll = () => {
    git("add", "-A");
    git("commit", "-q", "-m", "later");
    git("tag", "-f", "tomh-freeze-1");
  };
  const back = () => {
    git("reset", "-q", "--hard", head);
    git("tag", "-f", "tomh-freeze-1");
  };
  // the list's own lines: a list that is wrong, written over the right one (the folder is then also not clean)
  const withList = (what, edit, re, extra) => {
    fs.writeFileSync(listPath, edit(original));
    try {
      refused(what, re, 1, extra);
    } finally {
      fs.writeFileSync(listPath, original);
    }
  };

  assert.deepEqual(gate(), { head });

  // the tag: absent, another look's, the look's own among several, and on an older commit
  git("tag", "-d", "tomh-freeze-1");
  refused("no tag at HEAD", /no tag tomh-freeze-1/);
  git("tag", "tomh-freeze-2");
  refused("another look's tag", /no tag tomh-freeze-1/);
  assert.deepEqual(gate(2), { head }); // look 2 takes its own tag
  git("tag", "tomh-freeze-1");
  assert.deepEqual(gate(), { head });
  fs.writeFileSync(path.join(repo.root, "elsewhere.txt"), "x");
  commitAll();
  git("tag", "-f", "tomh-freeze-1", head); // the tag stays on the freeze commit while HEAD moves on
  refused("the tag on an older commit", /no tag tomh-freeze-1/);
  back();
  assert.deepEqual(gate(), { head });

  // clean: an untracked file in the folder, a changed tracked file
  const stray = path.join(repo.folder, "stray.txt");
  fs.writeFileSync(stray, "x");
  refused("an untracked file in the folder", /is not clean.*stray\.txt is not on the list/);
  fs.rmSync(stray);
  fs.appendFileSync(path.join(repo.folder, "rules.md"), "edit\n");
  refused("a changed tracked file", /is not clean.*rules\.md differs from the list/);
  git("checkout", "-q", "--", ".");
  assert.deepEqual(gate(), { head });

  // clean and tagged, but a file differs from the list, or the folder holds a file the list does not name
  fs.appendFileSync(path.join(repo.folder, "rules.md"), "edit\n");
  commitAll();
  refused("a file committed after the list", /rules\.md differs from the list/);
  back();
  fs.writeFileSync(path.join(repo.folder, "check", "extra.cjs"), "x");
  commitAll();
  refused("a file of the folder that the list does not name", /check\/extra\.cjs is not on the list/);
  back();
  assert.deepEqual(gate(), { head });

  // the list: a file named that is missing, twice, outside the folder, a line of no known form
  withList("a file named that is missing", (t) => t + `${"c".repeat(64)}  apps/poller/tomh/gone.txt\n`, /gone\.txt is on the list but missing/);
  withList("a file named twice", (t) => t + t.split("\n")[0] + "\n", /is on the list twice/);
  withList("a file outside the folder", (t) => t + `${"c".repeat(64)}  apps/other/file.txt\n`, /is not a file of the frozen folder/);
  withList("a line of an unknown form", (t) => t + "hello\n", /not of a known form/);
  // Node, xz and liblzma-5.dll
  withList("no node line", (t) => t.replace(/^node .*\n/m, ""), /no node line/);
  withList("another Node in the list", (t) => t.replace("node v24.13.0", "node v24.12.0"), /Node is v24\.13\.0, the list says v24\.12\.0/);
  refused("another Node running", /Node is v24\.12\.0/, 1, { nodeVersion: "v24.12.0" });
  withList("a wrong xz hash", (t) => t.replace(/^xz 5\.8\.2 [0-9a-f]{64}$/m, `xz 5.8.2 ${"0".repeat(64)}`), /xz\.exe differs from the list/);
  withList("a wrong xz version in the list", (t) => t.replace("xz 5.8.2 ", "xz 5.8.1 "), /the list's xz is 5\.8\.1/);
  // xz --version must say 5.8.2 for xz (first line) and for liblzma (second line); CRLF is read. versionText stands in for xz's output.
  const versionRe = /xz --version does not report 5\.8\.2 for xz and liblzma/;
  refused("xz says 5.8.1", versionRe, 1, { versionText: "xz (XZ Utils) 5.8.1\nliblzma 5.8.2\n" });
  refused("liblzma says 5.8.1", versionRe, 1, { versionText: "xz (XZ Utils) 5.8.2\nliblzma 5.8.1\n" });
  refused("the lines the other way round", versionRe, 1, { versionText: "liblzma 5.8.2\nxz (XZ Utils) 5.8.2\n" });
  assert.deepEqual(gate(1, { versionText: "xz (XZ Utils) 5.8.2\r\nliblzma 5.8.2\r\n" }), { head });
  // the real call: an xz that is the list's by hash but does not say 5.8.2 (node.exe stands in: its --version is "v24...")
  withList(
    "xz --version that does not say 5.8.2",
    (t) => t.replace(/^xz 5\.8\.2 [0-9a-f]{64}$/m, `xz 5.8.2 ${sha(fs.readFileSync(process.execPath))}`),
    versionRe,
    { xz: process.execPath },
  );
  withList("a wrong liblzma hash", (t) => t.replace(/^liblzma-5\.dll [0-9a-f]{64}$/m, `liblzma-5.dll ${"0".repeat(64)}`), /liblzma-5\.dll differs from the list/);
  withList("no liblzma line", (t) => t.replace(/^liblzma-5\.dll .*\n/m, ""), /no liblzma-5\.dll line/);
  assert.deepEqual(gate(), { head });
  fs.rmSync(repo.root, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------------------------------------------------
// R13. runs.log and the engine's look
// ---------------------------------------------------------------------------------------------------------------------

const HEAD = "d".repeat(40);

// An output root with a Check 1 run, a look 1 run (and a look 2 line if asked), and a runs.log that records them.
function makeOut({ check1 = {}, look1 = {}, look2 = false, mutate } = {}) {
  const root = tmp("out");
  const mk = (name, files) => {
    fs.mkdirSync(path.join(root, name), { recursive: true });
    for (const [f, text] of Object.entries(files)) fs.writeFileSync(path.join(root, name, f), text);
    return Object.fromEntries(Object.entries(files).map(([f, text]) => [f, sha(Buffer.from(text))]));
  };
  const c1 = mk("check1-2026-12-05T10-00-00-000Z", { "run.json": '{"mode":"--check1"}' });
  const l1 = mk("look1-2026-12-05T10-05-00-000Z", { "run.json": '{"verdict":"WAIT"}', "trades.json": '{"TOMS":[]}' });
  const entry = (mode, look, folder, commit, verdict, shas) => ({ mode, look, instant: "2026-12-05T10:00:00.000Z", folder: path.join(root, folder), commit, verdict, runJsonSha256: shas["run.json"], tradesJsonSha256: shas["trades.json"] ?? null });
  const lines = [
    { ...entry("check1", 1, "check1-2026-12-05T10-00-00-000Z", HEAD, "PASSED", c1), ...check1 },
    { ...entry("look", 1, "look1-2026-12-05T10-05-00-000Z", HEAD, "WAIT", l1), ...look1 },
  ];
  if (look2) {
    const c2 = mk("check1-2027-01-15T10-00-00-000Z", { "run.json": '{"mode":"--check1"}' });
    const l2 = mk("look2-2027-01-15T10-05-00-000Z", { "run.json": '{"verdict":"WAIT"}', "trades.json": '{"TOMS":[]}' });
    lines.push(entry("check1", 2, "check1-2027-01-15T10-00-00-000Z", HEAD, "PASSED", c2), entry("look", 2, "look2-2027-01-15T10-05-00-000Z", HEAD, "WAIT", l2));
  }
  if (mutate) mutate({ root, lines });
  // an entry {raw: "..."} is written as it is, so that a line that is not JSON can be made
  fs.writeFileSync(path.join(root, "runs.log"), lines.map((l) => (l.raw !== undefined ? l.raw : JSON.stringify(l))).join("\n") + "\n");
  return root;
}

test("runs.log: the engine's look 1 is found when Check 1 PASSED at HEAD and the hashes hold", () => {
  const root = makeOut();
  const r = c.findEngineRun(1, HEAD, { outRoot: root });
  assert.equal(path.basename(r.folder), "look1-2026-12-05T10-05-00-000Z");
  assert.equal(r.run.verdict, "WAIT");
  assert.deepEqual(r.trades, { TOMS: [] });
  fs.rmSync(root, { recursive: true, force: true });
});

test("runs.log: the dashed mode names the engine's run.json uses are read too, and the look numbers may be text", () => {
  const root = makeOut({ check1: { mode: "--check1", look: "1" }, look1: { mode: "--look", look: "1" } });
  assert.equal(path.basename(c.findEngineRun(1, HEAD, { outRoot: root }).folder), "look1-2026-12-05T10-05-00-000Z");
  fs.rmSync(root, { recursive: true, force: true });
});

test("runs.log: each missing or wrong line refuses", () => {
  const refuse = (what, opts, re, L = 1, head = HEAD) => {
    const root = makeOut(opts);
    assert.throws(() => c.findEngineRun(L, head, { outRoot: root }), (e) => /^refused: /.test(e.message) && re.test(e.message), what);
    fs.rmSync(root, { recursive: true, force: true });
  };
  refuse("Check 1 TRIPPED", { check1: { verdict: "TRIPPED" } }, /no PASSED Check 1/);
  refuse("Check 1 at another commit", { check1: { commit: "e".repeat(40) } }, /no PASSED Check 1/);
  refuse("Check 1's run.json changed", { check1: { runJsonSha256: "0".repeat(64) } }, /no PASSED Check 1/);
  refuse("no Check 1 line", { mutate: ({ lines }) => lines.shift() }, /no PASSED Check 1/);
  refuse("Check 1's folder missing", { mutate: ({ root }) => fs.rmSync(path.join(root, "check1-2026-12-05T10-00-00-000Z"), { recursive: true }) }, /no PASSED Check 1/);
  refuse("Check 1's folder outside the root", { check1: { folder: path.join(os.tmpdir(), "check1-x") } }, /no PASSED Check 1/);
  refuse("no engine look line", { mutate: ({ lines }) => lines.pop() }, /0 lines of the engine's look 1/);
  refuse("two engine look lines", { mutate: ({ lines }) => lines.push({ ...lines[1] }) }, /2 lines of the engine's look 1/);
  refuse("the engine's look at another commit", { look1: { commit: "e".repeat(40) } }, /not run at HEAD/);
  refuse("the engine's folder is not a look1-* folder", { look1: { folder: path.join(os.tmpdir(), "look1-x") } }, /not a look1-\* folder/);
  refuse("the engine's run.json changed", { look1: { runJsonSha256: "0".repeat(64) } }, /differs from runs\.log's SHA-256/);
  refuse("the engine's trades.json changed", { look1: { tradesJsonSha256: "0".repeat(64) } }, /differs from runs\.log's SHA-256/);
  refuse("the checker's output already there", { mutate: ({ root }) => fs.writeFileSync(path.join(root, "look1-2026-12-05T10-05-00-000Z", "check-run.json"), "{}") }, /already in the engine's look folder/);
  refuse("a runs.log line that is not JSON", { mutate: ({ lines }) => lines.push({ raw: "not json" }) }, /runs\.log line 3 is not JSON/);
  // folders inside the root but of the wrong kind: the engine's look in a check1-* folder, Check 1 in a look1-* folder
  refuse("the engine's look in a check1-* folder", { mutate: ({ root, lines }) => (lines[1].folder = path.join(root, "check1-2026-12-05T10-00-00-000Z")) }, /not a look1-\* folder/);
  refuse(
    "Check 1 in a look1-* folder",
    {
      mutate: ({ root, lines }) => {
        lines[0].folder = path.join(root, "look1-2026-12-05T10-05-00-000Z");
        lines[0].runJsonSha256 = sha(Buffer.from('{"verdict":"WAIT"}')); // that folder's run.json, so only the folder's kind is wrong
      },
    },
    /no PASSED Check 1/,
  );
});

test("runs.log: look 2 needs look 1's single WAIT line with its run.json", () => {
  const ok = makeOut({ look2: true });
  assert.equal(path.basename(c.findEngineRun(2, HEAD, { outRoot: ok }).folder), "look2-2027-01-15T10-05-00-000Z");
  fs.rmSync(ok, { recursive: true, force: true });
  const refuse = (what, opts, re) => {
    const root = makeOut({ look2: true, ...opts });
    assert.throws(() => c.findEngineRun(2, HEAD, { outRoot: root }), (e) => /^refused: /.test(e.message) && re.test(e.message), what);
    fs.rmSync(root, { recursive: true, force: true });
  };
  refuse("look 1 was a KEEP", { look1: { verdict: "KEEP" } }, /look 1 has not exactly one/);
  refuse("look 1's run.json changed", { look1: { runJsonSha256: "0".repeat(64) } }, /look 1 has not exactly one/);
  refuse("look 1's line missing", { mutate: ({ lines }) => lines.splice(1, 1) }, /look 1 has not exactly one/);
});

// ---------------------------------------------------------------------------------------------------------------------
// The look, end to end on made-up data, with the gate first
// ---------------------------------------------------------------------------------------------------------------------

test("the look: the gate and the engine's files come before any data is read; a refusal reads nothing", (t) => {
  t.mock.method(console, "log", () => {});
  let reads = 0;
  const read = () => {
    reads++;
    throw new Error("a data file was read");
  };
  assert.throws(() => c.runLook(1, { gate: () => { throw new Error("refused: gate"); }, engine: () => { throw new Error("the engine's files were read"); }, read }), /refused: gate/);
  assert.throws(() => c.runLook(1, { gate: () => ({ head: HEAD }), engine: () => { throw new Error("refused: engine"); }, read }), /refused: engine/);
  assert.equal(reads, 0);
  assert.throws(() => c.runLook(0, { gate: () => ({ head: HEAD }), read }), /usage/);
  assert.throws(() => c.runLook(7, { gate: () => ({ head: HEAD }), read }), /usage/);
  assert.throws(() => c.runLook(1.5, { gate: () => ({ head: HEAD }), read }), /usage/);
  assert.equal(reads, 0);
});

test("the look: the year gate is 2024 + L and the 12 instruments are read; the output lands in the engine's folder", (t) => {
  t.mock.method(console, "log", () => {});
  const series = lookSeries(); // 7 made-up series stand in for the 12: the first 5 are the judged
  // look 1's endMonth is January 2026 (12 x 2026); the stand-in engine wrote what the same computation gives
  const look = c.computeLook(series, 1, 12 * 2026);
  const seen = [];
  const folder = tmp("engine-look");
  const files = [{ file: "f", bytes: 1, sha256: "a".repeat(64) }];
  const engine = { folder, line: {}, ...engineFor(look, files) };
  const read = (instruments, ctx) => {
    seen.push([instruments.map((i) => i.name).join(","), ctx.Y]);
    return { series, opened: files };
  };
  const cmp = c.runLook(1, { gate: () => ({ head: HEAD }), engine: () => engine, read, manifest: new Map(), xzVersion: "xz test" });
  assert.equal(cmp.agree, true);
  assert.deepEqual(seen, [["US500,US100,UK100,FRA40,JPN225,US30,GER40,HK50,AUS200,EU50,ESP35,CHINA50", 2025]]);
  for (const f of ["check-run.json", "check-trades.json", "check-report.md"]) assert.equal(fs.existsSync(path.join(folder, f)), true, f);
  const out = JSON.parse(fs.readFileSync(path.join(folder, "check-run.json"), "utf8"));
  assert.equal(out.look, 1);
  assert.equal(out.Y, 2025);
  assert.equal(out.commit, HEAD);
  assert.equal(out.endMonth, 12 * 2026);
  assert.equal(typeof out.comparison.agree, "boolean");
  assert.equal(out.xz, "xz test");
  assert.equal(JSON.parse(fs.readFileSync(path.join(folder, "check-trades.json"), "utf8")).TOMS.length > 0, true);
  assert.match(fs.readFileSync(path.join(folder, "check-report.md"), "utf8"), /# TOMH-CHECK, look 1/);
  assert.equal(typeof cmp.agree, "boolean");
  fs.rmSync(folder, { recursive: true, force: true });
});

test("the look: a comparison that cannot be made is recorded as a failure and the checker's numbers are still written", (t) => {
  t.mock.method(console, "log", () => {});
  const folder = tmp("engine-look2");
  const series = lookSeries();
  const cmp = c.runLook(1, {
    gate: () => ({ head: HEAD }),
    engine: () => ({ folder, line: {}, run: {}, trades: {} }), // no verdict, no excess, no TOMS
    read: () => ({ series, opened: [] }),
    manifest: new Map(),
    xzVersion: "xz test",
  });
  assert.equal(cmp.agree, false);
  assert.match(cmp.items[0].detail, /run\.json has no "verdict"/);
  assert.equal(fs.existsSync(path.join(folder, "check-run.json")), true);
  fs.rmSync(folder, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------------------------------------------------
// R13. The run's guard
// ---------------------------------------------------------------------------------------------------------------------

test("R13: no run in 02:30-06:00Z or 10:25-11:15Z", () => {
  const at = (hh, mm) => c.refusedWindow(new Date(Date.UTC(2026, 11, 4, hh, mm)));
  assert.deepEqual([at(2, 29), at(2, 30), at(5, 59), at(6, 0)], [false, true, true, false]);
  assert.deepEqual([at(10, 24), at(10, 25), at(11, 14), at(11, 15)], [false, true, true, false]);
  assert.deepEqual([at(0, 0), at(15, 0), at(23, 59)], [false, false, false]);
});

// ---------------------------------------------------------------------------------------------------------------------
// The reader's whole path, and the explore modes' year gate
// ---------------------------------------------------------------------------------------------------------------------

test("a made-up file through the whole reader: decode, fold, clean, and the series' arrays", () => {
  // 1980-01-01 was a Tuesday. Records are [day from the year's start, open, close, low, high]:
  // Tue-Fri bars; Saturday flat (no bar); Sunday 01-06 held; Monday 01-07 joins it; Tuesday 01-08 flat (no bar)
  const rows = [
    [0, 100, 101, 99, 102], [1, 101, 102, 100, 103], [2, 102, 100, 99, 104], [3, 100, 103, 98, 105],
    [4, 103, 103, 103, 103], [5, 104, 106, 103, 107], [6, 106, 108, 105, 110], [7, 108, 108, 108, 108],
  ];
  const f80 = "USA500IDXUSD-1980-BID_candles_day_1.bi5";
  const { dir, manifest } = madeUpFiles({ [f80]: Buffer.concat(rows.map(([d, o, cl, l, h]) => rec(d * DAY, o, cl, l, h))) });
  const { series, opened } = c.buildSeries([US500], { instruments: [US500], Y: 1980, manifest, dayDir: dir });
  const S = series[0];
  assert.equal(S.name, "US500");
  assert.equal(S.N, 5);
  assert.deepEqual(S.day, [3652, 3653, 3654, 3655, 3658]); // 01-01, 02, 03, 04 and Monday 01-07 (Sunday's row joined it)
  assert.deepEqual(S.o, [100, 101, 102, 100, 104]); // the merged bar opens with Sunday's open
  assert.deepEqual(S.c, [101, 102, 100, 103, 108]);
  assert.deepEqual(S.h, [102, 103, 104, 105, 110]); // widened to max(high, open, close): bar 3's 105, the merged 110
  assert.deepEqual(S.l, [99, 100, 99, 98, 103]); // min(low, open, close): the merged bar's 103 is Sunday's low
  assert.deepEqual(S.mo, [23760, 23760, 23760, 23760, 23760]); // January 1980
  assert.equal(S.byDay.get(3658), 4);
  assert.deepEqual(S.drops, []);
  assert.equal(opened.length, 1);
  fs.rmSync(dir, { recursive: true, force: true });
});

test("every explore mode reads through one context: the year gate 2011, the day folder and the 309-line manifest", () => {
  assert.equal(c.EXPLORE_Y, 2011);
  const ctx = c.exploreCtx(c.JUDGED);
  assert.deepEqual([ctx.Y, ctx.dayDir, ctx.manifest.size, ctx.instruments], [2011, "F:\\polymarket-follow-research\\DUKASCOPY\\day", 309, c.JUDGED]);
  assert.equal(c.exploreCtx(c.SUNDAY).Y, 2011);
});

test("R10 placebo: a made-up turn is skipped when only its first bar, or only its last bar, touches a real window", () => {
  const D2 = (iso) => D(iso);
  const dense = (a, b) => weekdays(a, b);
  // world A: the turn's bars are 03-10, 03-17, 03-24, 03-31 (7 days apart is no hole) and only 03-31, March's last bar, is a
  // real window bar (a window is a month's last bar and the next three: 03-31, 04-03, 04-04, 04-05)
  const worldA = [...dense("2000-01-03", "2000-03-03"), D2("2000-03-10"), D2("2000-03-17"), D2("2000-03-24"), D2("2000-03-31"), ...dense("2000-04-03", "2000-04-28")];
  // world B: the turn's bars are 03-04, 03-11, 03-18, 03-25 and only 03-04 is a real window bar (February's last bar 02-29 and
  // the next three bars 03-02, 03-03, 03-04)
  const worldB = [...dense("2000-01-03", "2000-02-29"), D2("2000-03-02"), D2("2000-03-03"), D2("2000-03-04"), D2("2000-03-11"), D2("2000-03-18"), D2("2000-03-25"), D2("2000-03-31"), ...dense("2000-04-03", "2000-04-28")];
  const entries = (S, trades) => trades.map((t) => c.dateOf(S.day[t.k0]));
  for (const [days, skippedDay] of [[worldA, "2000-03-10"], [worldB, "2000-03-04"]]) {
    const S = formulaSeries("T", days);
    // the made-up calendar (days - 10) has these turns: made-up January (02-10), February (the case) and March (04-10)
    assert.deepEqual(entries(S, c.runTom(c.shiftDays(S, -10), true, MAY_2000).trades), ["2000-02-10", skippedDay, "2000-04-10"]);
    const p = c.placeboFor(S, 0, MAY_2000);
    assert.equal(p.skipped, 1);
    assert.deepEqual(p.trades.map((t) => c.dateOf(t.t0)), ["2000-02-10", "2000-04-10"]);
  }
});
