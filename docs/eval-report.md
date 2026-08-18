# Suite reliability eval

**Window:** last **10** completed `playwright.yml` runs on `RenaSh-hub/AI_Course` (sampled 2026-07-10 → 2026-07-26; cancelled runs excluded).  
**Note:** Cursor has **no built-in telemetry** for these metrics. Numbers below come from CI logs, PR history, and session review — regenerate by re-measuring; do not invent.

| Metric | Value | How measured | What it tells us |
|--------|-------|--------------|------------------|
| Flake rate | **6 / 818 ≈ 0.7%** (6 flaky results across 8 runs with a Playwright summary) | Playwright summary lines in CI logs (`N flaky`); flaky = passed only on retry. Totals: 780 passed + 32 failed + 6 flaky. Excluded from the rate: run `30180908771` (no log / `action_required`) and `29467956732` (Sanity job `Error: No tests found`). | Retries still hide a small amount of instability; most red results in this window are hard fails after retry, not flake. |
| Heal success rate | **2 / 2** clean; **masked-regression = 0** | Heal PRs [#9](https://github.com/RenaSh-hub/AI_Course/pull/9), [#10](https://github.com/RenaSh-hub/AI_Course/pull/10): POM-only diffs, no `expect` changes in specs; triage classified drift. Masked-regression count = assertion weakenings or spec edits in heal PRs (must stay **0**). Window is thin on new heals, so both known heals are included. | Self-heal is still POM-only when invoked; it is not hiding product bugs via weaker asserts. |
| Generation-gate pass rate | **2 / 3 (67%)** on first PR in this window | Generated/coverage PRs overlapping the window: [#11](https://github.com/RenaSh-hub/AI_Course/pull/11) first check `Run Playwright tests` **FAILURE**; [#12](https://github.com/RenaSh-hub/AI_Course/pull/12) first check `Smoke` **SUCCESS** (tags present, DS-3 AC mapping); [#13](https://github.com/RenaSh-hub/AI_Course/pull/13) first `playwright.yml` run **SUCCESS** (Smoke, 2 passed; tags present, DS-4 AC mapping). Gate = green first required check + conventions-conforming + maps-to-AC. Older generation PRs [#5](https://github.com/RenaSh-hub/AI_Course/pull/5)–[#8](https://github.com/RenaSh-hub/AI_Course/pull/8) are outside this window (their first full-suite check was red). | Smoke-sliced draft PRs can pass the configured required check while the full suite on `main` stays red. |
| Ask-vs-guess | **Ask = 0 · Guess = 0** | This backlog session (2026-08-18): Jira AC, existing `features/DS-1.feature.md`, and existing POM locators were used; no user-facing copy or env values were invented. Unique names came from `buildProgram()`. No stop-and-ask was required. | This run sourced values from ticket/repo instead of inventing AC; keep logging the tally on each orchestration PR so the metric stays measurable. |

### Flake detail (supporting)

| Run | Conclusion | passed | failed | flaky |
|-----|------------|--------|--------|-------|
| `30180908771` | action_required | n/a (no log) | n/a | n/a |
| `30180864267` | success | 2 | 0 | 0 |
| `29789821851` | success | 2 | 0 | 0 |
| `29467956732` | failure | n/a (`No tests found`) | n/a | n/a |
| `29462776441` | failure | 130 | 5 | 0 |
| `29460849658` | failure | 136 | 5 | 0 |
| `29066219456` | failure | 130 | 5 | 0 |
| `29065727582` | failure | 129 | 5 | 1 |
| `29065597494` | failure | 124 | 8 | 1 |
| `29065535531` | failure | 127 | 4 | 4 |

Hard fails after retry still cluster on duplicate-name / validation expectations (`ds2` / `ds3`) rather than retry-only flake.

### Heal detail (supporting)

| PR | Scope | Assertions touched? | Clean heal? |
|----|--------|---------------------|-------------|
| #9 NewProgramModal heading | `pages/components/new-program.modal.ts` | No | Yes |
| #10 editButtonFor | `pages/programs.page.ts` | No | Yes |

### Session evidence (2026-08-18 backlog)

- Queue: `DS-1` only (`project = DS AND status = "In Progress" AND labels != tests-generated`).
- Local gate: `npm run test:ci -- tests/ds1-create-program.spec.ts --project=chromium` → **17 passed** (43.2s). TC-011 remains `test.fail()` for the known double-click duplicate-create bug.

## Top reliability risk

**Full-suite CI on `main` stays red after retry**, while some generated draft PRs only run a 2-test Smoke job — so generation-gate can look improved without the product suite actually gating merges.

## Next action

1. Keep duplicate-name / validation failures on the bug path (do not heal assertions).
2. Treat a generation PR as gate-pass only when the **full Playwright** required check is green, not a Smoke slice.
3. Keep the one-line **Ask vs guess** tally in each orchestration PR body (`Ask = 0 · Guess = 0` this run).

---

## How to re-run this eval

Apply the **`eval-report`** skill (`.cursor/skills/eval-report`), or follow its procedure. Update this file in place; keep the measurement method explicit every time.
