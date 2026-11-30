/**
 * COPY-H's full-size measurement (test/copyh-measure.ts; copyh/rules.md
 * C15's worker heap; the supervisor's rulings of 2026-11-28 23:31Z and
 * 2026-11-29 00:00Z and 00:58Z):
 * - always: its refusals (the stage, the folder, the clock, and a part held
 *   back near a closed window) and a phase that fails, recorded; the sizes
 *   it makes from `copyh/rehearsal.json`'s counts; and a small world through
 *   the same code at a clock clear of every window, REMOVAL, RANK, RESULT
 *   and PRICES in real children of the build at 1 GB, every run and size it
 *   records held to the world it made;
 * - with COPYH_MEASURE=S or FRESH-2 and COPYH_MEASURE_DIR an empty folder
 *   outside the repository: the full size, each phase one child at the heap
 *   cap, its numbers in `<dir>\measure.json`. One heavy load at a time: it
 *   runs alone, on the supervisor's word, never inside 02:30-06:00Z or
 *   10:25-11:15Z nor less than 3 h before either.
 */
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import os, { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  END_E,
  END_F2,
  END_S,
  LARGE_LANE_HEAP_GB,
  M0,
} from "../src/copyh/design.js";
import { PhaseRecord, partLines } from "../src/copyh/engine.js";
import { coinCopies } from "../src/copyh/phase-build.js";
import { byId, positionOf } from "../src/copyh/phase-prices.js";
import { rankTablesOf } from "../src/copyh/phase-rank.js";
import { removalTablesOf } from "../src/copyh/phase-removal.js";
import { resultOf } from "../src/copyh/phase-result.js";
import { PACKAGE_ROOT } from "../src/copyh/run.js";
import { loadResearch } from "../src/paper/research.js";
import { DAY_MS } from "../src/schedule.js";
import {
  BTC,
  KEY_BYTES,
  MARGIN_MINUTES,
  MEASURE_STAGES,
  PART_MARGIN_MINUTES,
  RehearsalSizes,
  measure,
  measureProblem,
  planFrom,
  windowProblem,
  type MeasureStage,
} from "./copyh-measure.js";

const SIZES = RehearsalSizes.parse(
  JSON.parse(
    readFileSync(path.join(PACKAGE_ROOT, "copyh", "rehearsal.json"), "utf8"),
  ),
);
const kit = await loadResearch();
const REPO = path.resolve(PACKAGE_ROOT, "..", "..");
const MODE = process.env.COPYH_MEASURE;
const DIR = process.env.COPYH_MEASURE_DIR ?? "";
const temp = () => mkdtempSync(path.join(tmpdir(), "copyh-measure-"));
const E_BTC = SIZES.counts.sizes.coins.find((x) => x.iid === BTC)!;
const refusal = (iso: string, minutes: number) =>
  `${new Date(iso).toISOString()}: inside a closed window or less than ${minutes} minutes before one (C15)`;

describe("the measurement's refusals and sizes", () => {
  it("refuses a stage other than S or FRESH-2, a folder not given, relative, not empty or overlapping the repository, and a start inside a closed window or less than 3 h before one", () => {
    const ok = {
      mode: "S",
      dir: path.join(temp(), "new"),
      source: REPO,
      now: Date.parse("2026-11-29T06:00:00Z"),
    };
    expect(measureProblem(ok)).toBeNull();
    expect(measureProblem({ ...ok, mode: "FRESH-2" })).toBeNull();
    for (const mode of [undefined, "", "E", "s"])
      expect(measureProblem({ ...ok, mode })).toBe(
        `COPYH_MEASURE=${mode ?? ""}: S or FRESH-2`,
      );
    expect(measureProblem({ ...ok, dir: "" })).toBe(
      "COPYH_MEASURE_DIR: an empty folder outside the repository",
    );
    expect(measureProblem({ ...ok, dir: "relative" })).toBe(
      "relative is not an absolute path",
    );
    const full = temp();
    writeFileSync(path.join(full, "x"), "x");
    expect(measureProblem({ ...ok, dir: full })).toBe(`${full} is not empty`);
    const inside = path.join(PACKAGE_ROOT, "measure-here");
    expect(measureProblem({ ...ok, dir: inside })).toBe(
      `${inside} and the repository ${REPO} overlap`,
    );
    expect([MARGIN_MINUTES, PART_MARGIN_MINUTES]).toEqual([180, 60]);
    // 02:30Z and 10:25Z each 3 h ahead: allowed; a minute later, or inside a window, refused.
    for (const [iso, allowed] of [
      ["2026-11-28T23:30:00Z", true],
      ["2026-11-28T23:31:00Z", false],
      ["2026-11-29T02:30:00Z", false],
      ["2026-11-29T05:59:00Z", false],
      ["2026-11-29T07:25:00Z", true],
      ["2026-11-29T07:26:00Z", false],
      ["2026-11-29T10:24:00Z", false],
      ["2026-11-29T11:14:00Z", false],
      ["2026-11-29T11:15:00Z", true],
    ] as const)
      expect(measureProblem({ ...ok, now: Date.parse(iso) }), iso).toBe(
        allowed ? null : refusal(iso, 180),
      );
    // A part's margin: its own minutes, rounded up in the message.
    expect(windowProblem(Date.parse("2026-11-29T09:25:00Z"), 60)).toBeNull();
    expect(windowProblem(Date.parse("2026-11-29T09:26:00Z"), 60)).toBe(
      refusal("2026-11-29T09:26:00Z", 60),
    );
    expect(windowProblem(Date.parse("2026-11-29T09:50:00Z"), 35.2)).toBe(
      refusal("2026-11-29T09:50:00Z", 36),
    );
  });

  it("makes E's counts times the stage's span from M0 over E's: the accounts, every coin's copies at E's bytes a copy, BTC's keys, E's shares of the lines, count 4's curve", () => {
    const c = SIZES.counts;
    for (const [name, end] of [
      ["S", END_S],
      ["FRESH-2", END_F2],
    ] as const) {
      const p = planFrom(SIZES, MEASURE_STAGES[name], 1);
      const factor = (end - M0) / (END_E - M0);
      expect(p.factor, name).toBe(factor);
      expect(p.accounts, name).toBe(Math.round(c.build.built * factor));
      expect(p.weeks, name).toBe(5);
      expect(p.shares, name).toEqual({
        MAIN: c.build.copies.MAIN / c.build.copies.BROAD,
        TEN: c.build.copies.TEN / c.build.copies.BROAD,
        DAY: c.build.copies.DAY / c.build.copies.BROAD,
      });
      expect(p.coins, name).toEqual(
        c.sizes.coins
          .filter((x) => (x.copies.BROAD ?? 0) > 0)
          .map((x) => ({
            iid: x.iid,
            name: x.coin ?? `c${x.iid}`,
            copies: Math.round(x.copies.BROAD! * factor),
            bytesACopy: x.copyBytes / x.copies.BROAD!,
          })),
      );
      expect(p.keysAWeek, name).toBe(
        (E_BTC.keyBytes * factor) / KEY_BYTES / (p.accounts * p.weeks),
      );
      expect(p.open, name).toEqual(
        c.survival.open.map((n) => n / c.survival.copies),
      );
    }
    expect(MEASURE_STAGES.S.mondays).toHaveLength(72);
    expect(MEASURE_STAGES["FRESH-2"].mondays).toHaveLength(98);
    expect([MEASURE_STAGES.S.result, MEASURE_STAGES["FRESH-2"].result]).toEqual(
      [true, false],
    );
  });
});

/** A small stage: two weeks of E and a day, its tape from a day before M0. */
const SMALL: MeasureStage = {
  name: "small",
  end: M0 + 15 * DAY_MS,
  mondays: [M0, M0 + 7 * DAY_MS, M0 + 14 * DAY_MS],
  tapeFrom: M0 - DAY_MS,
  seal: { sOpen: false, f2Open: false, engine: "look1" },
  result: true,
};
const small = (dir: string) =>
  measure({ stage: SMALL, scale: 0.01, dir, heapGb: 1, sizes: SIZES, kit });

describe("a small world through the measurement", { timeout: 300_000 }, () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("makes its world, runs REMOVAL, RANK, RESULT and PRICES in real children of the build, and writes every run and size it made", async () => {
    // The phases' guard reads the clock: hold it hours clear of every closed window, whenever the suite runs.
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(Date.parse("2026-11-29T06:00:00Z"));
    const dir = path.join(temp(), "small");
    const m = await small(dir);
    expect(
      JSON.parse(
        readFileSync(path.join(dir, "measure.json"), "utf8"),
      ) as unknown,
    ).toEqual(m.file);
    // Each measured phase: copies a and b, each its own child's seconds and peak at the heap given, none held or failed.
    const f = m.file;
    expect(Object.keys(f.runs)).toEqual([
      "REMOVAL",
      "RANK",
      "RESULT",
      "PRICES",
    ]);
    for (const [name, x] of Object.entries(f.runs)) {
      expect(x?.held, name).toBeNull();
      expect(x?.failed, name).toBeNull();
      expect(
        x?.runs.map((r) => [r.copy, r.heapGb]),
        name,
      ).toEqual([
        ["a", 1],
        ["b", 1],
      ]);
      for (const r of x!.runs) {
        expect(r.seconds, name).toBeGreaterThan(0);
        expect(r.maxRssMb, name).toBeGreaterThan(0);
      }
    }
    // BUILD holds BTC's copies at E's bytes a copy (within 5%) and its keys at E's bytes times the factor (within 10%).
    const build = path.join(m.engine, "build");
    const copies = coinCopies(
      build,
      PhaseRecord.parse(
        JSON.parse(readFileSync(path.join(build, "record.json"), "utf8")),
      ),
      BTC,
    );
    expect(copies).toHaveLength(f.made.btc.copies);
    expect(copies.length).toBeGreaterThan(500);
    const near = (x: number, want: number, tolerance: number) =>
      Math.abs(x / want - 1) < tolerance;
    expect(
      near(
        f.made.btc.copyBytes / copies.length,
        E_BTC.copyBytes / E_BTC.copies.BROAD!,
        0.05,
      ),
    ).toBe(true);
    const plan = planFrom(SIZES, SMALL, 0.01);
    expect(near(f.made.btc.keyBytes, E_BTC.keyBytes * plan.factor, 0.1)).toBe(
      true,
    );
    expect(f.made.positions.lines).toBe(
      plan.coins.reduce((s, c) => s + c.copies, 0),
    );
    // PRICES priced every copy, by id (BUILD's are by bucket); REMOVAL made BTC's tables from BUILD's keys.
    const { removal, rank, result, prices } = m.phases;
    const priced = [...partLines(prices.dir, prices.record!, "c000")].map(
      positionOf,
    );
    expect(priced.map((x) => x.id)).toEqual(
      [...copies].sort(byId).map((c) => c.id),
    );
    expect(priced.every((x) => x.money.reason === undefined)).toBe(true);
    expect(
      removalTablesOf(removal.dir, removal.record!, BTC).size,
    ).toBeGreaterThan(0);
    // RANK holds a copy's prior; RESULT read every made-up position, look 2's set MAIN's voted copies.
    const first = copies[0]!;
    expect(() =>
      rankTablesOf(rank.dir, rank.record!).prior(
        first.addr,
        SMALL.mondays.indexOf(first.M),
      ),
    ).not.toThrow();
    const r = resultOf(result!.dir, result!.record!);
    expect(r.look).toBe(2);
    expect(r.positions.lines).toBe(f.made.positions.lines);
    expect(r.statistic.copies).toBe(f.made.positions.mainVoted);
  });

  it("starts no copy inside a closed window or less than an hour before one, and goes on past a phase that fails: each phase held back but RANK, failed by a record of other inputs, RESULT waiting on RANK, measure.json saying why", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(Date.parse("2026-11-29T09:40:00Z"));
    const dir = path.join(temp(), "held");
    const planted = path.join(
      dir,
      ...["COPY-H", "look1", "engine", "rank", "record.json"],
    );
    mkdirSync(path.dirname(planted), { recursive: true });
    writeFileSync(planted, `${JSON.stringify({ phase: "RANK", parts: [] })}\n`);
    const m = await small(dir);
    const why = refusal("2026-11-29T09:40:00Z", 60);
    const heldBy = expect.stringContaining(why) as string;
    expect(m.file.runs).toEqual({
      REMOVAL: { runs: [], held: heldBy, failed: null },
      RANK: {
        runs: [],
        held: null,
        failed: `${planted}: a record of other inputs, to be moved aside by hand`,
      },
      RESULT: { runs: [], held: "RANK did not close", failed: null },
      PRICES: { runs: [], held: heldBy, failed: null },
    });
    expect(
      JSON.parse(
        readFileSync(path.join(dir, "measure.json"), "utf8"),
      ) as unknown,
    ).toEqual(m.file);
  });
});

describe.runIf(MODE !== undefined)(
  "the full-size measurement",
  { timeout: 6 * 3600_000 },
  () => {
    it("measures REMOVAL, RANK, RESULT (at S) and PRICES at the stage's size, one child at the large lane's heap each, into measure.json", async () => {
      expect(
        measureProblem({ mode: MODE, dir: DIR, source: REPO, now: Date.now() }),
      ).toBeNull();
      // Idle, as the program runs (main.ts); the engine's children inherit it.
      os.setPriority(os.constants.priority.PRIORITY_LOW);
      const stage = MEASURE_STAGES[MODE as "S" | "FRESH-2"];
      const { file } = await measure({
        stage,
        scale: 1,
        dir: DIR,
        heapGb: LARGE_LANE_HEAP_GB,
        sizes: SIZES,
        kit,
      });
      const p = planFrom(SIZES, stage, 1);
      expect(file.made.accounts).toBe(p.accounts);
      expect(file.made.positions.lines).toBe(
        p.coins.reduce((s, c) => s + c.copies, 0),
      );
      expect(file.made.btc.copies).toBe(
        p.coins.find((c) => c.iid === BTC)!.copies,
      );
      expect(file.runs.RESULT === null).toBe(!stage.result);
      for (const [name, x] of Object.entries(file.runs))
        if (x !== null) {
          expect(x.held, name).toBeNull();
          expect(x.failed, name).toBeNull();
          expect(
            x.runs.map((r) => [r.copy, r.heapGb]),
            name,
          ).toEqual([
            ["a", LARGE_LANE_HEAP_GB],
            ["b", LARGE_LANE_HEAP_GB],
          ]);
        }
    });
  },
);
