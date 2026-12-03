// TREND-H's tests (node:test; the plan's section 8), on made-up data only:
//   node --test apps/poller/trendh/tests.mjs
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import zlib from "node:zlib";
import * as L from "./lib.mjs";
import { filesToOpen, manifestOf, rowsOf, sha256, textOf } from "./read.mjs";
import {
  D_SPEC, freezeProblems, frozenListProblems, jumpsOf, lineOf, look1Of, look2Problems, modeOf, NODE, nullOf, pathOf, prefixProblems,
  readingsOf, requiredFiles, rowOf, RUNS, runLine, TAG, timeProblems, verdictOf, walkSeries, countDiffs,
} from "./trendh.mjs";

const { HOUR, DAY, LIMIT, COINS } = L;
const at = (iso) => Date.parse(iso);
/** One folder for the run's temporary files, removed at its end. */
const ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "trendh-tests-"));
after(() => fs.rmSync(ROOT, { recursive: true, force: true }));
const tmp = () => fs.mkdtempSync(path.join(ROOT, "t-"));

// ---- made-up files ----

/** A one-entry zip of `data` named `name`, deflated (or stored); `crcDelta` spoils its CRC-32. */
function zipOf(name, data, { crcDelta = 0, method = 8 } = {}) {
  const comp = method === 8 ? zlib.deflateRawSync(data) : data;
  const crc = (zlib.crc32(data) ^ crcDelta) >>> 0;
  const nm = Buffer.from(name, "latin1");
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(method, 8);
  local.writeUInt32LE(crc, 14);
  local.writeUInt32LE(comp.length, 18);
  local.writeUInt32LE(data.length, 22);
  local.writeUInt16LE(nm.length, 26);
  const cd = Buffer.alloc(46);
  cd.writeUInt32LE(0x02014b50, 0);
  cd.writeUInt16LE(method, 10);
  cd.writeUInt32LE(crc, 16);
  cd.writeUInt32LE(comp.length, 20);
  cd.writeUInt32LE(data.length, 24);
  cd.writeUInt16LE(nm.length, 28);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(1, 8);
  end.writeUInt16LE(1, 10);
  end.writeUInt32LE(46 + nm.length, 12);
  end.writeUInt32LE(30 + nm.length + comp.length, 16);
  return Buffer.concat([local, nm, comp, cd, nm, end]);
}
/** A kline line; `us` writes the stamps in µs. */
const kline = (t, c, { us = false, o = c, h = c + 1, l = c - 1, v = 2 } = {}) => {
  const s = (x) => (us ? `${x}000` : `${x}`);
  return `${s(t)},${o},${h},${l},${c},${v},${s(t + HOUR - 1)},7,5,1,1,0`;
};
const csvOf = (...lines) => `${lines.join("\n")}\n`;
const DEC = at("2024-12-01T00:00:00Z");
const JAN = at("2025-01-01T00:00:00Z");

// ---- R2: rows and units ----

test("R2: a file before 2025-01 reads ms stamps; one from 2025-01 reads µs stamps, divided by 1,000", () => {
  assert.deepEqual(rowsOf(csvOf(kline(DEC, 100), kline(DEC + HOUR, 101)), 2024, 12), [
    { t: DEC, o: 100, h: 101, l: 99, c: 100, v: 2 },
    { t: DEC + HOUR, o: 101, h: 102, l: 100, c: 101, v: 2 },
  ]);
  assert.deepEqual(rowsOf(`\n  ${kline(JAN, 50, { us: true })}  \r\n\n`, 2025, 1), [{ t: JAN, o: 50, h: 51, l: 49, c: 50, v: 2 }]);
});

test("R2: a µs stamp before 2025-01, an ms stamp from 2025-01, a mixed file and a µs stamp off the ms are refused", () => {
  assert.throws(() => rowsOf(csvOf(kline(DEC, 100, { us: true })), 2024, 12), /16-digit stamp/);
  assert.throws(() => rowsOf(csvOf(kline(JAN, 100)), 2025, 1), /13-digit stamp/);
  assert.throws(() => rowsOf(csvOf(kline(JAN, 100, { us: true }), kline(JAN + HOUR, 100)), 2025, 1), /line 2: a 13-digit stamp/);
  const off = kline(JAN, 100, { us: true }).replace(/^(\d+)000,/, "$1001,");
  assert.throws(() => rowsOf(csvOf(off), 2025, 1), /not on a whole ms/);
});

test("R2: a header line, a short line, bad prices and volumes, a row outside its month or out of order are refused, naming no price", () => {
  const bad = [
    [csvOf("open_time,open,high,low,close,volume,close_time,a,b,c,d,e", kline(DEC, 100)), /line 1: not 12 cells/],
    [csvOf(kline(DEC, 100).split(",").slice(0, 11).join(",")), /not 12 cells/],
    [csvOf(kline(DEC, 123.5, { l: 124 })), /low or high/],
    [csvOf(kline(DEC, 123.5, { h: 123 })), /low or high/],
    [csvOf(kline(DEC, 123.5, { o: 0 })), /bad price or volume/],
    [csvOf(kline(DEC, 123.5, { v: -1 })), /bad price or volume/],
    [csvOf(kline(DEC, 123.5, { v: "x" })), /bad price or volume/],
    [csvOf(kline(DEC - HOUR, 123.5)), /outside its month/],
    [csvOf(kline(JAN, 123.5)), /outside its month/],
    [csvOf(kline(DEC + HOUR, 123.5), kline(DEC + HOUR, 123.5)), /not increasing/],
  ];
  for (const [text, msg] of bad) {
    assert.throws(() => rowsOf(text, 2024, 12), msg);
    assert.throws(() => rowsOf(text, 2024, 12), (e) => !e.message.includes("123.5"));
  }
});

// ---- R1: the files ----

/** A folder with one made-up zip, its .CHECKSUM, and its manifest entry. */
function oneFile(zip, { checksum, name = "BTCUSDT-1h-2024-12.zip" } = {}) {
  const dir = tmp();
  fs.writeFileSync(path.join(dir, name), zip);
  fs.writeFileSync(path.join(dir, `${name}.CHECKSUM`), checksum ?? `${sha256(zip)}  ${name}\n`);
  return { dir, f: { file: name, bytes: zip.length, sha256: sha256(zip), y: 2024, m: 12 } };
}

test("R1: a zip held to its manifest line, its .CHECKSUM and its entry (deflated or stored) gives its text", () => {
  const csv = Buffer.from(csvOf(kline(DEC, 100)));
  for (const method of [8, 0]) {
    const { dir, f } = oneFile(zipOf("BTCUSDT-1h-2024-12.csv", csv, { method }));
    assert.equal(textOf(dir, f), csv.toString());
  }
});

test("R1: a bad CRC-32, another entry name, a changed .CHECKSUM, and bytes or SHA-256 off the manifest are refused", () => {
  const csv = Buffer.from(csvOf(kline(DEC, 100)));
  const ok = zipOf("BTCUSDT-1h-2024-12.csv", csv);
  assert.throws(() => textOf(...Object.values(oneFile(zipOf("BTCUSDT-1h-2024-12.csv", csv, { crcDelta: 1 })))), /CRC mismatch/);
  assert.throws(() => textOf(...Object.values(oneFile(zipOf("ETHUSDT-1h-2024-12.csv", csv)))), /its entry is ETHUSDT/);
  assert.throws(() => textOf(...Object.values(oneFile(ok, { checksum: `${"0".repeat(64)}  BTCUSDT-1h-2024-12.zip` }))), /\.CHECKSUM differs/);
  assert.throws(() => textOf(...Object.values(oneFile(ok, { checksum: `${sha256(ok)}  ETHUSDT-1h-2024-12.zip` }))), /\.CHECKSUM differs/);
  const { dir, f } = oneFile(ok);
  assert.throws(() => textOf(dir, { ...f, bytes: f.bytes + 1 }), /differ from the manifest/);
  assert.throws(() => textOf(dir, { ...f, sha256: "1".repeat(64) }), /differ from the manifest/);
});

/** A manifest text listing each coin from 2019-01 (BTC from 2017-08) to 2026-10, XMR to 2024-02. */
function manifestText() {
  const lines = ["file\tbytes\tsha256"];
  for (const c of COINS) {
    for (let y = c === "BTC" ? 2017 : 2019, m = c === "BTC" ? 8 : 1; y * 100 + m <= (c === "XMR" ? 202402 : 202610); m === 12 ? (y++, (m = 1)) : m++)
      lines.push(`${c}USDT-1h-${y}-${String(m).padStart(2, "0")}.zip\t10\t${"a".repeat(64)}`);
  }
  return [lines[0], ...lines.slice(1).reverse()].join("\r\n");
}
function manifestFile(text) {
  const file = path.join(tmp(), "manifest-h1.tsv");
  fs.writeFileSync(file, text);
  return { file, sha: sha256(Buffer.from(text)) };
}

test("R1: the manifest is held to its SHA-256 and its header, names only the 17 coins, and sorts each coin's months", () => {
  const text = `file\tbytes\tsha256\n${manifestText().split("\r\n").filter((l) => !l.startsWith("file")).join("\n")}`;
  const { file, sha } = manifestFile(text);
  const man = manifestOf(file, sha);
  assert.deepEqual([...man.keys()], COINS);
  assert.equal(man.get("BTC")[0].file, "BTCUSDT-1h-2017-08.zip");
  assert.equal(man.get("XMR").at(-1).file, "XMRUSDT-1h-2024-02.zip");
  assert.throws(() => manifestOf(file, "0".repeat(64)), /SHA-256 differs/);
  for (const t of [text.replace("file\tbytes", "name\tbytes"), `${text}\nADAUSDT-1h-2020-01.zip\t10\t${"a".repeat(64)}`, `${text}\nBTCUSDT-1h-2020-01.zip\tx\t${"a".repeat(64)}`]) {
    const m = manifestFile(t);
    assert.throws(() => manifestOf(m.file, m.sha), /header|bad line/);
  }
});

test("R1, the file gate: look 1 opens nothing after 2022-12, --screen nothing after 2019-12; XMR ends at 2024-02; a hole stops the run", () => {
  const { file, sha } = manifestFile(manifestText());
  const man = manifestOf(file, sha);
  const months = (open) => [...open.values()].flat().map((f) => f.y * 100 + f.m);
  assert.equal(Math.max(...months(filesToOpen(man, 202212))), 202212);
  assert.equal(Math.max(...months(filesToOpen(man, 201912))), 201912);
  const all = filesToOpen(man, 202610);
  assert.equal(all.get("XMR").at(-1).file, "XMRUSDT-1h-2024-02.zip");
  assert.equal(all.get("BTC").length, 111);
  assert.equal(filesToOpen(man, 202212).get("XMR").at(-1).file, "XMRUSDT-1h-2022-12.zip");
  const holed = new Map([...man].map(([c, fl]) => [c, c === "ETH" ? fl.filter((f) => f.file !== "ETHUSDT-1h-2021-05.zip") : fl]));
  assert.throws(() => filesToOpen(holed, 202610), /ETH: months not consecutive/);
  const short = new Map([...man].map(([c, fl]) => [c, c === "BNB" ? fl.slice(0, -1) : fl]));
  assert.throws(() => filesToOpen(short, 202610), /BNB: its files do not run to 202610/);
  const xmrLong = new Map([...man].map(([c, fl]) => [c, c === "XMR" ? [...fl, { ...fl.at(-1), file: "XMRUSDT-1h-2024-03.zip", m: 3 }] : fl]));
  assert.throws(() => filesToOpen(xmrLong, 202610), /XMR: its files do not run to 202402/);
});

// ---- R2: hours and days ----

test("R2: an off-hour stamp is floored to its hour; two rows in one hour merge (high max, low min, the later close)", () => {
  const t = at("2018-02-09T09:00:00Z");
  const { H, off, merged } = L.toHours([
    { t: t + 1_694_789, o: 10, h: 12, l: 9, c: 11 },
    { t: t + HOUR, o: 11, h: 13, l: 10, c: 12 },
    { t: t + HOUR + 1_694_789, o: 12, h: 15, l: 8, c: 14 },
  ]);
  assert.deepEqual(H, { t: [t, t + HOUR], o: [10, 11], h: [12, 15], l: [9, 8], c: [11, 14] });
  assert.deepEqual([off, merged], [2, 1]);
  const D = L.toDays({ t: [t, t + 15 * HOUR, t + 16 * HOUR], o: [1, 2, 3], h: [5, 6, 9], l: [0.5, 1, 2], c: [2, 3, 4] });
  assert.deepEqual(D, { day: [Math.floor(t / DAY), Math.floor(t / DAY) + 1], o: [1, 2], h: [5, 9], l: [0.5, 1], c: [2, 4] });
});

// ---- made-up worlds ----

/** A coin's hours, flat each day at prices[day] (or an hour's own price from `hour(d, h)`), from day d0. */
function seriesOf(d0, prices, hour = () => null) {
  const H = { t: [], o: [], h: [], l: [], c: [] };
  prices.forEach((p, d) => {
    for (let h = 0; h < 24; h++) {
      const x = hour(d, h) ?? p;
      H.t.push((d0 + d) * DAY + h * HOUR), H.o.push(x), H.h.push(x), H.l.push(x), H.c.push(x);
    }
  });
  return { H, D: L.toDays(H) };
}
const flat = (n, p) => Array(n).fill(p);
/** 30 days at 100, a long breakout close of 110 on day 30, then 110: the entry is day 31 at 01:00 (`entryDay`). */
function breakoutWorld(entryDay, coins, tail = []) {
  const d0 = at(`${entryDay}T00:00:00Z`) / DAY - 31;
  const pattern = [...flat(30, 100), ...flat(4, 110), ...(tail.length ? tail : flat(70, 110))];
  return Object.fromEntries(COINS.map((c) => [c, seriesOf(d0, coins.includes(c) ? pattern : flat(pattern.length, 100))]));
}
const FAR = Object.fromEntries(COINS.map((c) => [c, at("2030-01-01T00:00:00Z")]));

test("R4: the made-up breakout trades as SCREEN-3's D: entry at 01:00, ATR 0.5, stop 2 ATR, target 3R, out after 30 days", () => {
  const w = breakoutWorld("2021-03-10", ["ETH"]);
  const { trades } = runLine(w, D_SPEC, at("2021-01-01T00:00:00Z"), FAR);
  assert.equal(trades.length, 1);
  assert.deepEqual(rowOf(trades[0]), {
    coin: "ETH", side: 1, signalDay: "2021-03-09", t0: at("2021-03-10T01:00:00Z"), entry: 110, atr: 0.5, stop: 109, target: 113, kind: "time",
    exitT: at("2021-04-09T01:00:00Z"), price: 110, gross: 0, net20: 0 - 20 * (110 / 1 / 1e4),
  });
});

test("R3: a signal entering before S is not traded and blocks nothing; from an earlier S it trades and blocks the next", () => {
  // the breakout enters 2019-12-31 01:00; a second close above the 20 (111 on day 34) enters 2020-01-04 01:00
  const w = breakoutWorld("2019-12-31", ["BTC"], [111, ...flat(45, 111)]);
  const late = runLine(w, D_SPEC, RUNS.look2.S, RUNS.look2.E);
  assert.deepEqual(late.trades.map((t) => [t.coin, t.t0]), [["BTC", at("2020-01-04T01:00:00Z")]]);
  assert.deepEqual([late.n.beforeStart, late.n.ignored, late.n.signals], [1, 0, 1]);
  const early = runLine(w, D_SPEC, at("2019-12-01T00:00:00Z"), RUNS.look2.E);
  assert.deepEqual(early.trades.map((t) => [t.coin, t.t0]), [["BTC", at("2019-12-31T01:00:00Z")]]);
  assert.deepEqual([early.n.beforeStart, early.n.ignored, early.n.signals], [0, 1, 2]);
});

test("R3: XMR's own end: an entry whose 30 days pass 2024-02-20 03:00Z is past the end for XMR, not for BTC", () => {
  const S = at("2023-11-01T00:00:00Z");
  const ok = runLine(breakoutWorld("2024-01-21", ["BTC", "XMR"]), D_SPEC, S, RUNS.look2.E);
  assert.deepEqual(ok.trades.map((t) => t.coin), ["BTC", "XMR"]);
  const past = runLine(breakoutWorld("2024-01-22", ["BTC", "XMR"]), D_SPEC, S, RUNS.look2.E);
  assert.deepEqual(past.trades.map((t) => t.coin), ["BTC"]);
  assert.equal(past.n.pastEnd, 1);
});

test("R3: look 1's end: 2022-12-01 01:00 is its last entry; 2022-12-02 is past its end", () => {
  const S = at("2022-10-01T00:00:00Z");
  assert.equal(runLine(breakoutWorld("2022-12-01", ["LINK"]), D_SPEC, S, RUNS.look1.E).trades.length, 1);
  const past = runLine(breakoutWorld("2022-12-02", ["LINK"]), D_SPEC, S, RUNS.look1.E);
  assert.deepEqual([past.trades.length, past.n.pastEnd], [0, 1]);
});

// ---- R5, R6, R7 ----

test("R5: m and the SE clustered by calendar month of entry, by hand; one month gives no SE", () => {
  const tr = (iso, x) => ({ t0: at(iso), net20: x });
  const l = lineOf([tr("2021-01-03T01:00:00Z", 1), tr("2021-01-30T01:00:00Z", 2), tr("2021-02-01T01:00:00Z", 3), tr("2021-03-31T01:00:00Z", 6)]);
  // m = 3; month sums −3, 0, +3; G = 3: SE = √(3/2 × 18) / 4
  assert.deepEqual(l, { n: 4, m: 3, se: Math.sqrt(27) / 4, G: 3 });
  assert.deepEqual(lineOf([tr("2021-01-03T01:00:00Z", 1), tr("2021-01-30T01:00:00Z", 2)]), { n: 2, m: 1.5, se: null, G: 1 });
  assert.deepEqual(lineOf([]), { n: 0, m: null, se: null, G: 0 });
});

test("R6: KEEP and DROP on both sides of each bound, KEEP where both hold, and no SE is TOO FEW TO TELL", () => {
  assert.equal(verdictOf({ m: 0.31, se: 0.1 }), "KEEP"); // m − 3·SE = +0.01
  assert.equal(verdictOf({ m: 0.29, se: 0.1 }), "TOO FEW TO TELL"); // −0.01
  assert.equal(verdictOf({ m: 0.0, se: 0.09 }), "DROP"); // m + 3·SE = 0.27
  assert.equal(verdictOf({ m: 0.0, se: 0.11 }), "TOO FEW TO TELL"); // 0.33
  assert.equal(verdictOf({ m: 0.1, se: 0.03 }), "KEEP"); // both hold: 0.01 > 0 and 0.19 < 0.30
  assert.equal(verdictOf({ m: 5, se: null }), "TOO FEW TO TELL");
});

test("R7: look 1 gives DROP or CONTINUE, never KEEP; no SE continues", () => {
  assert.equal(look1Of({ m: 0.0, se: 0.09 }), "DROP");
  assert.equal(look1Of({ m: 0.0, se: 0.11 }), "CONTINUE");
  assert.equal(look1Of({ m: 1.0, se: 0.01 }), "CONTINUE");
  assert.equal(look1Of({ m: -1, se: null }), "CONTINUE");
});

test("R7: look 2's D trades before 2022-12-02 must equal look 1's rows; R8's two fields may differ", () => {
  const w = breakoutWorld("2022-11-20", ["BTC", "ETH"]);
  const trades = runLine(w, D_SPEC, at("2022-10-01T00:00:00Z"), FAR).trades;
  const look1 = trades.map((t) => ({ ...rowOf(t), nullValue: 0.5, candidates: 30 }));
  const late = { ...trades[0], t0: at("2022-12-02T01:00:00Z") };
  assert.deepEqual(prefixProblems(look1, [...trades, late]), []);
  assert.match(prefixProblems(look1, trades.slice(1))[0], /1 D trades before 2022-12-02, look 1 has 2/);
  assert.deepEqual(prefixProblems(look1, [trades[0], { ...trades[1], price: trades[1].price + 1e-9 }]), ["D row 1 differs from look 1's"]);
});

// ---- R8 ----

test("R8: a hand-priced null: 10 candidates win 3R, 20 time out flat; D's own day is never a candidate", () => {
  // a long at 100 with risk 4 on day 40 of a flat 100; the price jumps to 200 on day 51 (e + 11) and stays
  const d0 = at("2021-01-01T00:00:00Z") / DAY;
  const w = { BTC: seriesOf(d0, [...flat(51, 100), ...flat(70, 200)]) };
  const t = { coin: "BTC", side: 1, t0: (d0 + 40) * DAY + HOUR, entry: 100, risk: 4 };
  const r = nullOf(w, FAR, t);
  assert.equal(r.count, 30);
  assert.ok(Math.abs(r.value - (10 * (3 - 20 * (100 / 4 / 1e4)) + 20 * -(20 * (200 / 8 / 1e4))) / 30) < 1e-12);
  // the entry day's own 01:00 is moved: the null does not see it
  const w2 = { BTC: seriesOf(d0, [...flat(51, 100), ...flat(70, 200)], (d, h) => (d === 40 && h >= 1 ? 1000 : null)) };
  assert.equal(nullOf(w2, FAR, t).value, r.value);
});

test("R8: a window cut by the end, a missing 01:00 hour, and a trade with no candidate", () => {
  const d0 = at("2021-01-01T00:00:00Z") / DAY;
  const w = { BTC: seriesOf(d0, flat(120, 100)) };
  const t = { coin: "BTC", side: -1, t0: (d0 + 40) * DAY + HOUR, entry: 100, risk: 4 };
  const lastT = (d0 + 70) * DAY + HOUR;
  assert.equal(nullOf(w, { BTC: lastT + LIMIT }, t).count, 30);
  assert.equal(nullOf(w, { BTC: lastT + LIMIT - 1 }, t).count, 29);
  assert.equal(nullOf(w, { BTC: (d0 + 51) * DAY + HOUR + LIMIT }, t).count, 11);
  const none = nullOf(w, { BTC: (d0 + 41) * DAY + HOUR + LIMIT - 1 }, t);
  assert.deepEqual(none, { value: null, count: 0 });
  const holed = seriesOf(d0, flat(120, 100));
  const k = holed.H.t.indexOf((d0 + 45) * DAY + HOUR);
  for (const a of ["t", "o", "h", "l", "c"]) holed.H[a].splice(k, 1);
  assert.equal(nullOf({ BTC: holed }, FAR, t).count, 29);
  assert.ok(Math.abs(nullOf(w, FAR, t).value + 20 * (100 / 4 / 1e4)) < 1e-15);
});

// ---- R12 ----

test("R12: the path of two made-up trades, closed and marked at each 00:00Z", () => {
  const d0 = at("2021-01-04T00:00:00Z") / DAY;
  const w = {
    BTC: seriesOf(d0, flat(8, 100), (d, h) => (d === 2 && h === 23 ? 110 : null)),
    ETH: seriesOf(d0, flat(8, 50), (d, h) => (d === 3 && h === 23 ? 55 : null)),
  };
  const tr = (coin, side, d, exitT, entry, risk, net20) => ({ coin, side, t0: (d0 + d) * DAY + HOUR, exitT, entry, risk, cost1: 0.001, net20, day: d0 + d });
  const A = tr("BTC", 1, 1, (d0 + 3) * DAY + 5 * HOUR, 100, 10, 1);
  const B = tr("ETH", -1, 2, (d0 + 5) * DAY, 50, 5, -3);
  const p = pathOf(w, [A, B], d0 * DAY, (d0 + 6) * DAY);
  // v: 0, 0, −0.02, 0.98 − 0.02, 1 − 1.02, 1 − 3, 1 − 3
  const c = 20 * 0.001;
  const v3 = 0 + ((110 - 100) / 10 - c) + (-(50 - 50) / 5 - c);
  const v4 = 0 + 1 + (-(55 - 50) / 5 - c);
  assert.deepEqual(
    { mtmDD: p.mtmDD, mtmWorstDay: p.mtmWorstDay, mtmWorstDayAt: p.mtmWorstDayAt, openMax: p.openMax, openMaxAt: p.openMaxAt, sameSideMax: p.sameSideMax, mtmWorst30d: p.mtmWorst30d },
    { mtmDD: v3 - (1 - 3), mtmWorstDay: 1 - 3 - v4, mtmWorstDayAt: "2021-01-09", openMax: 2, openMaxAt: "2021-01-07", sameSideMax: 1, mtmWorst30d: 0 },
  );
  assert.deepEqual(
    { closedDD: p.closedDD, run: p.worstLosingRun, day: p.worstExitDay, dayAt: p.worstExitDayAt, week: p.worstExitWeek, weekOf: p.worstExitWeekOf, total: p.totalR },
    { closedDD: 3, run: 1, day: -3, dayAt: "2021-01-09", week: -2, weekOf: "2021-01-04", total: -2 },
  );
  assert.deepEqual([p.tradesPerMonth, p.mostInMonth, p.mostEntriesOneDay, p.riskFor9, p.riskFor45], [2, 2, 1, 9 / (v3 + 2), 4.5 / -(1 - 3 - v4)]);
});

test("R12: the closed path runs in exit order, not in entry order", () => {
  const d0 = at("2021-01-04T00:00:00Z") / DAY;
  const tr = (d, exitDay, net20) => ({ coin: "BTC", side: 1, t0: (d0 + d) * DAY + HOUR, exitT: (d0 + exitDay) * DAY, net20, day: d0 + d });
  // exit order +2, −1, −1: drawdown 2, a run of 2 (entry order −1, +2, −1 would give 1 and 1)
  const p = pathOf({ BTC: seriesOf(d0, flat(12, 100)) }, [tr(1, 10, -1), tr(2, 3, 2), tr(3, 4, -1)], d0 * DAY, d0 * DAY);
  assert.deepEqual([p.closedDD, p.worstLosingRun, p.totalR], [2, 2, 0]);
});

// ---- R13 ----

test("R13: each sentence of page 1 on both sides of its condition", () => {
  const line = (m, se = 0.05) => ({ m, se });
  const base = { r8: line(0.1), long: line(0.2), short: line(0.2), entry06: line(0.2), entry12: line(0.2), half1: line(0.2), half2: line(0.2), V1: line(0.29, 0.1) };
  const has = (look, decision, change, re) => readingsOf(look, decision, { ...base, ...change }).some((s) => re.test(s));
  assert.ok(has(1, "DROP", {}, /^DROP on 2020–22 alone \(look 1\)/));
  assert.ok(!has(1, "CONTINUE", {}, /^DROP on 2020–22/) && !has(2, "DROP", {}, /^DROP on 2020–22/));
  assert.deepEqual(readingsOf(2, "KEEP", base), []);
  assert.ok(has(2, "KEEP", { r8: line(0) }, /^KEEP, but the same side entered on a random later day/));
  assert.ok(!has(2, "TOO FEW TO TELL", { r8: line(0) }, /^KEEP, but/));
  assert.ok(has(2, "KEEP", { short: line(-0.01) }, /^KEEP rests on the long trades alone\.$/));
  assert.ok(has(2, "KEEP", { long: line(0) }, /^KEEP rests on the short trades alone\.$/));
  assert.ok(has(2, "KEEP", { entry06: line(0), entry12: line(-1) }, /^KEEP needs the 01:00 entry/));
  assert.ok(!has(2, "KEEP", { entry06: line(0) }, /^KEEP needs/) && !has(2, "KEEP", { entry12: line(0) }, /^KEEP needs/));
  assert.ok(has(2, "KEEP", { half2: line(-0.5) }, /^KEEP rests on one half of the years\.$/));
  assert.ok(has(2, "TOO FEW TO TELL", { V1: line(0.31, 0.1) }, /^V1, the literature's exit, cleared zero beside/));
  assert.ok(has(1, "CONTINUE", { V1: line(0.31, 0.1) }, /^V1/) && !has(2, "KEEP", { V1: line(0.31, 0.1) }, /^V1/));
  assert.ok(!has(2, "DROP", {}, /^V1/) && !has(2, "DROP", { V1: line(0.31, null) }, /^V1/));
});

// ---- check 1, check 4, check 5 ----

test("check 1: a count that differs, and one the plan lacks, are differences; what, source and explained are not compared", () => {
  const plan = { what: "x", explained: ["y"], signals: { all: 3, byYear: { 2020: 1, 2021: 2 } }, look1: { all: 1 } };
  assert.deepEqual(countDiffs(plan, { signals: { all: 3, byYear: { 2020: 1, 2021: 2 } }, look1: { all: 1 } }), []);
  assert.deepEqual(countDiffs(plan, { signals: { all: 3, byYear: { 2020: 1, 2021: 2, 2022: 0 } }, look1: { all: 2 } }), [
    "look1.all: ours 2, the plan's 1",
    "signals.byYear.2022: ours 0, the plan's undefined",
  ]);
});

test("check 4: the walk is seeded, each hour opens at the last close and spans its open and close", () => {
  const from = at("2019-01-01T00:00:00Z");
  const a = walkSeries(20261210, from, from + 3 * DAY);
  assert.deepEqual(a, walkSeries(20261210, from, from + 3 * DAY));
  assert.notDeepEqual(a.BTC.H.c, a.ETH.H.c);
  const { H } = a.BTC;
  assert.equal(H.t.length, 72);
  assert.equal(H.o[0], 100);
  for (let k = 0; k < H.t.length; k++) {
    if (k > 0) assert.equal(H.o[k], H.c[k - 1]);
    assert.ok(H.h[k] >= Math.max(H.o[k], H.c[k]) && H.l[k] <= Math.min(H.o[k], H.c[k]));
  }
});

test("check 5: hours in [S, E) whose close moved more than 30%, with the coin, the hour and the size only", () => {
  const t0 = RUNS.look2.S - 2 * HOUR;
  const H = { t: [], o: [], h: [], l: [], c: [100, 200, 131, 300, 211, 140, 100] };
  H.c.forEach((_, k) => H.t.push(t0 + k * HOUR));
  const series = Object.fromEntries(COINS.map((c) => [c, { H: c === "BNB" ? H : { t: [t0], c: [1] } }]));
  const E = { ...RUNS.look2.E, BNB: t0 + 6 * HOUR };
  // 100 → 200 is before S; 200 → 131 is −34.5%; 131 → 300 +129%; 300 → 211 −29.7%; 211 → 140 −33.6%; 140 → 100 at E
  assert.deepEqual(jumpsOf(series, { S: RUNS.look2.S, E }).map((j) => [j.coin, j.hour, +j.move.toFixed(4)]), [
    ["BNB", "2020-01-01T00:00Z", -0.345],
    ["BNB", "2020-01-01T01:00Z", 1.2901],
    ["BNB", "2020-01-01T03:00Z", -0.3365],
  ]);
});

// ---- R14: the gates ----

test("R14: the looks never run in 02:30–06:00Z or 10:25–11:15Z", () => {
  const t = (hm) => new Date(`2026-12-03T${hm}:00Z`);
  for (const hm of ["02:29", "06:00", "10:24", "11:15", "23:59"]) assert.deepEqual(timeProblems(t(hm)), [], hm);
  for (const hm of ["02:30", "05:59", "10:25", "11:14"]) assert.equal(timeProblems(t(hm)).length, 1, hm);
});

test("R14: the command line takes one mode, and --look only with 1 or 2", () => {
  for (const a of [["--counts"], ["--screen"], ["--placebo"], ["--jumps"], ["--look", "1"], ["--look", "2"]]) assert.notEqual(modeOf(a), null, a.join(" "));
  assert.equal(modeOf(["--look", "2"]).arg, 2);
  for (const a of [[], ["--look"], ["--look", "3"], ["--counts", "x"], ["--decide"], ["--look", "1", "2"]]) assert.equal(modeOf(a), null, a.join(" "));
});

/** A made-up look-1 run in a log: its run.json and trades.json, and the log's line. */
function look1Run(log, { decision = "CONTINUE", fileDecision = decision, commit = "abc" } = {}) {
  const dir = tmp();
  fs.writeFileSync(path.join(dir, "run.json"), JSON.stringify({ look: 1, decision: fileDecision }));
  fs.writeFileSync(path.join(dir, "trades.json"), JSON.stringify({ D: [] }));
  const line = { look: 1, dir, commit, decision, runJsonSha256: sha256(fs.readFileSync(path.join(dir, "run.json"))), tradesJsonSha256: sha256(fs.readFileSync(path.join(dir, "trades.json"))) };
  fs.appendFileSync(log, `${JSON.stringify(line)}\n`);
  return dir;
}

test("R14: look 2 refuses without look 1's CONTINUE made at HEAD, its files whole", () => {
  const log = path.join(tmp(), "runs.log");
  assert.match(look2Problems(log, "abc")[0], /is missing/);
  fs.writeFileSync(log, `${JSON.stringify({ look: 2, decision: "KEEP" })}\n`);
  assert.deepEqual(look2Problems(log, "abc"), ["the run log has no look-1 line"]);
  look1Run(log, { decision: "DROP" });
  assert.deepEqual(look2Problems(log, "abc"), ["look 1 says DROP"]);
  const dir = look1Run(log);
  assert.deepEqual(look2Problems(log, "abc"), []);
  assert.deepEqual(look2Problems(log, "def"), ["look 1 ran at abc, HEAD is def"]);
  fs.appendFileSync(path.join(dir, "trades.json"), " ");
  assert.match(look2Problems(log, "abc")[0], /trades\.json: missing or its SHA-256 differs/);
  look1Run(log, { fileDecision: "DROP" });
  assert.deepEqual(look2Problems(log, "abc"), ["look 1's run.json does not say CONTINUE"]);
});

test("R14: the freeze list names every file of the folder, its subfolders and the manifest, each matching, and the node version", () => {
  const repo = tmp();
  const dir = path.join(repo, "apps", "trendh");
  fs.mkdirSync(path.join(dir, "check"), { recursive: true });
  fs.writeFileSync(path.join(dir, "a.mjs"), "a");
  fs.writeFileSync(path.join(dir, "check", "b.mjs"), "b");
  const manifest = path.join(repo, "manifest.tsv");
  fs.writeFileSync(manifest, "m");
  const required = [path.join(dir, "a.mjs"), path.join(dir, "check", "b.mjs"), manifest];
  const list = (lines) => fs.writeFileSync(path.join(dir, "FROZEN.sha256"), `${lines.join("\n")}\n`);
  assert.deepEqual(frozenListProblems(repo, dir, required), ["FROZEN.sha256 is missing"]);
  const good = [`${sha256("a")}  apps/trendh/a.mjs`, `${sha256("b")}  apps/trendh/check/b.mjs`, `${sha256("m")}  ${manifest}`, `node ${NODE}`];
  list(good);
  assert.deepEqual(frozenListProblems(repo, dir, required), process.version === NODE ? [] : [`node ${NODE}, and this is node ${process.version}; the rules say ${NODE}`]);
  list(good.slice(1));
  assert.ok(frozenListProblems(repo, dir, required).some((w) => w.includes("leaves out") && w.endsWith("a.mjs")));
  list(good.slice(0, 3));
  assert.ok(frozenListProblems(repo, dir, required).includes("the list names no node version"));
  list([...good.slice(0, 3), "node v0.0.1"]);
  assert.match(frozenListProblems(repo, dir, required)[0], /^node v0\.0\.1, and this is node/);
  fs.writeFileSync(path.join(dir, "check", "b.mjs"), "B");
  list(good);
  assert.ok(frozenListProblems(repo, dir, required).includes("apps/trendh/check/b.mjs: missing or its SHA-256 differs"));
  const req = requiredFiles(dir).map((p) => path.relative(repo, p).split(path.sep).join("/"));
  assert.ok(req.includes("apps/trendh/a.mjs") && req.includes("apps/trendh/check/b.mjs") && !req.some((p) => p.endsWith("FROZEN.sha256")));
  assert.ok(requiredFiles(dir).at(-1).endsWith("manifest-h1.tsv"));
});

test("R14: the gate wants the tag on HEAD and a clean folder", () => {
  const repo = tmp();
  const dir = path.join(repo, "trendh");
  fs.mkdirSync(dir);
  fs.writeFileSync(path.join(dir, "a.mjs"), "a");
  const g = (...a) => execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@t", "-c", "commit.gpgsign=false", ...a], { cwd: repo, encoding: "utf8" });
  g("init", "-q");
  g("add", ".");
  g("commit", "-q", "-m", "x");
  const why = () => freezeProblems(repo, dir);
  assert.ok(why().includes(`HEAD does not carry ${TAG}`) && !why().includes("trendh is not clean"));
  g("tag", TAG);
  assert.ok(!why().includes(`HEAD does not carry ${TAG}`));
  fs.writeFileSync(path.join(dir, "b.mjs"), "b");
  assert.ok(why().includes("trendh is not clean"));
  assert.ok(why().includes("FROZEN.sha256 is missing"));
});
