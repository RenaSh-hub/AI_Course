# Suite reliability eval

**Window:** last **10** completed `playwright.yml` runs on `RenaSh-hub/AI_Course` (sampled 2026-07-08 → 2026-07-26; cancelled runs excluded).  
**Note:** Cursor has **no built-in telemetry** for these metrics. Numbers below come from CI logs, PR history, and session review — regenerate by re-measuring; do not invent.

| Metric | Value | How measured | What it tells us |
|--------|-------|--------------|------------------|
| Flake rate | **9 / 1 086 ≈ 0.8%** (9 flaky results across 9 runs with Playwright summaries) | Playwright summary lines in CI logs (`N flaky`); flaky = passed only on retry. Totals: 1 034 passed + 43 failed + 9 flaky. Run `29467956732` had no tests found (excluded from denom). | Retries still mask a small instability; hard fails remain product/assert gaps (duplicate-name), not flake. |
| Heal success rate | **2 / 2** clean; **masked-regression = 0** | Heal PRs [#9](https://github.com/RenaSh-hub/AI_Course/pull/9), [#10](https://github.com/RenaSh-hub/AI_Course/pull/10): POM-only diffs, no `expect` changes in specs; triage classified drift. No new heals in this backlog run. | Self-heal path stays clean; backlog automation correctly skips heal-on-red. |
| Generation-gate pass rate | **2 / 3 (~67%)** on first PR check in window | Generated PRs with checks in this window: [#11](https://github.com/RenaSh-hub/AI_Course/pull/11) **FAILURE**; [#12](https://github.com/RenaSh-hub/AI_Course/pull/12) Smoke **SUCCESS**; [#13](https://github.com/RenaSh-hub/AI_Course/pull/13) Smoke **SUCCESS**. Gate = green first conclusion + conventions + maps-to-AC. Local `test:ci` for DS-4: 10 passed. | Recent tagged DRAFT PRs (#12/#13) clear the smoke gate; older DS-131 (#11) still red. |
| Ask-vs-guess | **Ask = 0 · Guess = 0** (this session) | Session tally for 2026-07-26 backlog run: ACs from Jira; oracles from existing POM/`test.fail`; no invented paths/messages. Tallied in PR #13 body. | Ask-first held this run; keep one-line tallies on every generation PR. |

### Flake detail (supporting)

| Run | Passed | Failed | Flaky |
|-----|--------|--------|-------|
| `29789821851` (DS-3 Smoke) | 2 | 0 | 0 |
| `29467956732` | — | — | no tests found |
| `29462776441` | 130 | 5 | 0 |
| `29460849658` | 136 | 5 | 0 |
| `29066219456` | 130 | 5 | 0 |
| `29065727582` | 129 | 5 | 1 |
| `29065597494` | 124 | 8 | 1 |
| `29065535531` | 127 | 4 | 4 |
| `29065534021` | 126 | 6 | 3 |
| `28981810541` | 130 | 5 | 0 |

Persistent hard fails after retry still cluster on duplicate-name feedback (`ds2` / `ds3`) — product gaps documented with `test.fail` on PR branches, not flake.

### Heal detail (supporting)

| PR | Scope | Assertions touched? | Clean heal? |
|----|--------|---------------------|-------------|
| #9 NewProgramModal heading | `pages/components/new-program.modal.ts` | No | Yes |
| #10 editButtonFor | `pages/programs.page.ts` | No | Yes |

## Top reliability risk

**Mainline CI remains red on duplicate-name / validation expectations** even while smoke-gated generation PRs (#12, #13) go green — generation gate improved, but full-suite push jobs still cannot gate merges.

## Next action

1. Human-approve filing bugs for create-time duplicate-name (DS-3) and double-dialog delete (DS-4 TC-008); keep `test.fail` until fixed.  
2. Prefer smoke-first CI on generation DRAFT PRs (current workflow) but do not merge until full suite is green or known defects are ticketed.  
3. Keep **Ask vs guess** tallies in PR bodies (this session: Ask 0 · Guess 0).

---

## How to re-run this eval

Apply the **`eval-report`** skill (`.cursor/skills/eval-report`), or follow its procedure. Update this file in place; keep the measurement method explicit every time.
