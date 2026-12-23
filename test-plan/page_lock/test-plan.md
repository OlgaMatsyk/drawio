Status: approved
Story: page_lock
Spec format: spec-kit
Spec at: d181f9114e019438088d986e402edd28eed597d7
Test cases pass: 1
Implementation status: ready (implementation/page_lock/status.md: Step: Self-review, Pass: 5)
## Story
- Issue: https://github.com/OlgaMatsyk/drawio/issues/4; story merge request: https://github.com/OlgaMatsyk/drawio/pull/5; feature file: features/Feature Page Lock.md; specification: specs/001-page_lock/spec.md
- Intent: a page of a diagram can be locked from its tab, so that its content and settings cannot be changed until it is unlocked, and the lock is saved in the file.
## Repositories
| Name | Role | State | Merge request | Repository |
|---|---|---|---|---|
| drawio | front | brownfield | [PR 5](https://github.com/OlgaMatsyk/drawio/pull/5) | [OlgaMatsyk/drawio](https://github.com/OlgaMatsyk/drawio) |
## Architecture
- Page tab menu (Pages.js createPageMenu) calls EditorUi.setPageLock, which calls DiagramPage.setPageLocked to write locked="1" on the page's diagram node (src/main/webapp/js/diagramly/Pages.js)
- Editing: Graph.isCellEditable, isCellMovable, isCellResizable and isCellDeletable return false when ui.isCurrentPageLocked (src/main/webapp/js/grapheditor/Graph.js, diagramly/EditorUi.js)
- Insertion of cells (paste, drop, templates, duplicate) goes through the guarded Graph.addCells (src/main/webapp/js/grapheditor/Graph.js)
- Undo and redo for a locked page are refused and show the hint through showLockedPageHint (src/main/webapp/js/diagramly/EditorUi.js)
- Tab icon: createTabForPage calls appendPageLockIcon (src/main/webapp/js/diagramly/Pages.js); footer lock icon of simple and sketch themes in src/main/webapp/js/diagramly/Menus.js
- Save: getFileData writes the diagram attributes unchanged (src/main/webapp/js/diagramly/EditorUi.js, existing)
- Collaboration: DiffSync page attribute sync sends the locked attribute like viewBox (src/main/webapp/js/diagramly/DiffSync.js)
- Strings: keys in src/main/webapp/resources/dia.txt used by mxResources.get
## Scope
- In scope:
  - E-001 drawio: DiagramPage.isPageLocked, DiagramPage.setPageLocked (changed)
  - E-002 drawio: EditorUi.setPageLock; Lock page and Unlock page items of the page tab menu (changed)
  - E-003 drawio: EditorUi.appendPageLockIcon; tab icon in createTabForPage (changed)
  - E-004 drawio: Graph.isCellEditable, isCellMovable, isCellResizable, isCellDeletable with the page-lock check (changed)
  - E-005 drawio: Graph.addCells insertion guard (changed)
  - E-006 drawio: EditorUi.isCurrentPageLocked, isPageLockedForEdit, isEditableGraphEnabled (changed)
  - E-007 drawio: EditorUi.showLockedPageHint (changed)
  - E-008 drawio: Undo and redo guard (changed)
  - E-009 drawio: DiffSync page attribute sync for locked (changed)
  - E-010 drawio: Strings Lock page, Unlock page, Unlock this page?, hint (changed)
  - E-011 drawio: Footer page-list lock icon of simple and sketch themes (changed)
  - E-012 drawio: Add-layer menu item on a locked page (changed)
  - E-013 drawio: Enable states of arrange, layer, insert and cell-lock actions (changed)
  - E-014 drawio: removePage, renamePage, duplicatePage for a locked page (impacted)
  - E-015 drawio: DrawioFile.isLocked and setLocked (whole-file lock on mxfile) (impacted, unchanged)
  - E-016 drawio: Graph.isCellLocked (cell-level locked style) (impacted, unchanged)
- Out of scope:
  - The desktop (Electron) app
  - Google Drive, OneDrive, GitHub and other cloud storage integrations
  - Passwords, roles or any permission model for locking
  - Locking several pages or all pages at once
  - Locking from places other than the page tab menu
  - Recording who locked a page and when
  - Preventing edits made to the .drawio file outside the application
  - Keeping the lock when an older app version saves the file
  - Translations other than English
## Approach
- E2E: Playwright drives the page tab menu, the menus, shortcuts and the saved file end to end, to check the user-visible behaviour of locked pages across save and reopen.
- UI: Playwright checks one screen per case: tab menu items, lock icons, labels, the hint and the gesture refusals.
- Unit level: node:test checks the stored value of the lock, the duplicate copy and the sync output; these are traced in the traceability matrix, not as cases.
- Already automated:
  - FR-014: Covered elsewhere, Existing test drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock.
  - TR-003: Covered elsewhere, Existing test drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock.
- Unit level: TR-001 (drawio:test/unit/page-lock.test.js::locked="1" reads as locked), TR-002 (drawio:test/unit/page-lock.test.js::any other locked value reads as unlocked and is kept on save), TR-004 (drawio:test/unit/page-lock.test.js::setPageLocked(true) writes locked="1" and setPageLocked(false) removes it), TR-005 (drawio:test/unit/page-lock-sync-and-strings.test.js::the page attribute sync applies locked="1" and clears it on an empty value), TR-006 (drawio:test/unit/page-lock-pages.test.js::duplicate of a locked page gives an unlocked copy and keeps the original locked).
- Not automated: AC-12, FR-017 (Manual: diff of the change list with git diff); NFR-001 (Manual: timing on a large file); NFR-005 (Manual: network traffic); EC-7 (Manual: needs an older app build). No item is Blocked.
## Automation scope
| Level | Automation | Tool | Repository | Tooling | P1 | P2 | P3 | Not runnable now | Reuse | Update | New |
|---|---|---|---|---|---|---|---|---|---|---|---|
| E2E | E2E/UI | Playwright (browser) | drawio | established (added by the story) | 5 | 5 | 4 | 0 | 0 | 5 | 9 |
| UI | E2E/UI | Playwright (browser) | drawio | established (added by the story); the repository has no DOM-rendering tool, so UI takes the browser tool and no second UI tool is set up | 6 | 5 | 0 | 0 | 0 | 4 | 7 |
- Tool source: E2E: test/playwright.config.js (Playwright browser tests in test/e2e)
- Tool source: UI: test/playwright.config.js (Playwright browser tests in test/e2e; no DOM-rendering tool in the repository)
- Tool source: Unit level: test/unit/page-lock.test.js (node:test, run with node --test)
## Tooling to set up
- none
## Test environment and data needs
- Node 20 (the node:test runner)
- Chromium for Playwright, installed with `npx playwright install --with-deps chromium` in test/
- The web app served from src/main/webapp by a static server (python3 http.server on port 8123, started by Playwright's webServer) and opened with ?dev=1 so the source scripts load (test/playwright.config.js)
- Fixtures test/fixtures/three-pages.drawio, page-locked.drawio, page-locked-link.drawio and page-locked-other-value.drawio
- No Google Drive account, no desktop build (out of scope)
## Process notes
- The story merge request is a GitHub pull request (https://github.com/OlgaMatsyk/drawio/pull/5), not a GitLab merge request (story.md)
- The docs repository is also the product repository drawio: story folders are excluded from the change list (story.md)
- The old test plan of this story was removed on the story branch by a commit "[page_lock] remove old test plan", as the task comment asked (task comment of this run)
- Spec status is ready at pass 3 with 11 defaults taken (specs/001-page_lock/status.md)
- Implementation status is ready at pass 5; the self-check ran 16 Playwright tests and 26 unit tests (implementation/page_lock/self-check.md)
- The feature file names drawio-clean/src/main/webapp/js, which does not exist; the code is under src/main/webapp/js (spec.md Clarifications)
## Testing standards
- drawio: code changes need appropriate unit or integration tests, and the tests must pass and stay up to date (docs/code-review.md, section 7)
- drawio: checks drive the real UI (real menus, tabs, shortcuts, drag and drop); internal functions do not replace user actions (features/Feature Page Lock.md, Verification, Rules for Checks)
- drawio: nothing is judged by the UI alone; the saved file is read as text and each diagram locked attribute is checked (features/Feature Page Lock.md, Verification, Rules for Checks)
- drawio: for "nothing changes" the XML of the page is compared before and after each attempted edit, byte for byte (features/Feature Page Lock.md, Verification, Rules for Checks)
- drawio: each check commits its own evidence right after it runs; a check without evidence counts as not run (features/Feature Page Lock.md, Verification, Environment)
## Entry and exit criteria
- Entry: the story is implemented, every case to run has "Runnable now: yes", and every line of the environment needs holds (Node 20, Chromium for Playwright, the web app served from src/main/webapp, the fixtures under test/fixtures).
- Entry: none (no process note stops or limits a run)
- Exit: every P1 case passes, no acceptance criterion is "Not covered (unexplained)", and every case named by an open question for review is reported with the assumption it follows (TC-005, TC-006, TC-013, TC-014).
## Not runnable now
- none
## Assumptions
- Assumed: AC-12 and the code folder "drawio-clean/src/main/webapp/js" mean src/main/webapp/js of the drawio repository, the only such folder (spec.md Clarifications; specs/001-page_lock/status.md Q1)
- Assumed: a lock made by one user reaches the other users during the session, not only on load (spec.md Clarifications; status.md Q2)
- Assumed: undo and redo are blocked only for changes on the locked page (spec.md Assumptions; status.md Q3)
- Assumed: an undo or redo step that would change a locked page is refused and shows the hint (research.md Q9; status.md Q9)
- Assumed: the browser checks are Playwright under test/, and the unit checks use node:test (status.md Q4, Q6, Q7)
- Assumed: the editing guard is the per-cell predicates for the current page; graph.isEnabled is unchanged so selection, copy and export keep working (research.md Q5; status.md Q5)
- Assumed: DiffSync.js may change only to carry the lock attribute (spec.md Clarifications; status.md Q10)
- Assumed: the test harness paths of FR-017 are allowed under AC-12 (spec.md Clarifications; status.md Q11)
- Assumed: Delete of a locked page is blocked, Duplicate makes an unlocked copy, Unlock asks for confirmation, layer show and hide is blocked, the hint is shown (spec.md Assumptions; feature file Questions 1 to 5 defaults)
- Assumed: the hint of FR-015 is shown at most once per page switch (implementation.md Defaults taken Q12)
- Assumed: in the sketch theme the tab menu is not reachable; the lock icon is shown in the sketch footer page list and Lock page and Unlock page stay in the tab menu (implementation.md Defaults taken Q13)
- Assumed: the footer page-list lock icon of the simple and sketch themes lives in src/main/webapp/js/diagramly/Menus.js (implementation.md B4, Defaults taken)
- TC-003: Assumed: the menu item labelled Remove is the Delete of the specification (src/main/webapp/js/diagramly/Pages.js:4569, removePage)
- TC-005: Assumed: in the sketch theme the tab menu is not reachable, so Lock page and Unlock page are not checked there; the lock icon is checked in the footer (implementation.md Defaults taken Q13)
- TC-006: Assumed: an undo or redo step that would change a locked page is refused and shows the hint (research.md Q9; status.md Q9)
- TC-011: Assumed: the test value #FF0000 for Background is a test datum, not a decision
- TC-013: Assumed: the hint is shown at most once per page switch (implementation.md Defaults taken Q12)
- TC-014: Assumed: a lock made by one user reaches the other users during the session, not only on load (spec.md Clarifications; status.md Q2)
- TC-022: Assumed: the whole-file lock is written into three-pages.drawio test data by adding locked="1" to mxfile (no fixture has it)
## Specification conflicts
- none (AC-12 is Manual; the conflict with its test paths is recorded as RISK-004)
## Risks
- RISK-001: covered by TC-005
- RISK-002: covered by TC-006
- RISK-003: covered by TC-005 (footer icon in sketch; tab menu unreachable there)
- RISK-004: Not covered: AC-12 is Manual; checked by the diff of the change list (log, Pass 1)
- RISK-005: covered by TC-014
- RISK-006: covered by TC-006
- RISK-007: covered by TC-013
- RISK-008: Not covered: a file saved by an older app version is out of scope (log, Pass 1)
## Regression
- REG-001: covered by TC-022
- REG-002: covered by TC-023
- REG-003: covered by TC-024
- REG-004: covered by TC-025
## Test cases
- [Shared setups](test-cases/setups.md)
### E2E
- [TC-007](test-cases/TC-007.md) A lock is saved as locked="1" on its page only, and reopens locked (P1, positive, update: drawio:test/e2e/lock-persisted.spec.js::T7: a lock is saved as locked="1" on its page and reopens locked)
- [TC-008](test-cases/TC-008.md) A file with no locked page is saved with the same content and no lock (P1, positive, update: drawio:test/e2e/lock-persisted.spec.js::T8: a file with no locked attribute is saved without one)
- [TC-009](test-cases/TC-009.md) Unlocking Page-2 keeps the cell-level locks of its shapes and the file lock (P1, positive, update: drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock)
- [TC-010](test-cases/TC-010.md) On a locked page, every editing path is refused and the same paths on Page-1 still change it (P1, positive, update: drawio:test/e2e/refused-edits-locked-page.spec.js::T3: refused edits on a locked page; the same paths on the unlocked page 1 still work)
- [TC-011](test-cases/TC-011.md) Page settings of a locked page cannot be changed (P2, negative, new)
- [TC-012](test-cases/TC-012.md) A locked page is still selectable, copyable, exportable and printable (P1, positive, new)
- [TC-014](test-cases/TC-014.md) A page lock made by one user is applied on a second client, which shows the page read-only (P2, edge, update: drawio:test/e2e/lock-reaches-other-client.spec.js::T13: a page lock change is sent as a locked attribute and applied by a second client)
- [TC-019](test-cases/TC-019.md) Export of all pages and printing of all pages include a locked page (P2, edge, new)
- [TC-020](test-cases/TC-020.md) A locked attribute with a value other than 1 leaves the page unlocked and is kept on save (P2, edge, new)
- [TC-021](test-cases/TC-021.md) Paste and drop refuse to add shapes to a locked page (P2, negative, new)
- [TC-022](test-cases/TC-022.md) Whole-file lock still makes the whole diagram read-only (P3, regression, new)
- [TC-023](test-cases/TC-023.md) The cell-level Lock/Unlock action still locks shapes (P3, regression, new)
- [TC-024](test-cases/TC-024.md) Undo and redo on an unlocked page still work (P3, regression, new)
- [TC-025](test-cases/TC-025.md) Selection, copy and export of an unlocked page still work (P3, regression, new)
### UI
- [TC-001](test-cases/TC-001.md) Lock page from the tab menu locks Page-2 at once and marks the file modified (P1, positive, update: drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt)
- [TC-002](test-cases/TC-002.md) Unlock page asks for confirmation; Cancel keeps the lock, OK unlocks Page-2 (P1, positive, update: drawio:test/e2e/lock-page-from-tab.spec.js::T2: Unlock page asks first; Cancel keeps the lock, confirming removes the icon)
- [TC-003](test-cases/TC-003.md) Locked page tab menu disables Rename and Delete, keeps Move, and Duplicate gives an unlocked copy (P1, positive, update: drawio:test/e2e/locked-page-tab-menu.spec.js::T5: a locked page tab menu disables Rename and Remove, keeps Move; Duplicate gives an unlocked copy)
- [TC-004](test-cases/TC-004.md) Read-only file: a locked tab shows its icon and its menu offers neither Lock page nor Unlock page (P1, positive, update: drawio:test/e2e/locked-tab-themes.spec.js::T10 (read-only): a locked tab shows the icon and its menu offers neither Lock nor Unlock page)
- [TC-005](test-cases/TC-005.md) Lock icon and labels in each theme: default, simple and sketch (P2, positive, new)
- [TC-006](test-cases/TC-006.md) Undo and redo never change a locked page (P1, positive, new)
- [TC-013](test-cases/TC-013.md) A refused double-click or Delete on a locked page changes nothing and shows the hint once (P1, negative, new)
- [TC-015](test-cases/TC-015.md) One locked page: it cannot be edited, renamed or removed, and a new page can be added and edited (P2, edge, new)
- [TC-016](test-cases/TC-016.md) All pages locked: none can be edited, and a page added afterwards is unlocked (P2, edge, new)
- [TC-017](test-cases/TC-017.md) Locking a page that is not current leaves the current page editable (P2, edge, new)
- [TC-018](test-cases/TC-018.md) A text edit that is open when its page gets locked is cancelled, the label is unchanged (P2, edge, new)
## Traceability
- [Traceability matrix](traceability-matrix.md), [Coverage report](coverage-report.md)
| Items | Total | Testable | Covered by test cases | Unit level | Manual | Covered elsewhere | Blocked | Untestable | Not covered (explained) | Not covered (unexplained) |
|---|---|---|---|---|---|---|---|---|---|---|
| Acceptance criteria | 12 | 12 | 11 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Functional requirements | 18 | 18 | 16 | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| Non-functional requirements | 5 | 3 | 3 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| Edge cases | 9 | 8 | 8 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| Technical requirements | 6 | 6 | 0 | 5 | 0 | 1 | 0 | 0 | 0 | 0 |
| Regression targets | 4 | 4 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Risks | 8 | 8 | 6 | 0 | 0 | 0 | 0 | 0 | 2 | 0 |

## Final status
- Status: approved
- Reason: every blocking check passes. The specification is unchanged since d181f91; analysis.md is not blocked; 25 test case files exist; the traceability matrix and coverage report exist; no existing test is missing; no acceptance criterion lacks a Spec ID or a test without an explanation; no ID changed meaning. Four open questions for review do not block.
- Open questions for review: 4
- Disputed P1 cases: TC-006 (Q-01), TC-013 (Q-02)

## Questions for review
- Q-01: undo and redo on a locked page are refused with the hint (the code, EditorUi.js:22168-22170, 22189-22191); the specification says a locked page is never changed → the plan follows the refusal with the hint; cases: TC-006
- Q-02: the specification does not say how often the lock hint is shown; the plan assumes once per page switch → the plan follows once per page switch; cases: TC-013
- Q-03: the specification says a lock made by one user reaches others; the plan assumes it arrives during the session, not only on load → the plan follows live propagation; cases: TC-014
- Q-04: in the sketch theme the page tab menu is not reachable (RISK-003); the plan checks the lock icon in the footer only → the plan follows the footer check; cases: TC-005

## Open findings
- TC-009: a duplicated expected line must be removed; "every shape" is asserted only for the first shape (lock-persisted.spec.js T9, line 67). Pass 2 review note, not applied yet.
- TC-010: remove the "paste, drop, duplicate" bullet, which T3 does not assert (paste and drop belong to TC-021). Pass 2 review note, not applied yet.
- TC-014: the "Client B cannot edit Page-2" bullet is missing; lines 20, 21, 41, 43 of lock-reaches-other-client.spec.js T13 map to it. Pass 2 review note, not applied yet.
