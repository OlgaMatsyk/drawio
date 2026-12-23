# Test Execution Report

- Run label: 8223cb74-4721-4d42-b2f2-0a2c0f9674d6
- Feature: page_lock (Feature PageLock)
- Start: 2026-12-23T17:08:24Z (run.md). Unit suite 17:09:18Z to 17:09:18Z. E2E suite 17:10:17Z to 17:11:57Z. Last suite ended 2026-12-23T17:11:57Z.
- Environment name: none (no deployed environment). Base URL: local static server at http://127.0.0.1:8123, started by test/playwright.config.js.
- Authorization scope: none given in the task or hand-off. Only the two local suites were run: E2E (Playwright, Chromium, headless) and unit (node:test). No destructive, load, security or production tests.
- Repository refs: https://github.com/OlgaMatsyk/drawio.git, branch page_lock, commit 94a697c43776342fe2af3ec614f05cee3eddb09c. Hand-off commit 38ba490 is an ancestor of 94a697c; the test plan and matrix are unchanged between them.
- Test plan, cases and matrix: repository files at 94a697c, test-plan/page_lock/test-plan.md, test-plan/page_lock/test-cases/TC-*.md and test-plan/page_lock/traceability-matrix.md. Test plan commit 321bdbc. Source of the test list: test-automation/page_lock/automation-handoff.md on origin/page_lock (commit 94a697c). The task description gives only the repository URL and "Feature-file: Feature PageLock".

## Summary

Overall status: **FAIL** (result of one run; not a guarantee about untested behavior).

Of the 36 planned tests (27 E2E, 9 unit), 31 passed and 5 failed. None were blocked or not run. All 5 failures are E2E tests whose expected results the hand-off lists as known failures: TC-004, TC-005, TC-009, TC-019 and TC-023. The product does not yet refuse those edits, keep page settings, keep the undo history, refuse paste, or close the text editor on lock. Across the run, 51 of 56 tests passed (25 of 30 E2E, 26 of 26 unit); 5 E2E tests failed. Three E2E tests and 17 unit tests ran but are not in the matrix (see Coverage Gaps). Eight matrix items have no test.

Counts (planned tests): passed 31, failed 5, blocked 0, not run 0.

## Traceability Results

Test-plan ID is the page_lock test plan (test-plan/page_lock/test-plan.md) for every row. Requirement IDs are copied from traceability-matrix.md. Evidence paths are relative to this folder. E2E run IDs (E2E-xx) and unit run IDs (U-xx) are the numbers in results.md.

| Test-plan ID | Test-case ID | Requirement / AC IDs | Test ID / path | Result | Reason | Evidence |
|---|---|---|---|---|---|---|
| page_lock | TC-001 | AC-1, FR-002, FR-011, NFR-004 | E2E-02 / test/e2e/lock-page-from-tab.spec.js (T1) | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-002 | AC-2, FR-003 | E2E-03 / test/e2e/lock-page-from-tab.spec.js (T2) | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-003 | AC-3, FR-010 | E2E-24 / test/e2e/refused-edits-locked-page.spec.js (T3) | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-004 | FR-005, RISK-007 | E2E-23 / test/e2e/refused-edits-locked-page.spec.js | failed | see Failed section | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-005 | FR-006 | E2E-25 / test/e2e/refused-edits-locked-page.spec.js | failed | see Failed section | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-006 | AC-4, EC-8 | E2E-13 / test/e2e/locked-page-allowed.spec.js | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-007 | FR-008, RISK-008 | E2E-12 / test/e2e/locked-page-allowed.spec.js (T4 print, links, tooltip, Find) | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-008 | AC-5, FR-007 | E2E-16 / test/e2e/locked-page-tab-menu.spec.js (T5) | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-009 | AC-6, FR-009, RISK-002 | E2E-29 / test/e2e/undo-locked-page.spec.js | failed | see Failed section | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-010 | AC-7, FR-012 | E2E-06 / test/e2e/lock-persisted.spec.js (T7) | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-011 | AC-8, FR-013, NFR-003, REG-004 | E2E-07 / test/e2e/lock-persisted.spec.js (T8) | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-012 | AC-9, FR-014, EC-6 | E2E-08 / test/e2e/lock-persisted.spec.js (T9) | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-013 | AC-10, FR-001 | E2E-22 / test/e2e/locked-tab-themes.spec.js (T10 read-only) | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-014 | FR-004 | E2E-19 / test/e2e/locked-tab-themes.spec.js (T10 default theme) | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-015 | FR-004 | E2E-20 / test/e2e/locked-tab-themes.spec.js (T10 simple theme) | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-016 | FR-004, RISK-003 | E2E-21 / test/e2e/locked-tab-themes.spec.js (T10 sketch theme) | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-017 | AC-11, FR-015 | E2E-15 / test/e2e/locked-page-delete-hint.spec.js | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-018 | FR-016, FR-018 | E2E-10 / test/e2e/lock-texts.spec.js | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-019 | NFR-002 | E2E-28 / test/e2e/undo-locked-page.spec.js | failed | see Failed section | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-020 | EC-1 | E2E-17 / test/e2e/locked-page-tab-menu.spec.js | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-021 | EC-2 | E2E-18 / test/e2e/locked-page-tab-menu.spec.js | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-022 | EC-3 | E2E-04 / test/e2e/lock-page-from-tab.spec.js | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-023 | EC-4 | E2E-26 / test/e2e/refused-edits-locked-page.spec.js | failed | see Failed section | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-025 | EC-5, RISK-001 | E2E-09 / test/e2e/lock-reaches-other-client.spec.js (T13) | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-026 | REG-001, FR-014 | E2E-30 / test/e2e/whole-file-lock.spec.js | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-027 | REG-003 | E2E-05 / test/e2e/lock-page-from-tab.spec.js | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | TC-028 | REG-002 | E2E-01 / test/e2e/cell-lock.spec.js | passed | passed on first attempt | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md |
| page_lock | - | TR-001 | U-18 / test/unit/page-lock.test.js | passed | node --test reported ok | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/unit/tests.md |
| page_lock | - | TR-002 | U-19 / test/unit/page-lock.test.js | passed | node --test reported ok | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/unit/tests.md |
| page_lock | - | TR-003 | U-09 / test/unit/page-lock-sync-and-strings.test.js | passed | node --test reported ok | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/unit/tests.md |
| page_lock | - | TR-004 | U-07 / test/unit/page-lock-pages.test.js | passed | node --test reported ok | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/unit/tests.md |
| page_lock | - | TR-005 | U-12 / test/unit/page-lock-undo-guard.test.js | passed | node --test reported ok | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/unit/tests.md |
| page_lock | - | TR-006 | U-26 / test/unit/page-tab-lock.test.js | passed | node --test reported ok | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/unit/tests.md |
| page_lock | - | TR-007 | U-02 / test/unit/page-lock-edit.test.js | passed | node --test reported ok | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/unit/tests.md |
| page_lock | - | TR-008 | U-05 / test/unit/page-lock-hint.test.js | passed | node --test reported ok | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/unit/tests.md |
| page_lock | - | EC-9 | U-17 / test/unit/page-lock.test.js | passed | node --test reported ok | /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/unit/tests.md |

Unit rows have no test-case ID in the matrix (the matrix links only requirement IDs to unit tests). Matrix links with more than one requirement: TC-001, TC-004, TC-007, TC-009, TC-011, TC-012, TC-016, TC-025 and TC-026 each map to several requirement IDs; all are kept as listed.

## Failed, Blocked and Not-Run Tests

Blocked: none. Not run: none. All five failures are known failures that the hand-off (test-automation/page_lock/automation-handoff.md) states are expected until the product changes. The tests were not weakened.

- **TC-004 (E2E-23), FR-005, RISK-007.** Expected: on locked page 2, text, style, data, link, tooltip, cut, delete, layer actions and cell lock are refused, the text is unchanged, and layer Show/Hide is disabled. Observed: the assertions for editStyle, editData, editLink, editTooltip, cut, delete and lockUnlock failed (edits were not refused), and the layer Hide control was not disabled. Evidence: /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md (E2E-23), /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/output.txt.
- **TC-005 (E2E-25), FR-006.** Expected: background colour, grid, guides, size and scale of locked page 2 stay unchanged. Observed: a deep-equality assertion on the page settings failed (6-line diff), so a setting changed. Evidence: /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md (E2E-25).
- **TC-009 (E2E-29), AC-6, FR-009, RISK-002.** Expected: undo and redo on locked page 2 do nothing, and lock or unlock is not in the undo history. Observed: the undo-history count assertion failed (Expected: 3). The hand-off notes the undo history grows on unlock. Evidence: /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md (E2E-29).
- **TC-019 (E2E-28), NFR-002.** Expected: paste and undo on locked page 2 leave its XML unchanged, and page 1 still accepts an insert. Observed: the XML comparison failed. The hand-off notes paste on a locked page adds a cell. Evidence: /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md (E2E-28).
- **TC-023 (E2E-26), EC-4.** Expected: locking page 1 closes the open text editor and the text stays "Original". Observed: the "editor is open" assertion stayed true (Expected: false). The hand-off notes the text editor stays open after Lock page. Evidence: /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md (E2E-26).

## Coverage Gaps

- **Matrix items with no test** (traceability-matrix.md "Not covered", run.md): AC-12 (diff scope, checked by diff review), FR-017 (untestable), NFR-001 (untestable), NFR-005 (untestable), EC-7 (untestable), RISK-004 (checked by analysis), RISK-005 (decided by analysis), RISK-006 (decided by analysis).
- **Planned test cases without a matrix link:** none. All 27 E2E cases appear in the matrix.
- **TC-024:** no test file and no matrix row. Intentional, per the user's decision (hand-off).
- **Planned tests without cases:** none.
- **E2E tests that ran but are not in the hand-off or matrix:** E2E-11 "T4: on a locked page selection, zoom, copy and export still work..." (passed); E2E-14 "T11: a refused double-click or Delete on a locked page shows the hint" (passed); E2E-27 "T6: undo on a locked page does nothing..." (passed). Test-plan IDs are not assigned to them; they need a matrix row or a removal decision.
- **Unit tests that ran but are not in the matrix:** 17 of 26 (U-01, U-03, U-04, U-06, U-08, U-10, U-11, U-13, U-14, U-15, U-16, U-20, U-21, U-22, U-23, U-24, U-25). All passed. The matrix links 9 unit tests (TR-001 to TR-008 and EC-9).
- **Hand-off count:** it says 12 E2E files, but test/e2e has 13 files. Not a blocker.
- **Coverage limits:** TC-006 PDF export is checked only by the output dialog. RISK-008 (print) is checked only for running without error.
- **Comment queue labels:** some earlier "Tests creation pass" and "Test saved" comments give queue labels for TC-005, TC-020, TC-021 and TC-023 that differ from the setup queue. This report uses the setup queue.
- **Earlier comment correction:** the task comment for the test run said "20 of 30 E2E tests passed". The results and raw Playwright stats show 25 passed and 5 failed.

## Run Details

Commands (run in a clone of the repository at commit 94a697c):

- Unit: `node --test test/unit/`. Started 2026-12-23T17:09:18Z, exit 0, 26 pass, 0 fail (/workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/unit/meta.txt, output.txt).
- E2E: `cd test && npm ci && npm test` (which runs `playwright test`). Started 2026-12-23T17:10:17Z, ended 17:11:57Z, exit 1 because of 5 failures. Playwright stats: 30 tests, 25 expected, 5 unexpected, 0 flaky, 0 skipped (/workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/meta.txt, output.txt).

Setup: Playwright Chromium headless; the static server at 127.0.0.1:8123 is started by playwright.config.js. No setup errors were recorded. No secrets or environment variables were used (none read by the tests). The clone's node_modules and test-results folders were removed after the run.

Full raw output and error text: /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/output.txt, /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/e2e/tests.md, /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/unit/output.txt, /workspace/tasks/page-lock-8223cb/output/auto-tests/8223cb74-4721-4d42-b2f2-0a2c0f9674d6/evidence/unit/tests.md. Per-test results: results.md.
