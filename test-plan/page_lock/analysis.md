Status: analyzed
Story: page_lock
Spec format: spec-kit
Spec repository: drawio
Spec directory: specs/001-page_lock
Main specification file: specs/001-page_lock/spec.md
Spec at: d181f9114e019438088d986e402edd28eed597d7
ID convention: none (no constitution, openspec/project.md, openspec/config.yaml or CONTRIBUTING rule on traceability IDs or test names was found in drawio)
Implementation status: ready (implementation/page_lock/status.md: Step: Self-review, Pass: 5)
## Repositories
| Name | Role | Interfaces | State | Target branch | Story branch | Merge request | Changed files |
|---|---|---|---|---|---|---|---|
| drawio | front | web user interface | brownfield | dev | page_lock | https://github.com/OlgaMatsyk/drawio/pull/5 | 9 product files (M) and 25 test files (A) under src/main/webapp, test/ and test/ root; the docs repository is also this product repository |
## Implemented changes
- drawio: src/main/webapp/js/diagramly/Pages.js (M): DiagramPage lock accessors, page tab menu items, tab lock icon, rename/remove/duplicate guards
- drawio: src/main/webapp/js/diagramly/EditorUi.js (M): current-page lock checks, setPageLock, undo and redo guard, hint
- drawio: src/main/webapp/js/diagramly/Menus.js (M): footer lock icon of the simple and sketch themes (outside plan S3 paths, see Risks)
- drawio: src/main/webapp/js/diagramly/DiffSync.js (M): page attribute update for the locked attribute
- drawio: src/main/webapp/js/grapheditor/Graph.js (M): per-cell editability predicates, insertion guard, hint hook
- drawio: src/main/webapp/js/grapheditor/EditorUi.js (M): undo and redo guard (outside plan S4 paths, see Risks)
- drawio: src/main/webapp/js/grapheditor/Actions.js (M): enable states of arrange, layer, insert and cell-lock actions
- drawio: src/main/webapp/js/grapheditor/Dialogs.js (M): add-layer menu item disabled on a locked page
- drawio: src/main/webapp/resources/dia.txt (M): strings Lock page, Unlock page, Unlock this page?, hint
- drawio: test/e2e/*.spec.js and test/e2e/support.js (A): 9 Playwright specs and a helper
- drawio: test/unit/*.test.js (A): 7 node:test files
- drawio: test/fixtures/*.drawio (A): 4 fixtures
- drawio: test/package.json, test/package-lock.json, test/playwright.config.js, test/.gitignore (A): test harness set-up
## Architecture
- Page tab menu (Pages.js createPageMenu) calls EditorUi.setPageLock, which calls DiagramPage.setPageLocked to write locked="1" on the page's diagram node (src/main/webapp/js/diagramly/Pages.js)
- Editing: Graph.isCellEditable, isCellMovable, isCellResizable and isCellDeletable return false when ui.isCurrentPageLocked (src/main/webapp/js/grapheditor/Graph.js, diagramly/EditorUi.js)
- Insertion of cells (paste, drop, templates, duplicate) goes through the guarded Graph.addCells (src/main/webapp/js/grapheditor/Graph.js)
- Undo and redo for a locked page are refused and show the hint through showLockedPageHint (src/main/webapp/js/diagramly/EditorUi.js)
- Tab icon: createTabForPage calls appendPageLockIcon (src/main/webapp/js/diagramly/Pages.js); footer lock icon of simple and sketch themes in src/main/webapp/js/diagramly/Menus.js
- Save: getFileData writes the diagram attributes unchanged (src/main/webapp/js/diagramly/EditorUi.js, existing)
- Collaboration: DiffSync page attribute sync sends the locked attribute like viewBox (src/main/webapp/js/diagramly/DiffSync.js)
- Strings: keys in src/main/webapp/resources/dia.txt used by mxResources.get
## Knowledge extraction
- Page lock flag on DiagramPage wrapper, next to name and alt (discovery/page_lock-discovery.md, Reusable Components)
- Whole-file lock on mxfile: DrawioFile.isLocked and setLocked, src/main/webapp/js/diagramly/DrawioFile.js:2022-2044 (discovery, Existing Capabilities)
- Cell-level lock action and locked style: src/main/webapp/js/grapheditor/Actions.js:534, Graph.js:1655 (discovery, Existing Capabilities)
- graph.isEnabled wrapper at EditorUi.js:22298-22302 was the discovery's recommended guard; research.md Q5 replaces it with per-cell predicates so selection, copy and export keep working (research.md, Q5)
- Page tab menu items at Pages.js:4454-4487 and Menus.js:337-347 (discovery)
- Existing knowledge documents: docs/code-review.md (review rules, section 7 on tests); no architecture document found (discovery)
## Existing test assets
| Repository | Kind | Tool | Folder | Files | Branch |
|---|---|---|---|---|---|
| drawio | E2E | Playwright (browser), test/playwright.config.js | test/e2e | 9 specs | story |
| drawio | UI | Playwright (browser), test/playwright.config.js | test/e2e | 9 specs (the same files as the E2E row) | story |
| drawio | Unit level | node:test (node --test), no DOM | test/unit | 7 files | story |
| drawio | API | none | - | 0 | - |
## Testing standards
- drawio: code changes need appropriate unit or integration tests, and the tests must pass and stay up to date (docs/code-review.md, section 7)
- drawio: checks drive the real UI (real menus, tabs, shortcuts, drag and drop); internal functions do not replace user actions (features/Feature Page Lock.md, Verification, Rules for Checks)
- drawio: nothing is judged by the UI alone; the saved file is read as text and each diagram locked attribute is checked (features/Feature Page Lock.md, Verification, Rules for Checks)
- drawio: for "nothing changes" the XML of the page is compared before and after each attempted edit, byte for byte (features/Feature Page Lock.md, Verification, Rules for Checks)
- drawio: each check commits its own evidence right after it runs; a check without evidence counts as not run (features/Feature Page Lock.md, Verification, Environment)
## Acceptance criteria
| ID | Spec ID | Story or requirement | Priority | Criterion | Requirements | Link source | Testable |
|---|---|---|---|---|---|---|---|
| AC-1 | AC-1 | - | - | Given an editable diagram, when the user chooses "Lock page" on an unlocked tab, the page locks with no prompt, its tab shows the lock icon with tooltip "Locked", and the file is marked changed | FR-001, FR-002, FR-004, FR-011, FR-016 | spec traceability | yes |
| AC-2 | AC-2 | - | - | Given a locked page, when the user chooses "Unlock page", the prompt "Unlock this page?" is shown; on confirm the page unlocks and the icon disappears; on cancel nothing changes | FR-003, FR-004, FR-011, FR-016 | spec traceability | yes |
| AC-3 | AC-3 | - | - | Given a locked page, when the user tries each editing path of FR-005 and FR-006, the page XML is unchanged after every attempt, and the same path on an unlocked page changes that page | FR-005, FR-006, FR-010 | spec traceability | yes |
| AC-4 | AC-4 | - | - | Given a locked page, when the user selects, copies, exports in every File > Export format and prints, each action works and its output contains the locked page's shapes | FR-008 | spec traceability | yes |
| AC-5 | AC-5 | - | - | Given a locked page, when the user opens its tab menu, Rename and Delete are disabled, Move and Duplicate work, and the Duplicate copy is unlocked | FR-007 | spec traceability | yes |
| AC-6 | AC-6 | - | - | Given a page edited and then locked, when the user presses Undo and Redo several times, the locked page does not change | FR-009 | spec traceability | yes |
| AC-7 | AC-7 | - | - | Given a file with a locked page, when the user saves, closes and reopens it, the saved file has locked="1" on that page's diagram element and on no other, and the page opens locked | FR-011, FR-012 | spec traceability | yes |
| AC-8 | AC-8 | - | - | Given a file saved from main before the change, when the user opens and saves it without changes, the saved content is the same and no page is locked | FR-013 | spec traceability | yes |
| AC-9 | AC-9 | - | - | Given a locked page with cell-level locked shapes and no whole-file lock, when the user unlocks the page, those shapes stay locked and the mxfile element gets no locked attribute | FR-014 | spec traceability | yes |
| AC-10 | AC-10 | - | - | Given a read-only diagram, when the user right-clicks a page tab, neither "Lock page" nor "Unlock page" is shown, and locked pages still show their lock icon | FR-001, FR-004 | spec traceability | yes |
| AC-11 | AC-11 | - | - | Given a locked page, when the user double-clicks a shape or presses Delete, nothing changes and the hint "This page is locked. Right-click its tab to unlock it." is shown once | FR-015, FR-016 | spec traceability | yes |
| AC-12 | AC-12 | - | - | Given the change as a diff against main, all changed files are under src/main/webapp/js or the strings resource, no cloud integration, sync or desktop file is changed, and no changed line is whitespace-only | FR-017, FR-018 | spec traceability | yes |
## Requirements
| ID | Spec ID | Kind | Text | Source | ACs | Testable |
|---|---|---|---|---|---|---|
| FR-001 | FR-001 | functional | Page tab menu shows "Lock page" on an unlocked page and "Unlock page" on a locked page, only when the diagram is editable | spec.md FR-001 | AC-1, AC-10 | yes |
| FR-002 | FR-002 | functional | Choosing "Lock page" locks at once with no prompt, for any page of the file | spec.md FR-002 | AC-1 | yes |
| FR-003 | FR-003 | functional | Choosing "Unlock page" asks "Unlock this page?"; unlocks only on confirm | spec.md FR-003 | AC-2 | yes |
| FR-004 | FR-004 | functional | Locked page shows a lock icon on its tab with tooltip and accessible name "Locked", in every theme with page tabs and on non-current tabs | spec.md FR-004 | AC-1, AC-2, AC-10 | yes |
| FR-005 | FR-005 | functional | On a locked page every content change is refused on every editing path; the controls are disabled | spec.md FR-005 | AC-3 | yes |
| FR-006 | FR-006 | functional | On a locked page the page settings (background, grid, guides, page view, page size, scale, style options) do not change | spec.md FR-006 | AC-3 | yes |
| FR-007 | FR-007 | functional | On a locked page Rename and Delete are disabled; Move and Duplicate work; the Duplicate copy is unlocked | spec.md FR-007 | AC-5 | yes |
| FR-008 | FR-008 | functional | On a locked page select, copy, export, print, zoom, pan, links, tooltips, page switch and Find without replace work | spec.md FR-008 | AC-4 | yes |
| FR-009 | FR-009 | functional | Undo and redo never change a locked page; lock and unlock are not in the undo history | spec.md FR-009 | AC-6 | yes |
| FR-010 | FR-010 | functional | Changes on unlocked pages work as before while other pages are locked | spec.md FR-010 | AC-3 | yes |
| FR-011 | FR-011 | functional | Lock and unlock mark the file modified; the state is written with the next save, including autosave | spec.md FR-011 | AC-1, AC-2, AC-7 | yes |
| FR-012 | FR-012 | functional | Lock state is locked="1" on the diagram element; it survives save, reopen, Save as and sharing | spec.md FR-012 | AC-7 | yes |
| FR-013 | FR-013 | functional | A file with no locked attribute on its diagram elements opens and saves with the same content | spec.md FR-013 | AC-8 | yes |
| FR-014 | FR-014 | functional | Whole-file lock and cell-level lock keep their behaviour; page lock and unlock change no cell lock and no file lock | spec.md FR-014 | AC-9 | yes |
| FR-015 | FR-015 | functional | A refused gesture with no disabled control changes nothing and shows the hint, at most once per page switch | spec.md FR-015 | AC-11 | yes |
| FR-016 | FR-016 | functional | New user-visible text is English, from the strings resource: "Lock page", "Unlock page", "Unlock this page?", the hint | spec.md FR-016 | AC-1, AC-2, AC-11 | yes |
| FR-017 | FR-017 | functional | Changes limited to page, editing, file-format and strings code under src/main/webapp/js, the strings resource, test/unit/, test/e2e/, test/fixtures/ and test/package.json; DiffSync.js only for the lock attribute | spec.md FR-017 | AC-12 | yes |
| FR-018 | FR-018 | functional | No text, dialog or documentation of the feature calls the lock secure or a permission | spec.md FR-018 | AC-12 | yes |
| NFR-001 | - | non-functional | Performance: the lock check is a flag lookup; switching pages and unlocked edits are not noticeably slower | spec.md Non-Functional Requirements, Performance | - | no |
| NFR-002 | - | non-functional | Reliability: no editing path, including undo, redo and paste, changes a locked page; a lock failure never prevents opening a file | spec.md Non-Functional Requirements, Reliability | - | yes |
| NFR-003 | - | non-functional | Compatibility: files without locks behave as FR-013; files with locks open locked in this app | spec.md Non-Functional Requirements, Compatibility | - | yes |
| NFR-004 | - | non-functional | Accessibility: the lock icon has the accessible name "Locked"; disabled controls are reported as disabled | spec.md Non-Functional Requirements, Accessibility | - | yes |
| NFR-005 | - | non-functional | Privacy: no data is sent to a server; the lock state lives in the file | spec.md Non-Functional Requirements, Privacy | - | no |
| EC-1 | - | edge case | One page, locked: it cannot be edited, renamed or deleted; a new page can be added and edited | spec.md Edge Cases, first item | - | yes |
| EC-2 | - | edge case | All pages locked: none can be edited; a new page added is unlocked | spec.md Edge Cases, second item | - | yes |
| EC-3 | - | edge case | A page that is not the current page is locked: the current page stays editable | spec.md Edge Cases, third item | - | yes |
| EC-4 | - | edge case | Page locked while a text editor is open on one of its shapes: the edit is cancelled and the text unchanged | spec.md Edge Cases, fourth item | - | yes |
| EC-5 | - | edge case | Real-time collaboration: a lock made by one user is seen by the other users, whose page becomes read-only | spec.md Edge Cases, fifth item | - | yes |
| EC-6 | - | edge case | Cell-level locked shapes on a page remain locked after the page is unlocked | spec.md Edge Cases, sixth item | - | yes |
| EC-7 | - | edge case | File opened in an older app version: the page is editable there; a save there may drop the lock (accepted) | spec.md Edge Cases, seventh item | - | no |
| EC-8 | - | edge case | Export of all pages or printing of all pages with a locked page: the locked page is included | spec.md Edge Cases, eighth item | - | yes |
| EC-9 | - | edge case | locked attribute with a value other than "1": the page is unlocked and the value is kept on save | spec.md Edge Cases, ninth item | - | yes |
| TR-001 | - | technical | locked="1" on a diagram element reads as a locked page; no attribute reads as unlocked | contracts/page-lock-file-format.md | - | yes |
| TR-002 | - | technical | Any other locked value reads as unlocked and is kept unchanged on save | contracts/page-lock-file-format.md; data-model.md | - | yes |
| TR-003 | - | technical | The page lock is independent of the mxfile locked attribute and of cell locked styles | contracts/page-lock-file-format.md | - | yes |
| TR-004 | - | technical | setPageLocked(true) writes locked="1"; setPageLocked(false) removes it | data-model.md; plan.md S1 | - | yes |
| TR-005 | - | technical | A lock change is sent as a page attribute update in DiffSync; an empty value clears it | contracts/page-lock-file-format.md; plan.md S7 | - | yes |
| TR-006 | - | technical | Duplicate of a locked page gives an unlocked copy; the original stays locked | plan.md S5; spec.md FR-007 | - | yes |
## Decisions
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
## Spec checks
- T1: open the three-page fixture, lock page 2 from its tab, check icon, tooltip, modified state and no prompt (AC-1)
- T2: Unlock page prompt; Cancel keeps the lock; confirm removes the icon (AC-2)
- T3: each refused edit path on locked page 2 with the XML unchanged; the same path on page 1 changes it (AC-3)
- T4: select, copy, copy as image and SVG, export, print, zoom, pan, link, tooltip, page switch, Find work on a locked page (AC-4)
- T5: Rename and Remove disabled, Move enabled on a locked tab; Duplicate gives an unlocked copy (AC-5)
- T6: undo on the locked page does nothing and shows the hint; undo on page 1 works; lock and unlock are not in the undo history (AC-6)
- T7: save and reopen keeps locked="1" on page 2 only; page 2 opens locked (AC-7)
- T8: a file without locked attributes saves unchanged apart from the header (AC-8)
- T9: lock page 2 with a locked-style shape; unlock; the shape stays locked and the file lock is unchanged (AC-9)
- T10: locked tab shows the icon in default, simple and sketch themes; read-only shows neither menu item (AC-10)
- T11: refused double-click and Delete show the hint; repeated refusals show no second hint on the same page (AC-11)
- T12: git diff --stat lists only the story paths; git diff --check is clean; no added line with "secure" or "permission" in the lock text (AC-12)
- T13: a lock change sent as a locked attribute in the DiffSync output shows the locked page in a second client; no other attribute changes (AC-1, AC-7)
## Out of scope
- The desktop (Electron) app
- Google Drive, OneDrive, GitHub and other cloud storage integrations
- Passwords, roles or any permission model for locking
- Locking several pages or all pages at once
- Locking from places other than the page tab menu
- Recording who locked a page and when
- Preventing edits made to the .drawio file outside the application
- Keeping the lock when an older app version saves the file
- Translations other than English
## Elements
| ID | Repository | Name | Kind | Change | Source |
|---|---|---|---|---|---|
| E-001 | drawio | DiagramPage.isPageLocked, DiagramPage.setPageLocked | function | changed | src/main/webapp/js/diagramly/Pages.js |
| E-002 | drawio | EditorUi.setPageLock; Lock page and Unlock page items of the page tab menu | function, menu | changed | src/main/webapp/js/diagramly/Pages.js (createPageMenu) |
| E-003 | drawio | EditorUi.appendPageLockIcon; tab icon in createTabForPage | function, UI | changed | src/main/webapp/js/diagramly/Pages.js |
| E-004 | drawio | Graph.isCellEditable, isCellMovable, isCellResizable, isCellDeletable with the page-lock check | function | changed | src/main/webapp/js/grapheditor/Graph.js |
| E-005 | drawio | Graph.addCells insertion guard | function | changed | src/main/webapp/js/grapheditor/Graph.js |
| E-006 | drawio | EditorUi.isCurrentPageLocked, isPageLockedForEdit, isEditableGraphEnabled | function | changed | src/main/webapp/js/diagramly/EditorUi.js |
| E-007 | drawio | EditorUi.showLockedPageHint | function, UI | changed | src/main/webapp/js/diagramly/EditorUi.js |
| E-008 | drawio | Undo and redo guard | function | changed | src/main/webapp/js/grapheditor/EditorUi.js, src/main/webapp/js/grapheditor/Actions.js |
| E-009 | drawio | DiffSync page attribute sync for locked | function | changed | src/main/webapp/js/diagramly/DiffSync.js |
| E-010 | drawio | Strings Lock page, Unlock page, Unlock this page?, hint | strings | changed | src/main/webapp/resources/dia.txt |
| E-011 | drawio | Footer page-list lock icon of simple and sketch themes | UI | changed | src/main/webapp/js/diagramly/Menus.js |
| E-012 | drawio | Add-layer menu item on a locked page | UI | changed | src/main/webapp/js/grapheditor/Dialogs.js |
| E-013 | drawio | Enable states of arrange, layer, insert and cell-lock actions | function | changed | src/main/webapp/js/grapheditor/Actions.js |
| E-014 | drawio | removePage, renamePage, duplicatePage for a locked page | function | impacted | src/main/webapp/js/diagramly/Pages.js |
| E-015 | drawio | DrawioFile.isLocked and setLocked (whole-file lock on mxfile) | function | impacted, unchanged | src/main/webapp/js/diagramly/DrawioFile.js |
| E-016 | drawio | Graph.isCellLocked (cell-level locked style) | function | impacted, unchanged | src/main/webapp/js/grapheditor/Graph.js |
## Automation repositories
| Scope | Automation | Tool | Repository | Tooling | Tool source |
|---|---|---|---|---|---|
| E2E | Playwright specs under test/e2e | Playwright (browser) | drawio | established (added by the story) | test/playwright.config.js |
| UI | Playwright specs under test/e2e | Playwright (browser) | drawio | established (added by the story); the repository has no DOM-rendering tool, so UI takes the browser tool and no second UI tool is set up | test/playwright.config.js |
| API | none | not supported | drawio | not supported: no HTTP or GraphQL interface in the repository | - |
| Unit level | node:test | node --test | drawio | established (added by the story) | test/unit/page-lock.test.js |
## Item scope
| Item | Elements | Level | Repository | Runnable now | Existing test | Reason |
|---|---|---|---|---|---|---|
| AC-1 | E-002, E-003, E-009 | UI | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt | one screen, no save |
| AC-2 | E-002, E-003 | UI | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T2: Unlock page asks first; Cancel keeps the lock, confirming removes the icon | prompt and icon on one screen |
| AC-3 | E-004, E-005, E-006, E-012, E-013 | E2E | drawio | yes | drawio:test/e2e/refused-edits-locked-page.spec.js::T3: refused edits on a locked page; the same paths on the unlocked page 1 still work | XML compared around each refused path; page 1 is the control |
| AC-4 | E-004, E-013, E-016 | E2E | drawio | yes | - | T4 is split into two tests (select, copy, export; print, links, find); neither asserts the whole result |
| AC-5 | E-002, E-014 | UI | drawio | yes | drawio:test/e2e/locked-page-tab-menu.spec.js::T5: a locked page tab menu disables Rename and Remove, keeps Move; Duplicate gives an unlocked copy | tab menu and duplicate on one screen |
| AC-6 | E-008 | UI | drawio | yes | - | T6 asserts undo only; no test asserts redo or that lock and unlock stay out of the history |
| AC-7 | E-001, E-006 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T7: a lock is saved as locked="1" on its page and reopens locked | save and reopen |
| AC-8 | E-001 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T8: a file with no locked attribute is saved without one | save; the test compares the body of each diagram |
| AC-9 | E-001, E-016, E-015 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock | unlock, then save |
| AC-10 | E-002, E-003, E-011 | UI | drawio | yes | drawio:test/e2e/locked-tab-themes.spec.js::T10 (read-only): a locked tab shows the icon and its menu offers neither Lock nor Unlock page | one screen in a read-only file |
| AC-11 | E-007, E-004 | UI | drawio | yes | - | T11 asserts the hint is shown; it does not assert that nothing changed or that the hint shows once |
| AC-12 | E-010 | Manual | drawio | yes | - | checked by the diff against dev (quickstart T12); no test tool observes the change list |
| FR-001 | E-002 | UI | drawio | yes | - | the unlocked item (T1) and the read-only hidden item (T10) are in two tests |
| FR-002 | E-002, E-001 | UI | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt | lock without prompt |
| FR-003 | E-002 | UI | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T2: Unlock page asks first; Cancel keeps the lock, confirming removes the icon | prompt and cancel |
| FR-004 | E-003, E-011 | UI | drawio | yes | - | the icon and tooltip are in T1 and T10; no single test covers every theme and the accessible name |
| FR-005 | E-004, E-005, E-006, E-012, E-013 | E2E | drawio | yes | drawio:test/e2e/refused-edits-locked-page.spec.js::T3: refused edits on a locked page; the same paths on the unlocked page 1 still work | refused paths with page 1 control |
| FR-006 | E-004, E-013 | E2E | drawio | yes | - | T3 probes no page settings (background, grid, page size) |
| FR-007 | E-002, E-014 | UI | drawio | yes | drawio:test/e2e/locked-page-tab-menu.spec.js::T5: a locked page tab menu disables Rename and Remove, keeps Move; Duplicate gives an unlocked copy | tab menu |
| FR-008 | E-004, E-016 | E2E | drawio | yes | - | the read-only actions are split over T4 (two tests) |
| FR-009 | E-008 | UI | drawio | yes | - | see AC-6 |
| FR-010 | E-004, E-008 | E2E | drawio | yes | drawio:test/e2e/refused-edits-locked-page.spec.js::T3: refused edits on a locked page; the same paths on the unlocked page 1 still work | page 1 edits still work |
| FR-011 | E-001, E-009 | E2E | drawio | yes | - | modified state (T1) and written with the next save (T7) are in two tests |
| FR-012 | E-001 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T7: a lock is saved as locked="1" on its page and reopens locked | save and reopen |
| FR-013 | E-001 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T8: a file with no locked attribute is saved without one | save |
| FR-014 | E-015, E-016, E-001 | Covered elsewhere | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock | cell lock: test/e2e/lock-persisted.spec.js:67; file lock: test/e2e/lock-persisted.spec.js:71 |
| FR-015 | E-007, E-004 | UI | drawio | yes | - | T11 asserts the hint but not that it shows once per switch |
| FR-016 | E-010 | UI | drawio | yes | - | strings are visible text; the unit test of the strings is not the UI tool |
| FR-017 | E-010 | Manual | drawio | yes | - | the diff of the change list is checked with git diff (quickstart T12) |
| FR-018 | E-010 | UI | drawio | yes | - | wording is visible text; the unit test of the strings is not the UI tool |
| NFR-001 | E-001, E-004 | Manual | drawio | yes | - | no timing test exists; a person measures the page switch on a large file |
| NFR-002 | E-004, E-005, E-008 | E2E | drawio | yes | - | no single test covers paste, undo and redo together |
| NFR-003 | E-001 | E2E | drawio | yes | - | T7 and T8 cover reopening and files without locks, not both sides in one test |
| NFR-004 | E-003 | UI | drawio | yes | - | accessible name is not asserted by a single test |
| NFR-005 | E-001 | Manual | drawio | yes | - | network traffic is checked by a person; no test observes it |
| EC-1 | E-004, E-014 | UI | drawio | yes | - | one locked page: edit, rename, delete and add page |
| EC-2 | E-004, E-014 | UI | drawio | yes | - | all pages locked, new page unlocked |
| EC-3 | E-001, E-002 | UI | drawio | yes | - | locking a page that is not current |
| EC-4 | E-004 | UI | drawio | yes | - | text editor open when the page is locked |
| EC-5 | E-009 | E2E | drawio | yes | drawio:test/e2e/lock-reaches-other-client.spec.js::T13: a page lock change is sent as a locked attribute and applied by a second client | two clients |
| EC-6 | E-016, E-001 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock | cell-level locks survive unlock |
| EC-7 | E-001 | Manual | drawio | yes | - | needs an older app build; a person checks |
| EC-8 | E-004, E-016 | E2E | drawio | yes | - | export all pages and print all pages not asserted |
| EC-9 | E-001 | E2E | drawio | yes | - | the other-value fixture is not checked by a test that saves and reads it |
| TR-001 | E-001 | Unit level | drawio | yes | drawio:test/unit/page-lock.test.js::locked="1" reads as locked | stored value only |
| TR-002 | E-001 | Unit level | drawio | yes | drawio:test/unit/page-lock.test.js::any other locked value reads as unlocked and is kept on save | stored value only |
| TR-003 | E-001, E-015, E-016 | Covered elsewhere | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock | mxfile locked: test/e2e/lock-persisted.spec.js:71; cell locked style: test/e2e/lock-persisted.spec.js:67 |
| TR-004 | E-001 | Unit level | drawio | yes | drawio:test/unit/page-lock.test.js::setPageLocked(true) writes locked="1" and setPageLocked(false) removes it | stored value only |
| TR-005 | E-009 | Unit level | drawio | yes | drawio:test/unit/page-lock-sync-and-strings.test.js::the page attribute sync applies locked="1" and clears it on an empty value | sync output value |
| TR-006 | E-014 | Unit level | drawio | yes | drawio:test/unit/page-lock-pages.test.js::duplicate of a locked page gives an unlocked copy and keeps the original locked | stored value of the copy |
## Regression targets
| ID | Element | Behaviour to keep | Level | Existing test | Reason | Source |
|---|---|---|---|---|---|---|
| REG-001 | E-015 | Whole-file lock on mxfile makes the whole diagram read-only | E2E | - | no test at origin/dev: there is no test folder at dev | discovery Existing Capabilities |
| REG-002 | E-016 | Cell-level lock action and locked style keep working | E2E | - | no test at origin/dev | discovery Existing Capabilities |
| REG-003 | E-008 | Undo and redo on unlocked pages keep working | E2E | - | no test at origin/dev | feature file Existing Behavior |
| REG-004 | E-004 | Selection, copy and export of unlocked pages keep working | E2E | - | no test at origin/dev | feature file Existing Behavior |
## Risks
| ID | Risk | Elements | Items | Source |
|---|---|---|---|---|
| RISK-001 | The footer lock icon of the simple and sketch themes is in Menus.js, which plan.md S3 does not name; the behaviour changes outside the plan's paths | E-011 | FR-004, AC-10 | implementation.md Differences (pass 5), Defaults taken Q15 |
| RISK-002 | grapheditor/EditorUi.js changed the undo guard, outside plan S4 paths | E-008 | FR-009, AC-6 | implementation.md Defaults taken Q14 |
| RISK-003 | Sketch theme has no page tab menu; Lock page and Unlock page are not reachable there, while the spec says the item is in every theme with page tabs | E-002, E-003 | AC-1, AC-2, AC-10, FR-001, FR-004 | implementation.md Defaults taken Q13; spec.md FR-004 |
| RISK-004 | AC-12 as the feature file writes it lists no test paths and no DiffSync.js, but the change touches both; the check fails as written | E-009, E-010 | AC-12, FR-017 | features/Feature Page Lock.md AC-12; spec.md FR-017 |
| RISK-005 | Real-time propagation of the lock (EC-5) is an assumed answer; the expected result of the other client depends on it | E-009 | EC-5, TR-005 | spec.md Clarifications; status.md Q2 |
| RISK-006 | Undo refusal (refused step with hint) is an assumed answer; the expected result of undo on a locked page depends on it | E-008 | AC-6, FR-009, FR-010 | research.md Q9; status.md Q9 |
| RISK-007 | The hint of FR-015 is assumed to show at most once per page switch; no test asserts "once" | E-007 | AC-11, FR-015 | implementation.md Defaults taken Q12 |
| RISK-008 | Lock state on a file opened and saved by an older app version may be dropped; a test cannot cover it in this repository | E-001 | EC-7, FR-012 | spec.md Edge Cases; out of scope |
## Environment needs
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
## Counts
Acceptance criteria: 12. Requirements: 38. Items by Level: E2E 18, UI 20, API 0, Unit level 5, Manual 5, Covered elsewhere 2, Blocked 0. Items with an existing test: 24.
