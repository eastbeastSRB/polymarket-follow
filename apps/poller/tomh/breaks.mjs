// TOM-H's deliberate breaks (rules.md R12; code-rules, "Tests"). Each break edits one file of a scratch copy of
// HEAD's apps/poller/tomh and must make tests.mjs fail there; the working tree is never touched. The list is dry-run
// first (each find text once in its file), the copy is run once unbroken as the control, and after the round every
// file of the copy is checked against HEAD's bytes.
//   node apps/poller/tomh/breaks.mjs <a new folder outside the repository> <result file>
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "../../..");
const T = "tomh.mjs";
const R = "read.mjs";

/** [id, file, find, replace]: each find text occurs once in its file. */
export const BREAKS = [
  // R1, the reader
  ["r01", R, "!(Number(m[2]) <= Y)", "!(Number(m[2]) <= Y + 1)"],
  ["r02", R, "path.resolve(String(p)) !== path.resolve(dir, base) || ", ""],
  ["r03", R, " || !manifest.has(base)", ""],
  ["r04", R, "!ids.has(m[1]) || ", ""],
  ["r05", R, "raw.length !== want.bytes || ", ""],
  ["r06", R, " || hash !== want.sha256", ""],
  ["r07", R, "!Number.isInteger(day) || ", ""],
  ["r08", R, "if (out.day.length > 0 && day !== out.day.at(-1) + 1)", "if (out.day.length > 0 && day < out.day.at(-1))"],
  ["r09", R, "y > WHOLE_YEAR_AFTER && ", "y > WHOLE_YEAR_AFTER + 1 && "],
  ["r10", R, "export const WHOLE_YEAR_AFTER = 2025;", "export const WHOLE_YEAR_AFTER = 2026;"],
  ["r11", R, "export const EXPLORE_LAST = 2011;", "export const EXPLORE_LAST = 2012;"],
  ["r12", R, "r.day[0] !== rows.day.at(-1) + 1", "r.day[0] < rows.day.at(-1)"],
  ["r13", R, " || out.has(name)", ""],
  ["r14", R, String.raw`if (lines[0] !== "file\tbytes\tsha256")`, "if (false)"],
  ["r15", R, "b.length === 0 || ", ""],
  ["r16", R, "day < d0 || day >= d1", "day < d0"],
  // R2, R3: the byte copies' rules
  ["c01", "SCREEN-5/bars.mjs", "o: stub.o,", "o: bar.o,"],
  ["c02", "SCREEN-5/bars.mjs", "if (weekday(R.day[k]) === 0) {", "if (weekday(R.day[k]) === 6) {"],
  ["c13", "SCREEN-5/bars.mjs", "bar = { ...stub, day: R.day[k] };", "bar = { ...stub, day: stub.day };"],
  ["c14", "SCREEN-5/bars.mjs", "h: Math.max(stub.h, bar.h), l: Math.min(stub.l, bar.l)", "h: bar.h, l: Math.min(stub.l, bar.l)"],
  ["c03", "SCREEN-6/lib6.mjs", "export const GAP = 7;", "export const GAP = 8;"],
  ["c04", "SCREEN-6/lib6.mjs", "export const GAP = 7;", "export const GAP = 6;"],
  ["c05", "SCREEN-6/lib6.mjs", 'return { kind: "time", price: B.c[ke], k: ke', 'return { kind: "time", price: B.c[ke - 1], k: ke'],
  ["c06", "SCREEN-6/lib6.mjs", "tomTrade(B, k0, ke, 2 * a, withStop)", "tomTrade(B, k0, ke, 3 * a, withStop)"],
  ["c07", "SCREEN-6/lib6.mjs", "if (m + 1 >= endMonth)", "if (m + 1 > endMonth)"],
  ["c08", "SCREEN-6/lib6.mjs", "if (k0 < 21)", "if (k0 < 19)"],
  ["c09", "SCREEN-5/lib.mjs", "for (let j = i - 19; j <= i; j++) s += Math.max", "for (let j = i - 18; j <= i; j++) s += Math.max"],
  ["c10", "SCREEN-5/lib.mjs", "export const netR = (p, bps) => p.gross - bps * p.cost1;", "export const netR = (p, bps) => p.gross - 2 * bps * p.cost1;"],
  ["c11", "SCREEN-5/lib.mjs", "return Math.sqrt((G / (G - 1)) * s) / n;", "return Math.sqrt(s) / n;"],
  ["c12", T, "cleanBars(f.B, 1, 20)", "cleanBars(f.B, 1, 0.3)"],
  // R4: the windows, the clean null, the statistic
  ["n01", T, "for (let j = e; j <= Math.min(e + 3, N - 1); j++)", "for (let j = e; j <= Math.min(e + 2, N - 1); j++)"],
  ["n02", T, "if (e + 1 < N && monthOf", "if (e + 1 >= N || monthOf"],
  ["n03", T, "monthOf(B.day[e + 1] - shift) === monthOf(B.day[e] - shift)", "monthOf(B.day[e + 1]) === monthOf(B.day[e])"],
  ["n04", T, "d <= t0 + 30; d++", "d <= t0 + 29; d++"],
  ["n05", T, "let d = t0 + 1;", "let d = t0;"],
  ["n06", T, "k + 3 >= B.day.length || X.hole", "k + 2 >= B.day.length || X.hole"],
  ["n07", T, "X.hole(B, k - 1, k + 3)", "X.hole(B, k, k + 3)"],
  ["n08", T, "w[k] || w[k + 1] || w[k + 2] || w[k + 3]", "w[k] || w[k + 1] || w[k + 2]"],
  ["n09", T, "X.tomTrade(B, k, k + 3, rho * B.o[k], withStop)", "X.tomTrade(B, k, k + 3, rho * B.c[k], withStop)"],
  ["n10", T, "s += lib.netR(p, 5);", "s += lib.netR(p, 1);"],
  ["n11", T, "X.tomTrade(B, k, k + 3, rho * B.o[k], withStop)", "X.tomTrade(B, k, k + 3, rho * B.o[k], false)"],
  ["n12", T, "net1: lib.netR(t, 1)", "net1: lib.netR(t, 5)"],
  ["n13", T, "keDay: B.day[t.k0 + 3]", "keDay: B.day[t.k]"],
  ["n14", T, "tr.risk / tr.entry, withStop, [w])", "tr.risk / tr.entry, withStop, [])"],
  ["n15", T, "tr.risk / tr.entry, withStop, [w])", "tr.risk / tr.entry, true, [w])"],
  ["n16", T, "ORDER.get(a.inst) - ORDER.get(b.inst)", "ORDER.get(b.inst) - ORDER.get(a.inst)"],
  ["n17", T, "key = (t) => monthOf(t.t0)", "key = (t) => t.t0"],
  ["n18", T, "(t) => t.net5 - t.nullValue, key)", "(t) => t.net1 - t.nullValue, key)"],
  ["n19", T, "statOf(trs.filter((t) => t.nullValue !== null), (t)", "statOf(trs, (t)"],
  // R5, R7: the verdict and the sentence
  ["v01", T, "export const K_BARS = [2.79,", "export const K_BARS = [2.69,"],
  ["v02", T, "3.03, 3.05, 3.05, 3.05];", "3.03, 3.05, 3.05, 3.04];"],
  ["v03", T, "export const D_BARS = [2.69, 2.89,", "export const D_BARS = [2.69, 2.79,"],
  ["v04", T, "export const B_DROP = 0.15;", "export const B_DROP = 0.14;"],
  ["v05", T, '  if (s.m - K_BARS[L - 1] * s.se > 0) return "KEEP";\n  if (s.m + D_BARS[L - 1] * s.se < B_DROP) return "DROP";', '  if (s.m + D_BARS[L - 1] * s.se < B_DROP) return "DROP";\n  if (s.m - K_BARS[L - 1] * s.se > 0) return "KEEP";'],
  ["v06", T, 'const none = L === 6 ? "TOO FEW TO TELL"', 'const none = L === 5 ? "TOO FEW TO TELL"'],
  ["v07", T, "if (s.m - K_BARS[L - 1] * s.se > 0) return", "if (s.m - K_BARS[L] * s.se > 0) return"],
  ["v08", T, "s.se !== null && s.m - K_BARS[L - 1] * s.se > 0;", "s.se !== null && s.m - D_BARS[L - 1] * s.se > 0;"],
  ["v09", T, "if (clears(m1) && !clears(excess)) return SENTENCES.paid;", "if (clears(m1) && !clears(excess)) return SENTENCES.beat;"],
  // beside: the lines, P3, the placebo, Finotive
  ["b01", T, "weekday(t.t0) === 5", "weekday(t.t0) === 4"],
  ["b02", T, "export const SHIFT = 10;", "export const SHIFT = 9;"],
  ["b03", T, "if (wReal[k0] || wReal[k0 + 1] || wReal[k0 + 2] || wReal[k0 + 3])", "if (wReal[k0] || wReal[k0 + 1] || wReal[k0 + 2])"],
  ["b04", T, "[wReal, wFake]", "[wReal]"],
  ["b05", T, "const inSample = (t) => t.keDay >= SEALED_FROM;", "const inSample = (t) => t.t0 >= SEALED_FROM;"],
  ["b06", T, "export const endMonthOf = (Y) => (Y + 1) * 12;", "export const endMonthOf = (Y) => Y * 12;"],
  ["b07", T, "keYear(t) <= 2019 ?", "keYear(t) <= 2012 ?"],
  ["b08", T, 'return y <= 2013 ? "2012–2013"', 'return y <= 2012 ? "2012–2013"'],
  ["b09", T, "const twelve = [...T, ...seven].sort(r4);", "const twelve = [...T].sort(r4);"],
  ["b10", T, "const U = tomTrades(series, JUDGED, false, endMonth);", "const U = tomTrades(series, JUDGED, true, endMonth);"],
  ["b11", T, "const V = tomTrades(series, BESIDE, true, endMonth);", "const V = tomTrades(series, JUDGED, true, endMonth);"],
  ["b12", T, "const placebo = P.trades.filter(inSample);", "const placebo = P.trades;"],
  ["b13", T, 't.kind === "stop" && j === t.k ? (t.price - t.entry) / t.risk :', 'false ? 0 :'],
  ["b14", T, "/ 365) * t.entry) / t.risk);", "/ 360) * t.entry) / t.risk);"],
  ["b15", T, "keptDays: t.keptDays.map(iso),", "keptDays: [],"],
  // R12: Check 1 and Check 2
  ["k01", T, "const years = L === 1 ? Array.from", "const years = L === 0 ? Array.from"],
  ["k02", T, "drops.filter((x) => x.index === n).length > 5", "drops.filter((x) => x.index === n).length > 6"],
  ["k03", T, "const tripped = JUDGED.filter((n) =>", "const tripped = TWELVE.filter((n) =>"],
  ["k04", T, "open / close <= 2;", "open / close <= 3.1;"],
  ["k05", T, "/-(01-0[12]|12-2[56])$/", "/-(01-01|12-2[56])$/"],
  ["k06", T, "B.day[ke] - B.day[t.k0] > 7)", "B.day[ke] - B.day[t.k0] > 8)"],
  ["k07", T, "if (inYears(x.day)) drops.push", "drops.push"],
  ["k08", T, " || a.net5 !== b.net5", ""],
  // R13: the freeze, the gate, the runs
  ["g01", T, "if (!tagsAtHead(repo).includes(tagOf(L)))", "if (false)"],
  ["g02", T, '"--untracked-files=all"', '"--untracked-files=no"'],
  ["g03", T, "for (const p of required) if (!named.has(key(p)))", "for (const p of required) if (false)"],
  ["g04", T, "if (fileSha(tools.liblzma) !== m[1])", "if (false)"],
  ["g05", T, "if (m[1] !== XZ_VERSION || fileSha(tools.xz) !== m[2])", "if (fileSha(tools.xz) !== m[2])"],
  ["g06", T, "if (l !== `node ${NODE}` || process.version !== NODE)", "if (process.version !== NODE)"],
  ["g07", T, 'for (const k of ["node", "xz", "liblzma"])', 'for (const k of ["node", "xz"])'],
  ["g08", T, "return why.length > 0 ? { Y: null, why } : { Y: 2024 + L, why };", "return { Y: 2024 + L, why };"],
  ["g09", T, "if (L === null) return { Y: EXPLORE_LAST, why: [] };", "if (L === null) return { Y: 2025, why: [] };"],
  ["g10", T, "[150, 360],", "[150, 359],"],
  ["g11", T, "[625, 675],", "[625, 674],"],
  ["g12", T, "if (c1.commit !== head)", "if (false)"],
  ["g13", T, 'if (c1.verdict !== "PASSED")', "if (false)"],
  ["g14", T, 'if (p.verdict !== "WAIT")', "if (false)"],
  ["g15", T, 'if (lastLine(lines, "look", L) !== undefined)', "if (false)"],
  ["g16", T, "d.startsWith(`look${L}-`)", "d.startsWith(`look${L + 1}-`)"],
  ["g17", T, "(fileSha(path.join(l.folder, name)) === sha ? []", "(true ? []"],
  ["g18", T, "return L.length === 1 ? L[0] : null;", "return L.length >= 1 ? L[0] : null;"],
  ["g19", T, "/^[1-6]$/.test(args[1])", "/^[0-7]$/.test(args[1])"],
  ["g20", T, "heap_size_limit < 4096 * 1024 ** 2", "heap_size_limit < 1000 * 1024 ** 2"],
  ["g21", T, "/^tomh-freeze-([1-6])$/", "/^tomh-freeze-([1-9])$/"],
];

const sha = (b) => createHash("sha256").update(b).digest("hex");
const git = (...a) => execFileSync("git", a, { cwd: REPO, maxBuffer: 1 << 28 });

/** One test run in the copy: its exit status, passes, failures and the first failing test. */
function runTests(dir) {
  const r = spawnSync(process.execPath, ["--test", "tests.mjs"], { cwd: dir, encoding: "utf8", timeout: 180_000 });
  const out = `${r.stdout}${r.stderr}`;
  const num = (re) => Number(re.exec(out)?.[1] ?? 0);
  return { status: r.status, pass: num(/ℹ pass (\d+)/), fail: num(/ℹ fail (\d+)/), first: /^✖ (.+?) \(\d/m.exec(out)?.[1] ?? null };
}

function main(scratchArg, outFile) {
  const scratch = path.resolve(scratchArg);
  const rel = path.relative(REPO, scratch);
  if (!(rel.startsWith("..") || path.isAbsolute(rel))) throw new Error("the scratch folder must be outside the repository");
  if (fs.existsSync(scratch) && fs.readdirSync(scratch).length > 0) throw new Error("the scratch folder must be new or empty");
  const head = git("rev-parse", "HEAD").toString().trim();
  const files = git("ls-tree", "-r", "--name-only", "HEAD", "apps/poller/tomh").toString().split("\n").filter((x) => x !== "");
  const pristine = new Map();
  for (const f of files) {
    const b = git("show", `HEAD:${f}`);
    const p = path.join(scratch, f);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, b);
    pristine.set(p, b);
  }
  const dir = path.join(scratch, "apps", "poller", "tomh");
  const lines = [`TOM-H breaks at ${head}, ${new Date().toISOString()}, ${BREAKS.length} breaks`];
  for (const [id, file, find] of BREAKS) {
    const n = fs.readFileSync(path.join(dir, file), "utf8").split(find).length - 1;
    if (n !== 1) throw new Error(`${id}: its find text occurs ${n} times in ${file}`);
  }
  lines.push("dry run: every find text occurs once");
  const control = runTests(dir);
  lines.push(`control (no break): status ${control.status}, pass ${control.pass}, fail ${control.fail}`);
  if (control.status !== 0 || control.fail !== 0 || control.pass === 0) throw new Error(lines.join("\n"));
  const tally = { killed: 0, survived: 0, invalid: 0 };
  for (const [id, file, find, replace] of BREAKS) {
    const p = path.join(dir, file);
    const before = fs.readFileSync(p);
    fs.writeFileSync(p, before.toString("utf8").replace(find, () => replace));
    const r = runTests(dir);
    fs.writeFileSync(p, before);
    const result = r.fail > 0 ? "killed" : r.pass + r.fail === 0 ? "invalid" : "survived";
    tally[result]++;
    lines.push(`${id} ${result}: status ${r.status}, pass ${r.pass}, fail ${r.fail}; first failing: ${r.first}`);
  }
  const changed = [...pristine].filter(([p, b]) => !fs.existsSync(p) || sha(fs.readFileSync(p)) !== sha(b)).map(([p]) => p);
  lines.push(`after the round, files differing from HEAD: ${changed.length ? changed.join(", ") : "none"}`);
  lines.push(`killed ${tally.killed}, survived ${tally.survived}, invalid ${tally.invalid} of ${BREAKS.length}`);
  fs.writeFileSync(outFile, `${lines.join("\n")}\n`);
  console.log(lines.at(-1));
  return tally.survived === 0 && tally.invalid === 0 && changed.length === 0 ? 0 : 2;
}

if (process.argv[1] !== undefined && path.resolve(process.argv[1]).toLowerCase() === fileURLToPath(import.meta.url).toLowerCase()) {
  process.exitCode = main(process.argv[2], process.argv[3]);
}
