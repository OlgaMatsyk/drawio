Status: analyzed
Story: page_lock
Spec format: spec-kit
Spec repository: drawio
Spec directory: specs/001-page_lock
Main specification file: specs/001-page_lock/spec.md
Spec at: d181f9114e019438088d986e402edd28eed597d7
ID convention: none (no constitution, openspec/project.md or openspec/config.yaml on origin/page_lock or origin/dev)
Implementation status: Status: ready (implementation/page_lock/status.md, pass 5)
## Repositories
| Name | Role | Interfaces | State | Target branch | Story branch | Merge request | Changed files |
| drawio | front | web user interface | brownfield | dev | page_lock | https://github.com/OlgaMatsyk/drawio/pull/5 | 9 product files (M) under src/main/webapp; 25 test and harness files (A) under test/ |
## Implemented changes
- drawio: src/main/webapp/js/diagramly/Pages.js (M): lock flag accessors, Lock page and Unlock page items, lock icon on tabs, rename and remove guards, duplicate unlocked
- drawio: src/main/webapp/js/diagramly/EditorUi.js (M): current-page lock check, undo and redo guard, hint
- drawio: src/main/webapp/js/diagramly/Menus.js (M): action definitions and footer page-list lock icon
- drawio: src/main/webapp/js/diagramly/DiffSync.js (M): lock sent as a page attribute update
- drawio: src/main/webapp/js/grapheditor/Graph.js (M): per-cell editability predicates and insert refusal for a locked page
- drawio: src/main/webapp/js/grapheditor/Actions.js (M): enable states of arrange, layer, insert, cell-lock, undo and redo actions
- drawio: src/main/webapp/js/grapheditor/Dialogs.js (M): add-layer menu item disabled on a locked page
- drawio: src/main/webapp/js/grapheditor/EditorUi.js (M): updateActionStates guard for a locked page
- drawio: src/main/webapp/resources/dia.txt (M): English strings
- drawio: test/unit/ (A, 7 files), test/e2e/ (A, 9 spec files and support.js), test/fixtures/ (A, 4 files), test/package.json, test/package-lock.json, test/playwright.config.js, test/.gitignore (A)
## Architecture
- The lock is the attribute locked="1" on the page's diagram element, read and written through DiagramPage.isPageLocked and setPageLocked (src/main/webapp/js/diagramly/Pages.js:117-130) (plan.md S1, contracts/page-lock-file-format.md)
- createTabForPage draws the lock icon on locked tabs; createPageMenu offers Lock page or Unlock page, shown only when the diagram is editable (Pages.js createTabForPage, createPageMenu) (plan.md S2, S3)
- Simple and sketch themes draw a footer page list; the lock icon there is in Menus.js, outside the Simple.js path named by plan.md (implementation.md Q15)
- Editing guard: Graph predicates isCellEditable, isCellMovable, isCellResizable and isCellDeletable check the current page; graph.isEnabled is not changed, so selection, copy and export keep working (research.md Q5)
- Insertions (menus, libraries, drop, paste, duplicate, templates, double-click on background) go through the Graph cell-insert path, which refuses them on a locked page (plan.md S4)
- Undo and redo in EditorUi refuse a step that changes a locked page and show the hint; lock and unlock are not in the undo history (plan.md S6, research.md Q9)
- The hint text comes from dia.txt key lockedPageHint, shown by showLockedPageHint once per page switch (test/unit/page-lock-hint.test.js, plan.md S8)
- Collaboration: DiffSync.js sends the lock as a page attribute update, as viewBox is sent, at DiffSync.js lines 663 and 799 (research.md Q8, plan.md S7)
- Page rename, remove and duplicate are guarded in Pages.js removePage, duplicatePage and renamePage (plan.md S5)
- Tests load the web app from source with index.html?dev=1 and a static server; no build is needed (plan.md Tests, research.md)
## Knowledge extraction
- Whole-file lock on mxfile locked exists in DrawioFile.js and EditorUi.js; the page lock is separate (discovery Existing Capabilities)
- The graph.isEnabled wrapper in EditorUi.js (around line 22298) disables editing for a locked file; it is not extended for a page (discovery, research.md Q5)
- Cell lock action and locked style exist in Actions.js and Graph.js (discovery Existing Capabilities)
- The discovery found no architecture document or ADR; no existing test at origin/dev (discovery Testing Analysis)
## Existing test assets
| Repository | Kind | Tool | Folder | Files | Branch |
| drawio | unit | node:test (node --test) | test/unit | 7 | story |
| drawio | UI | Playwright (browser) | test/e2e | 7 | story |
| drawio | E2E | Playwright (browser) | test/e2e | 2 | story |
## Testing standards
- drawio: none found; origin/dev has no CONTRIBUTING, docs/testing* or project rules file (repository tree at origin/dev)
## Acceptance criteria
| ID | Spec ID | Story or requirement | Priority | Criterion | Requirements | Link source | Testable |
| AC-1 | AC-1 | Page Lock | - | Given an editable diagram, lock an unlocked page from its tab menu: no prompt, tab shows lock icon with tooltip "Locked", file marked changed | FR-001, FR-002, FR-004, FR-011, FR-016 | traceability | yes |
| AC-2 | AC-2 | Page Lock | - | Given a locked page, "Unlock page" asks "Unlock this page?"; confirm unlocks and removes the icon; cancel changes nothing | FR-003, FR-004, FR-011, FR-016 | traceability | yes |
| AC-3 | AC-3 | Page Lock | - | Given a locked page, every editing path of FR-5 and FR-6 leaves the page XML unchanged; the same path on an unlocked page changes it | FR-005, FR-006, FR-010 | traceability | yes |
| AC-4 | AC-4 | Page Lock | - | Given a locked page, select, copy, export every format and print: each works and the output contains the locked page's shapes | FR-008 | traceability | yes |
| AC-5 | AC-5 | Page Lock | - | Given a locked page, its tab menu disables "Rename" and "Delete", keeps "Move" and "Duplicate"; the Duplicate copy is unlocked | FR-007 | traceability | yes |
| AC-6 | AC-6 | Page Lock | - | Given an edited then locked page, Undo and Redo several times leave the locked page unchanged | FR-009 | traceability | yes |
| AC-7 | AC-7 | Page Lock | - | Given a file with a locked page, save, close and reopen: locked="1" on that diagram only, and the page opens locked | FR-011, FR-012 | traceability | yes |
| AC-8 | AC-8 | Page Lock | - | Given a file saved before the change, open and save without changes: same content, no page locked | FR-013 | traceability | yes |
| AC-9 | AC-9 | Page Lock | - | Given a locked page with cell-level locked shapes in a file without the whole-file lock, unlock the page: shapes stay locked and mxfile gets no locked attribute | FR-014 | traceability | yes |
| AC-10 | AC-10 | Page Lock | - | Given a read-only diagram, the tab menu shows neither "Lock page" nor "Unlock page"; locked pages still show their lock icon | FR-001, FR-004 | traceability | yes |
| AC-11 | AC-11 | Page Lock | - | Given a locked page, double-click a shape or press Delete: nothing changes and the hint "This page is locked. Right-click its tab to unlock it." is shown once | FR-015, FR-016 | traceability | yes |
| AC-12 | AC-12 | Page Lock | - | Given the diff against dev, all changed files are under src/main/webapp/js or the strings resource, no cloud, sync or desktop file, no whitespace-only line | FR-017, FR-018 | traceability | yes |
## Requirements
| ID | Spec ID | Kind | Text | Source | ACs | Testable |
| FR-001 | FR-001 | functional | Lock page and Unlock page in the existing page tab menu, shown only when the diagram is editable | spec.md Requirements | AC-1, AC-10 | yes |
| FR-002 | FR-002 | functional | Lock page locks the page at once, without prompt, for any page of the file | spec.md Requirements | AC-1 | yes |
| FR-003 | FR-003 | functional | Unlock page asks "Unlock this page?"; cancel leaves the page locked | spec.md Requirements | AC-2 | yes |
| FR-004 | FR-004 | functional | Locked page shows a lock icon on its tab with tooltip and accessible name "Locked", in every theme that shows tabs | spec.md Requirements | AC-1, AC-2, AC-10 | yes |
| FR-005 | FR-005 | functional | While locked, every content change is refused on every editing path listed | spec.md Requirements | AC-3 | yes |
| FR-006 | FR-006 | functional | While locked, page settings (background, grid, guides, view, size, scale, style options) do not change | spec.md Requirements | AC-3 | yes |
| FR-007 | FR-007 | functional | On a locked page Rename and Delete are disabled; Move and Duplicate work; the Duplicate copy is unlocked | spec.md Requirements | AC-5 | yes |
| FR-008 | FR-008 | functional | On a locked page selection, copy, export, print, zoom, pan, links, tooltips, page switch and Find without replace work | spec.md Requirements | AC-4 | yes |
| FR-009 | FR-009 | functional | Undo and redo never change a locked page; lock and unlock are not in the undo history | spec.md Requirements | AC-6 | yes |
| FR-010 | FR-010 | functional | Changes on unlocked pages work as before while other pages are locked | spec.md Requirements | AC-3 | yes |
| FR-011 | FR-011 | functional | Locking and unlocking mark the file changed; the state is written with the next save | spec.md Requirements | AC-1, AC-2, AC-7 | yes |
| FR-012 | FR-012 | functional | The lock is stored as locked="1" on the page's diagram element and survives save, reopen, Save as and other computers | spec.md Requirements | AC-7 | yes |
| FR-013 | FR-013 | functional | A file with no locked attribute on its diagram elements opens and saves with the same content | spec.md Requirements | AC-8 | yes |
| FR-014 | FR-014 | functional | Whole-file lock and cell-level lock keep their behaviour; page lock and unlock do not change them | spec.md Requirements | AC-9 | yes |
| FR-015 | FR-015 | functional | A refused gesture with no disabled control shows the hint once per page switch | spec.md Requirements | AC-11 | yes |
| FR-016 | FR-016 | functional | New user-visible text is English, from the strings resource | spec.md Requirements | AC-1, AC-2, AC-11 | yes |
| FR-017 | FR-017 | functional | Scope of the change: web app code under src/main/webapp/js, strings resource, test folders; DiffSync.js only for the lock attribute | spec.md Requirements | AC-12 | no |
| FR-018 | FR-018 | functional | No text calls the lock secure or a permission | spec.md Requirements | AC-12 | yes |
| NFR-001 | - | non-functional | Performance: the lock check is a flag lookup; no noticeable slowdown | spec.md Non-Functional Requirements | - | no |
| NFR-002 | - | non-functional | Reliability: no editing path, undo, redo or paste changes a locked page; a lock failure never prevents opening a file | spec.md Non-Functional Requirements | - | yes |
| NFR-003 | - | non-functional | Compatibility: files without locks behave as FR-013; files with locks open with the lock in this app | spec.md Non-Functional Requirements | - | yes |
| NFR-004 | - | non-functional | Accessibility: the lock icon has an accessible name; disabled controls are reported as disabled | spec.md Non-Functional Requirements | - | yes |
| NFR-005 | - | non-functional | Privacy: no data sent to a server; the lock lives in the file | spec.md Non-Functional Requirements | - | no |
| EC-1 | - | edge case | One locked page: it cannot be edited, renamed or deleted; a new page can be added and edited | spec.md Edge Cases | AC-3, AC-5 | yes |
| EC-2 | - | edge case | All pages locked: no page can be edited; a new page added is unlocked | spec.md Edge Cases | AC-3 | yes |
| EC-3 | - | edge case | Locking a page other than the current one: the current page stays editable | spec.md Edge Cases | AC-3 | yes |
| EC-4 | - | edge case | Page locked while a text editor is open on one of its shapes: the edit is cancelled, text unchanged | spec.md Edge Cases | AC-3 | yes |
| EC-5 | - | edge case | Real-time collaboration: a lock by one user reaches the other users, whose page becomes read-only | spec.md Edge Cases, Assumptions | - | yes |
| EC-6 | - | edge case | Cell-level locked shapes on a page that is then unlocked remain locked | spec.md Edge Cases | AC-9 | yes |
| EC-7 | - | edge case | File opened in an older app version: page opens editable; a save there may drop the lock | spec.md Edge Cases | - | no |
| EC-8 | - | edge case | Export or print of all pages with one page locked: the locked page is included | spec.md Edge Cases | AC-4 | yes |
| EC-9 | - | edge case | A locked attribute value other than "1": page unlocked, value kept unchanged on save | spec.md Edge Cases | AC-8 | yes |
| TR-001 | - | technical | setPageLocked(true) writes locked="1"; setPageLocked(false) removes the attribute | plan.md S1, data-model.md | AC-7 | yes |
| TR-002 | - | technical | The page lock does not change any other attribute of the diagram element | contracts/page-lock-file-format.md, data-model.md | AC-9 | yes |
| TR-003 | - | technical | The collaboration sync sends the lock as a page attribute update: locked="1", cleared on an empty value | contracts/page-lock-file-format.md, research.md Q8 | AC-1 | yes |
| TR-004 | - | technical | Duplicate of a locked page gives an unlocked copy; the original stays locked | plan.md S5 | AC-5 | yes |
| TR-005 | - | technical | Undo and redo on a locked page are refused and show the hint | plan.md S6, research.md Q9 | AC-6 | yes |
| TR-006 | - | technical | appendPageLockIcon adds the lock image with alt and title "locked" to the given element | plan.md S3 | AC-1 | yes |
| TR-007 | - | technical | The current page reports its own lock state; no current page is unlocked | plan.md S4 | AC-3 | yes |
| TR-008 | - | technical | The hint can show again after the once-flag is reset by a page switch | plan.md S8 | AC-11 | yes |
## Decisions
- Assumed: the feature file's AC-12 folder drawio-clean/src/main/webapp/js is src/main/webapp/js of the drawio repository, the only such folder (spec.md Clarifications; no drawio-clean folder exists)
- Assumed: a lock made by one user reaches the other users during the session; checking on load only is not taken (spec.md Clarifications; status.md Q2)
- Assumed: undo and redo are blocked only for changes on the locked page (spec.md Clarifications; status.md Q3)
- Assumed: the story adds a Playwright check set under test/ for the checks of quickstart.md (spec.md Clarifications; status.md Q4)
- Assumed: DiffSync.js may change, only to carry the page lock as a page attribute update (spec.md Clarifications; status.md Q10)
- Assumed: the test harness folders test/unit, test/e2e, test/fixtures and test/package.json are allowed under AC-12 (spec.md FR-017; status.md Q11)
- Assumed: editing is refused through per-cell predicates; graph.isEnabled is unchanged so selection, copy and export keep working (research.md Q5; status.md Q5)
- Assumed: refused undo or redo steps show the hint (research.md Q9; status.md Q9)
- Assumed: Delete of a locked page is blocked; Duplicate makes an unlocked copy; Unlock asks for confirmation; show and hide of layers is blocked on a locked page; the hint is shown (spec.md Assumptions; analyst's defaults)
- Assumed: the hint is shown once per page switch (implementation.md Q12)
- Assumed: the sketch theme shows the lock icon in its footer page list only; Lock page and Unlock page are not reachable there (implementation.md Q13)
## Spec checks
- T1: Lock page from the tab menu shows icon, tooltip "Locked", file modified, no prompt (AC-1), quickstart.md Checks
- T2: Unlock page asks "Unlock this page?"; cancel keeps the lock, confirm removes the icon (AC-2), quickstart.md Checks
- T3: each refused edit path on the locked page leaves its XML unchanged; the same path on unlocked page 1 changes it (AC-3), quickstart.md Checks
- T4: selection, copy, export, print, zoom, pan, link, tooltip, page switch and Find without replace work on the locked page (AC-4), quickstart.md Checks
- T5: Rename and Remove disabled, Move enabled, Duplicate gives an unlocked copy (AC-5), quickstart.md Checks
- T6: undo on the locked page does nothing and shows the hint; undo on page 1 works; lock and unlock are not in undo (AC-6), quickstart.md Checks
- T7: save and reopen keep locked="1" on page 2 only (AC-7), quickstart.md Checks
- T8: a file with no locked attribute saves with the same XML apart from the header (AC-8), quickstart.md Checks
- T9: cell-level lock survives unlocking the page; the whole-file lock is unchanged (AC-9), quickstart.md Checks
- T10: lock icon and menu items in default, simple and sketch themes; read-only diagram shows neither menu item (AC-10), quickstart.md Checks
- T11: refused double-click and Delete show the hint; a second one on the same page shows no second hint (AC-11), quickstart.md Checks
- T12: git diff lists only the paths of S1 to S10; no whitespace error; no "secure" or "permission" in lock text (AC-12), quickstart.md Checks
- T13: a lock change is sent as a page attribute update and applied by a second client (AC-1, AC-7), quickstart.md Checks
## Out of scope
- The desktop application
- Google Drive, OneDrive, GitHub and other cloud storage integrations
- Passwords, roles or any permission model
- Locking several pages or all pages at once
- Locking from places other than the page tab menu
- Recording who locked a page and when
- Preventing edits made to the .drawio file outside the application
- Keeping the lock when an older app version saves the file
- Translations other than English
## Elements
| ID | Repository | Name | Kind | Change | Source |
| E1 | drawio | DiagramPage.isPageLocked and setPageLocked (src/main/webapp/js/diagramly/Pages.js:117-130) | function | added | plan.md S1 |
| E2 | drawio | Lock page and Unlock page items in createPageMenu (src/main/webapp/js/diagramly/Pages.js:4454-4487) and Menus.js action definitions | menu | added | plan.md S2 |
| E3 | drawio | createTabForPage lock icon and appendPageLockIcon (src/main/webapp/js/diagramly/Pages.js:4097) | icon | added | plan.md S3 |
| E4 | drawio | Footer page-list lock icon of the simple and sketch themes (src/main/webapp/js/diagramly/Menus.js, around line 6263; plan named Simple.js:108-112) | icon | added | implementation.md S3, Q15 |
| E5 | drawio | Per-cell editability predicates and insert refusal for a locked current page (src/main/webapp/js/grapheditor/Graph.js) | guard | changed | plan.md S4 |
| E6 | drawio | Current-page lock check, undo and redo guard, hint once-flag (src/main/webapp/js/diagramly/EditorUi.js) | guard | changed | plan.md S6, S8 |
| E7 | drawio | Enable states of arrange, layer, insert, cell-lock, undo and redo actions (src/main/webapp/js/grapheditor/Actions.js) | action | changed | plan.md S4, S6 |
| E8 | drawio | Add-layer menu item (src/main/webapp/js/grapheditor/Dialogs.js:5645) | menu | changed | plan.md S4 |
| E9 | drawio | updateActionStates guard for a locked page (src/main/webapp/js/grapheditor/EditorUi.js) | guard | changed | implementation.md Q14 |
| E10 | drawio | Page attribute sync of the lock (src/main/webapp/js/diagramly/DiffSync.js:663, 799) | sync | changed | plan.md S7 |
| E11 | drawio | Rename, remove and duplicate guards (src/main/webapp/js/diagramly/Pages.js removePage, duplicatePage, renamePage) | function | changed | plan.md S5 |
| E12 | drawio | English strings lockPage, unlockPage, unlockThisPage, lockedPageHint (src/main/webapp/resources/dia.txt) | strings | added | plan.md S9 |
| E13 | drawio | Test harness: test/unit, test/e2e, test/fixtures, test/package.json | tests | added | plan.md S10 |
## Automation repositories
| Scope | Automation | Tool | Repository | Tooling | Tool source |
| UI | Playwright (browser) | Playwright (browser) | drawio | established (added by the story) | test/playwright.config.js |
| E2E | Playwright (browser) | Playwright (browser) | drawio | established (added by the story) | test/playwright.config.js |
| Unit level | node:test | node:test | drawio | established (added by the story) | default: origin/dev has no test runner; node --test ships with Node 20 and needs no install (plan.md Tests) |
| API | none | - | - | not supported | - |
## Item scope
| Item | Elements | Level | Repository | Runnable now | Existing test | Reason |
| AC-1 | E2, E3, E6 | UI | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt | One screen, no save; asserted by T1 |
| AC-2 | E2, E3 | UI | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T2: Unlock page asks first; Cancel keeps the lock, confirming removes the icon | One screen; asserted by T2 |
| AC-3 | E5, E7, E8, E9 | UI | drawio | yes | drawio:test/e2e/refused-edits-locked-page.spec.js::T3: refused edits on a locked page; the same paths on the unlocked page 1 still work | One screen, many paths; T3 asserts most of them |
| AC-4 | E5, E7 | UI | drawio | yes | drawio:test/e2e/locked-page-allowed.spec.js::T4: on a locked page selection, zoom, copy and export still work and the locked rectangle is exported | One screen; T4 asserts selection, copy and export |
| AC-5 | E2, E11 | UI | drawio | yes | drawio:test/e2e/locked-page-tab-menu.spec.js::T5: a locked page tab menu disables Rename and Remove, keeps Move; Duplicate gives an unlocked copy | One screen; asserted by T5 |
| AC-6 | E6, E7 | UI | drawio | yes | drawio:test/e2e/undo-locked-page.spec.js::T6: undo on a locked page does nothing and undo on an unlocked page works | One screen, no save; asserted by T6 |
| AC-7 | E1, E10 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T7: a lock is saved as locked="1" on its page and reopens locked | Save and reopen |
| AC-8 | E1 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T8: a file with no locked attribute is saved without one | Save of a file from before the change |
| AC-9 | E1, E2 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock | Unlock, save and reopen |
| AC-10 | E2, E3, E4 | UI | drawio | yes | drawio:test/e2e/locked-tab-themes.spec.js::T10 (read-only): a locked tab shows the icon and its menu offers neither Lock nor Unlock page | One screen per theme; T10 read-only asserts both sides |
| AC-11 | E6, E5 | UI | drawio | yes | drawio:test/e2e/locked-page-delete-hint.spec.js::T11: a refused double-click or Delete on a locked page shows the hint | One screen; asserted by T11 |
| AC-12 | E13 | Manual | drawio | yes | - | Checked by reading the diff against dev (quickstart T12); no product behaviour to automate |
| FR-001 | E2 | UI | drawio | yes | drawio:test/e2e/locked-tab-themes.spec.js::T10 (read-only): a locked tab shows the icon and its menu offers neither Lock nor Unlock page | Menu items shown only when editable |
| FR-002 | E2 | UI | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt | No prompt on lock |
| FR-003 | E2 | UI | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T2: Unlock page asks first; Cancel keeps the lock, confirming removes the icon | Prompt and cancel |
| FR-004 | E3, E4 | UI | drawio | yes | drawio:test/e2e/locked-tab-themes.spec.js::T10 (default theme): a locked tab shows the icon and its menu offers Unlock page | Icon and tooltip on tab |
| FR-005 | E5, E7, E8 | UI | drawio | yes | drawio:test/e2e/refused-edits-locked-page.spec.js::T3: refused edits on a locked page; the same paths on the unlocked page 1 still work | Refused paths |
| FR-006 | E5, E7 | UI | drawio | yes | - | Page settings (background, grid, guides, view, size, scale) are not asserted by any test |
| FR-007 | E2, E11 | UI | drawio | yes | drawio:test/e2e/locked-page-tab-menu.spec.js::T5: a locked page tab menu disables Rename and Remove, keeps Move; Duplicate gives an unlocked copy | Rename, Remove, Move, Duplicate |
| FR-008 | E5, E7 | UI | drawio | yes | drawio:test/e2e/locked-page-allowed.spec.js::T4: on a locked page selection, zoom, copy and export still work and the locked rectangle is exported | Read-only actions |
| FR-009 | E6, E7 | UI | drawio | yes | drawio:test/e2e/undo-locked-page.spec.js::T6: undo on a locked page does nothing and undo on an unlocked page works | Undo on locked page |
| FR-010 | E5 | UI | drawio | yes | drawio:test/e2e/refused-edits-locked-page.spec.js::T3: refused edits on a locked page; the same paths on the unlocked page 1 still work | Control path on unlocked page |
| FR-011 | E1, E2 | UI | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt | File marked changed |
| FR-012 | E1, E10 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T7: a lock is saved as locked="1" on its page and reopens locked | Save and reopen |
| FR-013 | E1 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T8: a file with no locked attribute is saved without one | Save of an unlocked file |
| FR-014 | E1, E2 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock | Independent lock kinds |
| FR-015 | E6, E5 | UI | drawio | yes | drawio:test/e2e/locked-page-delete-hint.spec.js::T11: a refused double-click or Delete on a locked page shows the hint | Hint once |
| FR-016 | E12 | UI | drawio | yes | - | Strings are shown on screen; the unit test of the strings resource is not a UI test |
| FR-018 | E12 | UI | drawio | yes | - | No screen-level test checks the security wording |
| NFR-002 | E5, E6 | UI | drawio | yes | - | No test asserts that a lock failure does not stop a file from opening |
| NFR-003 | E1 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T8: a file with no locked attribute is saved without one | Files without locks |
| NFR-004 | E3 | UI | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt | Lock icon with accessible name |
| EC-1 | E5, E11 | UI | drawio | yes | - | One locked page: Rename and Delete disabled and new page editable; no single test |
| EC-2 | E5 | UI | drawio | yes | - | All pages locked; no test |
| EC-3 | E5 | UI | drawio | yes | - | Locking a page other than the current one; no test |
| EC-4 | E5 | UI | drawio | yes | - | Text editor open when locked; no test |
| EC-5 | E10 | E2E | drawio | yes | drawio:test/e2e/lock-reaches-other-client.spec.js::T13: a page lock change is sent as a locked attribute and applied by a second client | Two clients |
| EC-6 | E1, E2 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock | Cell lock kept |
| EC-8 | E5 | UI | drawio | yes | drawio:test/e2e/locked-page-allowed.spec.js::T4: on a locked page selection, zoom, copy and export still work and the locked rectangle is exported | Export keeps the locked page |
| EC-9 | E1 | Unit level | drawio | yes | drawio:test/unit/page-lock.test.js::any other locked value reads as unlocked and is kept on save | Stored value only |
| TR-001 | E1 | Unit level | drawio | yes | drawio:test/unit/page-lock.test.js::setPageLocked(true) writes locked="1" and setPageLocked(false) removes it | Stored attribute |
| TR-002 | E1 | Unit level | drawio | yes | drawio:test/unit/page-lock.test.js::the page lock does not touch other attributes | Stored attributes |
| TR-003 | E10 | Unit level | drawio | yes | drawio:test/unit/page-lock-sync-and-strings.test.js::the page attribute sync applies locked="1" and clears it on an empty value | Sync payload |
| TR-004 | E11 | Unit level | drawio | yes | drawio:test/unit/page-lock-pages.test.js::duplicate of a locked page gives an unlocked copy and keeps the original locked | Model result |
| TR-005 | E6 | Unit level | drawio | yes | drawio:test/unit/page-lock-undo-guard.test.js::undo on a locked page is refused with the hint | Guard result |
| TR-006 | E3 | Unit level | drawio | yes | drawio:test/unit/page-tab-lock.test.js::appendPageLockIcon adds the lock image to the given element | DOM helper |
| TR-007 | E5 | Unit level | drawio | yes | drawio:test/unit/page-lock-edit.test.js::the current page reports its own lock | Predicate value |
| TR-008 | E6 | Unit level | drawio | yes | drawio:test/unit/page-lock-hint.test.js::the hint can show again after the once-flag is reset by a page switch | Once-flag state |
## Regression targets
| ID | Element | Behaviour to keep | Level | Existing test | Reason | Source |
| REG-001 | EditorUi graph.isEnabled wrapper (src/main/webapp/js/diagramly/EditorUi.js, around 22298) | Whole-file lock on mxfile disables editing and page actions as before | UI | - | No test file exists at origin/dev (searched the whole tree for test files) | discovery Existing Capabilities |
| REG-002 | Cell lock action and locked style (src/main/webapp/js/grapheditor/Actions.js:534, Graph.js:1655) | A shape with the locked style stays locked on an unlocked page | UI | - | No test file exists at origin/dev | discovery Existing Capabilities |
| REG-003 | Page tab menu (src/main/webapp/js/diagramly/Pages.js:4454-4487) | Rename, Remove, Move, Duplicate and Open in New Window work on unlocked pages | UI | - | No test file exists at origin/dev | discovery Existing Capabilities |
| REG-004 | Load and save of diagram nodes (src/main/webapp/js/diagramly/EditorUi.js:3406, 3697) | A file with no locked attribute opens and saves unchanged | E2E | - | No test file exists at origin/dev | spec.md FR-013 |
## Risks
| ID | Risk | Elements | Items | Source |
| RISK-001 | Real-time propagation depends on the defaults of status Q2 and Q10: if DiffSync does not carry the lock, a second client stays editable | E10 | EC-5, FR-012 | spec.md Clarifications; status.md Q2, Q10 |
| RISK-002 | Refusing an undo or redo step on a locked page could leave the undo history out of step with the page after a refused step | E6, E7 | AC-6, FR-009 | research.md Q9; plan.md S6 |
| RISK-003 | Sketch theme shows only the footer icon with no Lock page or Unlock page item; AC-1 and AC-10 expected results in sketch depend on this default | E4 | AC-10, FR-001, FR-004 | implementation.md Q13 |
| RISK-004 | Product files changed outside the plan's paths: Menus.js footer icon (Q15) and grapheditor/EditorUi.js (Q14); plan.md does not name them for S3 and S4 | E4, E9 | FR-004, FR-015 | implementation.md Q14, Q15; implementation-review.md |
| RISK-005 | AC-12 lists no sync file and no test path, while FR-017 allows DiffSync.js and test/: the spec and the feature file contradict each other on what may change | E10, E13 | AC-12, FR-017 | feature file AC-12; spec.md FR-017 |
| RISK-006 | AC-12 names drawio-clean/src/main/webapp/js, which does not exist; the repository has src/main/webapp/js at its root | E1 to E12 | AC-12 | feature file AC-12; spec.md Clarifications Q1 |
| RISK-007 | Analyst defaults decide expected results of the menu, layers and delete: Delete of a locked page blocked, show and hide of layers blocked | E2, E5, E7 | FR-005, FR-007 | spec.md Assumptions |
| RISK-008 | Print is checked only as running without error, not as the printed content of the locked page | E5 | FR-008, EC-8 | implementation-review.md Notes; locked-page-allowed.spec.js T4 |
## Environment needs
- A static server serves src/main/webapp; the app is opened with index.html?dev=1; no ant build, no Java
- Node 20 for node --test under test/unit
- Chromium for Playwright, installed with npx playwright install --with-deps chromium under test/
- Fixtures in test/fixtures: three-pages.drawio, page-locked.drawio, page-locked-other-value.drawio, page-locked-link.drawio
- English language only; no roles, data store or second repository needed
## Process notes
- The old test-plan/page_lock folder was removed at the start of this run, commit a41883f on page_lock (task brief)
- Playwright and Chromium are not in the image; they are installed by the test set-up command (implementation.md Tests)
- Test titles T1 to T13 are the check IDs of quickstart.md, not TC IDs (test titles in test/e2e)
- Items Q13, Q14 and Q15 of implementation.md wait for a person's confirmation at Implementation Review (implementation-review.md Notes)
- Self-check: unit 26 passed, integration 16 passed; screenshots S7 and S9 are not taken by design (self-check.md, implementation-review.md)
## Counts
Acceptance criteria: 12. Requirements: 40. Items by Level: E2E 9, UI 29, API 0, Unit level 9, Manual 1, Covered elsewhere 0, Blocked 0. Items with an existing test: 39.
