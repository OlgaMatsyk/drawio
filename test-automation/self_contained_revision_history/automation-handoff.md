# Automation handoff: self_contained_revision_history

Status: ready for Tests Validation. All 22 test cases have a built automated test; 2 of them reuse existing baseline tests and 1 known-failing set is listed below.

Story: self_contained_revision_history
For: Feature Self-Contained Revision History (feature file `self_contained_revision_history`)
Story branch: self_contained_revision_history (origin head d04e4e9)
Docs repository: https://github.com/OlgaMatsyk/drawio (repository `drawio`, target `dev`, origin dev head c72c9a9)
Test plan commit: 51ce84b5 (test-plan/self_contained_revision_history/test-plan.md)
Matrix commit: d04e4e9 ("traceability pass 1")
Tests creation pass: last test commit 0c1f518 ("automated test 22/22"); 22 test-case commits, abd38b6 to 0c1f518.
Review state: no test-automation review file exists on origin. Per-test-case validation is in the test-case pass comments: 0 blocking findings on the latest pass for each case, except TC-014 (decision A: keep reuse, accepted by a person), TC-015 (Q1 A, Q2 A: PNG and Publish not automated; request check added), TC-018 (Q1: descriptor conflict version used).

## Summary

- 22 test cases (TC-001 to TC-023, TC-008 does not exist) map to 22 E2E/UI tests: 21 at level E2E, 1 at level UI (TC-004). All use Playwright Test (browser), repository drawio.
- 42 traceability matrix rows: 38 rows with a test case id and an automated test, 4 unit-test rows (node:test, tests/unit/revisions.test.js) with no test case id.
- Every matrix test reference (drawio:path::title) was checked against origin/self_contained_revision_history: all resolve.
- Not run in this step. Commands are in the Test references section; the last recorded results are in the test-case pass comments.

## Test plans

- test-plan/self_contained_revision_history/test-plan.md (commit 51ce84b5). Automation scope: E2E 19 new plus 2 reused, UI 1 new (TC-004). Test environment: Node 20; Chromium via `npx --prefix tests playwright install chromium`; app served from src/main/webapp with `?dev=1` by tests/integration/serve.js; browser storage and File System Access stub; no Java. Not runnable now: none. Covered elsewhere: none.

## Test cases

Priority is in the table below (TC-019 is P3, the rest P1 or P2). Every test case file says `Runnable now: yes`.

| TC | Priority | Level | Covers |
|---|---|---|---|
| TC-001 | P1 | E2E | AC-001, FR-001, FR-003, FR-004, FR-006, TR-001 |
| TC-002 | P1 | E2E | AC-002 |
| TC-003 | P1 | E2E | AC-003, FR-013, FR-014 |
| TC-004 | P1 | UI | AC-004, FR-015 |
| TC-005 | P1 | E2E | AC-005, FR-016, NFR-003, RISK-002 |
| TC-006 | P1 | E2E | AC-006, FR-002 |
| TC-007 | P1 | E2E | AC-007, FR-018, FR-019, FR-020 |
| TC-009 | P2 | E2E | AC-009, FR-012 |
| TC-010 | P1 | E2E | AC-010, FR-021, FR-022 |
| TC-011 | P2 | E2E | AC-011, FR-023, FR-024 |
| TC-012 | P2 | E2E | AC-012, FR-008 |
| TC-013 | P2 | E2E | AC-013, FR-002, FR-005, FR-009, FR-025 |
| TC-014 | P1 | E2E | AC-014, FR-010 |
| TC-015 | P1 | E2E | AC-015, FR-027, FR-030 |
| TC-016 | P2 | E2E | AC-016, FR-011 |
| TC-017 | P1 | E2E | AC-017, FR-017 |
| TC-018 | P2 | E2E | FR-007, RISK-001 |
| TC-019 | P3 | E2E | REG-001 |
| TC-020 | P2 | E2E | FR-028 |
| TC-021 | P2 | E2E | EC-3 |
| TC-022 | P2 | E2E | NFR-001 |
| TC-023 | P2 | E2E | NFR-002 |

## Traceability matrix

test-plan/self_contained_revision_history/traceability-matrix.md (commit d04e4e9). 42 rows: 38 with a test case id and an automated test (Tool Playwright Test (browser), Repository drawio), 4 unit rows (node:test, Repository drawio). Not covered (no test, listed in the matrix): RISK-003, RISK-004, RISK-005, SC-001 to SC-004, EC-1, EC-2, REG-002 (manual), AC-008 and FR-029 (manual).

## E2E tests

| Test file | Tests |
|---|---|
| tests/integration/device-save.spec.js | 5 (TC-001, TC-006, TC-012, TC-021) |
| tests/integration/storage-save.spec.js | 2 (TC-002) |
| tests/integration/revision-list.spec.js | 5 (TC-003, TC-004, TC-009) |
| tests/integration/restore.spec.js | 4 (TC-005, TC-017) |
| tests/integration/remove-history.spec.js | 2 (TC-007) |
| tests/integration/revision-count.spec.js | 6 (TC-010, TC-011, TC-019, TC-023) |
| tests/integration/export-no-history.spec.js | 2 (TC-015) |
| tests/integration/load-stored.spec.js | 4 (TC-016, TC-020) |
| tests/integration/save-failures.spec.js | 3 (TC-013, TC-014, TC-018) |
| tests/integration/save-timing.spec.js | 1 (TC-022) |
| tests/integration/restore-dialog.spec.js | 1 (not mapped to a TC in the matrix) |

Counts are test titles in each file on origin. Some files hold tests not mapped to a TC.

## Test case map

| TC | Automated test (file :: title) |
|---|---|
| TC-001 | device-save.spec.js :: a device file saved twice keeps the replaced versions as two revision elements after the pages |
| TC-002 | storage-save.spec.js :: a browser-storage file saved twice keeps two snapshots of the replaced versions in its stored entry |
| TC-003 | revision-list.spec.js :: a device file saved twice lists the current content first and then the snapshots newest first |
| TC-004 | revision-list.spec.js :: selecting a version in the Revision History dialog previews it without changing the file |
| TC-005 | restore.spec.js :: a restore of a device file with a pending autosave loads the version without writing the file |
| TC-006 | device-save.spec.js :: twelve saves keep ten snapshots and drop the two oldest |
| TC-007 | remove-history.spec.js :: removing the revision history from the File menu asks first and the next save writes no history |
| TC-009 | revision-list.spec.js :: a file without snapshots opens unchanged and its dialog lists no rows |
| TC-010 | revision-count.spec.js :: the status bar link and the dialog title show the number of kept snapshots after each change |
| TC-011 | revision-count.spec.js :: the status text separates the all-saved message from the history link with a gap, and the link is hidden in other states |
| TC-012 | device-save.spec.js :: the first save of a new diagram keeps no snapshot and the second save keeps one |
| TC-013 | save-failures.spec.js :: a replaced version over the size limit is not kept and the save still succeeds |
| TC-014 | save-failures.spec.js :: a browser-storage file that refuses the history is stored again without it |
| TC-015 | export-no-history.spec.js :: a file with two revisions exports without revision elements while its stored data keeps them |
| TC-016 | load-stored.spec.js :: a file with one unreadable snapshot of three opens with its diagram and lists the two readable snapshots |
| TC-017 | restore.spec.js :: a restore followed by a save keeps the file as stored before the restore in one new snapshot |
| TC-018 | save-failures.spec.js :: a save retried after a conflict adds no second snapshot |
| TC-019 | revision-count.spec.js :: a Google Drive file keeps its Revision History title and its status text |
| TC-020 | load-stored.spec.js :: a file that fails to load still opens when its snapshots are read |
| TC-021 | device-save.spec.js :: a two-page file keeps one snapshot that covers both pages |
| TC-022 | save-timing.spec.js :: saving a typical diagram with history is not noticeably slower than without it |
| TC-023 | revision-count.spec.js :: the status bar link keeps the snapshot count of the stored file while the diagram is edited but not saved |

Unit tests (tests/unit/revisions.test.js, no test case id): trimming keeps at most the newest ten snapshots (FR-002, EC-4); trimming drops the oldest snapshots until the size limit holds (FR-005); limits are defined once (TR-002).

## Needs

- Node 20.
- Chromium: `npx --prefix tests playwright install chromium` (or `--with-deps` on a bare image).
- `npm --prefix tests install` (the unit tests need @xmldom/xmldom, a devDependency of tests/).
- No Java, no network service: serve.js serves src/main/webapp on PORT (default 8080).

## Not run or not automated

- TC-015: PNG export and Publish are not automated (Q1 A). The request check was added (Q2 A).
- AC-008 and FR-029: manual, no automated test.
- RISK-003, RISK-004, RISK-005, SC-001 to SC-004, EC-1, EC-2, REG-002: no test in the matrix.
- Tests were not run in this step. Results are the last recorded ones in each test-case pass comment.

## Known failures and differences

- TC-007: the File menu and status bar assertions use soft expectations; see the pass comment for TC-007 for what fails against the current app.
- TC-010: status bar count assertion after a removal uses a soft expectation.
- TC-011: a dot inside a link is asserted softly.
- TC-020: the shown label assertion after a failed load fails (expected "first" or "second").
- TC-023: unsaved-change assertion receives null.
- TC-014: keeps the existing baseline test (decision A). The stored label and dialog title are not checked.
- TC-018: uses the descriptor conflict (Q1); no failure recorded.
- Documented command difference: plan.md says `node --test tests/unit/`; implementation.md and output/unit-tests.md say Node 20 rejects a directory argument, so the run is `cd tests && node --test unit/*.test.js`.

## Coverage

- Acceptance criteria: AC-001 to AC-007 and AC-009 to AC-017 (16 of 17) have an automated test. AC-008 is manual.
- Requirements not covered by any automated test in the matrix are listed under Gaps.

## Gaps

- AC-008 and FR-029: manual only.
- RISK-003, RISK-004, RISK-005, SC-001 to SC-004, EC-1, EC-2: no test.
- REG-002: manual only.
- TC-007, TC-010, TC-011, TC-020, TC-023: known failure assertions listed above; Tests Validation should decide whether they block.

## Test references

- Unit: `cd tests && node --test unit/*.test.js` (npm script `test:unit`).
- Integration: `cd tests && npx playwright test --reporter=line` (npm script `test:integration` is `playwright test`).
- One test: `cd tests && npx playwright test <file> -g "<title>"`. This form is not documented in the repository; it is standard Playwright usage.
- Config: tests/playwright.config.js (testDir integration, timeout 180000, baseURL http://localhost:8080, webServer `node integration/serve.js`, reuseExistingServer true).
- Matrix and plan: test-plan/self_contained_revision_history/.
