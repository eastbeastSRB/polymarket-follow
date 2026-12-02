// COMPH-CHECK's tests: small made-up cases with hand-computed answers, one group a part of check.mjs.
// Run: node --test E:/coding/polymarket-follow/apps/poller/comph/check/tests.mjs
import assert from "node:assert/strict";
import test from "node:test";
import zlib from "node:zlib";
import * as C from "./check.mjs";

const MIN = 60000;
const DAY = 86400000;
const near = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);

// ------------------------------------------------------------------ R1

function makeZip(name, text, tweak = {}) {
  const data = Buffer.from(text);
  const method = tweak.method ?? 8;
  const body = method === 8 ? zlib.deflateRawSync(data) : data;
  const crc = tweak.crc ?? zlib.crc32(data);
  const usize = tweak.usize ?? data.length;
  const nameB = Buffer.from(tweak.entryName ?? name.slice(0, -4) + ".csv");
  const lh = Buffer.alloc(30);
  lh.writeUInt32LE(0x04034b50, 0);
  lh.writeUInt16LE(method, 8);
  lh.writeUInt32LE(crc, 14);
  lh.writeUInt32LE(body.length, 18);
  lh.writeUInt32LE(usize, 22);
  lh.writeUInt16LE(nameB.length, 26);
  const cd = Buffer.alloc(46);
  cd.writeUInt32LE(0x02014b50, 0);
  cd.writeUInt16LE(method, 10);
  cd.writeUInt32LE(crc, 16);
  cd.writeUInt32LE(body.length, 20);
  cd.writeUInt32LE(usize, 24);
  cd.writeUInt16LE(nameB.length, 28);
  const local = Buffer.concat([lh, nameB, body]);
  const central = Buffer.concat([cd, nameB]);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(tweak.entries ?? 1, 8);
  eocd.writeUInt16LE(tweak.entries ?? 1, 10);
  eocd.writeUInt32LE(central.length, 12);
  eocd.writeUInt32LE(local.length, 16);
  return Buffer.concat([local, central, eocd]);
}

test("readZip returns the entry's bytes and refuses a CRC, a size, a name, a method or an entry count that is wrong", () => {
  const text = "1,2,3\n4,5,6\n".repeat(50);
  assert.equal(C.readZip(makeZip("X-1m-2020-01.zip", text), "X-1m-2020-01.zip").toString(), text);
  assert.throws(() => C.readZip(makeZip("X-1m-2020-01.zip", text, { crc: 1 }), "X-1m-2020-01.zip"), /CRC-32/);
  assert.throws(() => C.readZip(makeZip("X-1m-2020-01.zip", text, { usize: 5 }), "X-1m-2020-01.zip"), /size/);
  assert.throws(() => C.readZip(makeZip("X-1m-2020-01.zip", text, { entryName: "other.csv" }), "X-1m-2020-01.zip"), /entry named/);
  assert.throws(() => C.readZip(makeZip("X-1m-2020-01.zip", text, { method: 0 }), "X-1m-2020-01.zip"), /not deflated/);
  assert.throws(() => C.readZip(makeZip("X-1m-2020-01.zip", text, { entries: 2 }), "X-1m-2020-01.zip"), /one entry/);
  assert.throws(() => C.readZip(Buffer.from("not a zip at all, but long enough"), "X.zip"), /central directory/);
});

const kline = (T, o, h, l, c, v, q) => `${T},${o},${h},${l},${c},${v},${T + 59999},${q},3,0,0,0`;

test("parseBinanceMonth: used cells, floored minutes, the on-minute kline wins a collision", () => {
  const T0 = Date.UTC(2017, 11, 4, 6, 0);
  const onMinute = kline(T0, 10, 12, 9, 11, 2, 22);
  const offMinute = kline(T0 + 20799, 11, 11, 11, 11, 0, 0);
  for (const text of [`${onMinute}\n${offMinute}\n`, `${offMinute}\n\n${onMinute}`]) {
    const { byMinute, dropped } = C.parseBinanceMonth(text, 2017, 12, "t");
    assert.equal(dropped, 1);
    assert.equal(byMinute.size, 1);
    assert.deepEqual(byMinute.get(T0), { onMinute: true, close: 11, quote: 22 });
  }
  // an off-minute kline alone is floored to its minute
  const alone = C.parseBinanceMonth(kline(T0 + MIN + 20799, 5, 6, 4, 5.5, 1, 7.5), 2017, 12, "t");
  assert.deepEqual(alone.byMinute.get(T0 + MIN), { onMinute: false, close: 5.5, quote: 7.5 });
  assert.equal(alone.dropped, 0);
  // the cells are read as numbers: 8-decimal strings
  const dec = C.parseBinanceMonth(kline(T0, "4261.48000000", "4261.48000000", "4261.48000000", "4261.48000000", "1.775183", "7564.90685084"), 2017, 12, "t");
  assert.deepEqual(dec.byMinute.get(T0), { onMinute: true, close: 4261.48, quote: 7564.90685084 });
});

test("parseBinanceMonth stops on every bad line", () => {
  const T = Date.UTC(2020, 0, 5, 3, 4);
  const go = (text, y = 2020, m = 1) => C.parseBinanceMonth(text, y, m, "t");
  go(kline(T, 10, 12, 9, 11, 0, 0));
  assert.throws(() => go("1,2,3"), /cells/);
  assert.throws(() => go(kline(T, "x", 12, 9, 11, 1, 1)), /not a number/);
  assert.throws(() => go(kline(T, 10, 12, 9, "Infinity", 1, 1)), /not a number/);
  assert.throws(() => go(kline(T, 10, 12, 10.5, 11, 1, 1)), /OHLC/); // low > open
  assert.throws(() => go(kline(T, 10, 12, 11.5, 11.2, 1, 1)), /OHLC/); // low > close
  assert.throws(() => go(kline(T, 13, 12, 9, 11, 1, 1)), /OHLC/); // open > high
  assert.throws(() => go(kline(T, 10, 12, 9, 12.5, 1, 1)), /OHLC/); // close > high
  assert.throws(() => go(kline(T, 10, 12, 9, 11, -1, 1)), /negative/);
  assert.throws(() => go(kline(T, 10, 12, 9, 11, 1, -0.5)), /negative/);
  assert.throws(() => go(kline(Date.UTC(2020, 1, 1), 10, 12, 9, 11, 1, 1)), /outside the month/);
  // an off-minute stamp that floors out of the month
  assert.throws(() => go(kline(Date.UTC(2020, 1, 1, 0, 0, 20), 10, 12, 9, 11, 1, 1)), /outside the month/);
  // an off-minute stamp that floors into the month is fine
  go(kline(Date.UTC(2020, 0, 31, 23, 59, 30), 10, 12, 9, 11, 1, 1));
  assert.throws(() => go(`${kline(T, 10, 12, 9, 11, 1, 1)}\n${kline(T, 10, 12, 9, 11, 1, 1)}`), /two klines/);
  assert.throws(() => go(`${kline(T + 5000, 10, 12, 9, 11, 1, 1)}\n${kline(T + 9000, 10, 12, 9, 11, 1, 1)}`), /two klines/);
});

test("placeBinance: a close lands at its minute's end, a quote volume at its start, both before the join only", () => {
  const JOIN = Date.UTC(2023, 4, 20);
  const G = JOIN - 3 * MIN;
  const ser = C.newSeries(8);
  const k = (c, q) => ({ onMinute: true, close: c, quote: q });
  const byMinute = new Map([
    [G, k(10, 100)], // close to slot 1, volume to slot 0
    [G + MIN, k(11, 101)], // close to slot 2, volume to slot 1
    [G + 2 * MIN, k(12, 102)], // close would land at the join: none; volume to slot 2
    [G + 3 * MIN, k(13, 103)], // at the join: neither
  ]);
  C.placeBinance(byMinute, ser, G);
  assert.deepEqual([...ser.price.slice(0, 5)], [0, 10, 11, 0, 0]);
  assert.deepEqual([...ser.qv.slice(0, 5)].map((v) => (Number.isNaN(v) ? "-" : v)), [100, 101, 102, "-", "-"]);
  assert.equal(ser.stamp.every((s) => s === 0), true);
  assert.throws(() => C.placeBinance(new Map([[G - MIN, k(1, 1)]]), ser, G), /before the grid/);
});

// ------------------------------------------------------------------ R2

const HEADER = "time,coin,funding,open_interest,prev_day_px,day_ntl_vlm,premium,oracle_px,mark_px,mid_px,impact_bid_px,impact_ask_px";
const row = (time, coin, { f = "0.001", oi = "5", orc = "100", mark = "101", mid = "102" } = {}) =>
  `${time},${coin},${f},${oi},1,1,0,${orc},${mark},${mid},1,1`;
const G0 = Date.UTC(2025, 4, 25);
const into = (N = 3 * 1440, lo = G0, hi = G0 + 2 * DAY) => ({
  G: G0,
  N,
  lo,
  hi,
  ser: { BTC: C.newSeries(N), ETH: C.newSeries(N) },
  stats: { BTC: C.newStats(), ETH: C.newStats() },
});

test("parseAssetCtxs: slots are the ceiling of the stamp, the latest stamp wins, the first of equal stamps stays", () => {
  const w = into();
  const text = [
    HEADER,
    row("2025-05-25T00:00:00Z", "BTC", { f: "0.0000125", orc: "107762", mid: "107741.5" }), // slot 0
    row("2025-05-25T00:00:20Z", "BTC", { mid: "400" }), // slot 1
    row("2025-05-25T00:01:01Z", "BTC", { mid: "11" }), // slot 2, t = 61 s
    row("2025-05-25T00:02:00Z", "BTC", { mid: "12" }), // slot 2, t = 120 s: wins
    row("2025-05-25T00:04:00Z", "BTC", { mid: "21" }), // slot 4, t = 240 s
    row("2025-05-25T00:03:01Z", "BTC", { mid: "22" }), // slot 4, t = 181 s: older, ignored
    row("2025-05-25T00:06:00Z", "BTC", { mid: "31" }), // slot 6
    row("2025-05-25T00:06:00Z", "BTC", { mid: "32" }), // slot 6, the same stamp: the first stays
    row("2025-05-25T00:00:00Z", "ETH", { mid: "2000.5" }), // ETH slot 0
  ].join("\n");
  C.parseAssetCtxs(text, w);
  const b = w.ser.BTC;
  assert.deepEqual([...b.price.slice(0, 7)], [107741.5, 400, 12, 0, 21, 0, 31]);
  assert.equal(b.oracle[0], 107762);
  assert.equal(b.fund[0], 0.0000125);
  assert.equal(b.stamp[0], G0);
  assert.equal(b.stamp[2], G0 + 120000);
  assert.equal(w.ser.ETH.price[0], 2000.5);
  assert.equal(w.ser.ETH.price[1], 0);
  assert.deepEqual(w.stats.BTC, { read: 8, kept: 8, badTime: 0, badNumber: 0, outside: 0 });
  assert.deepEqual(w.stats.ETH, { read: 1, kept: 1, badTime: 0, badNumber: 0, outside: 0 });
});

test("parseAssetCtxs: only BTC and ETH, a bad time or number drops the row and counts it, a missing optional cell does not", () => {
  const w = into();
  const text = [
    HEADER,
    row("2025-05-25T00:01:00Z", "SOL"),
    row("2025-05-25T00:01:00Z", "BTCUSD"),
    row("2025-05-25T00:07:00", "BTC"), // no Z
    row("25-05-2025T00:07:00Z", "BTC"),
    row("2025-05-25T00:07:00Z", "BTC", { mid: "" }),
    row("2025-05-25T00:07:00Z", "BTC", { orc: "abc" }),
    row("2025-05-25T00:07:00Z", "BTC", { f: "NaN" }),
    row("2025-05-25T00:07:00Z", "BTC", { oi: "" }),
    row("2025-05-25T00:07:00Z", "BTC", { mark: "" }),
    row("2025-05-25T00:07:00Z", "BTC", { mid: "Infinity" }),
    "2025-05-25T00:07:00Z,BTC,0.001", // too short: empty cells
    "2025-05-25T00:11:00Z,BTC,0.001,5,,1,,100,101,102,,", // prev_day_px, premium and the impact prices empty
  ].join("\n");
  C.parseAssetCtxs(text, w);
  assert.deepEqual(w.stats.BTC, { read: 10, kept: 1, badTime: 2, badNumber: 7, outside: 0 });
  assert.equal(w.ser.BTC.price[11], 102);
  assert.equal(w.ser.BTC.price[7], 0);
  assert.equal(w.ser.BTC.stamp[7], 0);
});

test("parseAssetCtxs: a mid of zero or less leaves the price empty but keeps the row's oracle and funding", () => {
  const w = into();
  C.parseAssetCtxs(
    [
      HEADER,
      row("2025-05-25T00:08:00Z", "BTC", { mid: "0", orc: "100", f: "0.001" }),
      row("2025-05-25T00:08:30Z", "BTC", { mid: "50" }), // slot 9
      row("2025-05-25T00:09:00Z", "BTC", { mid: "-1", orc: "555", f: "0.5" }), // slot 9, later: replaces the whole slot
    ].join("\n"),
    w,
  );
  const b = w.ser.BTC;
  assert.equal(b.price[8], 0);
  assert.equal(b.oracle[8], 100);
  assert.equal(b.fund[8], 0.001);
  assert.ok(b.stamp[8] > 0);
  assert.equal(b.price[9], 0);
  assert.equal(b.oracle[9], 555);
  assert.equal(b.fund[9], 0.5);
});

test("parseAssetCtxs: a row is kept only when its slot's instant is in the store's range", () => {
  const w = into(3 * 1440, G0 + 10 * MIN, G0 + 2 * DAY);
  C.parseAssetCtxs(
    [
      HEADER,
      row("2025-05-25T00:09:00Z", "BTC"), // slot 9, before lo
      row("2025-05-25T00:10:00Z", "BTC"), // slot 10 = lo: kept
      row("2025-05-26T23:59:00Z", "BTC"), // slot 2879: the last instant before hi
      row("2025-05-27T00:00:00Z", "BTC"), // slot 2880 = hi: outside
      row("2025-05-27T12:00:00Z", "BTC"), // slot 3600: in the grid, past hi
      row("2025-05-24T23:58:00Z", "BTC"), // slot -2
      row("2025-05-28T12:00:00Z", "BTC"), // past the grid (N = 4320)
    ].join("\n"),
    w,
  );
  assert.deepEqual(w.stats.BTC, { read: 7, kept: 2, badTime: 0, badNumber: 0, outside: 5 });
  assert.ok(w.ser.BTC.stamp[10] > 0 && w.ser.BTC.stamp[2879] > 0 && w.ser.BTC.stamp[9] === 0 && w.ser.BTC.stamp[2880] === 0);
  // a stamp just before the grid's start has the slot ceil(-0.5) = 0
  const v = into();
  C.parseAssetCtxs(`${HEADER}\n${row("2025-05-24T23:59:30Z", "BTC", { mid: "77" })}`, v);
  assert.equal(v.ser.BTC.price[0], 77);
});

test("parseAssetCtxs: the header must be exact; a final carriage return and empty lines are ignored", () => {
  assert.throws(() => C.parseAssetCtxs(`${HEADER},extra\n`, into()), /header differs/);
  assert.throws(() => C.parseAssetCtxs("time,coin\n", into()), /header differs/);
  assert.throws(() => C.parseAssetCtxs("", into()), /empty/);
  const w = into();
  C.parseAssetCtxs(`${HEADER}\r\n\r\n${row("2025-05-25T00:00:00Z", "BTC", { mid: "9" })}\r\n\n`, w);
  assert.equal(w.ser.BTC.price[0], 9);
  assert.equal(w.stats.BTC.kept, 1);
});

// ------------------------------------------------------------------ bars, boxes, the quantile

test("bars: first row aside, the highest, the lowest and the last row; a bar with no row is empty", () => {
  const p = Float64Array.from([0, 5, 3, 4, 0, 0, 0, 0, 0, 7, 2, 0]);
  const b = C.bars(p, 3);
  assert.deepEqual([...b.hi], [5, 4, NaN, 7]);
  assert.deepEqual([...b.lo], [3, 4, NaN, 2]);
  assert.deepEqual([...b.cl], [3, 4, NaN, 2]);
  assert.equal(C.bars(new Float64Array(10), 3).cl.length, 3); // b < floor(N / len)
});

test("boxes: 24 non-empty bars give the highest high, the lowest low and the width over the close", () => {
  const B = 40;
  const b1 = { hi: new Float64Array(B), lo: new Float64Array(B), cl: new Float64Array(B) };
  for (let j = 0; j < B; j++) {
    b1.hi[j] = 10 + j;
    b1.lo[j] = j;
    b1.cl[j] = 5 + j;
  }
  b1.hi[5] = b1.lo[5] = b1.cl[5] = NaN;
  const box = C.boxes(b1);
  assert.ok([...box.width.slice(0, 29)].every(Number.isNaN)); // t < 23, and t = 23..28 hold bar 5
  assert.equal(box.zh[29], 39);
  assert.equal(box.zl[29], 6);
  assert.equal(box.width[29], (39 - 6) / 34);
  assert.equal(box.width[39], (49 - 16) / 44);
});

test("p20At: type 7 over the 2,160 bars before t, at least 720 valid widths, empty widths not counted", () => {
  const w = new Float64Array(2600);
  for (let j = 0; j < 2600; j++) w[j] = j + 1;
  near(C.p20At(w, 720), 144.8); // n = 720: x = 143.8 between a[143] = 144 and a[144] = 145
  assert.ok(Number.isNaN(C.p20At(w, 719)));
  w[2500] = 0.001; // t's own width is not in its window
  near(C.p20At(w, 2500), 772.8); // bars 340..2499: n = 2160, x = 431.8, a[431] = 772
  const v = new Float64Array(1000).fill(1);
  for (let j = 0; j < 281; j++) v[j] = NaN;
  assert.ok(Number.isNaN(C.p20At(v, 1000))); // 719 valid
  v[280] = 1;
  assert.equal(C.p20At(v, 1000), 1); // 720 valid
});

// ------------------------------------------------------------------ the scan, on hourly bars

const noise = (n) => Array.from({ length: n }, (_, j) => ({ hi: 105 + (j % 7), lo: 95 - (j % 5), cl: 100 }));
const flat = (n, v) => Array.from({ length: n }, () => ({ hi: v, lo: v, cl: v }));
const stair = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => ({ hi: a + i, lo: a + i, cl: a + i }));
const wide = (cl) => [{ hi: 200, lo: 50, cl }];

// Bars 0-799 noise (every box 20% wide), 800-904 flat 100, 905-934 a staircase 101..130, 935-999 flat 130,
// 1000 a wide bar, 1001-1110 flat 130/131 with the break at 1101, 1111 a wide bar, 1112-1200 flat 131,
// 1201 a step down to 130, 1202-1300 flat 130.
const world = () => [
  ...noise(800),
  ...flat(105, 100),
  ...stair(101, 130),
  ...flat(65, 130),
  ...wide(130),
  ...flat(100, 130),
  ...flat(10, 131),
  ...wide(131),
  ...flat(89, 131),
  ...flat(1, 130),
  ...flat(99, 130),
];

const hourly = (hours) => ({
  hi: Float64Array.from(hours, (h) => h.hi),
  lo: Float64Array.from(hours, (h) => h.lo),
  cl: Float64Array.from(hours, (h) => h.cl),
});

// Minutes of an hour: its low, its high, then its close; so the bar is exactly (hi, lo, cl).
const minutes = (hours) => {
  const p = new Float64Array(hours.length * 60);
  hours.forEach((h, j) => {
    for (let m = 0; m < 60; m++) p[j * 60 + m] = m === 0 ? h.lo : m === 1 ? h.hi : h.cl;
  });
  return p;
};

test("scan: side 0 stays armed; a signal disarms until a box is wider than P20; both sides", () => {
  const b1 = hourly(world());
  assert.equal(b1.cl.length, 1301);
  const sigs = C.scan(b1, C.boxes(b1));
  // t = 904: close(905) = 101 > zh = 100, though bars 823-903 were compressed with side 0.
  // The staircase breaks above its box at every bar from 905 but the scan is disarmed until the wide bar 1000.
  assert.deepEqual(
    sigs.map((s) => [s.t, s.side, s.sig, s.boxFirst, s.stop, s.zh, s.zl]),
    [
      [904, 1, 906 * 60, 881 * 60, 100, 100, 100],
      [1100, 1, 1102 * 60, 1077 * 60, 130, 130, 130],
      [1200, -1, 1202 * 60, 1177 * 60, 131, 131, 131],
    ],
  );
});

test("scan: nothing before 720 valid widths, and equality with P20 is compressed", () => {
  // 600 noisy bars then a break out of a flat box: P20 is still empty, so no signal
  const few = hourly([...noise(600), ...flat(30, 100), ...flat(1, 120), ...flat(5, 120)]);
  assert.deepEqual(C.scan(few, C.boxes(few)), []);
  // noise boxes are all 0.2 wide = P20: compressed, and a close that stays inside gives no signal
  const eq = hourly(noise(900));
  assert.deepEqual(C.scan(eq, C.boxes(eq)), []);
  // ... but a close beyond the 20%-wide box at a bar whose width equals P20 is a signal
  const brk = hourly([...noise(850), { hi: 200, lo: 100, cl: 150 }, ...noise(5)]);
  const s = C.scan(brk, C.boxes(brk));
  assert.deepEqual(s.map((x) => [x.t, x.side]), [[849, 1]]);
});

// ------------------------------------------------------------------ entry, skips, the walk

test("entryRow: the first row of [sig + d, sig + d + 5] below N", () => {
  const p = new Float64Array(200);
  p[107] = 5;
  p[110] = 6;
  assert.equal(C.entryRow(p, 200, 100, 5), 107);
  assert.equal(C.entryRow(p, 200, 108, 2), 110);
  assert.equal(C.entryRow(p, 200, 100, 11), -1);
  p[111] = 7;
  assert.equal(C.entryRow(p, 200, 100, 6), 107); // 106..111: the first row is 107
  assert.equal(C.entryRow(p, 200, 105, 6), 111); // 111..116
  assert.equal(C.entryRow(p, 111, 100, 11), -1); // the row at 111 is not below N = 111
  assert.equal(C.entryRow(p, 112, 100, 11), 111);
  // the window has 6 slots: its last is in, the one after is out
  const q = new Float64Array(200);
  q[110] = 1;
  assert.equal(C.entryRow(q, 200, 100, 5), 110);
  q[110] = 0;
  q[111] = 1;
  assert.equal(C.entryRow(q, 200, 100, 5), -1);
});

test("skipReason: R5's order, and the join test is for A only", () => {
  const seg = { G: G0, N: 10000, decide: G0 + 500 * MIN, joinSlot: 5000 };
  const sg = { boxFirst: 4000 };
  assert.equal(C.skipReason(seg, sg, 499), "beforeDecide");
  assert.equal(C.skipReason(seg, sg, 500), null); // 500 + 2885 = 3385 < 5000
  assert.equal(C.skipReason(seg, sg, 2114), null); // 2114 + 2885 = 4999 < 5000
  assert.equal(C.skipReason(seg, sg, 2115), "acrossJoin"); // 4000 < 5000 <= 5000
  assert.equal(C.skipReason({ ...seg, joinSlot: 4000 }, sg, 2115), null); // the box's first slot is not before the join
  assert.equal(C.skipReason({ ...seg, joinSlot: undefined }, sg, 2300), null);
  assert.equal(C.skipReason({ ...seg, joinSlot: undefined }, sg, 7115), "pastEnd"); // 7115 + 2885 = 10000 >= N
  assert.equal(C.skipReason({ ...seg, joinSlot: undefined }, sg, 7114), null);
  // before decide beats past the end; past the end beats the join
  assert.equal(C.skipReason({ ...seg, N: 600 }, sg, 100), "beforeDecide");
  assert.equal(C.skipReason({ ...seg, N: 4000 }, sg, 2200), "pastEnd"); // also across the join: past the end comes first
});

const allRows = (N, v = 100) => new Float64Array(N).fill(v);

test("walk: the stop first (at the stop, or at the price after a gap), then the target, then the time exit", () => {
  const N = 4000;
  const E = 10;
  const end = E + 2880;
  const run = (p, side = 1, stop = 95, target = 110, due = Infinity) => C.walk(p, N, E, side, stop, target, due);
  let p = allRows(N);
  p[12] = 90;
  assert.deepEqual(run(p), { outcome: "loss", slot: 12, price: 95 }); // slot 11 holds a row: filled at the stop
  p = allRows(N);
  p[12] = 95;
  assert.deepEqual(run(p), { outcome: "loss", slot: 12, price: 95 }); // equal to the stop is a loss
  p = allRows(N);
  p[11] = 0;
  p[12] = 90;
  assert.deepEqual(run(p), { outcome: "loss", slot: 12, price: 90 }); // a gap before it: filled at p
  p = allRows(N);
  p[12] = 123;
  assert.deepEqual(run(p), { outcome: "win", slot: 12, price: 110 }); // filled at the target, not at p
  p = allRows(N);
  p[12] = 110;
  assert.deepEqual(run(p), { outcome: "win", slot: 12, price: 110 }); // equal to the target is a win
  // the short side mirrors
  p = allRows(N);
  p[12] = 105;
  assert.deepEqual(run(p, -1, 105, 90), { outcome: "loss", slot: 12, price: 105 });
  p[12] = 89;
  assert.deepEqual(run(p, -1, 105, 90), { outcome: "win", slot: 12, price: 90 });
  // the time exit: the first row at or after end
  assert.deepEqual(run(allRows(N)), { outcome: "time", slot: end, price: 100 });
  p = allRows(N);
  p.fill(0, end, end + 3);
  p[end + 3] = 101;
  assert.deepEqual(run(p), { outcome: "time", slot: end + 3, price: 101 });
  // a stop in the last window still counts, at end + 5; one at end + 6 does not
  p = allRows(N);
  p.fill(0, end, end + 5);
  p[end + 5] = 90;
  assert.deepEqual(run(p), { outcome: "loss", slot: end + 5, price: 90 });
  p = allRows(N);
  p.fill(0, end - 4, end + 6);
  p[end + 6] = 90;
  p[end - 5] = 102;
  assert.deepEqual(run(p), { outcome: "time", slot: end - 5, price: 102 }); // no row in [end, end + 5]: the last row before
  // no row at all after the entry: the entry itself
  p = new Float64Array(N);
  p[E] = 100;
  assert.deepEqual(run(p), { outcome: "time", slot: E, price: 100 });
});

test("walk: the back-in exit comes after the stop and the target and before the time exit", () => {
  const N = 4000;
  const E = 10;
  const run = (p, due) => C.walk(p, N, E, 1, 95, 110, due);
  let p = allRows(N);
  assert.deepEqual(run(p, 2000), { outcome: "back", slot: 2000, price: 100 });
  assert.deepEqual(run(p, 11), { outcome: "back", slot: 11, price: 100 });
  p[2000] = 94;
  assert.deepEqual(run(p, 2000), { outcome: "loss", slot: 2000, price: 95 });
  p[2000] = 111;
  assert.deepEqual(run(p, 2000), { outcome: "win", slot: 2000, price: 110 });
  p = allRows(N);
  p[2000] = 0;
  p[2001] = 103; // a due slot with no row waits for the next row
  assert.deepEqual(run(p, 2000), { outcome: "back", slot: 2001, price: 103 });
  assert.deepEqual(run(allRows(N), 2895), { outcome: "time", slot: 2890, price: 100 }); // the first row at end is the time exit
  p = allRows(N);
  p.fill(0, 2890, 2895); // no row in end .. end + 4
  assert.deepEqual(run(p, 2895), { outcome: "back", slot: 2895, price: 100 }); // due at end + 5: back before time
  assert.deepEqual(run(p, 2896), { outcome: "time", slot: 2895, price: 100 });
});

test("backDue: the first counted 15-minute bar, after the entry slot, that closes back inside the box", () => {
  const N = 600;
  const bar = (p, i, v) => p.fill(v, 15 * i, 15 * i + 15);
  const sg = { side: 1, zh: 110, zl: 100 };
  let p = allRows(N, 120);
  bar(p, 6, 109); // slots 90..104 hold the entry slot 100: its first slot is not after it
  bar(p, 8, 109); // slots 120..134
  // entry 100: bar 7 (105..119) closes at 120, bar 8 at 109 <= zh
  assert.equal(C.backDue(p, N, 100, sg), 15 * 8 + 20);
  // entry 105 = the first slot of bar 7: bar 7 is not after it
  p = allRows(N, 120);
  bar(p, 7, 105);
  bar(p, 9, 100);
  assert.equal(C.backDue(p, N, 105, sg), 15 * 9 + 20);
  // a bar's close is its last row, not its lowest: only the close 109 counts
  p = allRows(N, 120);
  p[15 * 8 + 3] = 50;
  p[15 * 8 + 14] = 109;
  assert.equal(C.backDue(p, N, 100, sg), 15 * 8 + 20);
  p[15 * 8 + 14] = 120;
  assert.equal(C.backDue(p, N, 100, sg), Infinity);
  // an empty bar is passed over
  p = allRows(N, 120);
  p.fill(0, 105, 120);
  bar(p, 9, 105);
  assert.equal(C.backDue(p, N, 100, sg), 15 * 9 + 20);
  // the close <= zh counts at equality, and a short wants close >= zl
  p = allRows(N, 120);
  bar(p, 8, 110);
  assert.equal(C.backDue(p, N, 100, sg), 140);
  p = allRows(N, 90);
  bar(p, 10, 100);
  assert.equal(C.backDue(p, N, 100, { side: -1, zh: 110, zl: 100 }), 15 * 10 + 20);
  // a due slot past entry + 2,885 can never be reached: bar 198 is due at 2990 = 105 + 2885, bar 199 at 3005
  p = allRows(4000, 120);
  bar(p, 198, 109);
  assert.equal(C.backDue(p, 4000, 105, sg), 2990);
  p = allRows(4000, 120);
  bar(p, 199, 109);
  assert.equal(C.backDue(p, 4000, 105, sg), Infinity);
  // the last 15-minute bar of the grid (N = 600: bar 39, slots 585..599) is read; its due slot 605 lies past the grid
  p = allRows(600, 120);
  bar(p, 39, 109);
  assert.equal(C.backDue(p, 600, 100, sg), 605);
});

// ------------------------------------------------------------------ R6

test("fundingR: each hour boundary after the entry hour up to the exit, the latest rate and the latest positive oracle", () => {
  const ser = C.newSeries(500);
  const set = (s, rate, oracle) => {
    ser.stamp[s] = 1;
    ser.fund[s] = rate;
    ser.oracle[s] = oracle;
  };
  // entry slot 130 (hour 120..179): boundaries 180, 240, 300, 360
  set(179, 0.5, 4); // b = 180: the rate of the latest slot before it, the oracle at b itself if any
  set(180, 9, 8); // b = 180's oracle is the slot b: 8 (the rate stays slot 179's)
  set(200, 0.25, 10);
  set(230, 0.0625, 20);
  set(236, 0.0625, 6);
  set(238, 0.125, 0); // b = 240: the rate is the latest slot's (238); its oracle is zero, so the oracle is slot 236's
  // b = 300: no row in 240..299 for a rate: adds nothing
  set(300, -0.5, 1); // b = 360: the rate in 300..359 is -0.5 (slot 300's); oracle: latest positive in 301..360
  set(330, 3, 40);
  const risk = 2;
  // b = 180: 1 * 0.5 * 8 = 4; b = 240: 1 * 0.125 * 6 = 0.75; b = 300: nothing; b = 360: the latest rate in 300..359 is slot 330's: 3 * 40 = 120
  near(C.fundingR(ser, 1, 130, 400, risk), (4 + 0.75 + 120) / risk);
  near(C.fundingR(ser, -1, 130, 400, risk), -(4 + 0.75 + 120) / risk);
  // an exit at slot 359 stops before the boundary 360
  near(C.fundingR(ser, 1, 130, 359, risk), (4 + 0.75) / risk);
  // an exit at a boundary includes it
  near(C.fundingR(ser, 1, 130, 240, risk), (4 + 0.75) / risk);
  // an entry on the boundary slot 180 starts at 240
  near(C.fundingR(ser, 1, 180, 240, risk), 0.75 / risk);
  // no rows at all (Binance): no funding
  assert.equal(C.fundingR(C.newSeries(500), 1, 130, 400, risk), 0);
  // a zero rate is a rate (the slot has one)
  const z = C.newSeries(500);
  z.stamp[299] = 1;
  z.fund[299] = 0;
  z.oracle[299] = 5;
  z.stamp[250] = 1;
  z.fund[250] = 0.5;
  z.oracle[250] = 5;
  assert.equal(C.fundingR(z, 1, 130, 300, 1), 0);
  // the rate window is b - 60 ... b - 1: a rate at b - 60 alone counts (its oracle comes from slot b)
  const lo = C.newSeries(500);
  lo.stamp[300] = 1;
  lo.fund[300] = 0.25;
  lo.stamp[360] = 1;
  lo.oracle[360] = 8;
  near(C.fundingR(lo, 1, 300, 360, 1), 2);
  // the oracle window is b - 59 ... b: a positive oracle at b - 59 alone counts (the rate comes from slot b - 1)
  const hi = C.newSeries(500);
  hi.stamp[301] = 1;
  hi.oracle[301] = 8;
  hi.stamp[359] = 1;
  hi.fund[359] = 0.5;
  near(C.fundingR(hi, 1, 300, 360, 1), 4);
  // one slot further back is outside both windows
  const out = C.newSeries(500);
  out.stamp[299] = 1;
  out.fund[299] = 0.5;
  out.oracle[299] = 8;
  assert.equal(C.fundingR(out, 1, 300, 360, 1), 0);
});

// ------------------------------------------------------------------ R9

test("emaSeries: starts at the n-th non-empty close as their mean; an empty close keeps the value", () => {
  const e = C.emaSeries(Float64Array.from([10, 20, 30, 40, 50]), 3);
  assert.deepEqual([...e], [NaN, NaN, 20, 30, 40]); // alpha = 0.5
  const g = C.emaSeries(Float64Array.from([10, 20, 30, NaN, 50]), 3);
  assert.deepEqual([...g], [NaN, NaN, 20, 20, 35]);
  const h = C.emaSeries(Float64Array.from([NaN, 10, 20, 30]), 3);
  assert.deepEqual([...h], [NaN, NaN, NaN, 20]); // the third non-empty close
  const k = C.emaSeries(Float64Array.from([10, NaN, 20, 30, 40]), 3);
  assert.deepEqual([...k], [NaN, NaN, NaN, 20, 30]);
});

test("stackSeries: +1 when close > E1 > E2 > E3 and all three rise; -1 mirrored; empty or flat gives 0", () => {
  const up = Float64Array.from({ length: 260 }, (_, b) => b + 1);
  const st = C.stackSeries(up);
  assert.equal(st[199], 0); // E3 starts at bar 199: no value at b - 1
  assert.equal(st[200], 1);
  assert.equal(st[259], 1);
  const down = Float64Array.from({ length: 260 }, (_, b) => 1000 - b);
  assert.equal(C.stackSeries(down)[200], -1);
  assert.equal(C.stackSeries(down)[259], -1);
  assert.equal(C.stackSeries(new Float64Array(260).fill(5)).every((s) => s === 0), true);
  const gap = Float64Array.from(up);
  gap[230] = NaN;
  const sg = C.stackSeries(gap);
  assert.equal(sg[230], 0); // an empty close
  assert.equal(sg[231], 1); // the EMAs kept their values and rose again at 231
});

test("hourVolume: the hour's 60 quote volumes in time order, empty when any minute is", () => {
  const qv = new Float64Array(180).fill(2);
  qv[65] = NaN;
  const v = C.hourVolume(qv);
  assert.equal(v[0], 120);
  assert.ok(Number.isNaN(v[1]));
  assert.equal(v[2], 120);
});

test("v2Test: the bar's range against twice the previous 24 bars' mean range, its volume against 1.5 times the previous 20's mean", () => {
  const B = 40;
  const b1 = { hi: new Float64Array(B).fill(105), lo: new Float64Array(B).fill(100), cl: new Float64Array(B).fill(102) };
  const vol = new Float64Array(B).fill(10);
  const b = 30;
  b1.hi[b] = 115; // range 15 against 2 * 5 = 10
  vol[b] = 15; // against 1.5 * 10 = 15: equal passes
  assert.equal(C.v2Test(b1, vol, b), true);
  b1.hi[b] = 109.9; // 9.9 < 10
  assert.equal(C.v2Test(b1, vol, b), false);
  b1.hi[b] = 110; // 10 >= 10
  assert.equal(C.v2Test(b1, vol, b), true);
  vol[b] = 14.9;
  assert.equal(C.v2Test(b1, vol, b), false);
  vol[b] = 15;
  vol[15] = NaN; // an empty hour in the window
  assert.equal(C.v2Test(b1, vol, b), false);
  vol[15] = 10;
  vol[b] = NaN;
  assert.equal(C.v2Test(b1, vol, b), false);
  // b = 24 is the first bar whose 24 previous bars all exist
  vol[24] = 15;
  b1.hi[24] = 120;
  assert.equal(C.v2Test(b1, vol, 24), true);
});

// ------------------------------------------------------------------ R7, R8

const tr = (day, h0, h1, net20, extraDays = 0) => ({
  entryMs: Date.UTC(2024, 0, 1 + day, h0),
  exitMs: Date.UTC(2024, 0, 1 + day + extraDays, h1),
  net20,
});

test("clusterIds: one UTC day, or overlapping [entry, exit] with the ends included", () => {
  const trades = [
    tr(0, 1, 5, 1), // 0: day 0
    tr(0, 20, 3, -1, 1), // 1: day 0 again: same cluster as 0
    tr(1, 10, 12, 0.5), // 2: day 1: alone
    tr(2, 0, 0, 2, 1), // 3: day 2 00:00 -> day 3 00:00
    tr(3, 0, 6, -0.5), // 4: enters at 3's exit instant: overlap, ends included
    tr(5, 0, 1, 0), // 5: alone
  ];
  const ids = C.clusterIds(trades);
  assert.equal(ids[0], ids[1]);
  assert.equal(ids[3], ids[4]);
  assert.equal(new Set(ids).size, 4);
  assert.notEqual(ids[2], ids[0]);
  assert.notEqual(ids[5], ids[3]);
  // day only: 3 and 4 enter on different days
  assert.equal(new Set(C.clusterIds(trades, true)).size, 5);
  // an interval that overlaps across days links by overlap only, whatever the coin
  const chain = [tr(0, 1, 23, 1, 2), tr(1, 5, 6, 1), tr(2, 5, 6, 1), tr(4, 0, 1, 1)];
  assert.equal(new Set(C.clusterIds(chain)).size, 2);
  // intervals that touch only through a third one: a long one swallows two short ones on other days
  const swallow = [tr(0, 0, 0, 1, 5), tr(1, 3, 4, 1), tr(3, 3, 4, 1), tr(9, 3, 4, 1)];
  assert.equal(new Set(C.clusterIds(swallow)).size, 2);
});

test("summarize: mean, the cluster SE with G/(G - 1), empty under two trades or two clusters", () => {
  const x = [1, -1, 0.5, 2, -0.5, 0];
  const trades = [tr(0, 1, 5, x[0]), tr(0, 20, 3, x[1], 1), tr(1, 10, 12, x[2]), tr(2, 0, 0, x[3], 1), tr(3, 0, 6, x[4]), tr(5, 0, 1, x[5])];
  const s = C.summarize(trades);
  assert.equal(s.n, 6);
  assert.equal(s.clusters, 4);
  near(s.m, 1 / 3, 1e-15);
  // sums of (x - m) by cluster: -2/3, 1/6, 5/6, -1/3; their squares 4/9 + 1/36 + 25/36 + 1/9 = 23/18
  near(s.se, Math.sqrt((4 / 3) * (23 / 18)) / 6, 1e-14);
  // by day only: clusters {0,1}, {2}, {3}, {4}, {5}: sums -2/3, 1/6, 5/3, -5/6, -1/3
  const d = C.summarize(trades, true);
  assert.equal(d.clusters, 5);
  near(d.se, Math.sqrt((5 / 4) * (4 / 9 + 1 / 36 + 25 / 9 + 25 / 36 + 1 / 9)) / 6, 1e-14);
  assert.ok(Number.isNaN(C.summarize(trades.slice(0, 1)).se));
  const one = [tr(0, 1, 5, 1), tr(0, 6, 7, 2)];
  assert.equal(C.summarize(one).clusters, 1);
  assert.ok(Number.isNaN(C.summarize(one).se));
  assert.ok(Number.isNaN(C.summarize([]).m));
});

test("verdictOf: KEEP above zero at 2.58 SE, DROP below B = 0.15, DROP wins when both hold, otherwise too few to tell", () => {
  assert.equal(C.verdictOf(0.3, 0.1), "KEEP"); // 0.3 - 0.258 > 0 and 0.3 + 0.258 >= 0.15
  assert.equal(C.verdictOf(0.05, 0.01), "DROP"); // 0.0758 < 0.15
  assert.equal(C.verdictOf(0.1, 0.04), "TOO FEW TO TELL"); // -0.0032 and 0.2032
  assert.equal(C.verdictOf(0.1, 0.01), "DROP"); // both hold: 0.0742 > 0 and 0.1258 < 0.15
  assert.equal(C.verdictOf(0.26, 0.1), "KEEP"); // 0.26 - 0.258 = 0.002 > 0
  assert.equal(C.verdictOf(0.25, 0.1), "TOO FEW TO TELL"); // 0.25 - 0.258 < 0
  assert.equal(C.verdictOf(-0.1, 0.08), "DROP"); // -0.1 + 0.2064 = 0.1064 < 0.15
  assert.equal(C.verdictOf(-0.05, 0.08), "TOO FEW TO TELL"); // -0.05 + 0.2064 = 0.1564 >= 0.15
  assert.equal(C.verdictOf(0.4, NaN), "TOO FEW TO TELL");
});

// ------------------------------------------------------------------ counts helpers

test("awake: entries at 07:00-21:59 UTC; longestGap: the longest run of empty slots in entry + 1 ... entry + 2,880", () => {
  const at = (h, m) => ({ entrySlot: 1440 * 7 + 60 * h + m });
  assert.equal(C.awake(at(6, 59)), false);
  assert.equal(C.awake(at(7, 0)), true);
  assert.equal(C.awake(at(21, 59)), true);
  assert.equal(C.awake(at(22, 0)), false);
  assert.equal(C.awake(at(0, 0)), false);
  const p = new Float64Array(3200).fill(1);
  assert.equal(C.longestGap(p, 100), 0);
  p.fill(0, 200, 206); // a run of 6
  p.fill(0, 300, 303); // a run of 3
  assert.equal(C.longestGap(p, 100), 6);
  p.fill(0, 2900, 2970); // inside the window (entry + 2880 = 2980): 70
  assert.equal(C.longestGap(p, 100), 70);
  const tail = new Float64Array(3200).fill(1);
  tail.fill(0, 2975, 3100); // the window ends at 2980: the run counts 6 slots, not 125
  assert.equal(C.longestGap(tail, 100), 6);
  const q = new Float64Array(3200).fill(1);
  q.fill(0, 99, 106); // slots 99, 100 are not in the window (101..): 101..105 = 5
  assert.equal(C.longestGap(q, 100), 5);
});

// ------------------------------------------------------------------ the trades, end to end

const mkSeg = (hours, over = {}) => {
  const price = minutes(hours);
  const N = price.length;
  const ser = (scale) => {
    const s = C.newSeries(N);
    for (let i = 0; i < N; i++) s.price[i] = price[i] * scale;
    return s;
  };
  const seg = { name: "S", G: G0, N, decide: G0, joinSlot: undefined, ser: { BTC: ser(1), ETH: ser(2) }, ...over };
  const an = { BTC: C.analyse(seg.ser.BTC, C.hourVolume(seg.ser.BTC.qv)), ETH: C.analyse(seg.ser.ETH, C.hourVolume(seg.ser.ETH.qv)) };
  return { seg, an };
};

const row3 = (t) => [t.coin, t.side, t.entrySlot, t.entry, t.stop, t.target, t.outcome, t.exitSlot, t.exit];

test("buildTrades: three hand-computed trades on each of two coins, in R5's order", () => {
  const { seg, an } = mkSeg(world());
  assert.equal(seg.N, 1301 * 60);
  const { trades, skipped } = C.buildTrades(seg, an);
  assert.deepEqual(skipped, { noEntryRow: 0, beforeDecide: 0, pastEnd: 0, acrossJoin: 0, stopPassed: 0 });
  assert.deepEqual(trades.map((t) => [t.coin, t.entrySlot]), [
    ["BTC", 54365], ["ETH", 54365], ["BTC", 66125], ["ETH", 66125], ["BTC", 72125], ["ETH", 72125],
  ]);
  // T1: long, entry 102 at 54365, stop 100, risk 2, target 106 met exactly at hour 910 (slot 54600)
  assert.deepEqual(row3(trades[0]), ["BTC", 1, 54365, 102, 100, 106, "win", 54600, 106]);
  assert.deepEqual(row3(trades[1]), ["ETH", 1, 54365, 204, 200, 212, "win", 54600, 212]);
  near(trades[0].rGross, 2);
  near(trades[0].net20, 2 - (20 / 1e4) * 102 / 2);
  near(trades[0].net10, 2 - (10 / 1e4) * 102 / 2);
  near(trades[1].net20, 2 - (20 / 1e4) * 204 / 4);
  assert.equal(trades[0].fundR, 0);
  // T2: long, entry 131 at 66125, stop 130: the wide bar 1111 opens at its low 50: a loss at the stop
  assert.deepEqual(row3(trades[2]), ["BTC", 1, 66125, 131, 130, 133, "loss", 1111 * 60, 130]);
  near(trades[2].net20, -1 - (20 / 1e4) * 131 / 1);
  // T3: short, entry 130, stop 131, risk 1, target 128; flat to the time exit at entry + 2,880
  assert.deepEqual(row3(trades[4]), ["BTC", -1, 72125, 130, 131, 128, "time", 72125 + 2880, 130]);
  near(trades[4].net20, -(20 / 1e4) * 130 / 1);
  assert.equal(Math.abs(trades[4].rGross), 0);
  assert.equal(trades[0].entryMs, G0 + 54365 * MIN);
  assert.equal(trades[0].exitMs, G0 + 54600 * MIN);
  assert.deepEqual(trades.map((t) => t.source), ["S", "S", "S", "S", "S", "S"]);
  assert.deepEqual(trades.map((t) => t.t), [904, 904, 1100, 1100, 1200, 1200]);
  assert.deepEqual(trades.map((t) => t.sig), [54360, 54360, 66120, 66120, 72120, 72120]);
});

test("buildTrades: the skips, each with its own count", () => {
  // before decide: T1's entry is before the decide start
  let w = mkSeg(world(), { decide: G0 + 60000 * MIN });
  let r = C.buildTrades(w.seg, w.an);
  assert.equal(r.skipped.beforeDecide, 2);
  assert.equal(r.trades.length, 4);
  // past the end: a shorter grid; T3's entry + 2,885 reaches N
  w = mkSeg(world().slice(0, 1250));
  r = C.buildTrades(w.seg, w.an);
  assert.equal(r.skipped.pastEnd, 2);
  assert.equal(r.trades.length, 4);
  // across the join (A only)
  w = mkSeg(world(), { name: "A", joinSlot: 55000 });
  r = C.buildTrades(w.seg, w.an);
  assert.equal(r.skipped.acrossJoin, 2);
  assert.deepEqual(r.trades.map((t) => t.source), ["A2", "A2", "A2", "A2"]);
  // no entry row: T1's whole entry window is empty
  w = mkSeg(world());
  w.seg.ser.BTC.price.fill(0, 54365, 54371);
  r = C.buildTrades(w.seg, w.an);
  assert.equal(r.skipped.noEntryRow, 1);
  assert.equal(r.trades.length, 5);
  // a row after the window does not help: the window is slots 54365 .. 54370 only
  w = mkSeg(world());
  w.seg.ser.BTC.price.fill(0, 54365, 54371);
  w.seg.ser.BTC.price[54371] = 102;
  assert.equal(C.buildTrades(w.seg, w.an).skipped.noEntryRow, 1);
  // the first row of the window is the entry even when it is not the first slot
  w = mkSeg(world());
  w.seg.ser.BTC.price.fill(0, 54365, 54368);
  w.seg.ser.BTC.price[54368] = 103;
  r = C.buildTrades(w.seg, w.an);
  const btc1 = r.trades.find((t) => t.coin === "BTC" && t.t === 904);
  assert.equal(btc1.entrySlot, 54368);
  assert.equal(btc1.entry, 103);
  // stop passed at entry: the entry price is below a long's stop
  w = mkSeg(world());
  w.seg.ser.BTC.price[54365] = 99;
  r = C.buildTrades(w.seg, w.an);
  assert.equal(r.skipped.stopPassed, 1);
  assert.equal(r.trades.length, 5);
});

test("buildTrades: A's source follows the entry instant against the join", () => {
  const JOIN = Date.UTC(2023, 4, 20);
  const w = mkSeg(world(), { name: "A", G: JOIN - 60000 * MIN, decide: JOIN - 60000 * MIN });
  const r = C.buildTrades(w.seg, w.an);
  assert.deepEqual(r.trades.map((t) => [t.entrySlot, t.source]), [
    [54365, "A1"], [54365, "A1"], [66125, "A2"], [66125, "A2"], [72125, "A2"], [72125, "A2"],
  ]);
  assert.equal(C.sourceOf({ name: "E", G: JOIN }, 5), "E");
  assert.equal(C.sourceOf({ name: "A", G: JOIN }, 0), "A2");
  assert.equal(C.sourceOf({ name: "A", G: JOIN - MIN }, 0), "A1");
});

test("buildTrades: funding of a long and of a short, from the hour boundaries in the walk", () => {
  const w = mkSeg(world());
  for (const coin of ["BTC", "ETH"]) {
    w.seg.ser[coin].stamp.fill(1);
    w.seg.ser[coin].fund.fill(0.5);
    w.seg.ser[coin].oracle.fill(4);
  }
  const { trades } = C.buildTrades(w.seg, w.an);
  // T1: boundaries 54420, 54480, 54540, 54600 (the exit slot): 4 x 1 x 0.5 x 4 = 8 over risk 2 (BTC) and 4 (ETH)
  near(trades[0].fundR, 4);
  near(trades[0].net20, 2 - 0.102 - 4);
  near(trades[1].fundR, 2);
  near(trades[1].net20, 2 - 0.102 - 2);
  // T3: short, 48 boundaries 72180 ... 75000 (<= 75005): -96 over risk 1 (BTC) and 2 (ETH)
  near(trades[4].fundR, -96);
  near(trades[4].net20, -0.26 + 96);
  near(trades[5].fundR, -48);
  near(trades[5].net20, -0.26 + 48);
});

test("buildTrades with back: the exit is due 20 minutes into the first 15-minute bar that closes back inside the box", () => {
  // noise, then a box 100..110 (width 10/105), a break to 115, five hours at 115, then 109 again
  const hours = [...noise(800), ...Array.from({ length: 105 }, () => ({ hi: 110, lo: 100, cl: 105 })), ...flat(5, 115), ...flat(91, 109)];
  const w = mkSeg(hours);
  const d = C.buildTrades(w.seg, w.an).trades[0];
  assert.deepEqual(row3(d), ["BTC", 1, 54365, 115, 100, 145, "time", 54365 + 2880, 109]);
  const eb = C.buildTrades(w.seg, w.an, { back: true }).trades[0];
  // hour 910 starts at slot 54600 = 15 * 3640: that bar closes at 109 <= zh = 110; due 54620
  assert.deepEqual(row3(eb), ["BTC", 1, 54365, 115, 100, 145, "back", 54620, 109]);
  near(eb.rGross, (109 - 115) / 15);
  near(eb.net20, (109 - 115) / 15 - (20 / 1e4) * 115 / 15);
  assert.equal(eb.v1, true); // closes rising 100 -> 105 -> 115 stack both the 1H and the 4H EMAs, long
  assert.equal(eb.v2, false); // not E or A1
});

test("candidates: V1 needs both stacks to equal the side, V2 only on E and A1", () => {
  const B = 40;
  const seg = { name: "E", G: G0, N: B * 60 + 4000, decide: G0, joinSlot: undefined, ser: { BTC: C.newSeries(B * 60 + 4000) } };
  seg.ser.BTC.price.fill(100);
  const sg = { t: 30, side: 1, sig: 32 * 60, boxFirst: 7 * 60, zh: 100, zl: 90, stop: 90 };
  const b1 = { hi: new Float64Array(B).fill(105), lo: new Float64Array(B).fill(100), cl: new Float64Array(B).fill(102) };
  b1.hi[31] = 115;
  const vol = new Float64Array(B).fill(10);
  vol[31] = 15;
  const an = { signals: [sg], st1: new Int8Array(B), st4: new Int8Array(B), b1, vol1h: vol };
  an.st1[31] = 1;
  an.st4[Math.floor(sg.sig / 240) - 1] = 1;
  let c = C.candidates(seg, "BTC", an, 5).out[0];
  assert.deepEqual([c.v1, c.v2, c.source], [true, true, "E"]);
  an.st4[Math.floor(sg.sig / 240) - 1] = -1;
  c = C.candidates(seg, "BTC", an, 5).out[0];
  assert.equal(c.v1, false);
  an.st4[Math.floor(sg.sig / 240) - 1] = 1;
  an.st1[31] = -1;
  assert.equal(C.candidates(seg, "BTC", an, 5).out[0].v1, false);
  an.st1[31] = 1;
  c = C.candidates({ ...seg, name: "S" }, "BTC", an, 5).out[0];
  assert.deepEqual([c.v1, c.v2], [true, false]); // elsewhere no V2
  const joinDay = Date.UTC(2023, 4, 20);
  c = C.candidates({ ...seg, name: "A", G: joinDay, decide: joinDay }, "BTC", an, 5).out[0];
  assert.deepEqual([c.source, c.v2], ["A2", false]);
  const early = Date.UTC(2023, 4, 18); // entry slot 1925 is 1,925 minutes in: before the join, 2,880 minutes later
  c = C.candidates({ ...seg, name: "A", G: early, decide: early }, "BTC", an, 5).out[0];
  assert.deepEqual([c.source, c.v2], ["A1", true]);
});

test("decideReport: the pooled verdict, the owner's two lines and the four lists, on two made-up segments", () => {
  const JOIN = Date.UTC(2023, 4, 20);
  const GA = JOIN - 60000 * MIN;
  const A = mkSeg(world(), { name: "A", G: GA, decide: GA, joinSlot: 60000 }).seg;
  const S = mkSeg(world()).seg;
  const r = C.decideReport(A, S);
  // each segment gives the same three trades on two coins, net20 1.898, -1.262 and -0.26, a BTC and an ETH one
  // entering together: one cluster each, so 6 clusters with sums 2 (x - m)
  const xs = [2 - 0.102, -1 - 0.262, -0.26];
  const m = (xs[0] + xs[1] + xs[2]) / 3;
  const ss = xs.reduce((a, x) => a + (x - m) ** 2, 0);
  assert.equal(r.verdict.n, 12);
  assert.equal(r.verdict.clusters, 6);
  near(r.verdict.m, m, 1e-12);
  near(r.verdict.se, Math.sqrt((6 / 5) * 8 * ss) / 12, 1e-12);
  near(r.verdict.lower, r.verdict.m - 2.58 * r.verdict.se, 1e-12);
  near(r.verdict.upper, r.verdict.m + 2.58 * r.verdict.se, 1e-12);
  assert.equal(r.verdict.verdict, "TOO FEW TO TELL");
  assert.equal(r.owner.from2020.n, 12);
  assert.equal(r.owner.y2017_19.n, 0);
  assert.equal(r.owner.carries2017_19, false);
  assert.deepEqual(r.skipped.A, { noEntryRow: 0, beforeDecide: 0, pastEnd: 0, acrossJoin: 0, stopPassed: 0 });
  assert.deepEqual(r.D.trades.map((t) => t.src), ["A1", "A1", "A2", "A2", "A2", "A2", "S", "S", "S", "S", "S", "S"]);
  assert.deepEqual(r.D.trades.map((t) => t.seg).join(""), "AAAAAASSSSSS");
  assert.deepEqual(
    [r.D.trades[0].coin, r.D.trades[0].entryAt, r.D.trades[0].exitAt, r.D.trades[0].kind],
    ["BTC", "2023-05-16T02:05Z", "2023-05-16T06:00Z", "win"],
  );
  assert.equal(r.D.trades[6].entryAt, "2025-07-01T18:05Z");
  assert.equal(r.D.trades[6].net20, r.D.trades[0].net20);
  assert.equal(r.D.n, 12);
  assert.equal(r.exitBackIn.n, 12);
  assert.equal(r.V1.n, r.V1.trades.length);
  assert.equal(r.V2.n, 0); // no Binance volume in the made-up A: an empty volume fails V2, and only E and A1 have V2
});

test("buildTrades: the +15 and +60 minute delays move the entry window, 1:3 moves the target", () => {
  const { seg, an } = mkSeg(world());
  const btc1 = (opts) => C.buildTrades(seg, an, opts).trades.find((t) => t.coin === "BTC" && t.t === 904);
  // +15: the window starts at slot 54375 (hour 906: price 102); the stop and the target (106) are the same
  assert.deepEqual(row3(btc1({ d: 15 })), ["BTC", 1, 54375, 102, 100, 106, "win", 54600, 106]);
  // +60: slot 54420 is in hour 907 (103): risk 3, target 109, met at hour 913 (slot 54780)
  assert.deepEqual(row3(btc1({ d: 60 })), ["BTC", 1, 54420, 103, 100, 109, "win", 54780, 109]);
  near(btc1({ d: 60 }).rGross, 2);
  // 1:3: target 102 + 3 * 2 = 108, met at hour 912 (slot 54720)
  assert.deepEqual(row3(btc1({ k: 3 })), ["BTC", 1, 54365, 102, 100, 108, "win", 54720, 108]);
  near(btc1({ k: 3 }).rGross, 3);
  // R5 holds per delay: on a grid of 75,060 slots T3 enters at 72180 with d = 60 (72180 + 2885 >= 75060) but at 72125 with d = 5
  const short = mkSeg(world().slice(0, 1251));
  assert.equal(C.buildTrades(short.seg, short.an, { d: 60 }).skipped.pastEnd, 2);
  assert.equal(C.buildTrades(short.seg, short.an).skipped.pastEnd, 0);
});
