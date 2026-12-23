# Traceability matrix

Story: page_lock (issue: https://github.com/OlgaMatsyk/drawio/issues/4, merge request: https://github.com/OlgaMatsyk/drawio/pull/5, specification: specs/001-page_lock/spec.md)
Spec at: d181f9114e019438088d986e402edd28eed597d7
Test cases pass: 1

## Matrix

| AC id | Requirement id | Test case id | Automation | Tool | Repository | Automated test |
|---|---|---|---|---|---|---|
| AC-1 | FR-001 | [TC-001](test-cases/TC-001.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt |
| AC-1 | FR-002 | [TC-001](test-cases/TC-001.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt |
| AC-1 | FR-011 | [TC-001](test-cases/TC-001.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt |
| AC-2 | FR-003 | [TC-002](test-cases/TC-002.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-page-from-tab.spec.js::T2: Unlock page asks first; Cancel keeps the lock, confirming removes the icon |
| AC-5 | FR-007 | [TC-003](test-cases/TC-003.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-page-tab-menu.spec.js::T5: a locked page tab menu disables Rename and Remove, keeps Move; Duplicate gives an unlocked copy |
| AC-10 | - | [TC-004](test-cases/TC-004.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-tab-themes.spec.js::T10 (read-only): a locked tab shows the icon and its menu offers neither Lock nor Unlock page |
| - | FR-004 | [TC-005](test-cases/TC-005.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | FR-016 | [TC-005](test-cases/TC-005.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | FR-018 | [TC-005](test-cases/TC-005.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | NFR-004 | [TC-005](test-cases/TC-005.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | RISK-001 | [TC-005](test-cases/TC-005.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | RISK-003 | [TC-005](test-cases/TC-005.md) | E2E/UI | Playwright (browser) | drawio |  |
| AC-6 | FR-009 | [TC-006](test-cases/TC-006.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | RISK-002 | [TC-006](test-cases/TC-006.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | RISK-006 | [TC-006](test-cases/TC-006.md) | E2E/UI | Playwright (browser) | drawio |  |
| AC-7 | FR-011 | [TC-007](test-cases/TC-007.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T7: a lock is saved as locked="1" on its page and reopens locked |
| AC-7 | FR-012 | [TC-007](test-cases/TC-007.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T7: a lock is saved as locked="1" on its page and reopens locked |
| - | NFR-003 | [TC-007](test-cases/TC-007.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T7: a lock is saved as locked="1" on its page and reopens locked |
| AC-8 | FR-013 | [TC-008](test-cases/TC-008.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T8: a file with no locked attribute is saved without one |
| AC-9 | FR-014 | [TC-009](test-cases/TC-009.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock |
| - | EC-6 | [TC-009](test-cases/TC-009.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock |
| AC-3 | FR-005 | [TC-010](test-cases/TC-010.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/refused-edits-locked-page.spec.js::T3: refused edits on a locked page; the same paths on the unlocked page 1 still work |
| AC-3 | FR-010 | [TC-010](test-cases/TC-010.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/refused-edits-locked-page.spec.js::T3: refused edits on a locked page; the same paths on the unlocked page 1 still work |
| - | FR-006 | [TC-011](test-cases/TC-011.md) | E2E/UI | Playwright (browser) | drawio |  |
| AC-4 | FR-008 | [TC-012](test-cases/TC-012.md) | E2E/UI | Playwright (browser) | drawio |  |
| AC-11 | FR-015 | [TC-013](test-cases/TC-013.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | RISK-007 | [TC-013](test-cases/TC-013.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | EC-5 | [TC-014](test-cases/TC-014.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-reaches-other-client.spec.js::T13: a page lock change is sent as a locked attribute and applied by a second client |
| - | RISK-005 | [TC-014](test-cases/TC-014.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-reaches-other-client.spec.js::T13: a page lock change is sent as a locked attribute and applied by a second client |
| - | EC-1 | [TC-015](test-cases/TC-015.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | EC-2 | [TC-016](test-cases/TC-016.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | EC-3 | [TC-017](test-cases/TC-017.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | EC-4 | [TC-018](test-cases/TC-018.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | EC-8 | [TC-019](test-cases/TC-019.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | EC-9 | [TC-020](test-cases/TC-020.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | NFR-002 | [TC-021](test-cases/TC-021.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | REG-001 | [TC-022](test-cases/TC-022.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | REG-002 | [TC-023](test-cases/TC-023.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | REG-003 | [TC-024](test-cases/TC-024.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | REG-004 | [TC-025](test-cases/TC-025.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | FR-014 | - | - | Playwright (browser), test/playwright.config.js | drawio | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock |
| - | TR-001 | - | - | node:test (node --test), no DOM | drawio | drawio:test/unit/page-lock.test.js::locked="1" reads as locked |
| - | TR-002 | - | - | node:test (node --test), no DOM | drawio | drawio:test/unit/page-lock.test.js::any other locked value reads as unlocked and is kept on save |
| - | TR-003 | - | - | Playwright (browser), test/playwright.config.js | drawio | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock |
| - | TR-004 | - | - | node:test (node --test), no DOM | drawio | drawio:test/unit/page-lock.test.js::setPageLocked(true) writes locked="1" and setPageLocked(false) removes it |
| - | TR-005 | - | - | node:test (node --test), no DOM | drawio | drawio:test/unit/page-lock-sync-and-strings.test.js::the page attribute sync applies locked="1" and clears it on an empty value |
| - | TR-006 | - | - | node:test (node --test), no DOM | drawio | drawio:test/unit/page-lock-pages.test.js::duplicate of a locked page gives an unlocked copy and keeps the original locked |

## Not covered

- RISK-004 (Manual diff check)
- RISK-008 (older application version, out of scope)
- NFR-001 (untestable, see analysis.md)
- NFR-005 (untestable, see analysis.md)
- EC-7 (untestable, see analysis.md)

## Item IDs

Item IDs and TC IDs are fixed: later workflows keep them, never renumber them and never give one of them another meaning; a new item or case takes the next free number. Spec ID is the ID the specification or the project rules give the item ("-" when the ID is the test plan's own): a test title carries the Spec ID, never the item ID. This list is part of the test plan: Matrix Update leaves it as it is.

- AC-1: Spec ID AC-1; Acceptance criteria; Given an editable diagram, when the user chooses "Lock page" on an unlocked tab, the page locks with no prompt, its tab shows the lock icon with tooltip "Locked", and the file is marked changed
- AC-2: Spec ID AC-2; Acceptance criteria; Given a locked page, when the user chooses "Unlock page", the prompt "Unlock this page?" is shown; on confirm the page unlocks and the icon disappears; on cancel nothing changes
- AC-3: Spec ID AC-3; Acceptance criteria; Given a locked page, when the user tries each editing path of FR-005 and FR-006, the page XML is unchanged after every attempt, and the same path on an unlocked page changes that page
- AC-4: Spec ID AC-4; Acceptance criteria; Given a locked page, when the user selects, copies, exports in every File > Export format and prints, each action works and its output contains the locked page's shapes
- AC-5: Spec ID AC-5; Acceptance criteria; Given a locked page, when the user opens its tab menu, Rename and Delete are disabled, Move and Duplicate work, and the Duplicate copy is unlocked
- AC-6: Spec ID AC-6; Acceptance criteria; Given a page edited and then locked, when the user presses Undo and Redo several times, the locked page does not change
- AC-7: Spec ID AC-7; Acceptance criteria; Given a file with a locked page, when the user saves, closes and reopens it, the saved file has locked="1" on that page's diagram element and on no other, and the page opens locked
- AC-8: Spec ID AC-8; Acceptance criteria; Given a file saved from main before the change, when the user opens and saves it without changes, the saved content is the same and no page is locked
- AC-9: Spec ID AC-9; Acceptance criteria; Given a locked page with cell-level locked shapes and no whole-file lock, when the user unlocks the page, those shapes stay locked and the mxfile element gets no locked attribute
- AC-10: Spec ID AC-10; Acceptance criteria; Given a read-only diagram, when the user right-clicks a page tab, neither "Lock page" nor "Unlock page" is shown, and locked pages still show their lock icon
- AC-11: Spec ID AC-11; Acceptance criteria; Given a locked page, when the user double-clicks a shape or presses Delete, nothing changes and the hint "This page is locked. Right-click its tab to unlock it." is shown once
- AC-12: Spec ID AC-12; Acceptance criteria; Given the change as a diff against main, all changed files are under src/main/webapp/js or the strings resource, no cloud integration, sync or desktop file is changed, and no changed line is whitespace-only
- FR-001: Spec ID FR-001; Functional requirements; Page tab menu shows "Lock page" on an unlocked page and "Unlock page" on a locked page, only when the diagram is editable
- FR-002: Spec ID FR-002; Functional requirements; Choosing "Lock page" locks at once with no prompt, for any page of the file
- FR-003: Spec ID FR-003; Functional requirements; Choosing "Unlock page" asks "Unlock this page?"; unlocks only on confirm
- FR-004: Spec ID FR-004; Functional requirements; Locked page shows a lock icon on its tab with tooltip and accessible name "Locked", in every theme with page tabs and on non-current tabs
- FR-005: Spec ID FR-005; Functional requirements; On a locked page every content change is refused on every editing path; the controls are disabled
- FR-006: Spec ID FR-006; Functional requirements; On a locked page the page settings (background, grid, guides, page view, page size, scale, style options) do not change
- FR-007: Spec ID FR-007; Functional requirements; On a locked page Rename and Delete are disabled; Move and Duplicate work; the Duplicate copy is unlocked
- FR-008: Spec ID FR-008; Functional requirements; On a locked page select, copy, export, print, zoom, pan, links, tooltips, page switch and Find without replace work
- FR-009: Spec ID FR-009; Functional requirements; Undo and redo never change a locked page; lock and unlock are not in the undo history
- FR-010: Spec ID FR-010; Functional requirements; Changes on unlocked pages work as before while other pages are locked
- FR-011: Spec ID FR-011; Functional requirements; Lock and unlock mark the file modified; the state is written with the next save, including autosave
- FR-012: Spec ID FR-012; Functional requirements; Lock state is locked="1" on the diagram element; it survives save, reopen, Save as and sharing
- FR-013: Spec ID FR-013; Functional requirements; A file with no locked attribute on its diagram elements opens and saves with the same content
- FR-014: Spec ID FR-014; Functional requirements; Whole-file lock and cell-level lock keep their behaviour; page lock and unlock change no cell lock and no file lock
- FR-015: Spec ID FR-015; Functional requirements; A refused gesture with no disabled control changes nothing and shows the hint, at most once per page switch
- FR-016: Spec ID FR-016; Functional requirements; New user-visible text is English, from the strings resource: "Lock page", "Unlock page", "Unlock this page?", the hint
- FR-017: Spec ID FR-017; Functional requirements; Changes limited to page, editing, file-format and strings code under src/main/webapp/js, the strings resource, test/unit/, test/e2e/, test/fixtures/ and test/package.json; DiffSync.js only for the lock attribute
- FR-018: Spec ID FR-018; Functional requirements; No text, dialog or documentation of the feature calls the lock secure or a permission
- NFR-001: Spec ID -; Non-functional requirements; Performance: the lock check is a flag lookup; switching pages and unlocked edits are not noticeably slower
- NFR-002: Spec ID -; Non-functional requirements; Reliability: no editing path, including undo, redo and paste, changes a locked page; a lock failure never prevents opening a file
- NFR-003: Spec ID -; Non-functional requirements; Compatibility: files without locks behave as FR-013; files with locks open locked in this app
- NFR-004: Spec ID -; Non-functional requirements; Accessibility: the lock icon has the accessible name "Locked"; disabled controls are reported as disabled
- NFR-005: Spec ID -; Non-functional requirements; Privacy: no data is sent to a server; the lock state lives in the file
- EC-1: Spec ID -; Edge cases; One page, locked: it cannot be edited, renamed or deleted; a new page can be added and edited
- EC-2: Spec ID -; Edge cases; All pages locked: none can be edited; a new page added is unlocked
- EC-3: Spec ID -; Edge cases; A page that is not the current page is locked: the current page stays editable
- EC-4: Spec ID -; Edge cases; Page locked while a text editor is open on one of its shapes: the edit is cancelled and the text unchanged
- EC-5: Spec ID -; Edge cases; Real-time collaboration: a lock made by one user is seen by the other users, whose page becomes read-only
- EC-6: Spec ID -; Edge cases; Cell-level locked shapes on a page remain locked after the page is unlocked
- EC-7: Spec ID -; Edge cases; File opened in an older app version: the page is editable there; a save there may drop the lock (accepted)
- EC-8: Spec ID -; Edge cases; Export of all pages or printing of all pages with a locked page: the locked page is included
- EC-9: Spec ID -; Edge cases; locked attribute with a value other than "1": the page is unlocked and the value is kept on save
- TR-001: Spec ID -; Technical requirements; locked="1" on a diagram element reads as a locked page; no attribute reads as unlocked
- TR-002: Spec ID -; Technical requirements; Any other locked value reads as unlocked and is kept unchanged on save
- TR-003: Spec ID -; Technical requirements; The page lock is independent of the mxfile locked attribute and of cell locked styles
- TR-004: Spec ID -; Technical requirements; setPageLocked(true) writes locked="1"; setPageLocked(false) removes it
- TR-005: Spec ID -; Technical requirements; A lock change is sent as a page attribute update in DiffSync; an empty value clears it
- TR-006: Spec ID -; Technical requirements; Duplicate of a locked page gives an unlocked copy; the original stays locked
- REG-001: Spec ID -; Regression targets; Whole-file lock on mxfile makes the whole diagram read-only
- REG-002: Spec ID -; Regression targets; Cell-level lock action and locked style keep working
- REG-003: Spec ID -; Regression targets; Undo and redo on unlocked pages keep working
- REG-004: Spec ID -; Regression targets; Selection, copy and export of unlocked pages keep working
- RISK-001: Spec ID -; Risks; The footer lock icon of the simple and sketch themes is in Menus.js, which plan.md S3 does not name; the behaviour changes outside the plan's paths
- RISK-002: Spec ID -; Risks; grapheditor/EditorUi.js changed the undo guard, outside plan S4 paths
- RISK-003: Spec ID -; Risks; Sketch theme has no page tab menu; Lock page and Unlock page are not reachable there, while the spec says the item is in every theme with page tabs
- RISK-004: Spec ID -; Risks; AC-12 as the feature file writes it lists no test paths and no DiffSync.js, but the change touches both; the check fails as written
- RISK-005: Spec ID -; Risks; Real-time propagation of the lock (EC-5) is an assumed answer; the expected result of the other client depends on it
- RISK-006: Spec ID -; Risks; Undo refusal (refused step with hint) is an assumed answer; the expected result of undo on a locked page depends on it
- RISK-007: Spec ID -; Risks; The hint of FR-015 is assumed to show at most once per page switch; no test asserts "once"
- RISK-008: Spec ID -; Risks; Lock state on a file opened and saved by an older app version may be dropped; a test cannot cover it in this repository
