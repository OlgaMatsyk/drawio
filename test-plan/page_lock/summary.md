# Summary: page_lock auto-test run 8223cb74-4721-4d42-b2f2-0a2c0f9674d6

Status: FAIL (result of one run; not a guarantee about untested behavior)

Counts (36 planned tests: 27 E2E, 9 unit): passed 31, failed 5, blocked 0, not run 0.
All runs: 51 of 56 passed (25 of 30 E2E, 26 of 26 unit).

Most important failures and gaps:
1. TC-004, TC-005, TC-009, TC-019, TC-023 failed (E2E-23, -25, -29, -28, -26). The product does not refuse some locked-page edits, keep page settings, keep undo history, refuse paste, or close the text editor on lock. The hand-off lists these as known failures.
2. Eight matrix items have no test: AC-12, FR-017, NFR-001, NFR-005, EC-7, RISK-004, RISK-005, RISK-006. TC-024 has no file or matrix row (intentional).
3. Three E2E tests (E2E-11, E2E-14, E2E-27) and 17 unit tests ran but are not in the matrix.

Inputs: test-automation/page_lock/automation-handoff.md on origin/page_lock (commit 94a697c), with the test plan, cases and matrix from the same commit. The task description gives only the repository URL and the feature name.

Full report: test-execution-report.md in this folder.
