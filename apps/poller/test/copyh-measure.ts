/**
 * COPY-H's full-size measurement (copyh/rules.md C15's worker heap and its
 * cap; the supervisor's rulings of 2026-11-28 23:31Z and 2026-11-29
 * 00:00Z): REMOVAL, PRICES, RANK and RESULT on made-up data at the sizes
 * `copyh/rehearsal.json` projects for a later step, through the build's own
 * part functions in the engine's real children (engine.ts `runPhase`: one
 * child, copies a and b), each run's seconds and peak RSS written to
 * `<dir>\measure.json`. It measures; it decides nothing.
 * - The stage (`MEASURE_STAGES`): S, step 2's reading [M₀, END_S), or
 *   FRESH-2, FRESH-2's stage [M₀, END_F2); E's counts of accounts, copies
 *   and keys times the stage's span from M₀ over E's (`planFrom`).
 * - The accounts: each in a line for five weeks, the windows spread evenly
 *   over the step's Mondays; an account's lines at a Monday drawn once at
 *   E's shares of the copies (C7: an entry's lines are its account's at M).
 * - One coin, BTC: a made-up tape of two market trades a minute, a spread
 *   pair, from the stage's tape start to END, through the store's own pass
 *   and merge (copyh-engine-world.ts `storeOf`); its funding hourly from M₀;
 *   BUILD's 256 bucket parts holding every account's lines by Monday and
 *   BTC's copies and keys, each copy at E's BTC bytes a copy (`withExits`),
 *   its hold drawn from count 4's survival curve, its plan by money.ts
 *   `planOf`, its vote by judge.ts `votedBy`; REMOVAL on those keys; PRICES
 *   on those copies against a removal of one trade in every minute of every
 *   week and line (the most minutes a coin's tables can hold; one trade, so
 *   that d's null stays computable on a tape of two).
 * - Every coin of `counts.sizes`: its copies made as BTC's are, with made-up
 *   readings of every field PRICES gives, as PRICES' positions; RANK on
 *   them, and at S RESULT (FRESH-2's stage runs none).
 * The world is the same in whatever order it is made: each draw is a hash of
 * the coin, the account and a count.
 */
import {
  closeSync,
  existsSync,
  mkdirSync,
  openSync,
  readFileSync,
  writeFileSync,
  writeSync,
} from "node:fs";
import path from "node:path";
import { z } from "zod";
import {
  ARCHIVE_START,
  CLOSED_WINDOWS,
  END_E,
  END_F2,
  END_S,
  M0,
} from "../src/copyh/design.js";
import {
  fileSha256,
  runPhase,
  type PartSpec,
  type PhaseRecord,
} from "../src/copyh/engine.js";
import { WEEK_MS, mondayOf, mondaysOf } from "../src/copyh/instants.js";
import { votedBy } from "../src/copyh/judge.js";
import { LINES, type Line } from "../src/copyh/lines.js";
import { planOf } from "../src/copyh/money.js";
import {
  KEYS_A_LINE,
  MASK,
  type BuildFacts,
  type BuildIndex,
  type Copy,
} from "../src/copyh/phase-build.js";
import { pricesParts, type Position } from "../src/copyh/phase-prices.js";
import { rankParts } from "../src/copyh/phase-rank.js";
import { removalParts, type RemovalPart } from "../src/copyh/phase-removal.js";
import { resultParts } from "../src/copyh/phase-result.js";
import {
  NotFinished,
  PACKAGE_ROOT,
  fingerprintOf,
  sha256,
  windowEnd,
} from "../src/copyh/run.js";
import type { EngineStep, Seal } from "../src/copyh/seal.js";
import { MANIFEST } from "../src/copyh/store.js";
import type { CopyExit, Research } from "../src/paper/research.js";
import { DAY_MS, HOUR_MS, MINUTE_MS } from "../src/schedule.js";
import { scratchProblem } from "./copyh-chain.js";
import { storeOf } from "./copyh-engine-world.js";
import { fundingWorld } from "./copyh-phase-world.js";
import { DIRS, addr, byBlock, git, keyOf, trade } from "./copyh-world.js";

/** A stage the measurement makes: its END and Mondays, its tape's first minute, the step's seal (its engine folder's name) and whether the step runs RESULT. */
export type MeasureStage = {
  readonly name: string;
  readonly end: number;
  readonly mondays: readonly number[];
  readonly tapeFrom: number;
  readonly seal: Seal & { readonly engine: EngineStep };
  readonly result: boolean;
};
export const MEASURE_STAGES: Readonly<Record<"S" | "FRESH-2", MeasureStage>> = {
  S: {
    name: "S",
    end: END_S,
    mondays: [...mondaysOf("E"), ...mondaysOf("S")],
    tapeFrom: ARCHIVE_START,
    seal: { sOpen: true, f2Open: false, engine: "look2" },
    result: true,
  },
  "FRESH-2": {
    name: "FRESH-2",
    end: END_F2,
    mondays: [...mondaysOf("E"), ...mondaysOf("S"), ...mondaysOf("FRESH-2")],
    tapeFrom: ARCHIVE_START,
    seal: { sOpen: true, f2Open: true, engine: "fresh2" },
    result: false,
  },
};

/** No full-size run starts inside a closed window or less than this before one (the supervisor, 2026-11-29: each at least 3 h before a window). */
export const MARGIN_MINUTES = 180;
/** No measured part starts less than this before a closed window until its phase's first copy has shown how long a copy takes. */
export const PART_MARGIN_MINUTES = 60;

/** Why nothing may start now, or null: a closed window is open, or begins within `minutes` (C15), to the millisecond. */
export function windowProblem(now: number, minutes: number): string | null {
  const ms = now % DAY_MS;
  const near = CLOSED_WINDOWS.some(
    ([from]) => (from * MINUTE_MS - ms + DAY_MS) % DAY_MS < minutes * MINUTE_MS,
  );
  return windowEnd(now) !== null || near
    ? `${new Date(now).toISOString()}: inside a closed window or less than ${Math.ceil(minutes)} minutes before one (C15)`
    : null;
}

/** Why a full-size run may not start, or null: its stage, its folder (copyh-chain.ts `scratchProblem`: absolute, empty, apart from the repository), the clock. */
export function measureProblem(o: {
  readonly mode: string | undefined;
  readonly dir: string;
  readonly source: string;
  readonly now: number;
}): string | null {
  if (o.mode !== "S" && o.mode !== "FRESH-2")
    return `COPYH_MEASURE=${o.mode ?? ""}: S or FRESH-2`;
  if (o.dir === "")
    return "COPYH_MEASURE_DIR: an empty folder outside the repository";
  return (
    scratchProblem(o.source, o.dir) ?? windowProblem(o.now, MARGIN_MINUTES)
  );
}

/** What the measurement reads of `copyh/rehearsal.json` (our own file: anything else is refused). */
export const RehearsalSizes = z.object({
  counts: z.object({
    build: z.object({
      built: z.number().int().positive(),
      copies: z.object({
        MAIN: z.number(),
        TEN: z.number(),
        BROAD: z.number().positive(),
        DAY: z.number(),
      }),
    }),
    sizes: z.object({
      coins: z.array(
        z.object({
          iid: z.number().int().nonnegative(),
          coin: z.string().nullable(),
          copies: z.record(z.string(), z.number()),
          copyBytes: z.number(),
          keyBytes: z.number(),
        }),
      ),
    }),
    survival: z.object({
      copies: z.number().int().positive(),
      open: z.array(z.number()),
    }),
  }),
});
export type RehearsalSizes = z.infer<typeof RehearsalSizes>;

/** The world's coin: BTC, iid 0 in `coins.json` and in the made-up stores' list (copyh-world.ts `COINS`). */
export const BTC = 0;
/** A key's bytes in its line, `[k,mask,t,"tid"],`, at its usual widths. */
export const KEY_BYTES = `[47,15,${ARCHIVE_START},"100000000000001"],`.length;

/** A coin as the world makes it: its copies, E's bytes a copy and the mean exits a copy needs to hold them. */
export type PlanCoin = {
  readonly iid: number;
  readonly name: string;
  readonly copies: number;
  readonly bytesACopy: number;
  readonly exits: number;
};
/** The world's sizes, E's counts times the factor. */
export type Plan = {
  readonly stage: MeasureStage;
  readonly factor: number;
  readonly accounts: number;
  /** An account's weeks in a line. */
  readonly weeks: number;
  /** E's shares of the copies by line. */
  readonly shares: Readonly<Record<"MAIN" | "TEN" | "DAY", number>>;
  /** Count 4's survival curve: the share of MAIN's copies still open at each whole hour. */
  readonly open: readonly number[];
  readonly coins: readonly PlanCoin[];
  /** BTC's keys an account in a line a week. */
  readonly keysAWeek: number;
};
type Base = Omit<Plan, "coins"> & {
  readonly coins: readonly Omit<PlanCoin, "exits">[];
};

/** A draw in [0, 1) from three integers: a stateless hash, so that the world is the same whatever order makes it. */
export function drawOf(a: number, b: number, c: number): number {
  let h = Math.imul(a ^ 0x9e3779b9, 0x85ebca6b);
  h = Math.imul(h ^ (b + 0x7f4a7c15), 0xc2b2ae35);
  h = Math.imul(h ^ (c + 0x165667b1), 0x27d4eb2f);
  h ^= h >>> 16;
  h = Math.imul(h, 0x7feb352d);
  h ^= h >>> 15;
  h = Math.imul(h, 0x846ca68b);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
/** The draws of one (stream, account), one a call (c from 1: a mask's draw is c = 0). */
const streamOf = (a: number, b: number) => {
  let n = 0;
  return () => drawOf(a, b, (n += 1));
};
/** The streams apart: a coin's copies at its iid + 1, then its readings', the keys', the probes' and the tape's. */
const READINGS = 1_000;
const KEYS = 2_000;
const PROBES = 3_000;
const TAPE = 4_000;

/** The world's sizes for a stage: E's counts times its span from M₀ over E's, and `scale` (1 at full size). */
export function planFrom(
  sizes: RehearsalSizes,
  stage: MeasureStage,
  scale: number,
): Base {
  const factor = (scale * (stage.end - M0)) / (END_E - M0);
  const c = sizes.counts;
  const btc = c.sizes.coins.find((x) => x.iid === BTC);
  if (btc === undefined) throw new Error("rehearsal.json's sizes hold no BTC");
  const accounts = Math.max(1, Math.round(c.build.built * factor));
  const weeks = Math.min(5, stage.mondays.length);
  return {
    stage,
    factor,
    accounts,
    weeks,
    shares: {
      MAIN: c.build.copies.MAIN / c.build.copies.BROAD,
      TEN: c.build.copies.TEN / c.build.copies.BROAD,
      DAY: c.build.copies.DAY / c.build.copies.BROAD,
    },
    open: c.survival.open.map((n) => n / c.survival.copies),
    coins: c.sizes.coins
      .filter((x) => (x.copies.BROAD ?? 0) > 0)
      .map((x) => ({
        iid: x.iid,
        name: x.coin ?? `c${x.iid}`,
        copies: Math.round(x.copies.BROAD! * factor),
        bytesACopy: x.copyBytes / x.copies.BROAD!,
      })),
    keysAWeek: (btc.keyBytes * factor) / KEY_BYTES / (accounts * weeks),
  };
}

/** Account j's first Monday's index: the accounts' windows spread evenly over the step's Mondays. */
const firstWeek = (p: Pick<Plan, "accounts" | "weeks" | "stage">, j: number) =>
  p.accounts <= 1
    ? 0
    : Math.floor((j * (p.stage.mondays.length - p.weeks)) / (p.accounts - 1));

/** Account j's lines at Monday k, MASK's bits: BROAD always; MAIN, and TEN and DAY within it, drawn once at E's shares. */
export function maskOf(p: Pick<Plan, "shares">, j: number, k: number): number {
  const u = drawOf(j, k, 0);
  let mask = MASK.BROAD;
  if (u < p.shares.MAIN) mask |= MASK.MAIN;
  if (u < p.shares.TEN) mask |= MASK.TEN;
  if (u >= p.shares.MAIN - p.shares.DAY && u < p.shares.MAIN) mask |= MASK.DAY;
  return mask;
}
const linesOf = (mask: number): Line[] =>
  LINES.filter((l) => (mask & MASK[l]) !== 0);

/** A hold drawn from the survival curve: the hour in which the share still open falls below u, at v within it; a minute at least. */
function holdOf(open: readonly number[], u: number, v: number): number {
  let lo = 0;
  let hi = open.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (open[mid]! < u) hi = mid;
    else lo = mid + 1;
  }
  return Math.max(MINUTE_MS, (lo - 1 + v) * HOUR_MS);
}

/** Account j's copy of a coin at t, m exits over its hold (the last a CLOSE, each REDUCE an equal part of what is open), each before END. */
function copyAt(
  p: Pick<Plan, "stage" | "shares" | "open">,
  kit: Research,
  iid: number,
  j: number,
  t: number,
  m: number,
  next: () => number,
): Copy {
  const a = addr(j);
  const type = next() < 0.02 ? "FLIP" : "OPEN";
  const D = 62_140 + next() * 33_300;
  const M = mondayOf(t);
  const k = p.stage.mondays.indexOf(M);
  if (k < 0)
    throw new Error(`${new Date(t).toISOString()}: no Monday of the stage`);
  const hold = holdOf(p.open, next(), next());
  const exits: CopyExit[] = [];
  for (let i = 1; i <= m; i++) {
    const x = t + 1 + Math.floor((hold * i) / m);
    if (x >= p.stage.end) break;
    exits.push({
      t: x,
      share: i === m ? 1 : 1 / (m - i + 1),
      kind: i === m ? "CLOSE" : "REDUCE",
      forced: false,
      liq: false,
    });
  }
  return {
    id: `${a}|${iid}|${t}|${type}`,
    addr: a,
    iid,
    dir: next() < 0.62 ? 1 : -1,
    type,
    t,
    D,
    M,
    lines: linesOf(maskOf(p, j, k)),
    exits,
    plan: planOf({ t, D }, exits, { end: p.stage.end, settlement: null }),
    voted: votedBy(kit, t, p.stage.end),
    gap: false,
    covariates: {
      closedCycles: 3 + Math.floor(next() * 60),
      medianHoldHours: 6 + next() * 60,
      longShare: next(),
      entries: 5 + Math.floor(next() * 300),
      coin: iid,
      sizeUsd: 500 + next() * 200_000,
      priorCopies: Math.floor(next() * 50),
    },
  };
}

/** Account j's copies of a coin, by instant (so by id), inside its window and an hour before END: its share of the coin's copies. */
export function accountCopies(
  p: Plan,
  kit: Research,
  coin: PlanCoin,
  j: number,
): Copy[] {
  const n =
    Math.floor(((j + 1) * coin.copies) / p.accounts) -
    Math.floor((j * coin.copies) / p.accounts);
  if (n === 0) return [];
  const next = streamOf(coin.iid + 1, j);
  const from = p.stage.mondays[firstWeek(p, j)]!;
  const to = Math.min(from + p.weeks * WEEK_MS, p.stage.end - HOUR_MS);
  const ts = Array.from({ length: n }, () =>
    Math.floor(from + next() * (to - from)),
  ).sort((x, y) => x - y);
  for (let i = 1; i < n; i++) if (ts[i]! <= ts[i - 1]!) ts[i] = ts[i - 1]! + 1;
  const whole = Math.floor(coin.exits);
  return ts.map((t) =>
    copyAt(
      p,
      kit,
      coin.iid,
      j,
      t,
      whole + (next() < coin.exits - whole ? 1 : 0),
      next,
    ),
  );
}

/** The plan with each coin's mean exits a copy, so that its copies' lines hold E's bytes a copy: from 400 probe copies' mean line with one exit and with two. */
export function withExits(base: Base, kit: Research): Plan {
  const mean = (m: number) => {
    const n = 400;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const next = streamOf(PROBES, i);
      const j = i % base.accounts;
      const t =
        base.stage.mondays[firstWeek(base, j)]! + Math.floor(next() * DAY_MS);
      sum += JSON.stringify(copyAt(base, kit, BTC, j, t, m, next)).length + 1;
    }
    return sum / n;
  };
  const one = mean(1);
  const step = Math.max(1, mean(2) - one);
  return {
    ...base,
    coins: base.coins.map((c) => ({
      ...c,
      exits: Math.max(1, 1 + (c.bytesACopy - one) / step),
    })),
  };
}

/** Account j's BTC keys (phase-build.ts `Key`, as its lines write them): at each Monday of its window, its market trades in the week of M, each its own trade. */
function accountKeys(p: Plan, j: number): string[] {
  const out: string[] = [];
  const next = streamOf(KEYS, j);
  const k0 = firstWeek(p, j);
  let tid = 100_000_000_000_000 + j * 1_000_000;
  const whole = Math.floor(p.keysAWeek);
  for (let k = k0; k < k0 + p.weeks; k++) {
    const mask = maskOf(p, j, k);
    const M = p.stage.mondays[k]!;
    const span = Math.min(WEEK_MS, p.stage.end - M);
    const n = whole + (next() < p.keysAWeek - whole ? 1 : 0);
    for (let i = 0; i < n; i++)
      out.push(
        `[${k},${mask},${M + Math.floor(next() * span)},"${(tid += 1)}"]`,
      );
  }
  return out;
}

/** A part's header, as engine.ts writes it: its phase, id and inputs. */
const headerOf = (phase: string, id: string, inputs: unknown) =>
  JSON.stringify({ phase, id, inputs });

/** A closed phase's record, as engine.ts `runPhase` writes it (each part's id, its header's SHA-256 and its file's): its SHA-256, as a later part names it. */
function closeOf(
  dir: string,
  phase: string,
  parts: readonly { id: string; header: string }[],
): string {
  const record = {
    phase,
    parts: parts.map((x) => [
      x.id,
      sha256(x.header),
      fileSha256(path.join(dir, "a", `${x.id}.part`)),
    ]),
  };
  const text = `${JSON.stringify(record)}\n`;
  writeFileSync(path.join(dir, "record.json"), text);
  return sha256(text);
}

/** A part file in copy a, its header first, written a line at a time through one descriptor in writes of about 4 MB. */
function partFile(dir: string, id: string, header: string) {
  mkdirSync(path.join(dir, "a"), { recursive: true });
  const fd = openSync(path.join(dir, "a", `${id}.part`), "w");
  let chunk: string[] = [];
  let size = 0;
  const flush = () => {
    if (chunk.length > 0) writeSync(fd, chunk.join(""));
    chunk = [];
    size = 0;
  };
  writeSync(fd, `${header}\n`);
  return {
    line(text: string) {
      chunk.push(text, "\n");
      size += text.length + 1;
      if (size >= 1 << 22) flush();
    },
    close() {
      flush();
      closeSync(fd);
    },
  };
}

const noFacts = (): BuildFacts => ({
  p1: 0,
  built: 0,
  tooManyFills: [],
  tooManyExits: [],
  deferred: [],
  residues: 0,
  chainBreaks: 0,
  habitsApart: 0,
  idsTwice: 0,
  sizeZero: 0,
  largestMerged: 0,
  largestExits: [],
  otherMarkets: {},
  mainAfterSettlement: {},
  copies: {},
  keys: 0,
  members: [],
});

/** BUILD, closed: a part a bucket (phase-build.ts's form: its index, then its facts, every account of the bucket with its lines by Monday, then BTC's copies and keys); its record's SHA-256 and what it holds. */
export function writeBuild(dir: string, p: Plan, kit: Research, made: string) {
  const btc = p.coins.find((c) => c.iid === BTC)!;
  const parts: { id: string; header: string }[] = [];
  const held = { copies: 0, copyBytes: 0, keys: 0, keyBytes: 0 };
  const byLine: Record<string, number> = {};
  for (let bucket = 0; bucket < 256; bucket++) {
    const facts = noFacts();
    const copies: string[] = [];
    const keys: string[] = [];
    for (let j = bucket; j < p.accounts; j += 256) {
      const k0 = firstWeek(p, j);
      const at: [number, number][] = [];
      for (let k = k0; k < k0 + p.weeks; k++) at.push([k, maskOf(p, j, k)]);
      facts.members.push([addr(j), at]);
      for (const c of accountCopies(p, kit, btc, j)) {
        copies.push(JSON.stringify(c));
        for (const l of c.lines) byLine[l] = (byLine[l] ?? 0) + 1;
      }
      keys.push(...accountKeys(p, j));
    }
    facts.p1 = facts.members.length;
    facts.built = facts.members.length;
    facts.keys = keys.length;
    const keyLines: string[] = [];
    for (let k = 0; k < keys.length; k += KEYS_A_LINE)
      keyLines.push(`[${keys.slice(k, k + KEYS_A_LINE).join(",")}]`);
    const factsLine = JSON.stringify(facts);
    const bytesOf = (lines: readonly string[]) =>
      lines.reduce((s, l) => s + l.length + 1, 0);
    const factsBytes = factsLine.length + 1;
    const copyBytes = bytesOf(copies);
    const keyBytes = bytesOf(keyLines);
    const index: BuildIndex = {
      facts: [0, factsBytes],
      coins:
        copies.length + keyLines.length === 0
          ? []
          : [
              [
                BTC,
                [factsBytes, copyBytes],
                [factsBytes + copyBytes, keyBytes],
              ],
            ],
    };
    const id = `b${String(bucket).padStart(3, "0")}`;
    const header = headerOf("BUILD", id, { made, bucket });
    const f = partFile(dir, id, header);
    for (const l of [JSON.stringify(index), factsLine, ...copies, ...keyLines])
      f.line(l);
    f.close();
    parts.push({ id, header });
    held.copies += copies.length;
    held.copyBytes += copyBytes;
    held.keys += keys.length;
    held.keyBytes += keyBytes;
  }
  return { sha256: closeOf(dir, "BUILD", parts), ...held, byLine };
}

/** The removal PRICES reads (phase-removal.ts's form), closed: one BTC trade left out of every minute of every week and line. */
export function writeRemovalTable(dir: string, p: Plan, made: string): string {
  const tables: RemovalPart["tables"] = [];
  p.stage.mondays.forEach((M, k) => {
    const rows: [number, number][] = [];
    for (let m = M; m < Math.min(M + WEEK_MS, p.stage.end); m += MINUTE_MS)
      rows.push([m, 1]);
    for (const line of LINES) tables.push([k, line, rows]);
  });
  const id = `c${String(BTC).padStart(3, "0")}`;
  const header = headerOf("REMOVAL", id, { made });
  const f = partFile(dir, id, header);
  f.line(JSON.stringify({ iid: BTC, tables } satisfies RemovalPart));
  f.close();
  return closeOf(dir, "REMOVAL", [{ id, header }]);
}

/** A made-up priced money (money.ts's form). */
function moneyOf(next: () => number, holdMs: number) {
  const gross = (next() - 0.5) * 600;
  const fees = 9 + next() * 4;
  const funding = (next() - 0.5) * 3;
  return {
    net: gross - fees + funding,
    gross,
    fees,
    funding,
    holdMs,
    fullExitMs: holdMs,
    fundingMissing: 0,
    spreadFallback: false,
  };
}
const judgedOf = (next: () => number) => ({
  d: (next() - 0.5) * 400,
  nullGross: (next() - 0.5) * 50,
  edge: (next() - 0.5) * 400,
});

/** A copy with made-up readings of every field PRICES gives (phase-prices.ts `Position`). */
export function pricedOf(c: Copy, next: () => number): Position {
  const hold = c.plan.legs.reduce((h, l) => (l.h > h ? l.h : h), 0);
  const money = () => moneyOf(next, hold);
  const moved = () => ({ money: money(), judged: judgedOf(next) });
  return {
    ...c,
    thin: false,
    money: money(),
    judged: Object.fromEntries(c.lines.map((l) => [l, judgedOf(next)])),
    main: c.lines.includes("MAIN")
      ? {
          stop: { STOP2: money(), STOP5: money() },
          days7: money(),
          jump: next() * 3,
          moved: {
            DELAY0: moved(),
            "DELAY+5": moved(),
            "DELAY+15": moved(),
            LAST: moved(),
          },
          cascade: { money: money(), edge: (next() - 0.5) * 400 },
          binance: money(),
        }
      : null,
  };
}

/** PRICES' positions of every coin, closed (phase-prices.ts's form: a part a coin, its lines by id): its record's SHA-256 and what it holds. */
export function writePositions(
  dir: string,
  p: Plan,
  kit: Research,
  made: string,
) {
  const parts: { id: string; header: string }[] = [];
  const held = { lines: 0, bytes: 0, voted: 0, mainVoted: 0 };
  const byLine: Record<string, number> = {};
  for (const coin of p.coins) {
    const id = `c${String(coin.iid).padStart(3, "0")}`;
    const header = headerOf("PRICES", id, { made, coin: coin.name });
    const f = partFile(dir, id, header);
    for (let j = 0; j < p.accounts; j++) {
      const next = streamOf(READINGS + coin.iid, j);
      for (const c of accountCopies(p, kit, coin, j)) {
        const line = JSON.stringify(pricedOf(c, next));
        f.line(line);
        held.lines += 1;
        held.bytes += line.length + 1;
        if (c.voted) held.voted += 1;
        if (c.voted && c.lines.includes("MAIN")) held.mainVoted += 1;
        for (const l of c.lines) byLine[l] = (byLine[l] ?? 0) + 1;
      }
    }
    f.close();
    parts.push({ id, header });
  }
  return { sha256: closeOf(dir, "PRICES", parts), ...held, byLine };
}

/** BTC's tape, an hour a file: each minute two market trades a second apart, a buy and a sell (C9's spread pair), on a walk of 5 bps a minute. */
export function* tapeOf(
  from: number,
  end: number,
): Generator<[string, string]> {
  const taker = addr(0x7a1);
  const maker = addr(0x7a2);
  let tid = 0;
  let walk = 0;
  for (let h = from; h < end; h += HOUR_MS) {
    const records: string[] = [];
    for (let m = h; m < Math.min(h + HOUR_MS, end); m += MINUTE_MS) {
      walk += drawOf(TAPE, m / MINUTE_MS, 0) < 0.5 ? -1 : 1;
      const px = 100_000 * Math.exp(0.0005 * walk);
      for (const [dt, side, skew] of [
        [10_000, "B", 1.00005],
        [11_000, "A", 0.99995],
      ] as const)
        records.push(
          ...trade(taker, maker, {
            coin: "BTC",
            side,
            px: (px * skew).toFixed(1),
            sz: "0.02",
            time: m + dt,
            tid: (tid += 1),
            oid: tid,
          }),
        );
    }
    yield [keyOf(h), `${byBlock(1, records)}\n`];
  }
}

/** BTC's funding store: a row an hour from M₀ to END, in windows of 500 hours (copyh-phase-world.ts `fundingWorld`). */
export function fundingOf(end: number) {
  const windows: { coin: string; start: number; rows: [number, string][] }[] =
    [];
  for (let start = M0; start < end; start += 500 * HOUR_MS) {
    const rows: [number, string][] = [];
    for (
      let h = start;
      h < Math.min(start + 500 * HOUR_MS, end);
      h += HOUR_MS
    ) {
      const k = (h - M0) / HOUR_MS;
      rows.push([h + 3 + (k % 97), (((k % 7) - 3) * 1e-5).toFixed(6)]);
    }
    windows.push({ coin: "BTC", start, rows });
  }
  return fundingWorld(windows);
}

/** A measured part's run, as engine.ts keeps it beside the part, and its copy. */
const RunFile = z.object({
  pid: z.number(),
  seconds: z.number(),
  maxRssMb: z.number(),
  heapGb: z.number(),
});
export type MeasuredRun = z.infer<typeof RunFile> & {
  readonly copy: "a" | "b";
};
/** A measured phase: its folder, its record (none when it did not close), its copies' runs, and why it did not close, or null: a copy held back (a closed window near, C15), or the phase failed (a child's crash or refusal, its copies differing). */
export type Measured = {
  readonly dir: string;
  readonly record: PhaseRecord | null;
  readonly sha256: string | null;
  readonly runs: readonly MeasuredRun[];
  readonly held: string | null;
  readonly failed: string | null;
};

/**
 * The measurement in `dir` (made if missing; its engine folders under
 * `COPY-H\<the step's>\engine`): the world, then REMOVAL, RANK, RESULT when
 * the stage runs it, and PRICES, each one child at `heapGb`, copies a and b.
 * No copy starts inside a closed window or less before one than its phase's
 * copy a took and a quarter more (PART_MARGIN_MINUTES before its copy a): a
 * copy so held back ends its phase, and each later phase is guarded alike. A
 * phase that fails is recorded with its message and the next one runs;
 * RESULT waits on RANK's record. `measure.json` is written after each phase,
 * whole each time.
 */
export async function measure(o: {
  readonly stage: MeasureStage;
  readonly scale: number;
  readonly dir: string;
  readonly heapGb: number;
  readonly sizes: RehearsalSizes;
  readonly kit: Research;
}) {
  const started = new Date().toISOString();
  const t0 = performance.now();
  const p = withExits(planFrom(o.sizes, o.stage, o.scale), o.kit);
  const made = `the full-size measurement, ${o.stage.name} at ${o.scale}`;
  const engine = path.join(o.dir, "COPY-H", o.stage.seal.engine, "engine");
  mkdirSync(engine, { recursive: true });
  const log = (event: string, fields: object) =>
    writeFileSync(
      path.join(o.dir, "log.jsonl"),
      `${JSON.stringify({ at: new Date().toISOString(), event, ...fields })}\n`,
      { flag: "a" },
    );
  log("plan", { ...p, open: p.open.length, coins: p.coins.length });
  const store = await storeOf(
    tapeOf(o.stage.tapeFrom, o.stage.end),
    o.stage.tapeFrom,
    o.stage.end,
    { build: o.stage.seal, open: o.stage.seal },
  );
  const F = fundingOf(o.stage.end);
  const dirsFile = path.join(o.dir, "dirs.json");
  writeFileSync(
    dirsFile,
    JSON.stringify({
      rule: "made-up",
      dirs: DIRS.map(([dir, kind]) => ({ dir, kind })),
    }),
  );
  const dirOf = (name: string) => path.join(engine, name);
  const build = writeBuild(dirOf("build"), p, o.kit, made);
  const removalTable = writeRemovalTable(dirOf("removal-table"), p, made);
  const positions = writePositions(dirOf("positions"), p, o.kit, made);
  const madeSeconds = Math.round(performance.now() - t0) / 1000;
  log("made", { build, positions, seconds: madeSeconds });

  const phases: Record<string, Measured | null> = {};
  const fileOf = () => ({
    identity: {
      head: git(PACKAGE_ROOT, "rev-parse", "HEAD").trim(),
      program: fingerprintOf(PACKAGE_ROOT),
      node: process.version,
      heapGb: o.heapGb,
    },
    stage: o.stage.name,
    scale: o.scale,
    factor: p.factor,
    end: new Date(o.stage.end).toISOString(),
    mondays: o.stage.mondays.length,
    made: {
      accounts: p.accounts,
      weeks: p.weeks,
      btc: {
        copies: build.copies,
        byLine: build.byLine,
        copyBytes: build.copyBytes,
        keys: build.keys,
        keyBytes: build.keyBytes,
      },
      positions: {
        coins: p.coins.length,
        lines: positions.lines,
        bytes: positions.bytes,
        byLine: positions.byLine,
        voted: positions.voted,
        mainVoted: positions.mainVoted,
      },
      tapeMinutes: (o.stage.end - o.stage.tapeFrom) / MINUTE_MS,
      seconds: madeSeconds,
    },
    runs: Object.fromEntries(
      Object.entries(phases).map(([name, m]) => [
        name,
        m === null ? null : { runs: m.runs, held: m.held, failed: m.failed },
      ]),
    ),
    started,
    ended: new Date().toISOString(),
  });
  const write = () => {
    const file = fileOf();
    writeFileSync(
      path.join(o.dir, "measure.json"),
      `${JSON.stringify(file, null, 1)}\n`,
    );
    return file;
  };
  const run = async (
    name: string,
    module: string,
    fn: string,
    parts: readonly PartSpec[],
    context: unknown,
  ): Promise<Measured> => {
    const dir = dirOf(name.toLowerCase());
    const runFile = (copy: "a" | "b") =>
      path.join(dir, copy, `${parts[0]!.id}.run.json`);
    const runsOf = () =>
      (["a", "b"] as const)
        .filter((copy) => existsSync(runFile(copy)))
        .map((copy): MeasuredRun => ({
          copy,
          ...RunFile.parse(JSON.parse(readFileSync(runFile(copy), "utf8"))),
        }));
    const stop = () => {
      const a = runsOf().find((r) => r.copy === "a");
      return windowProblem(
        Date.now(),
        a === undefined ? PART_MARGIN_MINUTES : (1.25 * a.seconds) / 60,
      );
    };
    let record: PhaseRecord | null = null;
    let held: string | null = null;
    let failed: string | null = null;
    try {
      record = await runPhase({
        name,
        dir,
        module: path.join(PACKAGE_ROOT, "dist", "copyh", module),
        fn,
        parts,
        context,
        workers: 1,
        heapGb: o.heapGb,
        seal: o.stage.seal,
        budget: { stop },
        log,
      });
    } catch (err) {
      if (err instanceof NotFinished) held = err.message;
      else failed = err instanceof Error ? err.message : String(err);
    }
    const m: Measured = {
      dir,
      record,
      sha256:
        record === null
          ? null
          : sha256(readFileSync(path.join(dir, "record.json"))),
      runs: runsOf(),
      held,
      failed,
    };
    phases[name] = m;
    log("measured", { name, runs: m.runs, held, failed });
    write();
    return m;
  };
  /** A phase that waits on one that did not close: held, run by none. */
  const after = (name: string, why: string): Measured => {
    const m: Measured = {
      dir: dirOf(name.toLowerCase()),
      record: null,
      sha256: null,
      runs: [],
      held: why,
      failed: null,
    };
    phases[name] = m;
    write();
    return m;
  };
  const mondays = [...o.stage.mondays];
  const large = dirOf("build-l");
  const removal = await run(
    "REMOVAL",
    "phase-removal.js",
    "removalPart",
    removalParts({ code: made, build: [build.sha256, null], mondays }, [BTC]),
    { build: dirOf("build"), large },
  );
  const rank = await run(
    "RANK",
    "phase-rank.js",
    "rankPart",
    rankParts({
      code: made,
      build: [build.sha256, null],
      prices: positions.sha256,
      mondays,
    }),
    { build: dirOf("build"), large, prices: dirOf("positions") },
  );
  let result: Measured | null = null;
  if (o.stage.result)
    result =
      rank.sha256 === null
        ? after("RESULT", "RANK did not close")
        : await run(
            "RESULT",
            "phase-result.js",
            "resultPart",
            resultParts({
              code: made,
              prices: positions.sha256,
              rank: rank.sha256,
              mondays,
              start: M0,
              end: o.stage.end,
              look: 2,
              earlier: ["TOO FEW TO TELL"],
            }),
            { prices: dirOf("positions"), rank: rank.dir },
          );
  else phases.RESULT = null;
  const prices = await run(
    "PRICES",
    "phase-prices.js",
    "pricesPart",
    pricesParts(
      {
        stores: [sha256(readFileSync(path.join(store.dir, MANIFEST)))],
        dirs: sha256(readFileSync(dirsFile)),
        code: made,
        build: [build.sha256, null],
        end: o.stage.end,
        funding: F.sha256,
        removal: removalTable,
        mondays,
        markMinutes: 60,
      },
      [[BTC, "BTC"]],
    ),
    {
      stores: [store.dir],
      roots: [path.dirname(store.dir), F.root],
      dirsFile,
      build: dirOf("build"),
      large,
      fundingStore: F.store,
      fundingList: F.list,
      removal: dirOf("removal-table"),
    },
  );
  return {
    file: write(),
    engine,
    phases: { removal, rank, result, prices },
  };
}
