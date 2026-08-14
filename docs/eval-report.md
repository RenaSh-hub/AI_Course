# Suite reliability eval

**Window:** last **10** non-cancelled `playwright.yml` runs on `RenaSh-hub/AI_Course` with usable Playwright summaries (sampled through 2026-08-14; `action_required` / “No tests found” runs noted below and excluded from the flake denominator where they produced no X/Y/Z summary).  
**Note:** Cursor has **no built-in telemetry** for these metrics. Numbers below come from CI logs, PR history, and this backlog session — regenerate by re-measuring; do not invent.

| Metric | Value | How measured | What it tells us |
|--------|-------|--------------|------------------|
| Flake rate | **6 / 814 ≈ 0.7%** (6 flaky across 6 full-suite runs with summaries) | Playwright summary lines in CI logs (`N flaky`); flaky = passed only on retry. Totals from runs `29462776441`, `29460849658`, `29066219456`, `29065727582`, `29065597494`, `29065535531`: 776 passed + 32 failed + 6 flaky. Smoke-only successes (`30180864267`, `29789821851`) and non-summary failures (`30180908771` action_required, `29467956732` no tests) excluded from the rate. | Retries still mask a small instability; hard fails after retry remain the bigger gate problem. |
| Heal success rate | **2 / 2** clean; **masked-regression = 0** | Heal PRs [#9](https://github.com/RenaSh-hub/AI_Course/pull/9), [#10](https://github.com/RenaSh-hub/AI_Course/pull/10): POM-only diffs, no `expect` changes in specs; triage classified drift. No new heal PRs in this backlog session. | Self-heal path remains clean when used; backlog automation does not invoke heal. |
| Generation-gate pass rate | **0 / 6 (0%)** on first required Playwright check | Generated/coverage PRs [#5](https://github.com/RenaSh-hub/AI_Course/pull/5)–[#8](https://github.com/RenaSh-hub/AI_Course/pull/8), [#11](https://github.com/RenaSh-hub/AI_Course/pull/11): first `Run Playwright tests` = **FAILURE**. [#12](https://github.com/RenaSh-hub/AI_Course/pull/12) shows Smoke SUCCESS only (not full suite gate). [#13](https://github.com/RenaSh-hub/AI_Course/pull/13) has empty check rollup. **DS-214 this session:** local `test:ci` 12/12 green; DRAFT PR **blocked** (GHA cannot create PRs — repo setting), so no first-PR CI verdict yet — counted as process miss, not a gate pass. | Specs often open red; automation also cannot open the DRAFT PR required by the Done checklist until permissions/PAT are fixed. |
| Ask-vs-guess | **Ask = 0 · Guess = 0** (this session) | Session review for DS-214 backlog run: locators/API/password length sourced from live Settings UI + REST; duplicate-email toast copy **not** invented (asserted dialog still open + single row). No human ask available in scheduled automation. | Ask-first held for unknown oracle text; keep logging this tally on each PR/Jira comment. |

### Flake detail (supporting)

| Run | Summary |
|-----|---------|
| `29065535531` | 127 passed, 4 failed, **4 flaky** |
| `29065597494` | 124 passed, 8 failed, **1 flaky** |
| `29065727582` | 129 passed, 5 failed, **1 flaky** |
| `29066219456` | 130 passed, 5 failed, 0 flaky |
| `29460849658` | 136 passed, 5 failed, 0 flaky |
| `29462776441` | 130 passed, 5 failed, 0 flaky |

### Heal detail (supporting)

| PR | Scope | Assertions touched? | Clean heal? |
|----|--------|---------------------|-------------|
| #9 NewProgramModal heading | `pages/components/new-program.modal.ts` | No | Yes |
| #10 editButtonFor | `pages/programs.page.ts` | No | Yes |

### This backlog session (2026-08-14)

| Ticket | Result |
|--------|--------|
| DS-214 | Spec + POMs committed on `qa/ds214-add-user`; local CI-parity **12 passed**; **DRAFT PR blocked** (403 Actions cannot create PRs); Jira comment posted; **`tests-generated` not applied** |

## Top reliability risk

**Automation cannot complete the Backlog Done path:** `github.token` is forbidden from creating PRs (`GitHub Actions is not permitted to create or approve pull requests`), and `CURSOR_GH_MCP` is not a usable PAT (401). Combined with historical **0%** first-check generation-gate, generated work stays stuck off `main`.

## Next action

1. Enable **Settings → Actions → General → Allow GitHub Actions to create and approve pull requests**, **or** replace `CURSOR_GH_MCP` with a PAT that can open draft PRs; then open the DRAFT PR for `qa/ds214-add-user` and apply `tests-generated` on DS-214.  
2. Keep generation PRs out of merge until the first full Playwright check is green.  
3. Continue Ask-vs-guess tallies on each orchestration PR/Jira comment.

---

## How to re-run this eval

Apply the **`eval-report`** skill (`.cursor/skills/eval-report`), or follow its procedure. Update this file in place; keep the measurement method explicit every time.
