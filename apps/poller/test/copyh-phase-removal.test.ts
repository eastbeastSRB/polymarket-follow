/**
 * The removal phase (src/copyh/phase-removal.ts; rules.md C10), through real
 * child processes on the phases' made-up world, after LABELS and BUILD: a
 * coin's tables by Monday and line, each its members' keys through the
 * kit's own removalOf, equal to judge.ts's removal of the P1 account's market
 * trades in M2's week computed here; no table for a line it is not in; the
 * BUILD parts read a coin's line at a time, each held to its record (a part
 * changed after its record refused); a BUILD record other than the part's
 * refused; the lanes changing no table (every account through BUILD-L); a
 * coin's keys read a part at a time, past a part without the coin and
 * through every line of a part (more than KEYS_A_LINE), held by Monday in
 * three plain arrays, each line's members the keys whose mask holds its bit,
 * in their order (a mask of 0 in none), the tables in the Mondays' numeric
 * order past ten.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { readBucket } from "../src/copyh/accounts.js";
import { fileSha256, runPhase, type PhaseRecord } from "../src/copyh/engine.js";
import { memberRecords, removalsOf } from "../src/copyh/judge.js";
import type { Line } from "../src/copyh/lines.js";
import {
  KEYS_A_LINE,
  MASK,
  buildLargeParts,
  buildParts,
  coinKeys,
  coinsOf,
  factsOf,
  type BuildIndex,
  type Key,
} from "../src/copyh/phase-build.js";
import {
  RemovalPart,
  addKeys,
  membersOf,
  removalPart,
  removalParts,
  removalTablesOf,
  type MondayKeys,
} from "../src/copyh/phase-removal.js";
import { StoreError, sha256 } from "../src/copyh/run.js";
import { SEALED } from "../src/copyh/seal.js";
import { loadResearch } from "../src/paper/research.js";
import { MINUTE_MS } from "../src/schedule.js";
import { KINDS } from "./copyh-engine-world.js";
import {
  A,
  END,
  M1,
  M2,
  START,
  at,
  engineDir,
  labelsRun,
  phaseOf,
  phaseWorld,
} from "./copyh-phase-world.js";

const kit = await loadResearch();
const world = await phaseWorld();
const SOL = 2;
const recordSha = (dir: string) =>
  sha256(readFileSync(path.join(dir, "record.json")));

/** A closed BUILD phase of made-up parts in phase-build.ts's form (an index line, the facts' line, then each coin's keys, KEYS_A_LINE a line; no copies), its record written: its folder, record and the record's SHA-256. */
function madeUpBuild(
  parts: readonly (readonly [string, readonly (readonly [number, Key[]])[]])[],
) {
  const dir = engineDir();
  mkdirSync(path.join(dir, "a"), { recursive: true });
  const record: PhaseRecord = {
    phase: "BUILD",
    parts: parts.map(([id, coins]) => {
      const facts = "{}\n";
      const lines: string[] = [];
      const index: BuildIndex = { facts: [0, facts.length], coins: [] };
      let at = facts.length;
      for (const [iid, keys] of coins) {
        const from = at;
        for (let k = 0; k < keys.length; k += KEYS_A_LINE) {
          const line = `${JSON.stringify(keys.slice(k, k + KEYS_A_LINE))}\n`;
          lines.push(line);
          at += line.length;
        }
        index.coins.push([iid, [from, 0], [from, at - from]]);
      }
      const header = JSON.stringify({ phase: "BUILD", id, inputs: {} });
      const file = path.join(dir, "a", `${id}.part`);
      writeFileSync(
        file,
        `${header}\n${JSON.stringify(index)}\n${facts}${lines.join("")}`,
      );
      return [id, sha256(header), fileSha256(file)];
    }),
  };
  const text = `${JSON.stringify(record)}\n`;
  writeFileSync(path.join(dir, "record.json"), text);
  return { dir, record, sha256: sha256(text) };
}

/** LABELS, BUILD and BUILD-L on bucket 01, then REMOVAL on the coins they hold. */
async function removalRun(
  o: { buildRecord?: string; lane?: number | null } = {},
) {
  const engine = engineDir();
  const l = await labelsRun(world, engine);
  const parts = buildParts({
    ...world.reading,
    code: "made-up",
    end: END,
    stage: [M1, END],
    mondays: [M1, M2],
    labels: [recordSha(l.dirs.labels), null],
    limits: { fills: 1e9, exits: 1e9 },
    lane: o.lane ?? null,
  }).filter((p) => p.id === "b001");
  const build = phaseOf(engine, "BUILD", "phase-build.js", "buildPart", parts, {
    ...world.context,
    labels: l.dirs.labels,
    large: l.dirs.large,
  });
  const buildRecord = await runPhase(build);
  const large = buildLargeParts(
    parts,
    new Map([["b001", factsOf(build.dir, buildRecord, "b001")]]),
  );
  const L = phaseOf(engine, "BUILD-L", "phase-build.js", "buildPart", large, {
    ...world.context,
    labels: l.dirs.labels,
    large: l.dirs.large,
  });
  const largeRecord = large.length === 0 ? null : await runPhase(L);
  const coins = [
    ...new Set([
      ...coinsOf(build.dir, buildRecord),
      ...(largeRecord === null ? [] : coinsOf(L.dir, largeRecord)),
    ]),
  ].sort((a, b) => a - b);
  const removal = phaseOf(
    engine,
    "REMOVAL",
    "phase-removal.js",
    "removalPart",
    removalParts(
      {
        code: "made-up",
        build: [
          o.buildRecord ?? recordSha(build.dir),
          largeRecord === null ? null : recordSha(L.dir),
        ],
        mondays: [M1, M2],
      },
      coins,
    ),
    { build: build.dir, large: L.dir },
  );
  return { build, buildRecord, largeRecord, coins, removal };
}

describe("the removal phase (C10)", { timeout: 60_000 }, () => {
  it("gives each coin's tables by Monday and line, the kit's own removal of the members' market trades of the week", async () => {
    const { build, buildRecord, coins, removal } = await removalRun();
    expect(coins).toEqual([SOL]);
    expect([...coinKeys(build.dir, buildRecord, SOL)].length).toBe(2);
    const record = await runPhase(removal);
    const tables = removalTablesOf(removal.dir, record, SOL);
    expect([...tables.keys()]).toEqual(["1|MAIN", "1|BROAD", "1|DAY"]);
    const view = readBucket(
      [world.store],
      1,
      { from: START, to: END },
      KINDS,
    ).find((v) => v.addr === A)!;
    const own = removalsOf(kit, [
      memberRecords(view.rows(START, END), M2, END),
    ]).get(SOL)!;
    expect([...own]).toEqual([
      [Math.floor(at(1, 10) / MINUTE_MS) * MINUTE_MS, 1],
      [Math.floor(at(2, 9) / MINUTE_MS) * MINUTE_MS, 1],
    ]);
    for (const t of tables.values()) expect(t).toEqual(own);
  });

  it("refuses a BUILD part changed after its record, and a BUILD record other than its part's", async () => {
    const { build, removal } = await removalRun();
    const file = path.join(build.dir, "a", "b001.part");
    writeFileSync(file, Buffer.concat([readFileSync(file), Buffer.from(" ")]));
    await expect(runPhase(removal)).rejects.toThrow(StoreError);
    const other = await removalRun({ buildRecord: "0".repeat(64) });
    await expect(runPhase(other.removal)).rejects.toThrow(StoreError);
  });

  it("changes no table by its lanes: the account deferred at a threshold of 0, its keys read from BUILD-L", async () => {
    const normal = await removalRun();
    const lanes = await removalRun({ lane: 0 });
    expect(lanes.largeRecord).not.toBeNull();
    expect([...coinKeys(lanes.build.dir, lanes.buildRecord, SOL)]).toEqual([]);
    expect(lanes.coins).toEqual([SOL]);
    const tablesOf = async (r: typeof normal) =>
      removalTablesOf(r.removal.dir, await runPhase(r.removal), SOL);
    const deferred = await tablesOf(lanes);
    expect([...deferred.keys()]).toEqual(["1|MAIN", "1|BROAD", "1|DAY"]);
    expect(deferred).toEqual(await tablesOf(normal));
  });

  it("reads a coin's keys a part at a time: a later part is opened only when its keys are wanted", async () => {
    const { build, buildRecord } = await removalRun();
    const none = "0".repeat(64);
    const record: PhaseRecord = {
      ...buildRecord,
      parts: [...buildRecord.parts, ["b999", none, none]],
    };
    const keys = coinKeys(build.dir, record, SOL);
    expect(keys.next().done).toBe(false);
    expect(keys.next().done).toBe(false);
    expect(() => keys.next()).toThrow(/b999/);
  });
});

describe("REMOVAL's keys by Monday", { timeout: 60_000 }, () => {
  it("holds each Monday's keys in three plain arrays, in the order given, from every source", () => {
    const big = "18446744073709551615";
    function* fromBuild(): Generator<Key> {
      yield [3, 5, 1_751_241_600_000, "11"];
      yield [1, 4, 1_751_241_601_000, big];
      yield [3, 15, 1_751_241_604_000, "12"];
    }
    const byMonday = new Map<number, MondayKeys>();
    addKeys(byMonday, fromBuild());
    addKeys(byMonday, [
      [1, 8, 1_751_241_609_000, "13"],
      [3, 1, 1_751_241_616_000, "14"],
    ]);
    expect([...byMonday.keys()]).toEqual([3, 1]);
    expect(byMonday.get(3)).toStrictEqual({
      mask: [5, 15, 1],
      t: [1_751_241_600_000, 1_751_241_604_000, 1_751_241_616_000],
      tid: ["11", "12", "14"],
    });
    expect(byMonday.get(1)).toStrictEqual({
      mask: [4, 8],
      t: [1_751_241_601_000, 1_751_241_609_000],
      tid: [big, "13"],
    });
  });

  it("gives each line its members: the keys whose mask holds its bit, in their order (a mask of 0 in none)", () => {
    const keys: MondayKeys = {
      mask: [1, 2, 4, 0, 8, 5, 15, 10],
      t: [1, 4, 9, 64, 16, 25, 36, 49].map((k) => 1_751_241_600_000 + k * 1000),
      tid: ["a1", "a2", "a3", "a0", "a4", "a5", "a6", "a7"],
    };
    const tids = (line: Line) => membersOf(keys, line, SOL).map((m) => m.tid);
    expect(tids("MAIN")).toEqual(["a1", "a5", "a6"]);
    expect(tids("TEN")).toEqual(["a2", "a6", "a7"]);
    expect(tids("BROAD")).toEqual(["a3", "a5", "a6"]);
    expect(tids("DAY")).toEqual(["a4", "a6", "a7"]);
    expect(membersOf(keys, "DAY", SOL)).toStrictEqual([
      { t: 1_751_241_616_000, iid: SOL, tid: "a4" },
      { t: 1_751_241_636_000, iid: SOL, tid: "a6" },
      { t: 1_751_241_649_000, iid: SOL, tid: "a7" },
    ]);
  });

  /** Made-up keys of one coin: the Monday's index, the mask and the time by k, the tid its digits. */
  const keysOf = (n: number, index: (k: number) => number): Key[] =>
    Array.from({ length: n }, (_, k) => [
      index(k),
      1 + (k % 15),
      M1 + k * 997,
      String(1e14 + k),
    ]);

  it("reads a coin's keys past a part that holds none of them", () => {
    const sol = keysOf(5, (k) => k % 2);
    const b = madeUpBuild([
      ["b000", [[0, keysOf(3, () => 0)]]],
      ["b001", [[SOL, sol]]],
    ]);
    expect([...coinKeys(b.dir, b.record, SOL)]).toEqual(sol);
  });

  it("reads every line of a coin's keys in a part, in order: more than KEYS_A_LINE", () => {
    const n = 2 * KEYS_A_LINE + 7;
    const keys = keysOf(n, () => 5);
    const b = madeUpBuild([["b001", [[SOL, keys]]]]);
    const byMonday = new Map<number, MondayKeys>();
    addKeys(byMonday, coinKeys(b.dir, b.record, SOL));
    const m = byMonday.get(5)!;
    expect([byMonday.size, m.mask.length, m.t.length, m.tid.length]).toEqual([
      1,
      n,
      n,
      n,
    ]);
    for (const k of [0, KEYS_A_LINE - 1, KEYS_A_LINE, 2 * KEYS_A_LINE, n - 1])
      expect([5, m.mask[k], m.t[k], m.tid[k]], String(k)).toEqual(keys[k]);
  });

  it("gives a coin's tables in the Mondays' numeric order past ten Mondays", async () => {
    const twelve = keysOf(12, (k) => 11 - k).map(([index, , t, tid]): Key => [
      index,
      MASK.MAIN,
      t,
      tid,
    ]);
    const b = madeUpBuild([["b001", [[SOL, twelve]]]]);
    const bytes = await removalPart(
      { code: "made-up", build: [b.sha256, null], iid: SOL, mondays: [] },
      { kit, seal: SEALED, context: { build: b.dir, large: b.dir } },
    );
    const part = RemovalPart.parse(
      JSON.parse(new TextDecoder().decode(bytes as Uint8Array)),
    );
    expect(part.tables.map(([index, line]) => `${index}|${line}`)).toEqual(
      Array.from({ length: 12 }, (_, k) => `${k}|MAIN`),
    );
  });
});
