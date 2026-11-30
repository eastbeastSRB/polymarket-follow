/**
 * verdict.ts's statisticOf against its form before COPYH-ENGINE-12 made it
 * lean (57edce3's, copied here whole as the reference): the same statistic,
 * every number the same double (toEqual compares numbers by Object.is), on
 * made-up sets that reach each branch: no copy; one copy; every copy
 * unpriced; no copy with a d; a −0 net and edge; one trader on one day; and
 * 2,000 copies with unpriced ones, ones without a d, thin ones, 40 traders
 * over repeated days and weeks, and nets from 1e-9 to 1e6 bps, so that a sum
 * taken in another order would show. Its input is left as it was: the lean
 * form moves only the edged items it makes.
 */
import { describe, expect, it } from "vitest";
import { dayOf, weekOf } from "../src/copyh/instants.js";
import {
  statisticOf,
  type JudgedCopy,
  type Statistic,
} from "../src/copyh/verdict.js";
import { loadResearch } from "../src/paper/research.js";
import { twoWay } from "../src/paper/stats.js";
import { DAY_MS, HOUR_MS } from "../src/schedule.js";

const kit = await loadResearch();

// 57edce3's statisticOf and its helpers, as they were.
const meanOf = (xs: readonly number[]): number | null =>
  xs.length === 0 ? null : xs.reduce((s, x) => s + x, 0) / xs.length;
function meanOfMeans<T>(
  items: readonly { readonly x: number; readonly key: T }[],
): number | null {
  const groups = new Map<T, number[]>();
  for (const { x, key } of items) {
    const g = groups.get(key);
    if (g === undefined) groups.set(key, [x]);
    else g.push(x);
  }
  return meanOf([...groups.values()].map((g) => meanOf(g)!));
}
function before(copies: readonly JudgedCopy[]): Statistic {
  const priced = copies.flatMap((c) =>
    c.x === null ? [] : [{ addr: c.addr, tIn: c.tIn, x: c.x, thin: c.thin }],
  );
  const edged = copies.flatMap((c) =>
    c.edge === null ? [] : [{ addr: c.addr, tIn: c.tIn, x: c.edge }],
  );
  const byDay = twoWay(kit, edged);
  const byWeek = twoWay(
    kit,
    edged.map((c) => ({ ...c, tIn: weekOf(c.tIn) })),
  );
  const unpriced = copies.length - priced.length;
  return {
    copies: copies.length,
    unpriced,
    unpricedShare: copies.length === 0 ? 0 : unpriced / copies.length,
    money: twoWay(kit, priced),
    edge: {
      byDay,
      byWeek,
      se:
        byDay?.se == null || byWeek?.se == null
          ? null
          : Math.max(byDay.se, byWeek.se),
    },
    signs: {
      traders: meanOfMeans(priced.map((c) => ({ x: c.x, key: c.addr }))),
      days: meanOfMeans(priced.map((c) => ({ x: c.x, key: dayOf(c.tIn) }))),
      withoutThin: meanOf(priced.filter((c) => !c.thin).map((c) => c.x)),
    },
  };
}

const START = Date.parse("2025-06-30T00:00:00Z");
/** A seeded stream of numbers in [0, 1) (Park and Miller's). */
function streamOf(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
/** n made-up copies: 40 traders, 90 days of hours, about 2% unpriced and 2.5% without a d, a seventh thin, nets of every size from 1e-9 to 1e6 bps. */
function setOf(n: number, seed: number): JudgedCopy[] {
  const next = streamOf(seed);
  return Array.from({ length: n }, (_, k) => {
    const size = 10 ** (Math.floor(next() * 16) - 9);
    return {
      addr: `0x${(k % 40).toString(16).padStart(40, "0")}`,
      tIn:
        START +
        Math.floor(next() * 90) * DAY_MS +
        Math.floor(next() * 24) * HOUR_MS,
      x: next() < 0.02 ? null : (next() - 0.45) * size,
      edge: next() < 0.025 ? null : (next() - 0.5) * 400,
      thin: k % 7 === 0,
    };
  });
}

describe("statisticOf against its form before COPYH-ENGINE-12", () => {
  const sets: [string, JudgedCopy[]][] = [
    ["no copy", []],
    ["one copy", setOf(1, 7)],
    ["every copy unpriced", setOf(30, 11).map((c) => ({ ...c, x: null }))],
    ["no copy with a d", setOf(30, 13).map((c) => ({ ...c, edge: null }))],
    [
      "a −0 net and edge",
      setOf(30, 17).map((c, k) => (k < 3 ? { ...c, x: -0, edge: -0 } : c)),
    ],
    [
      "one trader on one day",
      setOf(30, 19).map((c) => ({ ...c, addr: "0xa", tIn: START })),
    ],
    ["2,000 copies", setOf(2_000, 23)],
    ["2,000 others", setOf(2_000, 29)],
  ];
  for (const [name, set] of sets)
    it(`gives the same statistic, every number the same double, and leaves its input as it was: ${name}`, () => {
      const was = structuredClone(set);
      expect(statisticOf(kit, set)).toEqual(before(set));
      expect(set).toEqual(was);
    });

  it("reaches the branches it names", () => {
    const big = statisticOf(kit, setOf(2_000, 23));
    expect(big.unpriced).toBeGreaterThan(0);
    expect(big.edge.byDay!.n).toBeLessThan(2_000);
    expect(big.money!.traders).toBe(40);
    expect(big.edge.se).not.toBeNull();
    expect(statisticOf(kit, []).money).toBeNull();
    expect(
      statisticOf(
        kit,
        setOf(30, 19).map((c) => ({ ...c, addr: "0xa", tIn: START })),
      ).money!.se,
    ).toBeNull();
  });
});
