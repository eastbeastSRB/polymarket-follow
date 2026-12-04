# FOMC-DAY-READ: final report (2026-12-04, ~13:45Z)

*Filed verbatim by the supervisor (decisions 2026-12-04), extracted from the worker's transcript with `tools/handback.cjs`. The supervisor checked: Knox and Vissing-Jorgensen's Table 4 figures (+0.49%, t 4.61; +0.16%, t 1.50) equal FABLE-HORIZON's separate reading; the per-meeting SD 0.0194 × √144 ≈ 0.233 R, SE over 118 ≈ 0.0214 R, and the expected z ≈ 2.1 at +0.045 R recomputed by hand.*

---

Nothing was measured on prices. No 2012+ price file was opened. The only data file read was the Fed calendar (dates only), for meeting counts. I wrote only to my scratch folder and to workers\FOMC-DAY-READ\progress.md. Notes and the extracted paper texts are in `C:\Users\grozd\AppData\Local\Temp\claude\2256ffbe4c0a36f2\9cbe93cb-5fba-423e-b557-5312fd58a0a7\scratchpad\FOMC-DAY-READ\` (notes.md is the digest).

## Page 1, in plain words for the owner

**The drift is disputed, not gone. After 2011 it is about a third of its published size, and it comes and goes.**

- **Original size:** +49 bps on the S&P 500 in the 24 hours before the Fed announcement, 131 meetings, 1994-09 → 2011-03, t 4.6.
- **After 2011, whole period:** +16 bps (t 1.5), 2011-04 → 2023-12. This is the Fed Board's own paper, Knox and Vissing-Jorgensen, FEDS 2026-023.
- **By stretch** (all three are 24-hour or near-24-hour windows on S&P 500 futures):

| Stretch | Result | Source |
|---|---|---|
| 2011 → 2015 | Strong only at meetings with a press conference: +44 bps, 20 meetings, t 3.4. Meetings without one: about 0 (−5 bps, 30 meetings, 2011-04 → 2018-12). | Kurov et al. |
| 2016 → 2019 | Weak: +9 bps at press-conference meetings (t 1.3, 20 meetings), no different from an ordinary day. "Disappeared after 2015" is true of this stretch. | Kurov et al. |
| 2020 → 2023 | Back: +37 bps, 30 meetings, t about 2.2. Mostly the overnight move. | One single-author working paper (Song, Sept 2026) |
| 2024 → 2026 | No study I could read isolates these years. | — |

- **Honest size for 2012–2026, halved from print:** about +8 bps a meeting on the 24-hour window. In our trade units that is about **+0.02 R a trade at 1 bp cost** and about +0.005 R at 5 bps. SCREEN-7's explore number was +0.094 R at 1 bp. Without the halving (the post-2011 print itself) it is about +0.045 R at 1 bp. Both are derived (item 2).
- **As TOM's partner on the sealed years: not as it stands.**
  - On about 118 sealed meetings it would reach z of roughly 1 (halved) to 2 (unhalved). The chance of clearing 2.58 alone is about 5% (halved) to 30% (unhalved), at 1 bp cost.
  - Published studies already cover 95 of the 118 sealed meetings (item 5), so a KEEP would partly repeat print.
  - Our daily-bar rule may not hold the part that survives. The surviving part is the overnight move; SCREEN-7's rule is "open of the announcement-day bar to its close" (item 3).
- **My recommendation:** keep FOMC-DAY "beside". If the owner wants it as a real line, test a faithful version forward only (8 meetings a year), not inside TOM's 2012–26 frozen test.

## Each source and how much of it I read

**Weak evidence is marked.** Every citation was title-checked.

| # | Source | Sample, window, size | Read |
|---|---|---|---|
| 1 | Lucca and Moench, "The Pre-FOMC Announcement Drift", J. Finance 70(1), 2015, 329–371 | S&P 500, 1994-09 → 2011-03, 131 scheduled meetings. 24 hours, 2 pm D-1 → 2 pm D (about 15 min before the 2:15 pm release): +0.488% (SE 0.11, t above 4.5), Sharpe 1.14. Close D-1 → close D: +0.33% (Sharpe 0.84). Close D-1 → 2 pm D: +0.335%. 2 pm → close on D: +0.002%. Close D-2 → 2 pm D: +0.544%. 1994-09 → 2011-03 foreign close-to-close, set by the European close before the release: DAX +0.43, FTSE +0.34, CAC +0.52, IBEX +0.48, SMI +0.29, TSX +0.21, Nikkei +0.03 (not significant). Before 1994 (meeting's last day, daily): 1980–93 +0.20% (113 meetings), 1960–79 zero. | NY Fed SR 512 (rev. Aug 2013) in full text (intro, data, 3.1–3.2, 3.6, Tables 1–6, Table 12 caption). Also the JF 2015 print: header and Table I, same numbers (S&P close-to-close +0.338, FTSE +0.347, CAC +0.517, Nikkei +0.006). Not read: sections 3.3–3.5, 3.7–3.8, 4. |
| 2 | Lucca and Moench, Liberty Street Economics, 2018-11-26, "...More Recent Evidence" | 2011-04 → 2018-06. Press-conference meetings: about +40 bps from the open of D-1 to about lunchtime D, and about +30 more by the end of the press conference. Meetings without one: nothing significant. Returns now start earlier, on the morning of D-1. | Whole post. The charts were not visible. It gives no t-statistics and no table. |
| 3 | Kurov, Wolfe and Gilbert, "The Disappearing Pre-FOMC Announcement Drift", Finance Research Letters 40, 2021, art. 101781 | E-mini futures. Table 1 (24-hour window, %): LM period +0.492 (SE 0.107, N 131); 2011-04 → 2019-12, all 70 meetings, +0.047 (SE 0.060, t 0.78). Table 2 (window: open of D-1 → 15 min before release, %): no press conference −0.051 (N 30); press conference 2011-04 → 2015-12 +0.445 (SE 0.133, N 20); press conference 2016-01 → 2019-12 +0.092 (SE 0.069, N 20). An ordinary day in 2016–19 averages +0.054. Table 3: the post-2015 fall is explained by lower VIX. | Full text. The Skidmore PDF returned 404 and SSRN 403. I used the open copy at PMC7525326. Tables were read twice and matched. Open point: Table 1's 70-meeting mean (0.047) is not the weighted mean of Table 2's groups (about 0.13). The two tables use different windows, and I could not reconcile them. |
| 4 | Knox and Vissing-Jorgensen, FEDS 2026-023 (draft dated 2025-08-25, published May 2026) | S&P 500, 2 pm → 2 pm. Table 4: 1994-09 → 2011-03 +0.49% (t 4.61, 4,322 days); 2011-04 → 2023-12 +0.16% (t 1.50, 3,323 days). Text: "about 20 bps per meeting overnight drift since March 2011". Cites Boguth et al.: April 2011 → September 2017 the drift is higher only at press-conference meetings. Cites Brusa et al.: no drift around other central banks, 1998–2016. | PDF in full text. I read sections 3.3.1, 5.1–5.5, the Table 4 note, the Figure 3 caption and the conclusions. No press-conference split and no 2015+ or 2019+ split. It does not cite Kurov. |
| 5 | Boguth, Grégoire and Martineau, "Shaping Expectations and Coordinating Attention: The Unintended Consequences of FOMC Press Conferences", JFQA 54(6), 2019, 2327–2353 | It exists as cited. Drift only before press-conference meetings (per #3, #4, #11). | **Abstract and metadata only** (Cambridge page; paywalled). The Keio PDF I opened was a different paper by the same authors, "Price Pressure and Efficiency on FOMC Announcements". |
| 6 | Song (HEC Montréal), "Pre-FOMC Uncertainty Accumulation: Evidence from 0DTE Options", 2026-09-15 | ES futures, 2016-09 → 2023-12, 59 meetings (Table III, Newey–West). 2 pm D-1 → 2 pm D: +0.21% (SE 0.10). Open D-1 → release: +0.18% (SE 0.12). Overnight (close D-1 → open D): +0.19% (SE 0.07), the only significant piece. D open → release: −0.03% (SE 0.07). Pre-COVID (28 meetings) +0.08% (SE 0.06); post-COVID (30 meetings) +0.37% (SE 0.17). Break test over 2011-04 → 2023-12: the largest shift (−0.76%) is at the March 2016 meeting, the first after Cboe listed Wednesday SPX expiries on 2016-02-23. | Abstract, intro, section 5.1.5, Table III, figure captions. Single-author working paper. The break date was searched among about 100 candidates and the mechanism is the author's reading. I saw no adjustment for the search in the parts I read. |
| 7 | Hu, Pan, Wang and Zhu, J. Financial Economics 145(3), 2022, 909–936 (NBER w25817) | S&P 500 futures, 1994-09 → 2018-05, close D-1 at 4 pm → 5 min before release: +27.1 bps. They say it is lower than 49 bps partly because the sample includes the post-2011 period "when the drift turned weaker". They also say Brusa et al. and Guo, Jia and Sun found "mixed results" on other central banks. | Intro and footnote 1 only. |
| 8 | Pan and Peng, "The Pre-FOMC Drift in Long-Term Treasury Bonds", draft 2026-06-02 | Sample 1994-09 → 2025-12, 250 scheduled meetings. For stocks, the drift is "mostly overnight". Table 8 intercept about +25 bps (t 5.0) at zero yield change. The raw mean is not printed. | Intro, data and tables 7–8 only. A bond paper, so peripheral. |
| 9 | Guo, Hung and Kontonikas, "Investor sentiment and the pre-FOMC announcement drift", Finance Research Letters (accepted 2020-01) | 1994-02 → 2015-10, 175 meetings (171 after trimming). The drift is about +20 bps only in high-sentiment or low-uncertainty months. | Full text. It is a conditional result, not a size for later years. |
| 10 | Ignatieva and Ohashi, Applied Economics 57(17), 2025, 2021–2037 | Press-conference meetings. Reports a drift, a short-lived announcement effect and a "profitable" strategy. | **Abstract only (RePEc). The sample was not visible.** |
| 11 | Brusa, Savor and Wilson, "One Central Bank to Rule Them All", Review of Finance 24(2), 2020, 263–304 | Fed, BoE, BoJ and ECB, 1998 (ECB 1999) → 2016. Global stocks earn high returns around FOMC meetings; no comparable pattern around the other banks, abroad or at home. | **Abstract only.** Backed by #4's description. |
| 12 | Ben Dor and Rosa, "The pre-FOMC announcement drift: an empirical analysis", J. Fixed Income 28(4), 2019, 60–72 | Per #3: no drift from 2011-04 → 2017-12 on a 24-hour window, no change after 2015. | **Not read.** Second-hand through Kurov's text (PMC copy). |
| 13 | Parnanen, Jyväskylä master's thesis, 2026-04-28 | S&P 500 total-return index, daily, 87 press-conference meetings 2011-04 → 2025-12. Announcement-day return +0.186% above a normal day (SE 0.127, not significant). D-2 is +1.08%, which looks implausible and may be mis-dated. | Sample and Table 6 only. **Weak.** |
| 14 | QuantSeeker (Substack), 2025-02-25; Quantpedia 2025-04-22 and 2025-06-05 | SPY close the day before the meeting to the last meeting-day close, 1993–2024: about 4% a year, Sharpe 0.5–0.6, "flat 2016–2019 and recovered since". Quantpedia: ECB, BoE, BoJ and SNB D-2 → D-1 positive on ETFs and indices. | **Practitioner posts, no t-statistics. Weak.** |
| 15 | Neuhierl and Weber (Fama-Miller WP 2017); Bandelli and Guo (SSRN 3171266) | Pre-ECB drift in US and European equities; the pre-ECB run-up fades after 2008–09. | Neuhierl–Weber abstract only. Bandelli–Guo is a search summary only (SSRN 403). |
| 16 | Ying (CUHK); Ai, Bansal and Han (2021); Arif, Da and Lin (2025) | Theory, or a day-before effect that reverses. | Opening pages only. No size for later years. |

## Item 2: status after 2015 and after 2019, and the honest size

**After 2015 (2016–2019): weak.** Kurov: +9 bps, t 1.3. Song, pre-COVID: +8 bps, SE 6. Ben Dor–Rosa: nothing from 2011 to 2017 (second-hand). Three views agree.

**After 2019 (2020–2023): back to about 3/4 of print on 30 meetings.** The estimate is +37 bps (95% range about +4 to +70), from one working paper. It is consistent with the pooled check below. The pooled paper's +0.16 total is the average of a weak 2011–19 and a strong 2020–23. Check: (70 × 0.047 + 30 × 0.37) / 100 = 0.144, against Knox's 0.16.

**2024–2026:** no isolated reading found.

**Not "gone":** that holds only for 2016–2019. **Not "alive at print":** no multi-year post-2011 window beats t 2.2 except the 2011–15 press-conference meetings.

**Planning size (per meeting, S&P-type index, my derivation):**

| Case | 24-hour window, gross | Daily-bar rule (about 0.8 of it) | R at 1 bp cost | R at 5 bps |
|---|---|---|---|---|
| Original print, reference only | 49 bps | — | — | — |
| Post-2011 print (Knox, t 1.5; 95% range −5 to +37) | 16 bps | 12.8 bps | +0.045 | +0.030 |
| Halved (project rule) | 8 bps | 6.4 bps | +0.021 | +0.005 |
| Dead | 0 | 0 | −0.004 | −0.019 |

Notes on the derivation:
- **R in percent:** 1 R is about 2.6% of price. Two independent pairs in SCREEN-7 give the same figure: 5 bps costs 0.0192 R (m +0.0786 → +0.0594 at 10 bps), and 4 bps costs 0.0154 R (+0.094 at 1 bp per FABLE-AUDIT).
- **Explore-year gross:** this puts FOMC-DAY's explore gross at about 25 bps a trade. That is consistent with the print (S&P 33, FTSE 35, CAC 52).
- **Capture ratio:** the 0.8 comes from Song's split. Overnight +0.19 plus morning −0.03 is 0.16 of the 0.21 window, and the afternoon after the release is unmeasured.
- **Halving the post-2011 print:** halving a number that is already post-publication is conservative. Halving the original 0.49 would give 0.245, higher than any post-2011 estimate, so I do not use it.

## Item 3: our rule against theirs

SCREEN-7's FOMC-DAY is a long on US500, UK100 and FRA40 from the open of the announcement-day daily bar to that bar's close. Before 1994 it uses the meeting's last day.

- **Explore bars are cash-index sessions** (FABLE-AUDIT H2). US500's open is stale in many years (79% in 1990–94, 31–36% in 1995–2004). A stale open makes the bar close D-1 → close D, which is Lucca–Moench's "close-to-close, 33 bps" window.
- **On real-open days** the rule is the cash day only: 9:30 → 16:00 ET. That excludes the overnight and the D-1 afternoon. It includes the afternoon after the release, which was about 0 before 2011.
- **UK100 and FRA40** close before the release (about 11:30 ET). That matches the paper's own European convention (FTSE +0.34, CAC +0.52).
- **Verdict:** SCREEN-7 reproduced the print in the explore years, which are the paper's own years, so it was not independent evidence. It does **not** match the window that survives after 2016.
  - Survivor: the overnight gap, +0.19% (t 2.7).
  - Not surviving: the morning, D open → release, −0.03% in Song's 2016–23 data.
- **Unknown sealed-bar format:** for the 2012+ bars, whether they are UTC-day CFD bars matters. If they are (00:00Z = 19:00/20:00 ET), the daily rule covers most of the overnight and is near-faithful. If they are cash sessions it misses the survivor. The audit's H2 already makes the format facts a precondition for TOM-H.

**A faithful rule:**
- **Daily bars:** long at the close of D-1, exit at the close of D (Lucca–Moench's "FOMC day"). Date list: the scheduled meeting's last day. The release-time column is not needed.
- **Hourly bars** (hourly index files start in 2011): enter at the 14:00 ET hour of D-1, exit at the open of the hour holding the release. That needs each meeting's release time (12:30 ET for 8 meetings in 2011–2013-01, 14:15 until 2013-01, 14:00 since 2013-03) and DST handling. The calendar file has dates only.
- **Overnight-only variant** (close D-1 → open D): only possible on real opens or hourly bars.

**Which Finotive indices:**

| Group | Indices | What the published evidence says |
|---|---|---|
| Most direct | US500 | Every study uses it. US100 and US30 share the session. US100 was +0.066 R, t 2.16 beside in SCREEN-7. |
| Published to 2016 only | GER40 (DAX +0.43), FRA40 (CAC +0.52), UK100 (FTSE +0.34), ESP35 (IBEX +0.48) | I found no paper reading them after 2016. EU50 has no published number. |
| Not supported | JPN225 (Nikkei +0.006 and +0.03, not significant; SCREEN-7 −0.031) | — |
| No evidence found | HK50, CHINA50, AUS200 | — |

All indices share the same Fed day, so three trades a meeting are one bet.

## Item 4: as TOM's partner

- **Inputs for TOM-H-PLAN-2:**
  - **Meetings:** 118 scheduled meetings, 2012-01 → 2026-10-28 (calendar file, dates only). 91 had a press conference and 27 did not, all in 2012–2018. The 2026-12-09 meeting is forward.
  - **Spread per meeting:** SD of the 3-index mean is about 0.23 R (0.0194 × √144, from the screen's printed SE and G). The standard error over 118 meetings is about 0.0215 R. That assumes the same SD in R on the sealed years, which I did not check.
  - **Expected z, one line alone** (size ÷ 0.0215):

    | Case | Cost | Expected z | Chance to clear 2.58 |
    |---|---|---|---|
    | Halved | 1 bp | about 1.0 | about 5% |
    | Post-2011 print | 1 bp | about 2.1 | about 30% |
    | Post-2011 print | 5 bps | about 1.4 | about 12% |

  - **Correlation with TOM's months:** +0.10 to +0.16 in the explore years.
  - **Overlap with TOM's days:** about a quarter of meetings 1994–2011 and a third of 2012–26 end on a day-of-month of 29 or later, or 4 or earlier. This is crude, a date proxy and not TOM's trading-day rule.
- **Is a combined plan worth its gate?** An optimally weighted second line with expected z of 1 to 2 and r about 0.13 lifts TOM's expected combined z only a little. With TOM's expected z taken as 2 for illustration: 2.0 → about 2.1 at partner z 1 and 2.4 at partner z 1.5. A plain or counted combination can lower it, because the budget counts the extra line as another idea and the threshold rises. FABLE-AUDIT's 53–64% with a half-alive partner needs a real half. My expected size is below "half-alive". **On this evidence it is not worth its gate as a pre-registered partner.** It becomes worth it only if the owner accepts the unhalved print and the format facts show overnight coverage.
- **Not yet checked:** FOMC-DAY's TOM-free split. SCREEN-7 reported it only for FOMC-WK. Ernst, Gilbert and Hrdlicka (2019), cited by Knox, warn that day-of-month can confound announcement-day returns (second-hand).

## Item 5 (M5): sealed months already covered by print

Counted by scheduled meeting, S&P 500, 24-hour-type windows:

| Period | Meetings | Covered by | Strength |
|---|---|---|---|
| 2012-01 → 2017-09 | 48 | Boguth et al. (to 2017-09); Ben Dor–Rosa (to 2017-12, second-hand) | direct |
| 2012-01 → 2018-06 | 54 | Lucca–Moench 2018 | direct |
| 2012-01 → 2018-05 | 52 | Hu et al. (to 2018-05) | direct |
| 2012-01 → 2019-12 | 64 | Kurov et al. | direct |
| 2016-09 → 2023-12 | 59 | Song | direct |
| 2012-01 → 2023-12 | 95 | Knox and Vissing-Jorgensen | direct |
| 2012-01 → 2025-12 | 111 | Pan–Peng, thesis | pooled or weak, not isolated |

- **Net:** 95 of the 118 sealed meetings have an explicit published reading. The 23 meetings of 2024-01 → 2026-10 (8 + 8 + 7) are covered only by pooled or weak sources. 2026 is the one unseen year.
- **Other indices:** UK100, FRA40 and GER40 are published only to 2016. Everything after 2016 is unseen there.

## Item 6: other central banks (ECB, BoE, BoJ)

The strong evidence is negative for the other banks. Lucca–Moench report, unreported in tables, that European, UK and Japanese indices show no drift before their own central banks' announcements. Brusa–Savor–Wilson (1998–2016, abstract only) find no comparable pattern around ECB, BoE or BoJ meetings. Hu et al. call the evidence on other banks "mixed". Positive claims exist but are weak: Neuhierl–Weber (abstract) report a pre-ECB drift; Bandelli–Guo (search summary) report a pre-ECB run-up that fades after 2008–09. Quantpedia's 2025 posts report D-2 → D-1 gains on ECB, BoE, BoJ and SNB ETFs and indices, with no tests in the text. Verdict: unproven, and untested on our indices, so it would be new lines, not a reading.

## Gaps and cautions

- **Not opened:** the Skidmore PDF (404), SSRN (403) and ResearchGate (403). T&F and Cambridge were not reachable beyond the abstract.
- **No primary reading** of FTSE, CAC or Nikkei before FOMC announcements after 2016.
- **How I read HTML pages:** WebFetch passes them through a small model. Kurov's tables were read twice with identical cells, and the PDFs were read locally with pdftotext, so those numbers are exact. Everything I derived (R in percent, the capture ratio, the z odds, the overlap proxy) is my arithmetic from printed numbers, flagged above.

## Questions, each with my recommendation

1. **Record the status as "disputed", and keep FOMC-DAY "beside"?**
   - Recommendation: yes. FLOW-IDEAS ("gone after 2015", abstract-only reading) and the decisions entry ("as the literature's fade after 2015 says") should be reworded to "weak 2016–2019, disputed since, about a third of print after 2011".
2. **Pre-register FOMC-DAY as TOM's partner in the 2012–26 frozen test?**
   - Recommendation: no. At the honest size its expected z is about 1 and published studies cover 95 of the 118 meetings.
   - If the owner wants the line, make it a forward-only paper line (8 meetings a year) with a faithful rule, judged from 2027, and keep it out of TOM's z.
3. **Spend hours on an explore-only check before any plan?** The check would compare close D-1 → close D with SCREEN-7's open → close, and split by TOM days.
   - Recommendation: only if the owner picks the forward line in Q2. It adds to "lines tried", so the count must be recorded.
4. **Make the sealed index bars' format facts a precondition for any FOMC line** (UTC-day CFD or cash session)?
   - Recommendation: yes. It is already TOM-H-PLAN-2's step 1, and it decides whether the overnight is in the bar.
5. **FABLE-HORIZON asked for the open full text of Kurov et al.** The open copy is PMC7525326. No further papers are needed to settle the status. A fourth look at 2024–26 would come only from new forward data.
6. **Add the sources' scope to the plan page's M5 line?** Recommendation: yes. 95 of 118 sealed meetings carry a direct print reading, and UK100, FRA40 and GER40 are published to 2016 only.
