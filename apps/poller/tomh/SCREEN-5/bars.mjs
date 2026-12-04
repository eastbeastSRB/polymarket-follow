// SCREEN-5's bars: an instrument's rows (read.mjs) to trading bars, by decisions 2026-12-03 and the cleaning rule.
// Plain and separate from the walk (SCREEN-6 reuses it). Uses each bar and the bars before it only, never a later bar.
export const weekday = (d) => (d + 4) % 7; // 0 Sunday … 6 Saturday (day 0, 1970-01-01, was a Thursday)
const isFlat = (R, k) => R.o[k] === R.h[k] && R.h[k] === R.l[k] && R.l[k] === R.c[k];

/** Flat rows (O = H = L = C) are not trading days and are dropped. A Sunday row is re-dated to the following Monday:
 *  merged with Monday's row (O from Sunday, H and L of both, C from Monday), or Monday's bar alone when Monday is
 *  flat. A Sunday row with no Monday row after it in the data is dropped (counted). Saturday rows stay as bars. */
export function foldRows(R) {
  const B = { day: [], o: [], h: [], l: [], c: [] };
  const n = { flat: 0, sunday: 0, sundayAlone: 0, sundayAtEnd: 0, saturday: 0 };
  let stub = null;
  for (let k = 0; k < R.day.length; k++) {
    if (stub !== null && R.day[k] !== stub.day + 1) throw new Error("rows not consecutive after a Sunday");
    const flat = isFlat(R, k);
    if (flat) n.flat++;
    if (weekday(R.day[k]) === 0) {
      if (!flat) { stub = { day: R.day[k], o: R.o[k], h: R.h[k], l: R.l[k], c: R.c[k] }; n.sunday++; }
      continue;
    }
    let bar = flat ? null : { day: R.day[k], o: R.o[k], h: R.h[k], l: R.l[k], c: R.c[k] };
    if (stub !== null) {
      if (bar === null) { bar = { ...stub, day: R.day[k] }; n.sundayAlone++; }
      else bar = { day: R.day[k], o: stub.o, h: Math.max(stub.h, bar.h), l: Math.min(stub.l, bar.l), c: bar.c };
      stub = null;
    }
    if (bar === null) continue;
    if (weekday(bar.day) === 6) n.saturday++;
    for (const key of Object.keys(B)) B[key].push(bar[key]);
  }
  if (stub !== null) n.sundayAtEnd++;
  return { B, n };
}

/** The cleaning rule (constants T and K as fixed in decisions). Bars in order; P = the last kept close; A = the mean of
 *  the last 20 kept bars' true ranges (each with its kept previous close), defined from the 21st kept bar on.
 *  - Drop 'out': O or C lies outside [L, H] by more than T·A.
 *  - Drop 'far': the farthest of O, H, L, C lies more than K·A from P.
 *  - Otherwise keep the bar with H = max(H, O, C) and L = min(L, O, C) ('widened' when that changes H or L).
 *  Before A exists (the first 20 kept bars) a bar is only widened. Each bar is measured from the last KEPT bar, so the
 *  bar after a dropped spike is judged against the bar before it. */
export function cleanBars(B, T, K) {
  const C = { day: [], o: [], h: [], l: [], c: [] };
  const tr = [];
  const n = { widened: 0, out: 0, far: 0 };
  const drops = [];
  for (let j = 0; j < B.day.length; j++) {
    const [o, h, l, c] = [B.o[j], B.h[j], B.l[j], B.c[j]];
    const m = C.day.length;
    if (m >= 21) {
      let s = 0;
      for (let q = m - 20; q < m; q++) s += tr[q];
      const A = s / 20;
      const P = C.c[m - 1];
      const out = Math.max(0, Math.max(o, c) - h, l - Math.min(o, c));
      const far = Math.max(Math.abs(o - P), Math.abs(h - P), Math.abs(l - P), Math.abs(c - P));
      if (out > T * A) { n.out++; drops.push({ day: B.day[j], why: "out", size: out / A }); continue; }
      if (far > K * A) { n.far++; drops.push({ day: B.day[j], why: "far", size: far / A }); continue; }
    }
    const H = Math.max(h, o, c), L = Math.min(l, o, c);
    if (H !== h || L !== l) n.widened++;
    tr.push(m === 0 ? H - L : Math.max(H, C.c[m - 1]) - Math.min(L, C.c[m - 1]));
    C.day.push(B.day[j]); C.o.push(o); C.h.push(H); C.l.push(L); C.c.push(c);
  }
  return { bars: C, n, drops };
}
