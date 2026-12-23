# Traceability matrix

Story: page_lock (issue: https://github.com/OlgaMatsyk/drawio/issues/4, merge request: https://github.com/OlgaMatsyk/drawio/pull/5, specification: specs/001-page_lock/spec.md)
Spec at: d181f9114e019438088d986e402edd28eed597d7
Test cases pass: 2

## Matrix

| AC id | Requirement id | Test case id | Automation | Tool | Repository | Automated test |
|---|---|---|---|---|---|---|
| AC-1 | FR-001 | [TC-001](test-cases/TC-001.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt |
| AC-1 | FR-002 | [TC-001](test-cases/TC-001.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt |
| AC-1 | FR-004 | [TC-001](test-cases/TC-001.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt |
| AC-1 | FR-011 | [TC-001](test-cases/TC-001.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt |
| - | NFR-004 | [TC-001](test-cases/TC-001.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt |
| AC-2 | FR-003 | [TC-002](test-cases/TC-002.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-page-from-tab.spec.js::T2: Unlock page asks first; Cancel keeps the lock, confirming removes the icon |
| AC-2 | FR-016 | [TC-002](test-cases/TC-002.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-page-from-tab.spec.js::T2: Unlock page asks first; Cancel keeps the lock, confirming removes the icon |
| AC-3 | FR-005 | [TC-003](test-cases/TC-003.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/refused-edits-locked-page.spec.js::T3: refused edits on a locked page; the same paths on the unlocked page 1 still work |
| AC-3 | FR-010 | [TC-003](test-cases/TC-003.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/refused-edits-locked-page.spec.js::T3: refused edits on a locked page; the same paths on the unlocked page 1 still work |
| - | NFR-002 | [TC-003](test-cases/TC-003.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/refused-edits-locked-page.spec.js::T3: refused edits on a locked page; the same paths on the unlocked page 1 still work |
| - | RISK-002 | [TC-003](test-cases/TC-003.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/refused-edits-locked-page.spec.js::T3: refused edits on a locked page; the same paths on the unlocked page 1 still work |
| AC-4 | FR-008 | [TC-004](test-cases/TC-004.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-page-allowed.spec.js::T4: on a locked page selection, zoom, copy and export still work and the locked rectangle is exported |
| - | REG-003 | [TC-004](test-cases/TC-004.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-page-allowed.spec.js::T4: on a locked page selection, zoom, copy and export still work and the locked rectangle is exported |
| AC-5 | FR-007 | [TC-005](test-cases/TC-005.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-page-tab-menu.spec.js::T5: a locked page tab menu disables Rename and Remove, keeps Move; Duplicate gives an unlocked copy |
| AC-6 | FR-009 | [TC-006](test-cases/TC-006.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/undo-locked-page.spec.js::T6: undo on a locked page does nothing and undo on an unlocked page works |
| AC-7 | FR-012 | [TC-007](test-cases/TC-007.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T7: a lock is saved as locked="1" on its page and reopens locked |
| AC-8 | FR-013 | [TC-008](test-cases/TC-008.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T8: a file with no locked attribute is saved without one |
| - | NFR-003 | [TC-008](test-cases/TC-008.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T8: a file with no locked attribute is saved without one |
| - | REG-005 | [TC-008](test-cases/TC-008.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T8: a file with no locked attribute is saved without one |
| AC-9 | FR-014 | [TC-009](test-cases/TC-009.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock |
| - | EC-9 | [TC-009](test-cases/TC-009.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock |
| - | TR-003 | [TC-009](test-cases/TC-009.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock |
| - | REG-001 | [TC-009](test-cases/TC-009.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock |
| - | REG-002 | [TC-009](test-cases/TC-009.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock |
| AC-10 | FR-001 | [TC-010](test-cases/TC-010.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-tab-themes.spec.js::T10 (read-only): a locked tab shows the icon and its menu offers neither Lock nor Unlock page |
| - | RISK-003 | [TC-013](test-cases/TC-013.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-tab-themes.spec.js::T10 (sketch theme): the footer page list shows the lock icon on the locked page |
| AC-11 | FR-015 | [TC-014](test-cases/TC-014.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-page-delete-hint.spec.js::T11: a refused double-click or Delete on a locked page shows the hint |
| - | EC-8 | [TC-015](test-cases/TC-015.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-reaches-other-client.spec.js::T13: a page lock change is sent as a locked attribute and applied by a second client |
| - | RISK-004 | [TC-015](test-cases/TC-015.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-reaches-other-client.spec.js::T13: a page lock change is sent as a locked attribute and applied by a second client |
| - | FR-006 | [TC-016](test-cases/TC-016.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | RISK-001 | [TC-016](test-cases/TC-016.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | EC-1 | [TC-017](test-cases/TC-017.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | EC-2 | [TC-017](test-cases/TC-017.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | EC-4 | [TC-018](test-cases/TC-018.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | EC-11 | [TC-019](test-cases/TC-019.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | EC-7 | [TC-022](test-cases/TC-022.md) | E2E/UI | Playwright (browser) | drawio |  |
| - | EC-12 | - | - | node:test (Node built-in runner) | drawio | drawio:test/unit/page-lock.test.js::any other locked value reads as unlocked and is kept on save |
| - | TR-001 | - | - | node:test (Node built-in runner) | drawio | drawio:test/unit/page-lock.test.js::locked="1" reads as locked |
| - | TR-002 | - | - | node:test (Node built-in runner) | drawio | drawio:test/unit/page-lock.test.js::any other locked value reads as unlocked and is kept on save |
| - | TR-004 | - | - | node:test (Node built-in runner) | drawio | drawio:test/unit/page-lock-sync-and-strings.test.js::the page attribute sync applies locked="1" and clears it on an empty value |

## Not covered

- REG-004 (Rename, Remove and Duplicate on unlocked pages: no E2E case in pass 2; the unit test on duplicate of an unlocked page covers the copy only)
- RISK-005 (undo or redo over a step that spans two pages: no case; the existing test T6 covers one page only)
- RISK-006 (the feature file names drawio-clean for AC-12 while the repository has src/main/webapp/js: a question for analysis.md, not product behaviour; no case can check it)
- RISK-007 (the feature file lists no test/ paths for AC-12; AC-12 is a repository check at Level Manual, so no case)

## Item IDs

Item IDs and TC IDs are fixed: later workflows keep them, never renumber them and never give one of them another meaning; a new item or case takes the next free number. Spec ID is the ID the specification or the project rules give the item ("-" when the ID is the test plan's own): a test title carries the Spec ID, never the item ID. This list is part of the test plan: Matrix Update leaves it as it is.

- AC-1: Spec ID AC-1; Acceptance criteria; Lock page on an unlocked page without a prompt; tab shows lock icon, tooltip Locked; file marked changed
- AC-2: Spec ID AC-2; Acceptance criteria; Unlock page asks Unlock this page?; confirm unlocks and removes icon; cancel changes nothing
- AC-3: Spec ID AC-3; Acceptance criteria; Each editing path of FR-005 and FR-006 leaves the locked page XML unchanged; the same path changes an unlocked page
- AC-4: Spec ID AC-4; Acceptance criteria; Select, copy, export in every File export format, and print work on a locked page; output contains its shapes
- AC-5: Spec ID AC-5; Acceptance criteria; Rename and Delete disabled on a locked page; Move and Duplicate work; the copy is unlocked
- AC-6: Spec ID AC-6; Acceptance criteria; Undo and Redo never change a locked page
- AC-7: Spec ID AC-7; Acceptance criteria; Save, close, reopen: locked="1" on that diagram only; page opens locked
- AC-8: Spec ID AC-8; Acceptance criteria; File saved from main with no edits: same content, no page locked
- AC-9: Spec ID AC-9; Acceptance criteria; Unlocking a page keeps cell-locked shapes locked; mxfile gets no locked attribute
- AC-10: Spec ID AC-10; Acceptance criteria; Read-only diagram: neither Lock page nor Unlock page shown; locked pages still show the icon
- AC-11: Spec ID AC-11; Acceptance criteria; Double-click or Delete on a locked page changes nothing and shows the hint once
- AC-12: Spec ID AC-12; Acceptance criteria; Diff against main: only under src/main/webapp/js or the strings resource; no cloud, sync or desktop file except the lock sync; no whitespace-only line
- FR-001: Spec ID FR-001; Functional requirements; Lock page and Unlock page in the existing page tab menu; shown only when the diagram is editable
- FR-002: Spec ID FR-002; Functional requirements; Lock page locks at once without a prompt, for any page
- FR-003: Spec ID FR-003; Functional requirements; Unlock page asks Unlock this page? through the existing confirm; cancel keeps the lock
- FR-004: Spec ID FR-004; Functional requirements; Locked page shows a lock icon with tooltip and accessible name Locked, in every theme with page tabs and on non-current tabs
- FR-005: Spec ID FR-005; Functional requirements; Every content change is refused on a locked page: insert, move, resize, delete, cut, text, style, Edit Data, Edit Link, Edit Tooltip, arrange, layers, Find and Replace replace, cell lock; controls disabled
- FR-006: Spec ID FR-006; Functional requirements; Page settings do not change on a locked page: background, grid, guides, page view, page size, page scale, style options
- FR-007: Spec ID FR-007; Functional requirements; Rename and Delete disabled on a locked page; Move and Duplicate work; the copy is unlocked and the original stays locked
- FR-008: Spec ID FR-008; Functional requirements; Selection, copy, copy as image or SVG, export, print, zoom, pan, links, tooltips, page switch and Find without replace work on a locked page
- FR-009: Spec ID FR-009; Functional requirements; Undo and redo never change a locked page; lock and unlock are not in undo history
- FR-010: Spec ID FR-010; Functional requirements; Changes on unlocked pages work while other pages are locked
- FR-011: Spec ID FR-011; Functional requirements; Lock and unlock mark the file modified; written with the next save, including autosave
- FR-012: Spec ID FR-012; Functional requirements; Lock stored as locked="1" on the diagram element; survives save, reopen, Save as, other computer or user
- FR-013: Spec ID FR-013; Functional requirements; A file with no locked attribute opens and saves with the same content
- FR-014: Spec ID FR-014; Functional requirements; Whole-file lock and cell-level lock keep their behaviour; page lock and unlock do not change cell locks
- FR-015: Spec ID FR-015; Functional requirements; Refused gesture with no disabled control shows the hint, at most once per page switch
- FR-016: Spec ID FR-016; Functional requirements; New user-visible text is English from the strings resource
- FR-017: Spec ID FR-017; Functional requirements; Scope: only src/main/webapp/js, the strings resource and the test folders; DiffSync.js only for the lock attribute; desktop and cloud unchanged
- FR-018: Spec ID FR-018; Functional requirements; No text calls the lock secure or a permission
- NFR-001: Spec ID -; Non-functional requirements; Performance: the lock check is a flag lookup; no noticeable slowdown
- NFR-002: Spec ID -; Non-functional requirements; Reliability: no editing path including undo, redo and paste changes a locked page; a failure in lock code never blocks opening
- NFR-003: Spec ID -; Non-functional requirements; Compatibility: files without locks behave as FR-013; files with locks open locked
- NFR-004: Spec ID -; Non-functional requirements; Accessibility: the lock icon has an accessible name; disabled controls are reported as disabled
- NFR-005: Spec ID -; Non-functional requirements; Privacy: no data is sent to a server
- EC-1: Spec ID -; Edge cases; One page, locked: no edit, rename or delete; a new page can be added and edited
- EC-2: Spec ID -; Edge cases; All pages locked: no edit; a new page is unlocked
- EC-4: Spec ID -; Edge cases; A page other than the current one is locked: the current page stays editable
- EC-7: Spec ID -; Edge cases; A text editor open on a shape when its page is locked: the edit is cancelled, text unchanged
- EC-8: Spec ID -; Edge cases; Real-time collaboration: another user sees the lock and the page becomes read-only for them
- EC-9: Spec ID -; Edge cases; Cell-locked shapes on a page that is unlocked remain locked
- EC-10: Spec ID -; Edge cases; Older app version opens the page editable; a save by it may drop the lock (accepted)
- EC-11: Spec ID -; Edge cases; Export of all pages or printing all pages includes the locked page
- EC-12: Spec ID -; Edge cases; locked value other than 1 is read as unlocked and kept unchanged on save
- TR-001: Spec ID -; Technical requirements; locked="1" on a diagram element marks the page locked; no attribute means unlocked
- TR-002: Spec ID -; Technical requirements; Other values of locked are read as unlocked and kept as they are
- TR-003: Spec ID -; Technical requirements; The page lock does not change the cell locked style of any shape and does not touch mxfile locked
- TR-004: Spec ID -; Technical requirements; Collaboration sends the lock as a page attribute update with the same string
- REG-001: Spec ID -; Regression targets; Whole-file lock on mxfile keeps its behaviour and is not changed by a page lock
- REG-002: Spec ID -; Regression targets; Cell-level lock action and locked style keep their behaviour
- REG-003: Spec ID -; Regression targets; Selection, copy, export, zoom and pan on a locked page keep working
- REG-004: Spec ID -; Regression targets; Rename, Remove and Duplicate on unlocked pages keep their behaviour
- REG-005: Spec ID -; Regression targets; Files without locked attributes open and save with the same content
- RISK-001: Spec ID -; Risks; The guard is tested by calling graph methods and action states directly, not real gestures; paste, drop, Edit Data, layers, Find and Replace and page settings have no test, so a path may stay open
- RISK-002: Spec ID -; Risks; grapheditor/EditorUi.js is changed but not named in plan.md S4 paths
- RISK-003: Spec ID -; Risks; The sketch theme has no Lock page or Unlock page item; only the footer icon is shown
- RISK-004: Spec ID -; Risks; Lock propagation to other users goes through DiffSync; only one client pair is tested
- RISK-005: Spec ID -; Risks; Undo and redo refuse a step that touches a locked page; a step spanning pages may still be refused
- RISK-006: Spec ID -; Risks; The feature file names drawio-clean/src/main/webapp/js for AC-12; the repository has src/main/webapp/js
- RISK-007: Spec ID -; Risks; The feature file AC-12 lists no test/ paths, while FR-017 of the spec allows them
