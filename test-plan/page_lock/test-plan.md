Status: approved
Story: page_lock
Spec format: spec-kit
Spec at: d181f9114e019438088d986e402edd28eed597d7
Test cases pass: 5
Implementation status: Status: ready (implementation/page_lock/status.md, pass 5)

## Story
- Issue: https://github.com/OlgaMatsyk/drawio/issues/4; story merge request: https://github.com/OlgaMatsyk/drawio/pull/5; feature file: Feature Page Lock (story.md); specification: specs/001-page_lock/spec.md
- Intent: a page of a diagram can be locked from its tab menu so it cannot be edited, while other pages stay editable; the lock is saved in the file.

## Repositories
| Name | Role | State | Merge request | Repository |
|---|---|---|---|---|
| drawio | front | brownfield; target dev; story branch page_lock | https://github.com/OlgaMatsyk/drawio/pull/5 | https://github.com/OlgaMatsyk/drawio |

## Architecture
- The lock is the attribute locked="1" on the page diagram element, read and written by DiagramPage.isPageLocked and setPageLocked (src/main/webapp/js/diagramly/Pages.js:117-130).
- The tab draws the lock icon and the page menu offers Lock page or Unlock page, shown only when the diagram is editable (Pages.js createTabForPage, createPageMenu).
- The simple and sketch themes draw a footer page list; its lock icon is in Menus.js.
- Editing is refused by the Graph per-cell predicates for the current page; graph.isEnabled is not changed, so selection, copy and export keep working.
- Insertions go through the Graph cell-insert path, which refuses them on a locked page.
- Undo and redo in EditorUi refuse a step that changes a locked page and show the hint; lock and unlock are not in the undo history.
- Collaboration: DiffSync.js sends the lock as a page attribute update (DiffSync.js:663, 799).
- Rename, remove and duplicate are guarded in Pages.js; duplicate of a locked page is unlocked.

## Scope
- In scope:
- E1 drawio: DiagramPage.isPageLocked and setPageLocked (src/main/webapp/js/diagramly/Pages.js:117-130) (added)
- E2 drawio: Lock page and Unlock page items in createPageMenu (src/main/webapp/js/diagramly/Pages.js:4454-4487) and Menus.js action definitions (added)
- E3 drawio: createTabForPage lock icon and appendPageLockIcon (src/main/webapp/js/diagramly/Pages.js:4097) (added)
- E4 drawio: Footer page-list lock icon of the simple and sketch themes (src/main/webapp/js/diagramly/Menus.js, around line 6263; plan named Simple.js:108-112) (added)
- E5 drawio: Per-cell editability predicates and insert refusal for a locked current page (src/main/webapp/js/grapheditor/Graph.js) (changed)
- E6 drawio: Current-page lock check, undo and redo guard, hint once-flag (src/main/webapp/js/diagramly/EditorUi.js) (changed)
- E7 drawio: Enable states of arrange, layer, insert, cell-lock, undo and redo actions (src/main/webapp/js/grapheditor/Actions.js) (changed)
- E8 drawio: Add-layer menu item (src/main/webapp/js/grapheditor/Dialogs.js:5645) (changed)
- E9 drawio: updateActionStates guard for a locked page (src/main/webapp/js/grapheditor/EditorUi.js) (changed)
- E10 drawio: Page attribute sync of the lock (src/main/webapp/js/diagramly/DiffSync.js:663, 799) (changed)
- E11 drawio: Rename, remove and duplicate guards (src/main/webapp/js/diagramly/Pages.js removePage, duplicatePage, renamePage) (changed)
- E12 drawio: English strings lockPage, unlockPage, unlockThisPage, lockedPageHint (src/main/webapp/resources/dia.txt) (added)
- E13 drawio: Test harness: test/unit, test/e2e, test/fixtures, test/package.json (added)
- Out of scope:
  - The desktop application
  - Google Drive, OneDrive, GitHub and other cloud storage integrations
  - Passwords, roles or any permission model
  - Locking several pages or all pages at once
  - Locking from places other than the page tab menu
  - Recording who locked a page and when
  - Preventing edits made to the .drawio file outside the application
  - Keeping the lock when an older app version saves the file
  - Translations other than English

## Approach
- E2E: checks what a second session or a saved file shows (lock saved, reopened, unlocked, reaching another client), with Playwright in test/e2e.
- UI: checks what a person sees and does on one screen (menus, icons, refused edits, hint, themes), with Playwright in test/e2e.
- Unit level: checks the model, sync payload, guards and hint state, with node:test in test/unit (not written by this step).
- Already automated: none (no item has Level Covered elsewhere).
- Unit level: TR-001 (test/unit/page-lock.test.js), traced in traceability-matrix.md.
- Unit level: TR-002 (test/unit/page-lock.test.js), traced in traceability-matrix.md.
- Unit level: TR-003 (test/unit/page-lock-sync-and-strings.test.js), traced in traceability-matrix.md.
- Unit level: TR-004 (test/unit/page-lock-pages.test.js), traced in traceability-matrix.md.
- Unit level: TR-005 (test/unit/page-lock-undo-guard.test.js), traced in traceability-matrix.md.
- Unit level: TR-006 (test/unit/page-tab-lock.test.js), traced in traceability-matrix.md.
- Unit level: TR-007 (test/unit/page-lock-edit.test.js), traced in traceability-matrix.md.
- Unit level: TR-008 (test/unit/page-lock-hint.test.js), traced in traceability-matrix.md.
- Unit level: EC-9 (see traceability-matrix.md for its unit test).
- Not automated: AC-12 (Manual), checked by reading the diff against dev (quickstart.md T12); no product behaviour to automate.

## Automation scope
| Level | Automation | Tool | Repository | Tooling | P1 | P2 | P3 | Not runnable now | Reuse | Update | New |
|---|---|---|---|---|---|---|---|---|---|---|---|
| E2E | E2E/UI | Playwright (browser) | drawio | established (added by the story) | 2 | 2 | 0 | 0 | 3 | 1 | 0 |
| UI | E2E/UI | Playwright (browser) | drawio | established (added by the story) | 9 | 12 | 2 | 0 | 7 | 2 | 14 |
- Tool source: UI and E2E: test/playwright.config.js. Unit level (not in this table): default node:test, because origin/dev has no test runner and node --test ships with Node 20.

## Tooling to set up
- none (every Level is established, added by the story)

## Test environment and data needs
- A static server serves src/main/webapp; the app is opened with index.html?dev=1; no ant build, no Java.
- Node 20 for node --test under test/unit.
- Chromium for Playwright, installed with npx playwright install --with-deps chromium under test/.
- Fixtures in test/fixtures: three-pages.drawio, page-locked.drawio, page-locked-other-value.drawio, page-locked-link.drawio.
- English language only; no roles, data store or second repository needed.

## Process notes
- The old test-plan/page_lock folder was removed at the start of this run, commit a41883f on page_lock (task brief).
- Playwright and Chromium are not in the image; they are installed by the test set-up command (implementation.md Tests).
- Test titles T1 to T13 are the check IDs of quickstart.md, not TC IDs.
- Items Q13, Q14 and Q15 of implementation.md wait for a person to confirm at Implementation Review (implementation-review.md Notes).
- Self-check: unit 26 passed, integration 16 passed; screenshots S7 and S9 are not taken by design (self-check.md, implementation-review.md).
- Reanalyze lines of review.md for TR-004, TR-005, TR-006 and TR-008 were not applied: the rework comment on the task (2026-12-23 09:36) says to ignore them; TR-004 to TR-008 keep Level Unit level and their existing unit tests (review.md, rework comment)

## Testing standards
- drawio: none found; origin/dev has no CONTRIBUTING, docs/testing* or project rules file.

## Entry and exit criteria
- Entry: the story is implemented, every case to run has "Runnable now: yes", and the environment needs above hold (how the application is served, Node 20, Chromium, fixtures).
- Entry: none (no process note stops or limits a run).
- Exit: every P1 case passes, no acceptance criterion is "Not covered (unexplained)", and every case named by an open question for review is reported with the assumption it follows.

## Not runnable now
- none

## Assumptions
- Assumed: the feature file AC-12 folder drawio-clean/src/main/webapp/js is src/main/webapp/js of the drawio repository, the only such folder (spec.md Clarifications).
- Assumed: a lock made by one user reaches the other users during the session; checking on load only is not taken (spec.md Clarifications; status.md Q2).
- Assumed: undo and redo are blocked only for changes on the locked page (spec.md Clarifications; status.md Q3).
- Assumed: the story adds a Playwright check set under test/ for the checks of quickstart.md (spec.md Clarifications; status.md Q4).
- Assumed: DiffSync.js may change, only to carry the page lock as a page attribute update (spec.md Clarifications; status.md Q10).
- Assumed: the test harness folders test/unit, test/e2e, test/fixtures and test/package.json are allowed under AC-12 (spec.md FR-017; status.md Q11).
- Assumed: editing is refused through per-cell predicates; graph.isEnabled is unchanged so selection, copy and export keep working (research.md Q5; status.md Q5).
- Assumed: refused undo or redo steps show the hint (research.md Q9; status.md Q9).
- Assumed: Delete of a locked page is blocked; Duplicate makes an unlocked copy; Unlock asks for confirmation; show and hide of layers is blocked on a locked page; the hint is shown (spec.md Assumptions; analyst defaults).
- Assumed: the hint is shown once per page switch (implementation.md Q12).
- Assumed: the sketch theme shows the lock icon in its footer page list only; Lock page and Unlock page are not reachable there (implementation.md Q13).
- TC-004: Assumed: show or hide of layers is blocked on a locked page (spec.md Assumptions, the analyst's default; the spec's FR-005 names it) (decides the expected result of the layer step)
- TC-005: Assumed: the page settings are the Format panel controls of the page with no page selection (the spec names the settings, not the labels; the labels are read from the code of the page setup dialog at origin/page_lock)
- TC-008: Assumed: the spec's "Delete" is the page tab menu item "Remove Page" (src/main/webapp/resources/dia.txt:897 and src/main/webapp/js/diagramly/Pages.js:4561)
- TC-016: Assumed: the sketch theme has no tab menu item "Lock page" or "Unlock page"; only the footer page list shows the lock icon (implementation.md Q13; the spec does not name the sketch theme)
- TC-017: Assumed: the hint is shown once per page switch (implementation.md Q12; the spec says "shown once")
- TC-020: Assumed: the "+" control of the tab bar adds a page (the add-page control of the page tab bar)
- TC-021: Assumed: the "+" control of the tab bar adds a page (the add-page control of the page tab bar)
- TC-023: Assumed: the text editor of a shape stays open while another page's tab menu is used (the tab menu is reachable while the editor is open)
- TC-025: Assumed: a lock made by one user reaches the other users during the session (spec.md Clarifications; status.md Q2), not only on load
- TC-026: Assumed: the whole-file lock is set through the file-level lock action of the File menu (the action of the whole-file lock, src/main/webapp/js/diagramly/EditorUi.js; its menu label is read from Menus.js at origin/page_lock)
- TC-028: Assumed: the cell-level lock action is the Lock entry of the Arrange menu (the action at src/main/webapp/js/grapheditor/Actions.js:534; its label is read from dia.txt at origin/page_lock)

## Specification conflicts
- TC-008 and TC-020: the spec says "Delete" for the locked page tab menu entry; the code has "Remove Page" (src/main/webapp/resources/dia.txt:897, src/main/webapp/js/diagramly/Pages.js:4561). The plan follows the code entry "Remove Page" (Q-01).

## Risks
- RISK-001: TC-025 (Real-time propagation depends on status Q2 and Q10 defaults).
- RISK-002: TC-009.
- RISK-003: TC-016.
- RISK-004: not covered: a file-placement fact checked by the diff review, not by a test (test-cases-log.md, Pass 1).
- RISK-005: not covered: decided by the Assumed lines of analysis.md; no expected result depends on it (test-cases-log.md, Pass 1).
- RISK-006: not covered: the drawio-clean path named by AC-12 does not exist; the diff review checks the paths (test-cases-log.md, Pass 1).
- RISK-007: TC-004.
- RISK-008: TC-007.

## Regression
- REG-001: TC-026.
- REG-002: TC-028.
- REG-003: TC-027.
- REG-004: TC-011.

## Test cases
- [Shared setups](test-cases/setups.md)
### E2E
- [TC-010](test-cases/TC-010.md) A saved lock is written as locked="1" on page 2 only and the page reopens locked with the lock icon (P1, positive, reuse: drawio:test/e2e/lock-persisted.spec.js::T7: a lock is saved as locked="1" on its page and reopens locked)
- [TC-011](test-cases/TC-011.md) A file saved before the change, with no locked attribute, opens and saves with the same content and no page locked (P1, positive, update: drawio:test/e2e/lock-persisted.spec.js::T8: a file with no locked attribute is saved without one)
- [TC-012](test-cases/TC-012.md) Unlocking a page keeps the cell-level lock of its shapes and removes the page lock from the file (P2, positive, reuse: drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock)
- [TC-025](test-cases/TC-025.md) A lock made by one client reaches a second client, where the locked page is read-only and shows the lock icon (P2, positive, reuse: drawio:test/e2e/lock-reaches-other-client.spec.js::T13: a page lock change is sent as a locked attribute and applied by a second client)
### UI
- [TC-001](test-cases/TC-001.md) Lock page from the tab menu locks page 2 without a prompt, marks the file changed and shows the lock icon (P1, positive, update: drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt)
- [TC-002](test-cases/TC-002.md) Unlock page asks "Unlock this page?"; Cancel keeps the lock, confirming removes it and the icon (P1, positive, reuse: drawio:test/e2e/lock-page-from-tab.spec.js::T2: Unlock page asks first; Cancel keeps the lock, confirming removes the icon)
- [TC-003](test-cases/TC-003.md) On a locked page, insert, move, arrange and the layout menu are refused; the same paths on unlocked page 1 still work (P1, positive, reuse: drawio:test/e2e/refused-edits-locked-page.spec.js::T3: refused edits on a locked page; the same paths on the unlocked page 1 still work)
- [TC-004](test-cases/TC-004.md) On a locked page the other editing paths are refused: text, style, Edit Data, Edit Link, Edit Tooltip, delete, cut, layers, cell lock and replace (P2, negative, new)
- [TC-005](test-cases/TC-005.md) On a locked page the page settings (background, grid, guides, view, size, scale) do not change (P2, negative, new)
- [TC-006](test-cases/TC-006.md) On a locked page selection, zoom, copy and export still work and the locked page's shapes are exported (P1, positive, new)
- [TC-007](test-cases/TC-007.md) On a locked page print, follow a link, show its tooltip and use Find without replace still work (P2, positive, reuse: drawio:test/e2e/locked-page-allowed.spec.js::T4: on a locked page print, follow link, tooltip and Find without replace still work)
- [TC-008](test-cases/TC-008.md) The tab menu of a locked page disables Rename and Remove, keeps Move, and Duplicate makes an unlocked copy (P1, positive, reuse: drawio:test/e2e/locked-page-tab-menu.spec.js::T5: a locked page tab menu disables Rename and Remove, keeps Move; Duplicate gives an unlocked copy)
- [TC-009](test-cases/TC-009.md) Undo and redo on a locked page leave it unchanged; undo on an unlocked page still works; lock and unlock are not in the undo history (P1, positive, new)
- [TC-013](test-cases/TC-013.md) On a read-only diagram the tab menu of a locked page offers neither Lock page nor Unlock page, and the lock icon is still shown (P1, negative, reuse: drawio:test/e2e/locked-tab-themes.spec.js::T10 (read-only): a locked tab shows the icon and its menu offers neither Lock nor Unlock page)
- [TC-014](test-cases/TC-014.md) In the default theme a locked page tab shows the lock icon with tooltip Locked and its menu offers Unlock page, not Lock page (P1, positive, reuse: drawio:test/e2e/locked-tab-themes.spec.js::T10 (default theme): a locked tab shows the icon and its menu offers Unlock page)
- [TC-015](test-cases/TC-015.md) In the simple theme a locked page tab shows the lock icon and its menu offers Unlock page, not Lock page (P2, positive, update: drawio:test/e2e/locked-tab-themes.spec.js::T10 (simple theme): a locked tab shows the icon and its menu offers Unlock page)
- [TC-016](test-cases/TC-016.md) In the sketch theme the locked page's footer page list shows the lock icon labelled Locked (P2, positive, reuse: drawio:test/e2e/locked-tab-themes.spec.js::T10 (sketch theme): the footer page list shows the lock icon on the locked page)
- [TC-017](test-cases/TC-017.md) A refused double-click or Delete on a locked page shows the hint once; a second refused gesture on the same page shows no second hint (P1, negative, new)
- [TC-018](test-cases/TC-018.md) The page lock texts are English and none of them calls the lock secure or a permission (P2, positive, new)
- [TC-019](test-cases/TC-019.md) On a locked page paste and undo leave the page unchanged, and the file with the locked page still opens and is usable (P2, negative, new)
- [TC-020](test-cases/TC-020.md) With one locked page, its Rename and Remove are disabled and a newly added page is editable (P2, negative, new)
- [TC-021](test-cases/TC-021.md) With all pages locked no page accepts an edit, and a page added afterwards is unlocked and editable (P2, negative, new)
- [TC-022](test-cases/TC-022.md) Locking a page other than the current one leaves the current page editable (P2, positive, new)
- [TC-023](test-cases/TC-023.md) A page locked while its text editor is open on one of its shapes cancels the edit and keeps the text unchanged (P3, negative, new)
- [TC-026](test-cases/TC-026.md) A whole-file lock still disables editing and page actions, and a page lock change does not alter the whole-file lock (P2, negative, new)
- [TC-027](test-cases/TC-027.md) On an unlocked page the tab menu still renames, moves, duplicates and removes a page (P2, positive, new)
- [TC-028](test-cases/TC-028.md) On an unlocked page the cell-level lock action still locks a shape, and the shape keeps its locked style (P3, positive, new)

## Traceability
- [Traceability matrix](traceability-matrix.md), [Coverage report](coverage-report.md)

| Items | Total | Testable | Covered by test cases | Unit level | Manual | Covered elsewhere | Blocked | Untestable | Not covered (explained) | Not covered (unexplained) |
|---|---|---|---|---|---|---|---|---|---|---|
| Acceptance criteria | 12 | 12 | 11 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Functional requirements | 18 | 17 | 17 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| Non-functional requirements | 5 | 3 | 3 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| Edge cases | 9 | 8 | 7 | 1 | 0 | 0 | 0 | 1 | 0 | 0 |
| Technical requirements | 8 | 8 | 0 | 8 | 0 | 0 | 0 | 0 | 0 | 0 |
| Regression targets | 4 | 4 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Risks | 8 | 8 | 5 | 0 | 0 | 0 | 0 | 0 | 3 | 0 |

## Final status
- Status: approved
- Reason: every blocking check passes (Existing tests not found 0, Spec ID problems 0, ID changes 0, acceptance criteria not covered (unexplained) 0); review.md says "Status: done"; the specification is unchanged since d181f91 (git diff of specs/001-page_lock/ is empty).
- Open questions for review: 6
- Disputed P1 cases: TC-008 (Q-01), TC-017 (Q-05)

## Questions for review
- Q-01: the spec says "Delete" for a locked page's tab menu entry; the code has "Remove {1}" = "Remove Page" (src/main/webapp/resources/dia.txt:897, src/main/webapp/js/diagramly/Pages.js:4564) → the plan follows "Remove Page" as the disabled entry; cases: TC-008, TC-020
- Q-02: the spec does not say what the sketch theme shows for a locked page; implementation.md Q13 says only the footer page list shows the lock icon, with no Lock page or Unlock page item → the plan follows the footer icon only; cases: TC-016
- Q-03: the spec's FR-005 (spec.md:38) names show or hide of layers as refused, and the spec's Assumptions (spec.md:134) say blocked on a locked page; the code was not checked for it → the plan follows "blocked" (analyst default); cases: TC-004
- Q-04: the spec's Clarifications say a lock by one user reaches the other users during the session; the status.md Q2 default is to propagate it, not only on load → the plan follows propagation during the session; cases: TC-025
- Q-05: the spec says the hint is "shown once"; implementation.md Q12 says once per page switch (Pages.js:2267 resets the flag) → the plan follows once per page switch; cases: TC-017
- Q-06: the spec (EC-4) says a page locked during a text edit cancels the edit; the spec does not say whether the tab menu of the page can be used while the text editor is open; the code's setPageLock (src/main/webapp/js/diagramly/Pages.js:2470-2478) stops the editor → the plan assumes the menu is reachable and the lock closes the editor; cases: TC-023

## Open findings
- TC-008 Sources: "Remove Page" and "Rename Page" are composed from removeIt, renameIt and page=Page, so the literal text is not in the files given (explained; does not block).
- review.md "## Open": Reanalyze for TR-004, TR-005, TR-006, TR-008 (Unit level, results visible on screen) was not applied, per the person's rework of 09:36 that says to ignore Reanalyze lines; the reason is in analysis.md Process notes (does not block).
