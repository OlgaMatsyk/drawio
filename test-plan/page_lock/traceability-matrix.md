# Traceability matrix

Story: page_lock (issue: https://github.com/OlgaMatsyk/drawio/issues/4, merge request: https://github.com/OlgaMatsyk/drawio/pull/5, specification: specs/001-page_lock/spec.md)
Spec at: d181f91
Test cases pass: 5

## Matrix

| AC id | Requirement id | Test case id | Automation | Tool | Repository | Automated test |
|---|---|---|---|---|---|---|
| AC-1 | FR-002 | [TC-001](test-cases/TC-001.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt |
| AC-1 | FR-011 | [TC-001](test-cases/TC-001.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt |
| - | NFR-004 | [TC-001](test-cases/TC-001.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt |
| AC-2 | FR-003 | [TC-002](test-cases/TC-002.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-page-from-tab.spec.js::T2: Unlock page asks first; Cancel keeps the lock, confirming removes the icon |
| AC-3 | FR-010 | [TC-003](test-cases/TC-003.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/refused-edits-locked-page.spec.js::T3: refused edits on a locked page; the same paths on the unlocked page 1 still work |
| - | FR-005 | [TC-004](test-cases/TC-004.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/refused-edits-locked-page.spec.js::On a locked page the text, style, data, link, tooltip, delete, cut, layer, cell-lock and replace paths are refused |
| - | RISK-007 | [TC-004](test-cases/TC-004.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/refused-edits-locked-page.spec.js::On a locked page the text, style, data, link, tooltip, delete, cut, layer, cell-lock and replace paths are refused |
| - | FR-006 | [TC-005](test-cases/TC-005.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/refused-edits-locked-page.spec.js::On a locked page the page settings background, grid, guides, size and scale do not change |
| AC-4 | - | [TC-006](test-cases/TC-006.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-page-allowed.spec.js::on a locked page select all, zoom, copy and each export format still work and the locked page is exported |
| - | EC-8 | [TC-006](test-cases/TC-006.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-page-allowed.spec.js::on a locked page select all, zoom, copy and each export format still work and the locked page is exported |
| - | FR-008 | [TC-007](test-cases/TC-007.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-page-allowed.spec.js::T4: on a locked page print, follow link, tooltip and Find without replace still work |
| - | RISK-008 | [TC-007](test-cases/TC-007.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-page-allowed.spec.js::T4: on a locked page print, follow link, tooltip and Find without replace still work |
| AC-5 | FR-007 | [TC-008](test-cases/TC-008.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-page-tab-menu.spec.js::T5: a locked page tab menu disables Rename and Remove, keeps Move; Duplicate gives an unlocked copy |
| AC-6 | FR-009 | [TC-009](test-cases/TC-009.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/undo-locked-page.spec.js::Undo and redo on a locked page leave it unchanged and lock or unlock is not in the undo history |
| - | RISK-002 | [TC-009](test-cases/TC-009.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/undo-locked-page.spec.js::Undo and redo on a locked page leave it unchanged and lock or unlock is not in the undo history |
| AC-7 | FR-012 | [TC-010](test-cases/TC-010.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T7: a lock is saved as locked="1" on its page and reopens locked |
| AC-8 | FR-013 | [TC-011](test-cases/TC-011.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T8: a file with no locked attribute is saved without one |
| - | NFR-003 | [TC-011](test-cases/TC-011.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T8: a file with no locked attribute is saved without one |
| - | REG-004 | [TC-011](test-cases/TC-011.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T8: a file with no locked attribute is saved without one |
| AC-9 | FR-014 | [TC-012](test-cases/TC-012.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock |
| - | EC-6 | [TC-012](test-cases/TC-012.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock |
| AC-10 | FR-001 | [TC-013](test-cases/TC-013.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-tab-themes.spec.js::T10 (read-only): a locked tab shows the icon and its menu offers neither Lock nor Unlock page |
| - | FR-004 | [TC-014](test-cases/TC-014.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-tab-themes.spec.js::T10 (default theme): a locked tab shows the icon and its menu offers Unlock page |
| - | FR-004 | [TC-015](test-cases/TC-015.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-tab-themes.spec.js::T10 (simple theme): a locked tab shows the icon and its menu offers Unlock page |
| - | FR-004 | [TC-016](test-cases/TC-016.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-tab-themes.spec.js::T10 (sketch theme): the footer page list shows the lock icon on the locked page |
| - | RISK-003 | [TC-016](test-cases/TC-016.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-tab-themes.spec.js::T10 (sketch theme): the footer page list shows the lock icon on the locked page |
| AC-11 | FR-015 | [TC-017](test-cases/TC-017.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-page-delete-hint.spec.js::a second refused double-click on the same locked page shows no second hint |
| - | FR-016 | [TC-018](test-cases/TC-018.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-texts.spec.js::the page lock texts are English and none of them calls the lock secure or a permission |
| - | FR-018 | [TC-018](test-cases/TC-018.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-texts.spec.js::the page lock texts are English and none of them calls the lock secure or a permission |
| - | NFR-002 | [TC-019](test-cases/TC-019.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/undo-locked-page.spec.js::Paste and undo on a locked page leave its XML unchanged, and page 1 still accepts an insert |
| - | EC-1 | [TC-020](test-cases/TC-020.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-page-tab-menu.spec.js::With one locked page, Rename and Remove are disabled and a newly added page is editable |
| - | EC-2 | [TC-021](test-cases/TC-021.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/locked-page-tab-menu.spec.js::With all pages locked no page accepts an edit, and a page added afterwards is unlocked and editable |
| - | EC-3 | [TC-022](test-cases/TC-022.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-page-from-tab.spec.js::Locking a page other than the current one leaves the current page editable |
| - | EC-4 | [TC-023](test-cases/TC-023.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/refused-edits-locked-page.spec.js::A page locked while its text editor is open on one of its shapes cancels the edit and keeps the text unchanged |
| - | EC-5 | [TC-025](test-cases/TC-025.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-reaches-other-client.spec.js::T13: a page lock change is sent as a locked attribute and applied by a second client |
| - | RISK-001 | [TC-025](test-cases/TC-025.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-reaches-other-client.spec.js::T13: a page lock change is sent as a locked attribute and applied by a second client |
| - | REG-001 | [TC-026](test-cases/TC-026.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/whole-file-lock.spec.js::A whole-file lock still disables editing and page actions, and a page lock change does not alter the whole-file lock |
| - | FR-014 | [TC-026](test-cases/TC-026.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/whole-file-lock.spec.js::A whole-file lock still disables editing and page actions, and a page lock change does not alter the whole-file lock |
| - | REG-003 | [TC-027](test-cases/TC-027.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/lock-page-from-tab.spec.js::On an unlocked page the tab menu still renames, moves, duplicates and removes a page |
| - | REG-002 | [TC-028](test-cases/TC-028.md) | E2E/UI | Playwright (browser) | drawio | drawio:test/e2e/cell-lock.spec.js::On an unlocked page the cell-level lock action still locks a shape, and the shape keeps its locked style |
| - | EC-9 | - | - | node:test (node --test) | drawio | drawio:test/unit/page-lock.test.js::any other locked value reads as unlocked and is kept on save |
| - | TR-001 | - | - | node:test (node --test) | drawio | drawio:test/unit/page-lock.test.js::setPageLocked(true) writes locked="1" and setPageLocked(false) removes it |
| - | TR-002 | - | - | node:test (node --test) | drawio | drawio:test/unit/page-lock.test.js::the page lock does not touch other attributes |
| - | TR-003 | - | - | node:test (node --test) | drawio | drawio:test/unit/page-lock-sync-and-strings.test.js::the page attribute sync applies locked="1" and clears it on an empty value |
| - | TR-004 | - | - | node:test (node --test) | drawio | drawio:test/unit/page-lock-pages.test.js::duplicate of a locked page gives an unlocked copy and keeps the original locked |
| - | TR-005 | - | - | node:test (node --test) | drawio | drawio:test/unit/page-lock-undo-guard.test.js::undo on a locked page is refused with the hint |
| - | TR-006 | - | - | node:test (node --test) | drawio | drawio:test/unit/page-tab-lock.test.js::appendPageLockIcon adds the lock image to the given element |
| - | TR-007 | - | - | node:test (node --test) | drawio | drawio:test/unit/page-lock-edit.test.js::the current page reports its own lock |
| - | TR-008 | - | - | node:test (node --test) | drawio | drawio:test/unit/page-lock-hint.test.js::the hint can show again after the once-flag is reset by a page switch |

## Not covered

- RISK-004 (product files changed outside the plan's paths: Menus.js and grapheditor/EditorUi.js; a file-placement fact checked by the diff review, not by a test)
- RISK-005 (spec FR-017 and the feature file AC-12 disagree on which test and sync files may change; decided by the Assumed lines of analysis.md, no expected result depends on it)
- RISK-006 (the path drawio-clean/src/main/webapp/js named by AC-12 does not exist; decided by the analysis, the diff review checks the paths)
- FR-017 (untestable, see analysis.md)
- NFR-001 (untestable, see analysis.md)
- NFR-005 (untestable, see analysis.md)
- EC-7 (untestable, see analysis.md)

## Item IDs

Item IDs and TC IDs are fixed: later workflows keep them, never renumber them and never give one of them another meaning; a new item or case takes the next free number. Spec ID is the ID the specification or the project rules give the item ("-" when the ID is the test plan's own): a test title carries the Spec ID, never the item ID. This list is part of the test plan: Matrix Update leaves it as it is.

- AC-1: Spec ID AC-1; Acceptance criteria; Given an editable diagram, lock an unlocked page from its tab menu: no prompt, tab shows lock icon with tooltip "Locked", file marked changed
- AC-2: Spec ID AC-2; Acceptance criteria; Given a locked page, "Unlock page" asks "Unlock this page?"; confirm unlocks and removes the icon; cancel changes nothing
- AC-3: Spec ID AC-3; Acceptance criteria; Given a locked page, every editing path of FR-5 and FR-6 leaves the page XML unchanged; the same path on an unlocked page changes it
- AC-4: Spec ID AC-4; Acceptance criteria; Given a locked page, select, copy, export every format and print: each works and the output contains the locked page's shapes
- AC-5: Spec ID AC-5; Acceptance criteria; Given a locked page, its tab menu disables "Rename" and "Delete", keeps "Move" and "Duplicate"; the Duplicate copy is unlocked
- AC-6: Spec ID AC-6; Acceptance criteria; Given an edited then locked page, Undo and Redo several times leave the locked page unchanged
- AC-7: Spec ID AC-7; Acceptance criteria; Given a file with a locked page, save, close and reopen: locked="1" on that diagram only, and the page opens locked
- AC-8: Spec ID AC-8; Acceptance criteria; Given a file saved before the change, open and save without changes: same content, no page locked
- AC-9: Spec ID AC-9; Acceptance criteria; Given a locked page with cell-level locked shapes in a file without the whole-file lock, unlock the page: shapes stay locked and mxfile gets no locked attribute
- AC-10: Spec ID AC-10; Acceptance criteria; Given a read-only diagram, the tab menu shows neither "Lock page" nor "Unlock page"; locked pages still show their lock icon
- AC-11: Spec ID AC-11; Acceptance criteria; Given a locked page, double-click a shape or press Delete: nothing changes and the hint "This page is locked. Right-click its tab to unlock it." is shown once
- AC-12: Spec ID AC-12; Acceptance criteria; Given the diff against dev, all changed files are under src/main/webapp/js or the strings resource, no cloud, sync or desktop file, no whitespace-only line
- FR-001: Spec ID FR-001; Functional requirements; Lock page and Unlock page in the existing page tab menu, shown only when the diagram is editable
- FR-002: Spec ID FR-002; Functional requirements; Lock page locks the page at once, without prompt, for any page of the file
- FR-003: Spec ID FR-003; Functional requirements; Unlock page asks "Unlock this page?"; cancel leaves the page locked
- FR-004: Spec ID FR-004; Functional requirements; Locked page shows a lock icon on its tab with tooltip and accessible name "Locked", in every theme that shows tabs
- FR-005: Spec ID FR-005; Functional requirements; While locked, every content change is refused on every editing path listed
- FR-006: Spec ID FR-006; Functional requirements; While locked, page settings (background, grid, guides, view, size, scale, style options) do not change
- FR-007: Spec ID FR-007; Functional requirements; On a locked page Rename and Delete are disabled; Move and Duplicate work; the Duplicate copy is unlocked
- FR-008: Spec ID FR-008; Functional requirements; On a locked page selection, copy, export, print, zoom, pan, links, tooltips, page switch and Find without replace work
- FR-009: Spec ID FR-009; Functional requirements; Undo and redo never change a locked page; lock and unlock are not in the undo history
- FR-010: Spec ID FR-010; Functional requirements; Changes on unlocked pages work as before while other pages are locked
- FR-011: Spec ID FR-011; Functional requirements; Locking and unlocking mark the file changed; the state is written with the next save
- FR-012: Spec ID FR-012; Functional requirements; The lock is stored as locked="1" on the page's diagram element and survives save, reopen, Save as and other computers
- FR-013: Spec ID FR-013; Functional requirements; A file with no locked attribute on its diagram elements opens and saves with the same content
- FR-014: Spec ID FR-014; Functional requirements; Whole-file lock and cell-level lock keep their behaviour; page lock and unlock do not change them
- FR-015: Spec ID FR-015; Functional requirements; A refused gesture with no disabled control shows the hint once per page switch
- FR-016: Spec ID FR-016; Functional requirements; New user-visible text is English, from the strings resource
- FR-017: Spec ID FR-017; Functional requirements; Scope of the change: web app code under src/main/webapp/js, strings resource, test folders; DiffSync.js only for the lock attribute
- FR-018: Spec ID FR-018; Functional requirements; No text calls the lock secure or a permission
- NFR-001: Spec ID -; Non-functional requirements; Performance: the lock check is a flag lookup; no noticeable slowdown
- NFR-002: Spec ID -; Non-functional requirements; Reliability: no editing path, undo, redo or paste changes a locked page; a lock failure never prevents opening a file
- NFR-003: Spec ID -; Non-functional requirements; Compatibility: files without locks behave as FR-013; files with locks open with the lock in this app
- NFR-004: Spec ID -; Non-functional requirements; Accessibility: the lock icon has an accessible name; disabled controls are reported as disabled
- NFR-005: Spec ID -; Non-functional requirements; Privacy: no data sent to a server; the lock lives in the file
- EC-1: Spec ID -; Edge cases; One locked page: it cannot be edited, renamed or deleted; a new page can be added and edited
- EC-2: Spec ID -; Edge cases; All pages locked: no page can be edited; a new page added is unlocked
- EC-3: Spec ID -; Edge cases; Locking a page other than the current one: the current page stays editable
- EC-4: Spec ID -; Edge cases; Page locked while a text editor is open on one of its shapes: the edit is cancelled, text unchanged
- EC-5: Spec ID -; Edge cases; Real-time collaboration: a lock by one user reaches the other users, whose page becomes read-only
- EC-6: Spec ID -; Edge cases; Cell-level locked shapes on a page that is then unlocked remain locked
- EC-7: Spec ID -; Edge cases; File opened in an older app version: page opens editable; a save there may drop the lock
- EC-8: Spec ID -; Edge cases; Export or print of all pages with one page locked: the locked page is included
- EC-9: Spec ID -; Edge cases; A locked attribute value other than "1": page unlocked, value kept unchanged on save
- TR-001: Spec ID -; Technical requirements; setPageLocked(true) writes locked="1"; setPageLocked(false) removes the attribute
- TR-002: Spec ID -; Technical requirements; The page lock does not change any other attribute of the diagram element
- TR-003: Spec ID -; Technical requirements; The collaboration sync sends the lock as a page attribute update: locked="1", cleared on an empty value
- TR-004: Spec ID -; Technical requirements; Duplicate of a locked page gives an unlocked copy; the original stays locked
- TR-005: Spec ID -; Technical requirements; Undo and redo on a locked page are refused and show the hint
- TR-006: Spec ID -; Technical requirements; appendPageLockIcon adds the lock image with alt and title "locked" to the given element
- TR-007: Spec ID -; Technical requirements; The current page reports its own lock state; no current page is unlocked
- TR-008: Spec ID -; Technical requirements; The hint can show again after the once-flag is reset by a page switch
- REG-001: Spec ID -; Regression targets; Whole-file lock on mxfile disables editing and page actions as before
- REG-002: Spec ID -; Regression targets; A shape with the locked style stays locked on an unlocked page
- REG-003: Spec ID -; Regression targets; Rename, Remove, Move, Duplicate and Open in New Window work on unlocked pages
- REG-004: Spec ID -; Regression targets; A file with no locked attribute opens and saves unchanged
- RISK-001: Spec ID -; Risks; Real-time propagation depends on the defaults of status Q2 and Q10: if DiffSync does not carry the lock, a second client stays editable
- RISK-002: Spec ID -; Risks; Refusing an undo or redo step on a locked page could leave the undo history out of step with the page after a refused step
- RISK-003: Spec ID -; Risks; Sketch theme shows only the footer icon with no Lock page or Unlock page item; AC-1 and AC-10 expected results in sketch depend on this default
- RISK-004: Spec ID -; Risks; Product files changed outside the plan's paths: Menus.js footer icon (Q15) and grapheditor/EditorUi.js (Q14); plan.md does not name them for S3 and S4
- RISK-005: Spec ID -; Risks; AC-12 lists no sync file and no test path, while FR-017 allows DiffSync.js and test/: the spec and the feature file contradict each other on what may change
- RISK-006: Spec ID -; Risks; AC-12 names drawio-clean/src/main/webapp/js, which does not exist; the repository has src/main/webapp/js at its root
- RISK-007: Spec ID -; Risks; Analyst defaults decide expected results of the menu, layers and delete: Delete of a locked page blocked, show and hide of layers blocked
- RISK-008: Spec ID -; Risks; Print is checked only as running without error, not as the printed content of the locked page
