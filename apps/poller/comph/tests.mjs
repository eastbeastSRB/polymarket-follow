// COMP-H's tests (node:test; the plan's section 8), on made-up data only:
//   node --test apps/poller/comph/tests.mjs
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import zlib from "node:zlib";
import {
  breakoutsOf, clustersOf, countDiffs, freezeProblems, frozenListProblems, lineOf, make, nyFive, randomWalk, rollovers, simulateBackIn, skipOf, TAG, verdictOf,
  windowGap,
} from "./comph.mjs";
import { barsOf, seClustered } from "./lib.mjs";
import { binanceInto, ctxsInto, emptySeries, HEADER, MIN, sha256, unzipOne } from "./read.mjs";

const G = Date.UTC(2020, 0, 1);
const DAY = 1440 * MIN;

/** A one-entry zip of `data` named `name`, deflated; `crcDelta` spoils its CRC-32. */
function zipOf(name, data, crcDelta = 0) {
  const comp = zlib.deflateRawSync(data);
  const crc = (zlib.crc32(data) ^ crcDelta) >>> 0;
  const nm = Buffer.from(name, "latin1");
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(8, 8);
  local.writeUInt32LE(crc, 14);
  local.writeUInt32LE(comp.length, 18);
  local.writeUInt32LE(data.length, 22);
  local.writeUInt16LE(nm.length, 26);
  const cd = Buffer.alloc(46);
  cd.writeUInt32LE(0x02014b50, 0);
  cd.writeUInt16LE(8, 10);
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
const kline = (t, c, q = 7, o = c, h = c + 1, l = c - 1) => `${t},${o},${h},${l},${c},2,${t + 59_999},${q},5,1,1,0`;
const csvOf = (...lines) => Buffer.from(`${lines.join("\n")}\n`, "latin1");
const FILE = "BTCUSDT-1m-2020-01.csv";

test("R1: a kline's close goes to slot F + 1 and its quote volume to slot F; a missing kline leaves both empty", () => {
  const ser = emptySeries(100);
  const csv = csvOf(kline(G + 10 * MIN, 101, 3), kline(G + 12 * MIN, 102, 4));
  assert.equal(binanceInto(ser, unzipOne(zipOf(FILE, csv), FILE), FILE, G, G + 100 * MIN), 0);
  assert.deepEqual([ser.px[10], ser.px[11], ser.px[12], ser.px[13]], [NaN, 101, NaN, 102]);
  assert.deepEqual([ser.vol[10], ser.vol[11], ser.vol[12]], [3, NaN, 4]);
  assert.ok(Number.isNaN(ser.oracle[11]) && Number.isNaN(ser.fund[11]));
});

test("R1: the zip is held to its CRC-32 and its entry's name", () => {
  const csv = csvOf(kline(G, 100));
  assert.throws(() => unzipOne(zipOf(FILE, csv, 1), FILE), /CRC-32/);
  assert.throws(() => unzipOne(zipOf("other.csv", csv), FILE), /another name/);
});

test("R1: only slots before the join are filled (the last kline's close is dropped, its volume kept)", () => {
  const ser = emptySeries(100);
  binanceInto(ser, csvOf(kline(G + 48 * MIN, 101, 3), kline(G + 49 * MIN, 102, 4)), FILE, G, G + 50 * MIN);
  assert.deepEqual([ser.px[49], ser.px[50], ser.vol[48], ser.vol[49]], [101, NaN, 3, 4]);
});

test("R1: an off-minute open time is floored; in a collision the on-minute kline is kept, in either order", () => {
  for (const order of [0, 1]) {
    const ser = emptySeries(100);
    const lines = [kline(G + 5 * MIN, 100, 9), kline(G + 5 * MIN + 20_799, 200, 0)];
    if (order === 1) lines.reverse();
    lines.push(kline(G + 6 * MIN + 20_799, 300, 8));
    assert.equal(binanceInto(ser, csvOf(...lines), FILE, G, G + 100 * MIN), 1);
    assert.deepEqual([ser.px[6], ser.vol[5], ser.px[7], ser.vol[6]], [100, 9, 300, 8]);
  }
});

test("R1: the run stops on two on-minute or two off-minute klines in a minute, a bad OHLC, a negative volume or a row outside the month", () => {
  const run = (...l) => () => binanceInto(emptySeries(100), csvOf(...l), FILE, G, G + 100 * MIN);
  assert.throws(run(kline(G, 100), kline(G, 101)), /two on-minute/);
  assert.throws(run(kline(G + 1, 100), kline(G + 2, 101)), /two off-minute/);
  assert.throws(run(kline(G, 100, 1, 100, 99, 98)), /OHLC/);
  assert.throws(run(kline(G, 100, 1, 99, 99, 98)), /OHLC/);
  assert.throws(run(kline(G, 98, 1, 99, 100, 98.5)), /OHLC/);
  assert.throws(run(kline(Date.UTC(2020, 1, 1), 100)), /outside the file's month/);
  assert.throws(run(kline(G, 100, -1)), /negative/);
  assert.throws(run(kline(G - MIN, 100)), /outside the file's month/);
  assert.throws(run(`${G},1,2,0,1`), /cells/);
});

const ctxRow = (stamp, coin, { fund = 0.0001, oi = 5, oracle = 99, mark = 100, mid = 100 } = {}) => `${stamp},${coin},${fund},${oi},0,0,0,${oracle},${mark},${mid},0,0`;
const textOf = (...rows) => `${HEADER}\r\n${rows.join("\r\n")}\r\n`;
const stampOf = (t) => new Date(t).toISOString().replace(".000", "");

test("R2: H10 (the minute whose end is at or after the stamp), the latest stamp wins, a tie keeps the first row", () => {
  const s = { BTC: emptySeries(100), ETH: emptySeries(100) };
  const text = textOf(
    ctxRow(stampOf(G + 3 * MIN), "BTC", { mid: 103 }),
    ctxRow(stampOf(G + 3 * MIN + 20_000), "BTC", { mid: 104 }),
    ctxRow(stampOf(G + 3 * MIN + 40_000), "BTC", { mid: 105 }),
    ctxRow(stampOf(G + 4 * MIN), "BTC", { mid: 106 }),
    ctxRow(stampOf(G + 6 * MIN), "ETH", { mid: 7 }),
    ctxRow(stampOf(G + 6 * MIN), "ETH", { mid: 8 }),
    ctxRow(stampOf(G + 7 * MIN), "SOL", { mid: 9 }),
  );
  assert.equal(ctxsInto(s, text, "k", G, G, G + 100 * MIN), 0);
  assert.deepEqual([s.BTC.px[3], s.BTC.px[4], s.ETH.px[6], s.ETH.px[7], s.BTC.px[7]], [103, 106, 7, NaN, NaN]);
});

test("R2: a mid at or below zero leaves the price empty but keeps the oracle and funding; bad cells and stamps drop the row", () => {
  const s = { BTC: emptySeries(100), ETH: emptySeries(100) };
  const text = textOf(
    ctxRow(stampOf(G + 2 * MIN), "BTC", { mid: 0, oracle: 50, fund: 0.002 }),
    ctxRow(stampOf(G + 5 * MIN), "BTC", { mark: "" }),
    ctxRow(stampOf(G + 6 * MIN), "BTC", { oi: "x" }),
    ctxRow("2020-01-01 00:07:00", "BTC"),
  );
  assert.equal(ctxsInto(s, text, "k", G, G, G + 100 * MIN), 3);
  assert.deepEqual([s.BTC.px[2], s.BTC.oracle[2], s.BTC.fund[2], s.BTC.px[5], s.BTC.px[6], s.BTC.px[7]], [NaN, 50, 0.002, NaN, NaN, NaN]);
});

test("R2: only slots in the store's range are kept, and another header stops the run", () => {
  const s = { BTC: emptySeries(100), ETH: emptySeries(100) };
  ctxsInto(s, textOf(ctxRow(stampOf(G + 9 * MIN + 30_000), "BTC", { mid: 1 }), ctxRow(stampOf(G + 10 * MIN + 30_000), "BTC", { mid: 2 })), "k", G, G + 11 * MIN, G + 100 * MIN);
  assert.deepEqual([s.BTC.px[10], s.BTC.px[11]], [NaN, 2]);
  assert.throws(() => ctxsInto(s, `x,${HEADER}\n`, "k", G, G, G + MIN), /header/);
});

test("R5: the skips, in order, at their boundaries; the join both sides", () => {
  const seg = { decideSlot: 100, N: 10_000, joinSlot: 5000 };
  assert.equal(skipOf(seg, 99, 0), "beforeDecide");
  assert.equal(skipOf(seg, 100, 0), null);
  assert.equal(skipOf(seg, 7114, 7000), null);
  assert.equal(skipOf(seg, 7115, 7000), "pastEnd");
  assert.equal(skipOf(seg, 2115, 4999), "acrossJoin");
  assert.equal(skipOf(seg, 2114, 4999), null);
  assert.equal(skipOf(seg, 5100, 5000), null);
  assert.equal(skipOf({ decideSlot: 0, N: 10_000 }, 2115, 4999), null);
});

test("R4: make() finds the first row in [sig + 5, sig + 10] and skips a stop already passed", () => {
  const seg = { decideSlot: 0, N: 10_000, G, parts: [{ src: "A1", from: G }] };
  const px = new Float64Array(10_000).fill(NaN);
  const b = { coin: "BTC", side: 1, sig: 100, boxFirst: 0, stop: 95, zh: 99, zl: 95 };
  assert.equal(make(seg, { px }, b, { delay: 5, k: 2 }), "noEntryRow");
  px[111] = 100;
  assert.equal(make(seg, { px }, b, { delay: 5, k: 2 }), "noEntryRow");
  px[110] = 100;
  px[107] = 101;
  const t = make(seg, { px }, b, { delay: 5, k: 2 });
  assert.deepEqual([t.entrySlot, t.entry, t.stop, t.target, t.src], [107, 101, 95, 113, "A1"]);
  px[107] = 94;
  assert.equal(make(seg, { px }, b, { delay: 5, k: 2 }), "stopPassedAtEntry");
});

test("R4: the scan signals once an episode, re-arms after a bar not compressed (an empty width too), and side 0 stays armed", () => {
  const n = 40;
  const z = { width: new Float64Array(n).fill(2), q20: new Float64Array(n).fill(1), zh: new Float64Array(n).fill(10), zl: new Float64Array(n).fill(5) };
  const c = new Float64Array(n).fill(7);
  for (const t of [24, 25, 26, 29, 30, 33, 35]) z.width[t] = 1;
  z.width[34] = NaN;
  c[25] = 11;
  c[26] = 12;
  c[27] = 13;
  c[30] = 7;
  c[31] = 4;
  c[34] = 11;
  c[36] = 12;
  assert.deepEqual(breakoutsOf(z, c), [
    { t: 24, side: 1 },
    { t: 30, side: -1 },
    { t: 33, side: 1 },
    { t: 35, side: 1 },
  ]);
});

/** A long from slot 5 at 101, box 98–100, stop 98, target 107, limit 100. */
const backTrade = (over = {}) => ({ entrySlot: 5, limitSlots: 100, side: 1, entry: 101, stop: 98, target: 107, b: { zh: 100, zl: 98 }, ...over });
const flat = (n, p) => new Float64Array(n).fill(p);

test("R10: a back-in exit at the first row from bar end + 5; the bar holding the entry is ignored", () => {
  const px = flat(200, 101);
  px[14] = 99.9;
  px[44] = 99.5;
  px[50] = NaN;
  px[51] = 100.2;
  assert.deepEqual(simulateBackIn(px, barsOf(px, 15).c, backTrade()), { kind: "back", exitSlot: 51, exit: 100.2 });
});

test("R10: an empty bar is passed over, and a stop before the due row wins", () => {
  const px = flat(200, 101);
  px.fill(NaN, 30, 45);
  px[59] = 99;
  const c15 = barsOf(px, 15).c;
  assert.deepEqual(simulateBackIn(px, c15, backTrade()), { kind: "back", exitSlot: 65, exit: 101 });
  px[62] = 97;
  assert.deepEqual(simulateBackIn(px, c15, backTrade()), { kind: "loss", exitSlot: 62, exit: 98 });
});

test("R10: a short closes back at a bar ≥ the box's low; with no back-in the trade ends as D's would", () => {
  const px = flat(200, 99);
  px[29] = 100.5;
  assert.deepEqual(simulateBackIn(px, barsOf(px, 15).c, backTrade({ side: -1, entry: 99, stop: 102, target: 93, b: { zh: 102, zl: 100 } })), { kind: "back", exitSlot: 35, exit: 99 });
  const up = flat(200, 101);
  up[70] = 108;
  assert.deepEqual(simulateBackIn(up, barsOf(up, 15).c, backTrade()), { kind: "win", exitSlot: 70, exit: 107 });
  assert.deepEqual(simulateBackIn(flat(200, 101), barsOf(flat(200, 101), 15).c, backTrade()), { kind: "time", exitSlot: 105, exit: 101 });
});

const tr = (entrySlot, exitSlot, x, coin = "BTC") => ({ seg: { G: 0 }, coin, entrySlot, exitSlot, net: { 20: x } });

test("R7: a chain of overlapping trades across days is one cluster; the same entry day joins; the SE is lib's formula on them", () => {
  const ts = [tr(100, 3000, 1), tr(3000, 3100, -1), tr(5000, 5100, 2, "ETH"), tr(5200, 5300, 0.5), tr(20_000, 22_000, 1), tr(21_500, 23_500, -2, "ETH"), tr(23_400, 25_000, 0)];
  const k = clustersOf(ts);
  assert.equal(new Set(k).size, 3);
  assert.equal(k[0], k[1]);
  assert.equal(k[2], k[3]);
  assert.ok(k[4] === k[5] && k[5] === k[6] && k[0] !== k[2] && k[2] !== k[4]);
  const l = lineOf(ts);
  assert.equal(l.clusters, 3);
  assert.equal(l.se, seClustered([1, -1, 2, 0.5, 1, -2, 0], [0, 0, 1, 1, 2, 2, 2]));
  assert.notEqual(new Set(clustersOf([tr(100, 200, 1), tr(1500, 1600, 1)])).size, 1);
  assert.equal(new Set(clustersOf([tr(1000, 9000, 1), tr(1500, 1600, 1), tr(4400, 4500, 1)])).size, 1);
});

test("R8: the verdict on both sides of each bound, DROP winning where both hold", () => {
  const se = 0.05;
  assert.equal(verdictOf(2.58 * se + 0.001, se), "KEEP");
  assert.equal(verdictOf(2.58 * se - 0.001, se), "TOO FEW TO TELL");
  assert.equal(verdictOf(0.15 - 2.58 * se - 0.001, se), "DROP");
  assert.equal(verdictOf(0.15 - 2.58 * se + 0.001, se), "TOO FEW TO TELL");
  assert.equal(verdictOf(0.05, 0.01), "DROP");
});

test("R13: 17:00 New York is 17:00 there every day of 2017-2026, and the rollovers straddle both DST changes", () => {
  const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  for (let d0 = Date.UTC(2017, 0, 1); d0 < Date.UTC(2027, 0, 1); d0 += DAY) {
    assert.equal(fmt.format(nyFive(d0)), `${new Date(d0).toISOString().slice(0, 10)}, 17:00`);
  }
  const at = (s) => Date.parse(s);
  assert.equal(nyFive(at("2024-03-09T00:00:00Z")), at("2024-03-09T22:00:00Z"));
  assert.equal(nyFive(at("2024-03-10T00:00:00Z")), at("2024-03-10T21:00:00Z"));
  assert.equal(nyFive(at("2024-11-02T00:00:00Z")), at("2024-11-02T21:00:00Z"));
  assert.equal(nyFive(at("2024-11-03T00:00:00Z")), at("2024-11-03T22:00:00Z"));
  assert.equal(rollovers(at("2024-03-09T21:00:00Z"), at("2024-03-10T21:00:00Z")), 2);
  assert.equal(rollovers(at("2024-03-09T22:00:00Z"), at("2024-03-10T20:59:00Z")), 0);
  assert.equal(rollovers(at("2024-11-02T21:00:00Z"), at("2024-11-03T21:59:00Z")), 0);
  assert.equal(rollovers(at("2024-11-02T20:00:00Z"), at("2024-11-03T22:00:00Z")), 2);
});

test("R11: a window's longest run of empty slots counts only slots entry + 1 … entry + 2,880", () => {
  const px = flat(4000, 1);
  px.fill(NaN, 10, 17);
  px.fill(NaN, 2881, 2900);
  assert.equal(windowGap(px, 0), 7);
  px.fill(NaN, 2875, 2881);
  px.fill(NaN, 2872, 2881);
  assert.equal(windowGap(px, 0), 9);
});

test("Check 1: the counts compared field by field, a skip the plan lacks reported, an explained difference named apart", () => {
  const plan = { what: "x", pooled: { signals: 3, V1: 1, gap5: 7 }, skippedA: { beforeDecide: 2 }, firstEntryA: "a", explained: { fields: [{ field: "pooled.gap5", plan: 7, rulesR11: 6 }] } };
  const mine = { pooled: { signals: 3, V1: 1, gap5: 7, BTC: 9 }, skippedA: { beforeDecide: 2 }, firstEntryA: "a" };
  assert.deepEqual(countDiffs(plan, mine), { diffs: [], explained: [] });
  assert.equal(countDiffs(plan, { ...mine, pooled: { signals: 4, V1: 1, gap5: 7 } }).diffs.length, 1);
  assert.match(countDiffs(plan, { ...mine, skippedA: { beforeDecide: 2, noEntryRow: 1 } }).diffs[0], /noEntryRow/);
  assert.match(countDiffs(plan, { ...mine, firstEntryA: "b" }).diffs[0], /firstEntryA/);
  assert.deepEqual(countDiffs(plan, { ...mine, pooled: { signals: 3, V1: 1, gap5: 6 } }), { diffs: [], explained: plan.explained.fields });
  assert.match(countDiffs(plan, { ...mine, pooled: { signals: 3, V1: 1, gap5: 5 } }).diffs[0], /gap5/);
});

test("Check 4: the random walk is seeded and has the asked standard deviation", () => {
  const a = randomWalk(200_000, 0.001, 7);
  assert.equal(sha256(Buffer.from(a.buffer)), sha256(Buffer.from(randomWalk(200_000, 0.001, 7).buffer)));
  let s2 = 0;
  for (let i = 1; i < a.length; i++) s2 += (a[i] / a[i - 1] - 1) ** 2;
  assert.ok(Math.abs(Math.sqrt(s2 / (a.length - 1)) / 0.001 - 1) < 0.01);
});

test("R14: the list must name every required file and the node version, each file matching", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "comph-list-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const f = path.join(dir, "a.txt");
  fs.writeFileSync(f, "a");
  const list = (...lines) => fs.writeFileSync(path.join(dir, "FROZEN.sha256"), `${lines.join("\n")}\n`);
  assert.deepEqual(frozenListProblems(dir, dir, [f]), ["FROZEN.sha256 is missing"]);
  list(`${sha256(Buffer.from("a"))}  a.txt`, `node ${process.version}`);
  assert.deepEqual(frozenListProblems(dir, dir, [f]), []);
  fs.writeFileSync(f, "b");
  assert.match(frozenListProblems(dir, dir, [f]).join(), /SHA-256 differs/);
  fs.writeFileSync(f, "a");
  assert.match(frozenListProblems(dir, dir, [f, path.join(dir, "b.txt")]).join(), /leaves out/);
  list(`${sha256(Buffer.from("a"))}  a.txt`, "node v0.0.0");
  assert.match(frozenListProblems(dir, dir, [f]).join(), /node v0\.0\.0/);
  list(`${sha256(Buffer.from("a"))}  a.txt`);
  assert.match(frozenListProblems(dir, dir, [f]).join(), /no node version/);
});

test("R14: --decide refuses without the tag on HEAD and with a dirty folder", { timeout: 60_000 }, (t) => {
  const repo = fs.mkdtempSync(path.join(os.tmpdir(), "comph-git-"));
  t.after(() => fs.rmSync(repo, { recursive: true, force: true, maxRetries: 3 }));
  const dir = path.join(repo, "comph");
  fs.mkdirSync(dir);
  fs.writeFileSync(path.join(dir, "x.txt"), "x");
  const git = (...a) => execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.invalid", ...a], { cwd: repo, encoding: "utf8" });
  git("init", "-q");
  git("add", ".");
  git("commit", "-q", "-m", "x");
  const why = () => freezeProblems(repo, dir).join(" | ");
  assert.match(why(), /does not carry/);
  git("tag", TAG);
  assert.doesNotMatch(why(), /does not carry|not clean/);
  fs.writeFileSync(path.join(dir, "x.txt"), "y");
  assert.match(why(), /not clean/);
  fs.writeFileSync(path.join(dir, "x.txt"), "x");
  fs.writeFileSync(path.join(dir, "new.txt"), "n");
  assert.match(why(), /not clean/);
});
