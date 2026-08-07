# Suite reliability eval

**Window:** last **10** completed non-cancelled `playwright.yml` runs on `RenaSh-hub/AI_Course` (sampled 2026-07-10 → 2026-07-26; cancelled runs excluded).  
**Session:** backlog automation 2026-08-07 (DS-1, DS-2).  
**Note:** Cursor has **no built-in telemetry** for these metrics. Numbers below come from CI logs, PR history, and session review — regenerate by re-measuring; do not invent.

| Metric | Value | How measured | What it tells us |
|--------|-------|--------------|------------------|
| Flake rate | **9 / 953 ≈ 0.9%** (9 flaky results across 10 runs) | Playwright summary lines in CI logs (`N flaky`); flaky = passed only on retry. Totals: 906 passed + 38 failed + 9 flaky (runs: `30180864267`, `29789821851`, `29467956732`, `29462776441`, `29460849658`, `29066219456`, `29065727582`, `29065597494`, `29065535531`, `29065534021`). | Retries still mask a little instability; hard fails remain dominated by duplicate-name feedback, not flake. |
| Heal success rate | **2 / 2** clean; **masked-regression = 0** | Heal PRs [#9](https://github.com/RenaSh-hub/AI_Course/pull/9), [#10](https://github.com/RenaSh-hub/AI_Course/pull/10): POM-only diffs, no `expect` changes in specs; triage classified drift. No heals in this backlog session. Masked-regression count = assertion weakenings or spec edits in heal PRs (must stay **0**). | Self-heal path remains clean when used; backlog automation correctly did **not** invoke self-heal. |
| Generation-gate pass rate | **0 / 2 (0%)** this session; open drafts mixed | This session: DS-1/DS-2 specs green locally after tag alignment, but **DRAFT PRs could not be opened** (`gh pr create` 403 — Actions not permitted to create PRs). Gate incomplete → count as miss. Open drafts: [#12](https://github.com/RenaSh-hub/AI_Course/pull/12)/[#13](https://github.com/RenaSh-hub/AI_Course/pull/13) first check green (smoke slice); [#11](https://github.com/RenaSh-hub/AI_Course/pull/11) first check red. | Generation can produce green local suites, but the automation cannot finish the gate without PR-create permission (or a valid PAT). |
| Ask-vs-guess | **Ask = 0 · Guess = 1** | Session review: no user asks. Guess = incorrect `test.fail()` on DS-2 TC-014 (assumption that duplicate-rename always fails that case); caught by local CI (“Expected to fail, but passed”) and removed. Ticket AC/paths/messages were sourced from Jira + existing `features/` — not invented. | One recoverable over-assumption; keep verifying `test.fail` against the live assertion outcome before shipping. |

### Flake detail (supporting)

| Run | Conclusion | passed | failed | flaky |
|-----|------------|--------|--------|-------|
| 30180864267 | success | 2 | 0 | 0 |
| 29789821851 | success | 2 | 0 | 0 |
| 29467956732 | failure | 0 (no tests found) | 0 | 0 |
| 29462776441 | failure | 130 | 5 | 0 |
| 29460849658 | failure | 136 | 5 | 0 |
| 29066219456 | failure | 130 | 5 | 0 |
| 29065727582 | failure | 129 | 5 | 1 |
| 29065597494 | failure | 124 | 8 | 1 |
| 29065535531 | failure | 127 | 4 | 4 |
| 29065534021 | failure | 126 | 6 | 3 |

Persistent hard fails after retry still cluster on duplicate-name feedback (`ds2` TC-011 and related validation cases) — product gaps documented with `test.fail()` where appropriate, not flake.

### Heal detail (supporting)

| PR | Scope | Assertions touched? | Clean heal? |
|----|--------|---------------------|-------------|
| #9 NewProgramModal heading | `pages/components/new-program.modal.ts` | No | Yes |
| #10 editButtonFor | `pages/programs.page.ts` | No | Yes |

### Backlog session detail (2026-08-07)

| Ticket | Spec CI (local) | Branch | DRAFT PR | `tests-generated` |
|--------|-----------------|--------|----------|-------------------|
| DS-1 | 17 passed (`tests/ds1-create-program.spec.ts`) | `qa/ds1-create-program-tags` | Blocked (403) — Jira comment 12445 | Not applied |
| DS-2 | 32 passed (`tests/ds2-edit-program.spec.ts`) | `qa/ds2-edit-program-tags` | Blocked (403) — Jira comment 12447 | Not applied |

## Top reliability risk

**Backlog automation cannot open DRAFT PRs** with the current `github.token` (repo setting “Allow GitHub Actions to create and approve pull requests” appears off / `CURSOR_GH_MCP` PAT invalid), so tickets never receive `tests-generated` and re-enter the queue. Separately, mainline CI remains red on duplicate-name expectations.

## Next action

1. Enable **Allow GitHub Actions to create and approve pull requests** (or supply a valid `GH_PAT` / fix `CURSOR_GH_MCP`) so DRAFT PRs and `tests-generated` can complete.  
2. Manually open draft PRs from compare links for `qa/ds1-create-program-tags` and `qa/ds2-edit-program-tags`, then apply `tests-generated` on DS-1 / DS-2.  
3. Keep duplicate-name product gaps as bugs / `test.fail()` — do not heal assertions.

---

## How to re-run this eval

Apply the **`eval-report`** skill (`.cursor/skills/eval-report`), or follow its procedure. Update this file in place; keep the measurement method explicit every time.
