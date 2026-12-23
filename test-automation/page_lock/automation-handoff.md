Status: incomplete
Story: page_lock
Feature file: page_lock
Docs repository: drawio (https://github.com/OlgaMatsyk/drawio)
Story branch: page_lock (origin/page_lock at 38ba490b22b11f3583d05dc583b785289021af3f)
Target branch: dev (origin/dev at c72c9a98b7a6ce392556ed04c05e0ff19f43f5c3)
Issue: https://github.com/OlgaMatsyk/drawio/issues/4
Story merge request: https://github.com/OlgaMatsyk/drawio/pull/5
Test plan commit: 321bdbc06e25eb62f64d6bebedea9e8bf002dc3a
Traceability matrix commit: 38ba490b22b11f3583d05dc583b785289021af3f

## Why incomplete

- Five built tests are expected to fail, because they keep the requirement's expected result and the product does not yet meet it: TC-004, TC-005, TC-009, TC-019, TC-023 (see Known failures).
- Six traceability items have no test: AC-12, FR-017, NFR-001, NFR-005, EC-7 and risks RISK-004, RISK-005, RISK-006 (untestable or decided by analysis; see Not covered).
- The test runs were not done in this step, so no pass or fail result is recorded here.

## Repositories with tests

| Repository | Path | Test level | Runner |
|---|---|---|---|
| drawio | test/e2e/*.spec.js (12 files, 27 tests) | E2E/UI | Playwright 1.47+ (test/package.json, `@playwright/test`), Chromium, headless |
| drawio | test/unit/*.test.js (7 files, 9 matrix tests) | unit | node:test (`node --test`), not wired in package.json |

## Documented commands

Documented in the repository (test/package.json and test/playwright.config.js):

- `cd test && npm ci` (package-lock.json is present) - not written in any README; the install step is taken from test/package-lock.json.
- `cd test && npm test` (runs `playwright test`) - documented as the script "test" in test/package.json.

Not documented in the repository, not verified by a run in this step:

- `cd test && npx playwright test e2e/<file> -g "<title>"` - standard Playwright usage, not in the repo.
- `node --test test/unit/` - the unit tests have no script in test/package.json.

Note: playwright.config.js starts a static server itself (python3 -m http.server 8123 on src/main/webapp); no separate server step is needed. Chromium must be installed first with `npx playwright install --with-deps chromium` (in the setup notes, not in the repo).

## Needs

- Node 20 (node --test for the unit tests; also used by the npm install).
- Python 3 (the static server in playwright.config.js).
- Chromium for Playwright, installed under test/.
- Fixtures in test/fixtures: three-pages.drawio, page-locked.drawio, page-locked-other-value.drawio, page-locked-link.drawio.
- Environment variables: none read by the tests (grep of test/ found no process.env use).
- Accounts, secrets, data store, second repository: none. English language only.

## Tests built for this story

Each row is one test in the repository. "Built" means the test exists on origin/page_lock at the named path and title. No test has been run in this step.

| TC | Test | Spec file | Known failure |
|---|---|---|---|
| TC-001 | T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt | e2e/lock-page-from-tab.spec.js | no |
| TC-002 | T2: Unlock page asks first; Cancel keeps the lock, confirming removes the icon | e2e/lock-page-from-tab.spec.js | no |
| TC-003 | T3: refused edits on a locked page; the same paths on the unlocked page 1 still work | e2e/refused-edits-locked-page.spec.js | no |
| TC-004 | On a locked page the text, style, data, link, tooltip, delete, cut, layer, cell-lock and replace paths are refused | e2e/refused-edits-locked-page.spec.js | yes |
| TC-005 | On a locked page the page settings background, grid, guides, size and scale do not change | e2e/refused-edits-locked-page.spec.js | yes |
| TC-006 | on a locked page select all, zoom, copy and each export format still work and the locked page is exported | e2e/locked-page-allowed.spec.js | no (PDF checked by dialog only) |
| TC-007 | T4: on a locked page print, follow link, tooltip and Find without replace still work | e2e/locked-page-allowed.spec.js | no |
| TC-008 | T5: a locked page tab menu disables Rename and Remove, keeps Move; Duplicate gives an unlocked copy | e2e/locked-page-tab-menu.spec.js | no |
| TC-009 | Undo and redo on a locked page leave it unchanged and lock or unlock is not in the undo history | e2e/undo-locked-page.spec.js | yes |
| TC-010 | T7: a lock is saved as locked="1" on its page and reopens locked | e2e/lock-persisted.spec.js | no |
| TC-011 | T8: a file with no locked attribute is saved without one | e2e/lock-persisted.spec.js | no |
| TC-012 | T9: unlocking a page keeps the cell-level lock of its shapes and the file lock | e2e/lock-persisted.spec.js | no |
| TC-013 | T10 (read-only): a locked tab shows the icon and its menu offers neither Lock nor Unlock page | e2e/locked-tab-themes.spec.js | no |
| TC-014 | T10 (default theme): a locked tab shows the icon and its menu offers Unlock page | e2e/locked-tab-themes.spec.js | no |
| TC-015 | T10 (simple theme): a locked tab shows the icon and its menu offers Unlock page | e2e/locked-tab-themes.spec.js | no |
| TC-016 | T10 (sketch theme): the footer page list shows the lock icon on the locked page | e2e/locked-tab-themes.spec.js | no |
| TC-017 | a second refused double-click on the same locked page shows no second hint | e2e/locked-page-delete-hint.spec.js | no |
| TC-018 | the page lock texts are English and none of them calls the lock secure or a permission | e2e/lock-texts.spec.js | no |
| TC-019 | Paste and undo on a locked page leave its XML unchanged, and page 1 still accepts an insert | e2e/undo-locked-page.spec.js | yes |
| TC-020 | With one locked page, Rename and Remove are disabled and a newly added page is editable | e2e/locked-page-tab-menu.spec.js | no |
| TC-021 | With all pages locked no page accepts an edit, and a page added afterwards is unlocked and editable | e2e/locked-page-tab-menu.spec.js | no |
| TC-022 | Locking a page other than the current one leaves the current page editable | e2e/lock-page-from-tab.spec.js | no |
| TC-023 | A page locked while its text editor is open on one of its shapes cancels the edit and keeps the text unchanged | e2e/refused-edits-locked-page.spec.js | yes |
| TC-025 | T13: a page lock change is sent as a locked attribute and applied by a second client | e2e/lock-reaches-other-client.spec.js | no |
| TC-026 | A whole-file lock still disables editing and page actions, and a page lock change does not alter the whole-file lock | e2e/whole-file-lock.spec.js | no |
| TC-027 | On an unlocked page the tab menu still renames, moves, duplicates and removes a page | e2e/lock-page-from-tab.spec.js | no |
| TC-028 | On an unlocked page the cell-level lock action still locks a shape, and the shape keeps its locked style | e2e/cell-lock.spec.js | no |
| (unit) | EC-9: any other locked value reads as unlocked and is kept on save | unit/page-lock.test.js | no |
| (unit) | TR-001: setPageLocked(true) writes locked="1" and setPageLocked(false) removes it | unit/page-lock.test.js | no |
| (unit) | TR-002: the page lock does not touch other attributes | unit/page-lock.test.js | no |
| (unit) | TR-003: the page attribute sync applies locked="1" and clears it on an empty value | unit/page-lock-sync-and-strings.test.js | no |
| (unit) | TR-004: duplicate of a locked page gives an unlocked copy and keeps the original locked | unit/page-lock-pages.test.js | no |
| (unit) | TR-005: undo on a locked page is refused with the hint | unit/page-lock-undo-guard.test.js | no |
| (unit) | TR-006: appendPageLockIcon adds the lock image to the given element | unit/page-tab-lock.test.js | no |
| (unit) | TR-007: the current page reports its own lock | unit/page-lock-edit.test.js | no |
| (unit) | TR-008: the hint can show again after the once-flag is reset by a page switch | unit/page-lock-hint.test.js | no |

Every matrix row with a test cell names one of these tests (40 e2e rows and 9 unit rows; 49 rows in test-plan/page_lock/traceability-matrix.md). TC-024 has no file and no matrix row, by the user's decision.

## Known failures

These tests keep the case's expected result. They are expected to fail until the product changes; they are not weakened.

- TC-004: Edit Style, Edit Data, Edit Link, Edit Tooltip, Cut, Delete, Lock are enabled on a locked page; the layer Hide action is enabled.
- TC-005: page settings (background, guides, size, scale) are not refused; they are set through setters (person decision: Option A).
- TC-009: the undo history rises on unlock.
- TC-019: paste on a locked page adds a cell.
- TC-023: the text editor stays open after Lock page.

## Not covered

- AC-12 (diff scope check): no test; checked by the diff review.
- FR-017 (scope of the change), NFR-001 (performance), NFR-005 (privacy), EC-7 (older app version): untestable; see test-plan/page_lock/analysis.md.
- RISK-004 (product files Menus.js and grapheditor/EditorUi.js changed outside the plan), RISK-005 (spec vs feature file on allowed files), RISK-006 (path drawio-clean/src/main/webapp/js does not exist): decided by the analysis, not by a test.
- TC-006: PDF export is checked by the output dialog only (person decision: Option A).

## Notes for the person who reads this

- Queue labels in some "Tests creation pass" and "Test saved" comments do not match the setup queue (TC-020, TC-021, TC-005, TC-023). The count in this file uses the setup queue.
- TC-024 has no file and no matrix row: intentional, decided by the user.
