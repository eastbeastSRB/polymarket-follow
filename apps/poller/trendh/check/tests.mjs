// TRENDH-CHECK's tests: made-up data only, every expected value worked out by hand from rules.md.
// Run: node --test apps/poller/trendh/check/tests.mjs   (never reads a data file)

import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import zlib from "node:zlib";
import * as C from "./check.mjs";

const { HOUR, DAY, LIMIT } = C;
const near = (actual, expected, tol = 1e-12) => assert.ok(Math.abs(actual - expected) <= tol, `${actual} is not within ${tol} of ${expected}`);

// ---------------------------------------------------------------- builders

// Hours from [open, high, low, close] bars, one per hour from `start`.
const hoursOf = (bars, start = 0) => ({
  t: bars.map((_, k) => start + k * HOUR),
  o: bars.map((b) => b[0]),
  h: bars.map((b) => b[1]),
  l: bars.map((b) => b[2]),
  c: bars.map((b) => b[3]),
});

// Days of 24 hours each: every hour of a day opens and closes at p, high p + r, low p - r.
function build(specs) {
  const H = { t: [], o: [], h: [], l: [], c: [] };
  for (const { day, p, r } of specs) {
    for (let hour = 0; hour < 24; hour++) {
      H.t.push(day * DAY + hour * HOUR);
      H.o.push(p);
      H.h.push(p + r);
      H.l.push(p - r);
      H.c.push(p);
    }
  }
  return H;
}
const indexOf = (H, day, hour) => H.t.indexOf(day * DAY + hour * HOUR);
function patch(H, day, hour, fields) {
  const k = indexOf(H, day, hour);
  assert.ok(k >= 0, "patch: no such hour");
  for (const [f, v] of Object.entries(fields)) H[f][k] = v;
}
function drop(H, day, hour) {
  const k = indexOf(H, day, hour);
  assert.ok(k >= 0, "drop: no such hour");
  for (const f of ["t", "o", "h", "l", "c"]) H[f].splice(k, 1);
}

// The made-up coin of the engine tests, 53 days (0 .. 52):
//   days 0-19: 100 (range 10); days 20-21: 108; day 22: 95; days 23-50 and 52: 96; day 51: 97.
//   Signals: bar 20 long (close 108 > 100); bar 22 short (95 < 100); bar 51 long (97 > 96).
//   Day 51 hour 0 closes 97.5 and day 52 hour 0 closes 96.5, so a time exit one hour late differs.
function scenarioA() {
  const specs = [];
  for (let d = 0; d < 53; d++) {
    const p = d <= 19 ? 100 : d <= 21 ? 108 : d === 22 ? 95 : d === 51 ? 97 : 96;
    specs.push({ day: d, p, r: d <= 20 ? 10 : 1 });
  }
  const H = build(specs);
  patch(H, 51, 0, { c: 97.5 });
  patch(H, 52, 0, { c: 96.5 });
  return H;
}
const E_A = 53 * DAY;

const csvLine = (stamp, o, h, l, c, v = 1) => [stamp, o, h, l, c, v, Number(stamp) + 59_999, 0, 0, 0, 0, 0].join(",");

// A zip of the given entries; crc and size may be overridden to make a wrong central directory.
function buildZip(entries) {
  const parts = [];
  const directory = [];
  let offset = 0;
  for (const e of entries) {
    const name = Buffer.from(e.name);
    const data = Buffer.from(e.data);
    const method = e.method ?? 8;
    const packed = method === 8 ? zlib.deflateRawSync(data) : data;
    const crc = e.crc ?? zlib.crc32(data);
    const size = e.size ?? data.length;
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(method, 8);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(packed.length, 18);
    local.writeUInt32LE(size, 22);
    local.writeUInt16LE(name.length, 26);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(method, 10);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(packed.length, 20);
    central.writeUInt32LE(size, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt32LE(offset, 42);
    parts.push(local, name, packed);
    directory.push(central, name);
    offset += 30 + name.length + packed.length;
  }
  const cd = Buffer.concat(directory);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(cd.length, 12);
  eocd.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, cd, eocd]);
}

// ---------------------------------------------------------------- R1: the zip and the manifest

test("unzipOne: deflated and stored entries, held to the standard CRC-32 of '123456789'", () => {
  for (const method of [8, 0]) {
    const zip = buildZip([{ name: "X-1h-2020-01.csv", data: "123456789", method, crc: 0xcbf43926 }]);
    assert.equal(C.unzipOne(zip, "X-1h-2020-01.csv").toString(), "123456789");
  }
});

test("unzipOne: every defect stops", () => {
  const good = { name: "X.csv", data: "123456789", crc: 0xcbf43926 };
  const name = "X.csv";
  assert.throws(() => C.unzipOne(buildZip([good]), "Y.csv"), /another name/);
  assert.throws(() => C.unzipOne(buildZip([{ ...good, crc: 0xcbf43927 }]), name), /CRC/);
  assert.throws(() => C.unzipOne(buildZip([{ ...good, size: 10 }]), name), /size/);
  assert.throws(() => C.unzipOne(buildZip([{ ...good, method: 12 }]), name), /method 12/);
  assert.throws(() => C.unzipOne(buildZip([good, { ...good, name: "Z.csv" }]), name), /one entry/);
  assert.throws(() => C.unzipOne(Buffer.from("not a zip at all, but long enough to hold a record"), name), /central directory/);
  assert.throws(() => C.unzipOne(Buffer.alloc(5), name), /central directory/);
  const zip = buildZip([good]);
  zip.writeUInt32LE(0, zip.length - 22 + 16); // the directory's offset points at the first local header
  assert.throws(() => C.unzipOne(zip, name), /central directory/);
  // an end record that says one entry over a directory that holds two: the directory's size gives it away
  const two = buildZip([good, { ...good, name: "Z.csv" }]);
  two.writeUInt16LE(1, two.length - 22 + 8);
  two.writeUInt16LE(1, two.length - 22 + 10);
  assert.throws(() => C.unzipOne(two, name), /more than one entry/);
  // a local header that is not one
  const noLocal = buildZip([good]);
  noLocal.writeUInt32LE(0, 0);
  assert.throws(() => C.unzipOne(noLocal, name), /local header/);
  // the end record's four counts, each wrong on its own
  const base = buildZip([good]);
  const withCount = (offset, value) => {
    const copy = Buffer.from(base);
    copy.writeUInt16LE(value, copy.length - 22 + offset);
    return copy;
  };
  for (const [offset, value] of [[4, 1], [6, 1], [8, 2], [10, 2]]) {
    assert.throws(() => C.unzipOne(withCount(offset, value), name), /one entry on one disk/, `end record field ${offset}`);
  }
  // the central directory ends where the end record starts, and starts with its signature
  const junk = Buffer.concat([base.subarray(0, base.length - 22), Buffer.from([1, 2, 3, 4]), base.subarray(base.length - 22)]);
  assert.throws(() => C.unzipOne(junk, name), /bad central directory/);
  const cdOffset = base.readUInt32LE(base.length - 22 + 16);
  const noCentral = Buffer.from(base);
  noCentral.writeUInt32LE(0, cdOffset);
  assert.throws(() => C.unzipOne(noCentral, name), /bad central directory/);
  const sized = Buffer.from(base);
  sized.writeUInt32LE(sized.readUInt32LE(sized.length - 22 + 12) + 1, sized.length - 22 + 12);
  assert.throws(() => C.unzipOne(sized, name), /bad central directory/);
  // a packed size that runs past the directory
  const longer = Buffer.from(base);
  longer.writeUInt32LE(longer.readUInt32LE(cdOffset + 20) + 1000, cdOffset + 20);
  assert.throws(() => C.unzipOne(longer, name), /past the directory/);
  // a zip comment that holds a false end-record signature is read past
  const comment = Buffer.concat([Buffer.from([0x50, 0x4b, 0x05, 0x06]), Buffer.alloc(26)]);
  const commented = Buffer.concat([base, comment]);
  commented.writeUInt16LE(comment.length, base.length - 22 + 20);
  assert.equal(C.unzipOne(commented, name).toString(), "123456789");
});

const manifestLine = (coin, ym, bytes = 100, sha = "a".repeat(64)) => `${coin}USDT-1h-${ym}.zip\t${bytes}\t${sha}`;
const monthsOf = (first, last) => {
  const out = [];
  for (let y = Number(first.slice(0, 4)), m = Number(first.slice(5)); `${y}-${String(m).padStart(2, "0")}` <= last; m === 12 ? (y++, (m = 1)) : m++) {
    out.push(`${y}-${String(m).padStart(2, "0")}`);
  }
  return out;
};
// Every coin 2024-01 .. 2024-03, XMR only to 2024-02; `change` edits the lines.
function manifestWith(change = (lines) => lines) {
  const lines = [];
  for (const coin of C.COINS) for (const ym of monthsOf("2024-01", coin === "XMR" ? "2024-02" : "2024-03")) lines.push(manifestLine(coin, ym));
  return ["file\tbytes\tsha256", ...change(lines)].join("\n") + "\n";
}

test("parseManifest: lines, CRLF, fields", () => {
  const manifest = C.parseManifest(manifestWith().replaceAll("\n", "\r\n"));
  assert.equal(manifest.length, 17 * 3 - 1);
  assert.deepEqual(manifest[0], { file: "BTCUSDT-1h-2024-01.zip", coin: "BTC", year: 2024, month: 1, ym: "2024-01", bytes: 100, sha256: "a".repeat(64) });
});

test("parseManifest: every defect stops", () => {
  const stops = {
    "another header": (t) => t.replace("file\tbytes\tsha256", "file\tsize\tsha256"),
    "a coin outside the 17": (t) => t.replace("BTCUSDT-1h-2024-01", "SOLUSDT-1h-2024-01"),
    "month 13": (t) => t.replace("BTCUSDT-1h-2024-01", "BTCUSDT-1h-2024-13"),
    "month 00": (t) => t.replace("BTCUSDT-1h-2024-01", "BTCUSDT-1h-2024-00"),
    "a 1m file": (t) => t.replace("BTCUSDT-1h-2024-01", "BTCUSDT-1m-2024-01"),
    "bytes not digits": (t) => t.replace("\t100\t", "\t10x\t"),
    "a short sha": (t) => t.replace("a".repeat(64), "a".repeat(63)),
    "four cells": (t) => t.replace("\t100\t", "\t100\t1\t"),
    "a duplicate line": (t) => `${t}${manifestLine("BTC", "2024-01")}\n`,
  };
  for (const [name, edit] of Object.entries(stops)) assert.throws(() => C.parseManifest(edit(manifestWith())), /manifest/, name);
});

test("runFiles: months run without a hole to the run's last month; XMR stops at 2024-02", () => {
  const lists = C.runFiles(C.parseManifest(manifestWith()), "2024-03");
  assert.deepEqual(lists.get("BTC").map((f) => f.ym), ["2024-01", "2024-02", "2024-03"]);
  assert.deepEqual(lists.get("XMR").map((f) => f.ym), ["2024-01", "2024-02"]);
  assert.deepEqual(C.runFiles(C.parseManifest(manifestWith()), "2024-02").get("BTC").map((f) => f.ym), ["2024-01", "2024-02"]);
  const hole = C.parseManifest(manifestWith((lines) => lines.filter((l) => !l.startsWith("BTCUSDT-1h-2024-02"))));
  assert.throws(() => C.runFiles(hole, "2024-03"), /BTC: a hole between 2024-01 and 2024-03/);
  const short = C.parseManifest(manifestWith((lines) => lines.filter((l) => !l.startsWith("ETHUSDT-1h-2024-03"))));
  assert.throws(() => C.runFiles(short, "2024-03"), /ETH: its files do not end at 2024-03/);
  const noXmr = C.parseManifest(manifestWith((lines) => lines.filter((l) => !l.startsWith("XMRUSDT-1h-2024-02"))));
  assert.throws(() => C.runFiles(noXmr, "2024-03"), /XMR: its files do not end at 2024-02/);
  const noCoin = C.parseManifest(manifestWith((lines) => lines.filter((l) => !l.startsWith("CHZ"))));
  assert.throws(() => C.runFiles(noCoin, "2024-03"), /CHZ/);
  // the manifest's order does not matter
  const reversed = C.runFiles(C.parseManifest(manifestWith((lines) => lines.slice().reverse())), "2024-03");
  assert.deepEqual(reversed.get("BTC").map((f) => f.ym), ["2024-01", "2024-02", "2024-03"]);
  // a listed month after the last month is not opened
  const later =C.parseManifest(manifestWith((lines) => [...lines, manifestLine("BTC", "2024-04")]));
  assert.deepEqual(C.runFiles(later, "2024-03").get("BTC").map((f) => f.ym), ["2024-01", "2024-02", "2024-03"]);
});

// ---------------------------------------------------------------- R2: rows, hours, days

const JAN_2020 = Date.UTC(2020, 0, 1);
const JAN_2025 = Date.UTC(2025, 0, 1);

test("parseFile: ms rows, CRLF and blank lines", () => {
  const text = `${csvLine(JAN_2020, 10, 12, 9, 11, 5)}\r\n\r\n  ${csvLine(JAN_2020 + HOUR, 11, 13, 10, 12)}  \n`;
  const rows = C.parseFile(text, 2020, 1);
  assert.deepEqual(rows, { t: [JAN_2020, JAN_2020 + HOUR], o: [10, 11], h: [12, 13], l: [9, 10], c: [11, 12] });
});

test("parseFile: microsecond rows from 2025-01 are divided by 1,000", () => {
  const text = `${csvLine(JAN_2025 * 1000, 10, 12, 9, 11)}\n${csvLine((JAN_2025 + HOUR) * 1000, 11, 13, 10, 12)}\n`;
  assert.deepEqual(C.parseFile(text, 2025, 1).t, [JAN_2025, JAN_2025 + HOUR]);
});

test("parseFile: every stop of R2", () => {
  const ok = csvLine(JAN_2020, 10, 12, 9, 11);
  const eleven = [JAN_2020, 10, 12, 9, 11, 1, JAN_2020 + 59_999, 0, 0, 0, 0].join(",");
  const thirteen = `${ok},0`;
  const badClose = [JAN_2020, 10, 12, 9, 11, 1, "x", 0, 0, 0, 0, 0].join(",");
  const stops = {
    "a header line": "open_time,open,high,low,close,volume,close_time,quote,trades,tb,tq,ignore",
    "eleven cells": eleven,
    "thirteen cells": thirteen,
    "cell 0 not digits": ok.replace(String(JAN_2020), "157783680000x"),
    "cell 6 not digits": badClose,
    "price 0": csvLine(JAN_2020, 0, 12, 0, 11),
    "a negative price": csvLine(JAN_2020, -1, 12, -2, 11),
    "price NaN": csvLine(JAN_2020, "abc", 12, 9, 11),
    "price Infinity": csvLine(JAN_2020, "Infinity", "Infinity", 9, 11),
    "volume -1": csvLine(JAN_2020, 10, 12, 9, 11, -1),
    "volume NaN": csvLine(JAN_2020, 10, 12, 9, 11, "x"),
    "low above open": csvLine(JAN_2020, 10, 12, 10.5, 11),
    "low above close": csvLine(JAN_2020, 11, 12, 10.5, 10),
    "high below close": csvLine(JAN_2020, 10, 10.5, 9, 11),
    "high below open": csvLine(JAN_2020, 11, 10.5, 9, 10),
    "before the month": csvLine(JAN_2020 - HOUR, 10, 12, 9, 11),
    "at the next month's first instant": csvLine(Date.UTC(2020, 1, 1), 10, 12, 9, 11),
    "the same t twice": `${ok}\n${ok}`,
    "t going back": `${csvLine(JAN_2020 + HOUR, 10, 12, 9, 11)}\n${ok}`,
    "a 16-digit stamp before 2025": csvLine(JAN_2020 * 1000, 10, 12, 9, 11),
    "a 14-digit stamp": csvLine(`${JAN_2020}0`, 10, 12, 9, 11),
  };
  const bad = { line: /bad line/, price: /bad price/, volume: /bad volume/, hilo: /low or high/, month: /outside its file's month/, order: /not after the row before it/ };
  const message = {
    "a header line": bad.line,
    "eleven cells": bad.line,
    "thirteen cells": bad.line,
    "cell 0 not digits": bad.line,
    "cell 6 not digits": bad.line,
    "price 0": bad.price,
    "a negative price": bad.price,
    "price NaN": bad.price,
    "price Infinity": bad.price,
    "volume -1": bad.volume,
    "volume NaN": bad.volume,
    "low above open": bad.hilo,
    "low above close": bad.hilo,
    "high below close": bad.hilo,
    "high below open": bad.hilo,
    "before the month": bad.month,
    "at the next month's first instant": bad.month,
    "the same t twice": bad.order,
    "t going back": bad.order,
    "a 16-digit stamp before 2025": /16-digit stamp in a 2020-1 file/,
    "a 14-digit stamp": /14-digit stamp in a 2020-1 file/,
  };
  assert.deepEqual(Object.keys(message), Object.keys(stops));
  for (const [name, text] of Object.entries(stops)) assert.throws(() => C.parseFile(text, 2020, 1), message[name], name);
  assert.throws(() => C.parseFile(csvLine(JAN_2025, 10, 12, 9, 11), 2025, 1), /13-digit stamp in a 2025/, "a 13-digit stamp in 2025");
  assert.throws(() => C.parseFile(csvLine(JAN_2025 * 1000 + 1, 10, 12, 9, 11), 2025, 1), /whole milliseconds/, "microseconds not whole ms");
  assert.throws(() => C.parseFile(csvLine(Date.UTC(2025, 1, 1) * 1000, 10, 12, 9, 11), 2025, 1), /outside its file's month/, "a µs row of the next month");
});

test("addRow: a row of the last hour merges, else a new hour opens", () => {
  const H = C.newHours();
  assert.equal(C.addRow(H, 3 * HOUR, 10, 12, 9, 11), false);
  assert.equal(C.addRow(H, 3 * HOUR + 30 * 60_000, 11, 14, 8, 13), true);
  assert.equal(C.addRow(H, 3 * HOUR + 40 * 60_000, 12, 13, 10, 12.5), true);
  assert.equal(C.addRow(H, 5 * HOUR + 20 * 60_000, 7, 8, 6, 7.5), false);
  assert.deepEqual(H, { t: [3 * HOUR, 5 * HOUR], o: [10, 7], h: [14, 8], l: [8, 6], c: [12.5, 7.5] });
  assert.throws(() => C.addRow(H, 2 * HOUR, 1, 1, 1, 1), /before the last hour/);
});

test("toDays: first open, highest high, lowest low, last close; a day with no hour has no bar", () => {
  const H = {
    t: [22, 23, 24, 25, 24 * 3 + 5].map((h) => h * HOUR),
    o: [1, 2, 4, 5, 8],
    h: [5, 6, 9, 7, 8],
    l: [0.5, 1.5, 3, 2, 8],
    c: [3, 4, 6, 8, 8],
  };
  assert.deepEqual(C.toDays(H), { day: [0, 1, 3], o: [1, 4, 8], h: [6, 9, 8], l: [0.5, 2, 8], c: [4, 8, 8] });
});

test("lowerBound: the first index at or after x", () => {
  const a = [1, 3, 3, 5];
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6].map((x) => C.lowerBound(a, x)), [0, 0, 1, 1, 3, 3, 4]);
  assert.equal(C.lowerBound([], 1), 0);
});

test("loadCoin: file, row, off-hour and merge counts from S on; units by file", () => {
  const files = {
    a: `${csvLine(Date.UTC(2019, 11, 31, 23), 10, 12, 9, 11)}\n`,
    c: `${csvLine(JAN_2020, 10, 12, 9, 11)}\n`, // a row at S itself counts
    b: [JAN_2025, JAN_2025 + 30 * 60_000, JAN_2025 + HOUR].map((t) => csvLine(t * 1000, 10, 12, 9, 11)).join("\n"),
  };
  const entries = [
    { file: "a", year: 2019, month: 12 },
    { file: "c", year: 2020, month: 1 },
    { file: "b", year: 2025, month: 1 },
  ];
  const coin = C.loadCoin("BTC", entries, JAN_2020, JAN_2025 + 2 * HOUR, (e) => files[e.file]);
  assert.deepEqual(coin.n, { files: 3, files13: 2, files16: 1, rowsFromS: 4, usRows: 3, offHourFromS: 1, merged: 1 });
  assert.deepEqual(coin.H.t, [Date.UTC(2019, 11, 31, 23), JAN_2020, JAN_2025, JAN_2025 + HOUR]);
  assert.throws(() => C.loadCoin("BTC", entries, JAN_2020, JAN_2025, (e) => files[e.file].replace("1", "x")), /^Error: (a|b): row:/);
});

// ---------------------------------------------------------------- R4: signal, ATR, walk, R

test("signalAt: the 20 bars before bar i, strictly beyond the highest or lowest close", () => {
  const window = [40, 45, 41, 42, 43, 44, 46, 47, 48, 49, 45, 44, 43, 42, 41, 44, 45, 46, 47]; // 19 values, min 40
  const at = (close) => C.signalAt({ c: [1000, ...window, close] }, 20);
  assert.equal(at(60), 0); // below bar 0's 1000, above the rest: no signal
  const B = { c: [1000, ...window, 60, 61] };
  assert.equal(C.signalAt(B, 21), 1); // bar 0 left the window; 61 > 60
  const flat = (close) => C.signalAt({ c: [50, 40, ...window, close] }, 21); // window bars 1..20: 40 .. 49
  assert.deepEqual([flat(50), flat(49), flat(40), flat(39)], [1, 0, 0, -1]);
});

test("atrAt: the true range of bars i-19 .. i against each previous close, summed and divided by 20", () => {
  const B = { h: Array(21).fill(102), l: Array(21).fill(99), c: Array(21).fill(100) };
  B.h[0] = 1000;
  assert.equal(C.atrAt(B, 20), 3);
  B.c[9] = 105; // bar 10: max(102, 105) - min(99, 105) = 6
  B.c[14] = 95; // bar 15: max(102, 95) - min(99, 95) = 7
  near(C.atrAt(B, 20), (18 * 3 + 6 + 7) / 20);
  assert.equal(C.atrAt(B, 20), 3.35);
  // the close of bar i itself is not used, the close of bar i-20 is (for bar i-19)
  const last = { h: Array(21).fill(102), l: Array(21).fill(99), c: Array(21).fill(100) };
  last.c[20] = 105;
  assert.equal(C.atrAt(last, 20), 3);
  const first = { h: Array(21).fill(102), l: Array(21).fill(99), c: Array(21).fill(100) };
  first.c[0] = 105;
  near(C.atrAt(first, 20), (19 * 3 + 6) / 20);
});

test("rValues: R gross and net of 20 bps (cost1 = entry / risk / 1e4)", () => {
  const long = C.rValues(1, 100, 10, 130);
  assert.equal(long.gross, 3);
  near(long.net20, 3 - 20 * 0.001);
  const short = C.rValues(-1, 100, 10, 70);
  assert.equal(short.gross, 3);
  near(C.rValues(-1, 100, 10, 110).net20, -1 - 0.02);
});

test("walk: a long, entry 100, risk 10: stop 90, target 130", () => {
  const walkLong = (bars) => C.walk(hoursOf(bars), 0, 1, 90, 130, 0);
  assert.deepEqual(walkLong([[100, 105, 95, 100], [100, 102, 89, 90]]), { kind: "stop", price: 90, exitT: 2 * HOUR, gap: false });
  assert.deepEqual(walkLong([[100, 105, 95, 100], [85, 88, 84, 86]]), { kind: "stop", price: 85, exitT: 2 * HOUR, gap: true });
  assert.deepEqual(walkLong([[100, 105, 95, 100], [90, 91, 89, 90]]), { kind: "stop", price: 90, exitT: 2 * HOUR, gap: false });
  assert.deepEqual(walkLong([[100, 105, 90, 100]]), { kind: "stop", price: 90, exitT: HOUR, gap: false }); // low == stop, in the entry hour
  assert.deepEqual(walkLong([[100, 131, 99, 120]]), { kind: "target", price: 130, exitT: HOUR, gap: false });
  assert.deepEqual(walkLong([[100, 105, 91, 100], [100, 130, 100, 129]]), { kind: "target", price: 130, exitT: 2 * HOUR, gap: false }); // high == target
  assert.deepEqual(walkLong([[100, 131, 89, 100]]), { kind: "stop", price: 90, exitT: HOUR, gap: false }); // both in one hour: the stop
  const flat = Array.from({ length: 721 }, () => [100, 100, 100, 100]);
  flat[719] = [100, 101, 100, 101];
  flat[720] = [100, 102, 100, 102];
  assert.deepEqual(walkLong(flat), { kind: "time", price: 101, exitT: LIMIT, gap: false }); // hour 719 ends at t0 + LIMIT
  flat[719] = [100, 131, 100, 101];
  assert.deepEqual(walkLong(flat), { kind: "target", price: 130, exitT: LIMIT, gap: false }); // the target comes before the time limit
  flat[719] = [100, 105, 89, 101];
  assert.deepEqual(walkLong(flat), { kind: "stop", price: 90, exitT: LIMIT, gap: false }); // so does the stop
  flat[719] = [100, 101, 100, 101];
  assert.deepEqual(walkLong([[100, 101, 99, 100], [100, 101, 99, 100], [100, 101, 99, 100.5]]), { kind: "cut", price: 100.5, exitT: 3 * HOUR, gap: false });
  // the walk starts at k0, not at the first hour
  assert.deepEqual(C.walk(hoursOf([[100, 100, 80, 100], [100, 101, 99, 100], [100, 101, 99, 100.5]]), 1, 1, 90, 130, HOUR), { kind: "cut", price: 100.5, exitT: 3 * HOUR, gap: false });
});

test("walk: a short, entry 100, risk 10: stop 110, target 70", () => {
  const walkShort = (bars) => C.walk(hoursOf(bars), 0, -1, 110, 70, 0);
  assert.deepEqual(walkShort([[100, 111, 95, 100]]), { kind: "stop", price: 110, exitT: HOUR, gap: false });
  assert.deepEqual(walkShort([[100, 110, 95, 100]]), { kind: "stop", price: 110, exitT: HOUR, gap: false }); // high == stop
  assert.deepEqual(walkShort([[115, 116, 114, 115]]), { kind: "stop", price: 115, exitT: HOUR, gap: true });
  assert.deepEqual(walkShort([[110, 111, 109, 110]]), { kind: "stop", price: 110, exitT: HOUR, gap: false });
  assert.deepEqual(walkShort([[100, 105, 69, 80]]), { kind: "target", price: 70, exitT: HOUR, gap: false });
  assert.deepEqual(walkShort([[100, 105, 70, 80]]), { kind: "target", price: 70, exitT: HOUR, gap: false });
  assert.deepEqual(walkShort([[100, 111, 69, 100]]), { kind: "stop", price: 110, exitT: HOUR, gap: false });
  assert.deepEqual(walkShort([[100, 101, 99, 99.5]]), { kind: "cut", price: 99.5, exitT: HOUR, gap: false });
});

test("walkV1: the open at X + 1 hour first, then the stop; no target, no time limit", () => {
  const quiet = [100, 101, 99, 100];
  const last = [100, 101, 99, 100.25]; // its open and close differ
  const bars = (fourth) => [quiet, quiet, quiet, fourth, last];
  const long = (fourth, x = 2 * HOUR) => C.walkV1(hoursOf(bars(fourth)), 0, 1, 90, x, 1);
  // X = 2 hours, delay 1: the first hour opening at or after 3 hours is hour 3, filled at its open
  assert.deepEqual(long([96, 97, 95, 96.5]), { kind: "exit", price: 96, exitT: 3 * HOUR, atOpen: true });
  assert.deepEqual(long([90, 91, 89, 90.5]), { kind: "stop", price: 90, exitT: 3 * HOUR, atOpen: true });
  assert.deepEqual(long([85, 86, 84, 85.5]), { kind: "stop", price: 85, exitT: 3 * HOUR, atOpen: true });
  assert.deepEqual(long([96, 97, 85, 96.5]), { kind: "exit", price: 96, exitT: 3 * HOUR, atOpen: true }); // step 0 comes before the stop
  assert.deepEqual(long([96, 97, 95, 96.5], 2 * HOUR + 1), { kind: "exit", price: 100, exitT: 4 * HOUR, atOpen: true }); // one ms past X + 1 hour: the next hour
  assert.deepEqual(long([96, 97, 95, 96.5], null), { kind: "cut", price: 100.25, exitT: 5 * HOUR, atOpen: false });
  assert.deepEqual(C.walkV1(hoursOf(bars([96, 97, 95, 96.5])), 0, 1, 90, 2 * HOUR, 0), { kind: "exit", price: 100, exitT: 2 * HOUR, atOpen: true }); // delay 0: X itself
  assert.deepEqual(C.walkV1(hoursOf(bars([96, 97, 95, 96.5])), 0, 1, 90, 2 * HOUR, 6), { kind: "cut", price: 100.25, exitT: 5 * HOUR, atOpen: false }); // delay 6: past the data
  // the stop of step 1: filled at the stop, or at the open past it
  assert.deepEqual(C.walkV1(hoursOf([quiet, [100, 101, 89, 95], quiet, quiet]), 0, 1, 90, 2 * HOUR, 1), { kind: "stop", price: 90, exitT: 2 * HOUR, atOpen: false });
  assert.deepEqual(C.walkV1(hoursOf([quiet, [100, 101, 90, 95], quiet, quiet]), 0, 1, 90, 2 * HOUR, 1), { kind: "stop", price: 90, exitT: 2 * HOUR, atOpen: false }); // low == stop
  assert.deepEqual(C.walkV1(hoursOf([quiet, [85, 101, 84, 95], quiet]), 0, 1, 90, null, 1), { kind: "stop", price: 85, exitT: 2 * HOUR, atOpen: false });
  assert.deepEqual(C.walkV1(hoursOf([quiet, quiet, [100, 101, 99, 100.5]]), 0, 1, 90, null, 1), { kind: "cut", price: 100.5, exitT: 3 * HOUR, atOpen: false });
  // a short: the open at or above its stop (110) is a stop
  const short = (fourth) => C.walkV1(hoursOf(bars(fourth)), 0, -1, 110, 2 * HOUR, 1);
  assert.deepEqual(short([104, 105, 103, 104.5]), { kind: "exit", price: 104, exitT: 3 * HOUR, atOpen: true });
  assert.deepEqual(short([110, 111, 109, 110.5]), { kind: "stop", price: 110, exitT: 3 * HOUR, atOpen: true });
  assert.deepEqual(short([112, 113, 111, 112.5]), { kind: "stop", price: 112, exitT: 3 * HOUR, atOpen: true });
  assert.deepEqual(C.walkV1(hoursOf([quiet, [100, 111, 99, 105], quiet]), 0, -1, 110, null, 1), { kind: "stop", price: 110, exitT: 2 * HOUR, atOpen: false });
  assert.deepEqual(C.walkV1(hoursOf([quiet, [100, 110, 99, 105], quiet]), 0, -1, 110, null, 1), { kind: "stop", price: 110, exitT: 2 * HOUR, atOpen: false }); // high == stop
});

test("xOf: the close of the first day, from the entry day on, that breaks the 10-bar closing range", () => {
  const closes = [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 101, 102, 99, 98, 105]; // bars 0..14
  const B = { day: closes.map((_, i) => i), c: closes };
  const entryOn = (day) => day * DAY + HOUR;
  assert.equal(C.xOf(B, 1, entryOn(11)), 13 * DAY); // e = 11: 102 is not below 100; e = 12: 99 < 100
  assert.equal(C.xOf(B, -1, entryOn(11)), 12 * DAY); // e = 11: 102 > 101
  assert.equal(C.xOf(B, 1, entryOn(13)), 14 * DAY); // the window of bar 13 holds 99; 98 < 99
  assert.equal(C.xOf(B, -1, entryOn(13)), 15 * DAY); // bar 13: 98 > 102 no; bar 14: 105 > 102
  assert.equal(C.xOf(B, 1, entryOn(14)), null); // 105 is not below the lowest of bars 4..13 (98)
  assert.equal(C.xOf(B, 1, entryOn(20)), null); // no bar from day 20 on
  // a day with no bar: the first bar from the entry day on is the next day's, and X is its own day's close
  const gap = { day: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15], c: closes };
  assert.equal(C.xOf(gap, 1, entryOn(11)), 14 * DAY);
  // e starts at bar 10 at the earliest, whatever the entry day
  const early = { day: Array.from({ length: 14 }, (_, i) => i), c: [100, 100, 100, 90, 100, 100, 100, 100, 100, 100, 100, 100, 80, 100] };
  assert.equal(C.xOf(early, 1, entryOn(3)), 13 * DAY);
  // the window of bar e holds bars e-10 .. e-1: bar 2 (the lowest, or the highest) is still in bar 12's window
  const ten = (c) => ({ day: Array.from({ length: 14 }, (_, i) => i), c });
  assert.equal(C.xOf(ten([100, 100, 90, 100, 100, 100, 100, 100, 100, 100, 100, 100, 95, 100]), 1, entryOn(12)), null);
  assert.equal(C.xOf(ten([100, 100, 110, 100, 100, 100, 100, 100, 100, 100, 100, 100, 105, 100]), -1, entryOn(12)), null);
  // a close equal to the closing range is not a break
  const equal = (last) => ({ day: Array.from({ length: 12 }, (_, i) => i), c: [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, last] });
  assert.equal(C.xOf(equal(99), 1, entryOn(10)), 12 * DAY); // bar 10: 100 is not below 100; bar 11: 99 is
  assert.equal(C.xOf(equal(101), -1, entryOn(10)), 12 * DAY);
});

// ---------------------------------------------------------------- R4 on a whole coin, R9

const coinA = () => {
  const H = scenarioA();
  return { H, B: C.toDays(H) };
};
const exact = (trade) => {
  const { gross, net20, risk, ...rest } = trade;
  return rest;
};

test("runCoin, D: the made-up coin gives one trade, an ignored signal and one past the end", () => {
  const { H, B } = coinA();
  const { trades, counts } = C.runCoin("BTC", H, B, 0, E_A, 1, false);
  assert.deepEqual(counts, { signals: 3, ignored: 1, pastEnd: 1, beforeStart: 0, shifted: 0 });
  assert.equal(trades.length, 1);
  assert.deepEqual(exact(trades[0]), { coin: "BTC", side: 1, signalDay: "1970-01-21", t0: 21 * DAY + HOUR, entry: 108, atr: 20, stop: 68, target: 228, kind: "time", exitT: 51 * DAY + HOUR, price: 97.5 });
  assert.equal(trades[0].risk, 40);
  near(trades[0].gross, -0.2625);
  near(trades[0].net20, -0.2679);
});

test("runCoin, V1: X ends the first trade at an open; the second is cut at the data's end", () => {
  const { H, B } = coinA();
  const { trades, counts } = C.runCoin("BTC", H, B, 0, E_A, 1, true);
  assert.deepEqual(counts, { signals: 3, ignored: 1, pastEnd: 0, beforeStart: 0, shifted: 0 });
  assert.equal(trades.length, 2);
  assert.deepEqual(exact(trades[0]), { coin: "BTC", side: 1, signalDay: "1970-01-21", t0: 21 * DAY + HOUR, entry: 108, atr: 20, stop: 68, target: null, kind: "exit", exitT: 23 * DAY + HOUR, price: 96 });
  near(trades[0].gross, -0.3);
  near(trades[0].net20, -0.3054);
  assert.deepEqual(exact(trades[1]), { coin: "BTC", side: 1, signalDay: "1970-02-21", t0: 52 * DAY + HOUR, entry: 96, atr: 2, stop: 92, target: null, kind: "cut", exitT: 53 * DAY, price: 96 });
  assert.equal(trades[1].gross, 0);
  near(trades[1].net20, -0.048);
});

test("runCoin: a position that ends exactly at a signal's close does not block that signal", () => {
  const H = scenarioA();
  patch(H, 22, 23, { h: 230 }); // the first trade's target (228) is reached in the hour that ends at 23 DAY
  patch(H, 23, 1, { o: 96.5 });
  const { trades, counts } = C.runCoin("BTC", H, C.toDays(H), 0, 54 * DAY, 1, false);
  assert.deepEqual(counts, { signals: 3, ignored: 1, pastEnd: 0, beforeStart: 0, shifted: 0 });
  assert.equal(trades.length, 2);
  assert.deepEqual(exact(trades[0]), { coin: "BTC", side: 1, signalDay: "1970-01-21", t0: 21 * DAY + HOUR, entry: 108, atr: 20, stop: 68, target: 228, kind: "target", exitT: 23 * DAY, price: 228 });
  near(trades[0].gross, 3);
  near(trades[0].net20, 3 - 0.0054);
  const second = trades[1];
  assert.deepEqual([second.coin, second.side, second.signalDay, second.t0, second.entry, second.kind, second.exitT, second.price], ["BTC", -1, "1970-01-23", 23 * DAY + HOUR, 96.5, "cut", 53 * DAY, 96]);
  near(second.atr, 24.9); // bar 22's true range is 230 - 94 = 136: (17 * 20 + 20 + 2 + 136) / 20
  near(second.stop, 96.5 + 49.8);
  near(second.target, 96.5 - 3 * 49.8);
  near(second.gross, 0.5 / 49.8);
  near(second.net20, 0.5 / 49.8 - 20 * (96.5 / 49.8 / 1e4));
});

test("runCoin: S and E bound the counted signals", () => {
  const { H, B } = coinA();
  const T1 = 21 * DAY + HOUR;
  const run = (S, E) => C.runCoin("BTC", H, B, S, E, 1, false);
  assert.deepEqual(run(T1 + 1, E_A).counts, { signals: 2, ignored: 0, pastEnd: 2, beforeStart: 1, shifted: 0 });
  assert.equal(run(T1 + 1, E_A).trades.length, 0);
  assert.equal(run(T1, E_A).counts.beforeStart, 0); // T == S is not before the start
  assert.equal(run(T1, E_A).trades.length, 1);
  assert.deepEqual(run(0, T1).counts, { signals: 0, ignored: 0, pastEnd: 0, beforeStart: 0, shifted: 0 }); // T == E: skipped, not counted
  assert.deepEqual(run(0, T1 + 1).counts, { signals: 1, ignored: 0, pastEnd: 1, beforeStart: 0, shifted: 0 });
});

test("runCoin: an entry hour missing shifts the trade to the next hour; none before E skips the signal", () => {
  const H = scenarioA();
  drop(H, 21, 1);
  const B = C.toDays(H);
  const full = C.runCoin("BTC", H, B, 0, E_A, 1, false);
  assert.deepEqual(full.counts, { signals: 3, ignored: 1, pastEnd: 1, beforeStart: 0, shifted: 1 });
  assert.equal(full.trades[0].t0, 21 * DAY + 2 * HOUR);
  assert.equal(full.trades[0].kind, "time");
  assert.equal(full.trades[0].exitT, 51 * DAY + 2 * HOUR);
  assert.equal(full.trades[0].price, 97); // the close of day 51 hour 1; one hour early would give 97.5
  const early = C.runCoin("BTC", H, B, 0, 21 * DAY + 90 * 60_000, 1, false);
  assert.deepEqual(early.counts, { signals: 1, ignored: 0, pastEnd: 0, beforeStart: 0, shifted: 0 });
  assert.equal(early.trades.length, 0);
  const edge = C.runCoin("BTC", H, B, 0, 21 * DAY + 2 * HOUR, 1, false); // the next hour opens exactly at E
  assert.deepEqual(edge.counts, { signals: 1, ignored: 0, pastEnd: 0, beforeStart: 0, shifted: 0 });
  assert.equal(edge.trades.length, 0);
});

test("runCoin: t0 + 30 days equal to E is not past the end", () => {
  const { H, B } = coinA();
  const r = C.runCoin("BTC", H, B, 0, 51 * DAY + HOUR, 1, false);
  assert.deepEqual(r.counts, { signals: 2, ignored: 1, pastEnd: 0, beforeStart: 0, shifted: 0 });
  assert.equal(r.trades.length, 1);
  assert.equal(r.trades[0].kind, "time");
  assert.equal(r.trades[0].exitT, 51 * DAY + HOUR);
});

test("runCoin, V1 with delay 0: the position lasts until one millisecond after X", () => {
  const { H, B } = coinA();
  const { trades, counts } = C.runCoin("BTC", H, B, 0, E_A, 0, true);
  // bar 22's signal closes at X = 23 DAY, the hour the position exits at: it is still ignored
  assert.deepEqual(counts, { signals: 3, ignored: 1, pastEnd: 0, beforeStart: 0, shifted: 0 });
  assert.equal(trades.length, 2);
  assert.deepEqual(exact(trades[0]), { coin: "BTC", side: 1, signalDay: "1970-01-21", t0: 21 * DAY, entry: 108, atr: 20, stop: 68, target: null, kind: "exit", exitT: 23 * DAY, price: 96 });
});

// ---------------------------------------------------------------- R8: the hindsight-free null

test("nullValue: the mean over the 30 days after the entry day, each at 01:00, valued at net(20)", () => {
  const specs = Array.from({ length: 100 }, (_, d) => ({ day: d, p: 100, r: 0 }));
  const H = build(specs);
  patch(H, 8, 5, { h: 135 }); // a spike over the target of 130 (and the short's stop of 110)
  const long = { t0: 5 * DAY + HOUR, entry: 100, risk: 10, side: 1 };
  const E = 100 * DAY;
  // d = 6, 7, 8 enter before the spike and reach the target: 3 - 0.02; the other 27 end flat: -0.02
  const all = C.nullValue(H, E, long);
  assert.equal(all.candidates, 30);
  near(all.value, (3 * 2.98 + 27 * -0.02) / 30);
  near(all.value, 0.28);
  const short = C.nullValue(H, E, { ...long, side: -1 });
  assert.equal(short.candidates, 30);
  near(short.value, (3 * -1.02 + 27 * -0.02) / 30);
  // a day with no 01:00 hour is not a candidate
  const gap = build(specs);
  patch(gap, 8, 5, { h: 135 });
  drop(gap, 10, 1);
  const withGap = C.nullValue(gap, E, long);
  assert.equal(withGap.candidates, 29);
  near(withGap.value, (3 * 2.98 + 26 * -0.02) / 29);
  // T_d + LIMIT must not pass E: only d = 6 fits when E = 36 DAY + 1 hour
  const one = C.nullValue(H, 36 * DAY + HOUR, long);
  assert.equal(one.candidates, 1);
  near(one.value, 2.98);
  assert.deepEqual(C.nullValue(H, 36 * DAY + HOUR - 1, long), { value: null, candidates: 0 });
});

test("nullValue: the risk is the trade's risk share of each candidate's own open", () => {
  const H = scenarioA();
  const trade = { t0: 21 * DAY + HOUR, entry: 108, risk: 40, side: 1 };
  const r8 = C.nullValue(H, E_A, trade);
  assert.equal(r8.candidates, 1); // d = 22 only: d = 23 would end after E
  // entry 95 at day 22 hour 1, risk 95 * 40 / 108, exit at the close of day 52 hour 0 (96.5)
  const risk = (40 / 108) * 95;
  near(r8.value, 1.5 / risk - 20 * (95 / risk / 1e4));
});

// ---------------------------------------------------------------- R5, R6, R7: the statistic, the verdict

test("stats: the mean and its SE clustered by the calendar month of t0", () => {
  const s = C.stats([
    { t0: Date.UTC(2020, 0, 5), x: 1 },
    { t0: Date.UTC(2020, 0, 20), x: 3 },
    { t0: Date.UTC(2020, 1, 2), x: 2 },
    { t0: Date.UTC(2020, 2, 9), x: 6 },
  ]);
  // m = 3; deviations -2, 0, -1, 3; month sums -2, -1, 3; G = 3; SE = sqrt(3 / 2 * (4 + 1 + 9)) / 4
  assert.equal(s.n, 4);
  assert.equal(s.m, 3);
  assert.equal(s.G, 3);
  near(s.se, Math.sqrt(21) / 4);
  assert.deepEqual(C.stats([{ t0: Date.UTC(2020, 0, 5), x: 1 }, { t0: Date.UTC(2020, 0, 6), x: 2 }]), { n: 2, m: 1.5, se: null, G: 1 });
  const edge = C.stats([{ t0: Date.UTC(2020, 0, 31, 23, 59, 59, 999), x: 1 }, { t0: Date.UTC(2020, 1, 1), x: 3 }]);
  assert.equal(edge.G, 2); // the last millisecond of January and the first of February
  assert.equal(edge.se, 1); // sums -1 and +1: sqrt(2 / 1 * 2) / 2
  assert.equal(C.stats([{ t0: Date.UTC(2020, 0, 5), x: 1 }, { t0: Date.UTC(2021, 0, 5), x: 3 }]).G, 2); // January of two years
});

test("verdict and look 1's decision: z 3.0, B +0.30, KEEP first, an empty SE", () => {
  assert.equal(C.verdict(1, 0.2), "KEEP");
  assert.equal(C.verdict(0.31, 0.1), "KEEP");
  assert.equal(C.verdict(0.29, 0.1), "TOO FEW TO TELL"); // 0.29 - 0.30 < 0; 0.29 + 0.30 > 0.30
  assert.equal(C.verdict(0, 0.05), "DROP");
  assert.equal(C.verdict(0.01, 0.09), "DROP"); // 0.01 + 0.27 < 0.30
  assert.equal(C.verdict(0.04, 0.09), "TOO FEW TO TELL"); // 0.04 + 0.27 > 0.30
  assert.equal(C.verdict(0.1, 0.01), "KEEP"); // 0.07 > 0 and 0.13 < 0.30: both hold, KEEP
  assert.equal(C.verdict(0.5, null), "TOO FEW TO TELL");
  assert.equal(C.verdict(-5, null), "TOO FEW TO TELL");
  assert.equal(C.look1Decision(0, 0.05), "DROP");
  assert.equal(C.look1Decision(0.01, 0.09), "DROP");
  assert.equal(C.look1Decision(0.04, 0.09), "CONTINUE");
  assert.equal(C.look1Decision(1, 0.2), "CONTINUE"); // look 1 never gives KEEP
  assert.equal(C.look1Decision(-5, null), "CONTINUE");
});

test("excessOf: net(20) minus the null value over the trades that have one; the others counted", () => {
  const D = [
    { t0: Date.UTC(2020, 0, 5), net20: 1, nullValue: 0.5 },
    { t0: Date.UTC(2020, 1, 5), net20: 2, nullValue: null },
    { t0: Date.UTC(2020, 2, 5), net20: 3, nullValue: 1 },
  ];
  // y = 0.5 and 2 in months 2020-01 and 2020-03: m = 1.25, sums -0.75 and +0.75, SE = sqrt(2 * 1.125) / 2
  assert.deepEqual(C.excessOf(D), { n: 2, mean: 1.25, se: 0.75, G: 2, meanNull: 0.75, withoutCandidate: 1 });
});

test("toRow: R14's trade-row fields; D's rows add the null value and its candidates", () => {
  const trade = { coin: "BTC", side: 1, signalDay: "d", t0: 1, entry: 2, atr: 3, stop: 4, target: null, kind: "stop", exitT: 5, price: 6, gross: 7, net20: 8, risk: 9, gap: true, nullValue: null, candidates: 0 };
  assert.deepEqual(Object.keys(C.toRow(trade, false)), ["coin", "side", "signalDay", "t0", "entry", "atr", "stop", "target", "kind", "exitT", "price", "gross", "net20"]);
  assert.deepEqual(Object.keys(C.toRow(trade, true)).slice(-2), ["nullValue", "candidates"]);
  assert.deepEqual(C.toRow(trade, true).target, null);
});

test("runAll: R5's order, the null value on every D trade, the counts summed over the coins", () => {
  const H = scenarioA();
  const B = C.toDays(H);
  const run = C.runAll([{ coin: "ETH", H, B, E: E_A }, { coin: "BTC", H, B, E: E_A }], 0);
  assert.deepEqual(run.D.map((t) => t.coin), ["BTC", "ETH"]);
  assert.deepEqual(run.V1.map((t) => `${t.coin} ${t.t0}`), [`BTC ${21 * DAY + HOUR}`, `ETH ${21 * DAY + HOUR}`, `BTC ${52 * DAY + HOUR}`, `ETH ${52 * DAY + HOUR}`]);
  const risk = (40 / 108) * 95;
  for (const t of run.D) {
    assert.equal(t.candidates, 1);
    near(t.nullValue, 1.5 / risk - 20 * (95 / risk / 1e4));
  }
  assert.deepEqual(run.dCounts, { signals: 6, ignored: 2, pastEnd: 2, beforeStart: 0, shifted: 0 });
  assert.deepEqual(run.v1Counts, { signals: 6, ignored: 2, pastEnd: 0, beforeStart: 0, shifted: 0 });
});

// ---------------------------------------------------------------- check 1: counts

test("coinCounts: missing hours and days over [S, E), the hours from S counted as read", () => {
  const H = build([{ day: 0, p: 1, r: 0 }, { day: 2, p: 1, r: 0 }]);
  drop(H, 2, 3);
  drop(H, 2, 4);
  const n = { files: 2, files13: 2, files16: 0, rowsFromS: 46, usRows: 0, offHourFromS: 0, merged: 0 };
  assert.deepEqual(C.coinCounts({ H, B: C.toDays(H), S: 0, E: 3 * DAY, n }), { files: 2, rowsDecide: 46, usRows: 0, missingHours: 26, missingDays: 1, offHourDecide: 0, merged: 0 });
});

test("coinCounts: an end inside a day (XMR) and hours beyond the end", () => {
  const H = build([0, 1, 2, 3].map((day) => ({ day, p: 1, r: 0 })));
  const n = { files: 1, files13: 1, files16: 0, rowsFromS: 96, usRows: 0, offHourFromS: 0, merged: 0 };
  const counts = C.coinCounts({ H, B: C.toDays(H), S: 0, E: 2 * DAY + 3 * HOUR, n });
  assert.equal(counts.missingHours, 0); // 51 hours expected, 51 in [S, E); the 45 after E do not count
  assert.equal(counts.missingDays, 0); // day 2 starts before E and has hours; day 3 starts after E
  const later = C.coinCounts({ H, B: C.toDays(H), S: DAY, E: 2 * DAY + 3 * HOUR, n });
  assert.equal(later.missingHours, 0);
  assert.equal(later.missingDays, 0);
  drop(H, 2, 2);
  assert.equal(C.coinCounts({ H, B: C.toDays(H), S: 0, E: 2 * DAY + 3 * HOUR, n }).missingHours, 1);
});

test("signalCounts: D's counted signals whatever the positions, and look 1's", () => {
  const H = scenarioA();
  const { signals, look1 } = C.signalCounts([{ coin: "BTC", H, B: C.toDays(H), E: E_A }], 0, 40 * DAY);
  // bar 20 long (T 21 DAY + 1h), bar 22 short (23 DAY + 1h), bar 51 long (52 DAY + 1h)
  assert.deepEqual(signals, {
    all: 3,
    long: 2,
    short: 1,
    byYear: { 1970: 3 },
    byYearLong: { 1970: 2 },
    byCoin: { BTC: 3 },
    pastEnd: 2, // T + 30 days passes E = 53 DAY for bars 22 and 51
    hourMissing: 0,
    span20Not20: 0,
    atrZero: 0,
    wideShort: 1, // bar 22: 2 * 18.8 / 95 = 0.396 > 1/3
    wideLong: 1, // bar 20: 2 * 20 / 108 = 0.370 > 1/3; bar 51: 2 * 2 / 97 is not
  });
  assert.deepEqual(look1, { all: 2, long: 1, pastEnd: 2, wide: 2 });
});

test("signalCounts: S and E bound T; a missing entry hour and a 21-day window are counted", () => {
  const H = scenarioA();
  const B = C.toDays(H);
  const only = (S, E) => C.signalCounts([{ coin: "BTC", H, B, E }], S, E).signals.all;
  assert.equal(only(21 * DAY + HOUR, E_A), 3); // T == S is counted
  assert.equal(only(21 * DAY + HOUR + 1, E_A), 2);
  assert.equal(only(0, 52 * DAY + HOUR), 2); // T == E is not
  assert.equal(only(0, 52 * DAY + HOUR + 1), 3);
  drop(H, 21, 1);
  assert.equal(C.signalCounts([{ coin: "BTC", H, B: C.toDays(H), E: E_A }], 0, E_A).signals.hourMissing, 1);
  const specs = [];
  for (let d = 0; d <= 21; d++) if (d !== 10) specs.push({ day: d, p: d === 21 ? 108 : 100, r: 10 });
  const G = build(specs);
  const wide = C.signalCounts([{ coin: "BTC", H: G, B: C.toDays(G), E: 60 * DAY }], 0, 60 * DAY).signals;
  assert.equal(wide.all, 1); // bar 20 is day 21; the window of bars 0..19 spans 21 days
  assert.equal(wide.span20Not20, 1);
});

test("signalCounts: boundaries of T + 30 days and of look 1's end, one side at a time", () => {
  const H = scenarioA();
  const B = C.toDays(H);
  const at = (E, look1End, S = 0) => C.signalCounts([{ coin: "BTC", H, B, E }], S, look1End);
  assert.equal(at(51 * DAY + HOUR, 0).signals.pastEnd, 1); // bar 20's T + 30 days is exactly E: not past it; bar 22's is
  assert.equal(at(E_A, 21 * DAY + HOUR).look1.all, 0); // look 1 ends at bar 20's T: T < end excludes it
  assert.deepEqual(at(E_A, 51 * DAY + HOUR).look1, { all: 2, long: 1, pastEnd: 1, wide: 2 });
  const longOnly = at(22 * DAY, 0).signals;
  assert.deepEqual([longOnly.wideLong, longOnly.wideShort], [1, 0]);
  const shortOnly = at(40 * DAY, 0, 22 * DAY).signals;
  assert.deepEqual([shortOnly.wideLong, shortOnly.wideShort], [0, 1]);
});

test("signalCounts: a wide stop is 2 ATR against the signal bar's own close", () => {
  const specs = Array.from({ length: 22 }, (_, d) => ({ day: d, p: d >= 20 ? 108 : 100, r: 8.75 }));
  const G = build(specs);
  const s = C.signalCounts([{ coin: "BTC", H: G, B: C.toDays(G), E: 60 * DAY }], 0, 0).signals;
  assert.equal(s.all, 1);
  assert.equal(s.wideLong, 0); // 2 * 17.5 / 108 = 0.324 < 1/3; against the close before it (100) it would be 0.35
});

test("hoursSha256: JSON.stringify({coin, t, o, h, l, c}) of the hours before a time", () => {
  const H = hoursOf([[1, 2, 0.5, 1.5], [2, 3, 1, 2.5]]);
  const sha = (text) => createHash("sha256").update(text).digest("hex");
  assert.equal(C.hoursSha256("BTC", H, HOUR), sha('{"coin":"BTC","t":[0],"o":[1],"h":[2],"l":[0.5],"c":[1.5]}'));
  assert.equal(C.hoursSha256("BTC", H, 2 * HOUR), sha(`{"coin":"BTC","t":[0,${HOUR}],"o":[1,2],"h":[2,3],"l":[0.5,1],"c":[1.5,2.5]}`));
});

// ---------------------------------------------------------------- the comparisons and the guards

test("diffs: every leaf of either side, bit for bit", () => {
  assert.deepEqual(C.diffs({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } }), []);
  assert.deepEqual(C.diffs({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 3 } }), [".b.c: mine 2, ref 3"]);
  assert.deepEqual(C.diffs({ a: 1, extra: 5 }, { a: 1 }), [".extra: mine 5, ref undefined"]);
  assert.deepEqual(C.diffs({ a: 1 }, { a: 1, lost: 7 }), [".lost: mine undefined, ref 7"]);
  assert.deepEqual(C.diffs({ a: NaN }, { a: NaN }), []);
  assert.equal(C.diffs({ a: 1 }, { a: "1" }).length, 1);
});

test("compareRows: exact fields equal, the others within 1e-9, rows matched by coin and t0", () => {
  const row = { coin: "BTC", side: 1, signalDay: "2020-01-02", t0: 5, entry: 100, atr: 3, stop: 94, target: 118, kind: "stop", exitT: 9, price: 94, gross: -1, net20: -1.01 };
  assert.deepEqual(C.compareRows([row], [{ ...row }]), { nMine: 1, nRef: 1, bitEqual: 1, maxDiff: 0, problems: [] });
  const close = C.compareRows([{ ...row, price: 94 + 1e-10 }], [row]);
  assert.equal(close.problems.length, 0);
  assert.equal(close.bitEqual, 0);
  near(close.maxDiff, 1e-10, 1e-14);
  assert.equal(C.compareRows([{ ...row, price: 94 + 1e-8 }], [row]).problems.length, 1);
  assert.equal(C.compareRows([{ ...row, kind: "target" }], [row]).problems.length, 1);
  assert.equal(C.compareRows([{ ...row, exitT: 10 }], [row]).problems.length, 1);
  assert.equal(C.compareRows([{ ...row, target: null }], [row]).problems.length, 1);
  for (const f of ["entry", "atr", "stop", "target", "price", "gross", "net20"]) {
    assert.equal(C.compareRows([{ ...row, [f]: row[f] + 1e-6 }], [row]).problems.length, 1, f);
  }
  for (const [f, other] of [["side", -1], ["signalDay", "2020-01-03"], ["kind", "time"], ["exitT", 10]]) {
    assert.equal(C.compareRows([{ ...row, [f]: other }], [row]).problems.length, 1, f);
  }
  assert.deepEqual(C.compareRows([], [row]).problems, ["only ref: BTC|5"]);
  assert.deepEqual(C.compareRows([row], []).problems, ["only mine: BTC|5"]);
  const v1 = { ...row, target: null };
  assert.equal(C.compareRows([v1], [{ ...v1 }]).problems.length, 0);
});

test("inWindow: the windows of the brief and of R14, [from, to) in minutes of the UTC day", () => {
  const at = (hour, minute) => new Date(Date.UTC(2026, 11, 3, hour, minute));
  const table = [
    [2, 29, false, false], [2, 30, false, true], [3, 49, false, true], [3, 50, true, true], [4, 39, true, true], [4, 40, false, true],
    [5, 59, false, true], [6, 0, false, false], [10, 24, false, false], [10, 25, true, true], [11, 14, true, true], [11, 15, false, false], [12, 0, false, false],
  ];
  for (const [h, m, seconds, long] of table) {
    assert.equal(C.inWindow(at(h, m), C.WINDOWS_SECONDS), seconds, `${h}:${m} seconds`);
    assert.equal(C.inWindow(at(h, m), C.WINDOWS_LONG), long, `${h}:${m} long`);
  }
});

test("assertFrozen: node v24.13.0, HEAD carries the tag, the folder is clean", () => {
  const fake = (tags, status) => (args) => (args[0] === "tag" ? tags : status);
  const v = "v24.13.0";
  assert.throws(() => C.assertFrozen(fake("trendh-freeze-1\n", ""), "v24.12.0"), /node v24.12.0 is not v24.13.0/);
  assert.throws(() => C.assertFrozen(fake("trendh-freeze-1\n", ""), "v25.0.0"), /node/);
  assert.doesNotThrow(() => C.assertFrozen(fake("trendh-freeze-1\n", ""), v));
  assert.doesNotThrow(() => C.assertFrozen(fake("other\ntrendh-freeze-1\n", "\n"), v));
  assert.throws(() => C.assertFrozen(fake("other\n", ""), v), /trendh-freeze-1/);
  assert.throws(() => C.assertFrozen(fake("", ""), v), /trendh-freeze-1/);
  assert.throws(() => C.assertFrozen(fake("trendh-freeze-1x\n", ""), v), /trendh-freeze-1/);
  assert.throws(() => C.assertFrozen(fake("trendh-freeze-1\n", " M apps/poller/trendh/x\n"), v), /not clean/);
  assert.throws(() => C.assertFrozen(fake("trendh-freeze-1\n", "?? apps/poller/trendh/y\n"), v), /not clean/);
  const calls = [];
  C.assertFrozen((args) => {
    calls.push(args);
    return args[0] === "tag" ? "trendh-freeze-1\n" : "";
  }, v);
  assert.deepEqual(calls, [["tag", "--points-at", "HEAD"], ["status", "--porcelain", "--untracked-files=all", "--", "apps/poller/trendh"]]);
});

test("parseArgs", () => {
  assert.deepEqual(C.parseArgs(["--screen"]), { mode: "screen", look: null, out: null });
  assert.deepEqual(C.parseArgs(["--counts", "--out", "x"]), { mode: "counts", look: null, out: "x" });
  assert.deepEqual(C.parseArgs(["--look", "2"]), { mode: "look", look: 2, out: null });
  const bad = [
    [[], /usage/],
    [["--look"], /--look takes 1 or 2/],
    [["--look", "3"], /--look takes 1 or 2/],
    [["--screen", "--out"], /--out takes a folder/],
    [["--bogus"], /unknown argument --bogus/],
    [["--out", "x"], /usage/],
  ];
  for (const [argv, message] of bad) assert.throws(() => C.parseArgs(argv), message, JSON.stringify(argv));
});

test("constants: the notation, R3's coins and runs", () => {
  assert.deepEqual([C.HOUR, C.DAY, C.LIMIT], [3_600_000, 86_400_000, 2_592_000_000]);
  assert.deepEqual(C.COINS, ["BTC", "ETH", "BNB", "XRP", "LTC", "TRX", "ETC", "XMR", "ZEC", "DASH", "LINK", "BCH", "IOST", "ALGO", "BAT", "ONT", "CHZ"]);
  const iso = (text) => Date.parse(text);
  assert.deepEqual(C.RUNS.screen, { S: iso("2017-09-01T00:00:00Z"), E: iso("2020-01-01T00:00:00Z"), xmrE: iso("2020-01-01T00:00:00Z"), lastMonth: "2019-12" });
  assert.deepEqual(C.RUNS.look1, { S: iso("2020-01-01T00:00:00Z"), E: iso("2023-01-01T00:00:00Z"), xmrE: iso("2023-01-01T00:00:00Z"), lastMonth: "2022-12" });
  assert.deepEqual(C.RUNS.look2, { S: iso("2020-01-01T00:00:00Z"), E: iso("2026-11-01T00:00:00Z"), xmrE: iso("2024-02-20T03:00:00Z"), lastMonth: "2026-10" });
  assert.equal(C.RUNS.counts, C.RUNS.look2);
  assert.equal(C.endOf(C.RUNS.look2, "XMR"), iso("2024-02-20T03:00:00Z"));
  assert.equal(C.endOf(C.RUNS.look2, "BTC"), iso("2026-11-01T00:00:00Z"));
  assert.equal(C.dayString(20), "1970-01-21");
  assert.equal(C.monthString(iso("2020-12-31T23:59:59Z")), "2020-12");
});
