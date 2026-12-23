Status: analyzed
Story: page_lock
Spec format: spec-kit
Spec repository: drawio
Spec directory: specs/001-page_lock
Main specification file: specs/001-page_lock/spec.md
Spec at: d181f9114e019438088d986e402edd28eed597d7
ID convention: none (no constitution, openspec/project.md or openspec/config.yaml in the repository; the spec's own IDs are used: FR-, SC-, EC-, AC- as the feature file gives them)
Implementation status: Status: ready (implementation/page_lock/status.md, pass 5; self-check complete, unit 26 passed, integration 16 passed)

## Repositories
| Name | Role | Interfaces | State | Target branch | Story branch | Merge request | Changed files |
|---|---|---|---|---|---|---|---|
| drawio | front (docs repository and product repository) | web user interface | brownfield (src/main/webapp/js exists at origin/dev) | dev | page_lock | https://github.com/OlgaMatsyk/drawio/pull/5 | 9 product files (M), 25 test files (A); story files excluded |

## Implemented changes
- drawio: src/main/webapp/js/diagramly/Pages.js (M): DiagramPage lock flag, page tab menu items, lock icon, rename and delete guards, duplicate unlocked
- drawio: src/main/webapp/js/diagramly/EditorUi.js (M): current-page lock predicate, undo and redo guard, page switch resets the hint flag, file marked modified
- drawio: src/main/webapp/js/diagramly/Menus.js (M): lock and unlock actions; footer page list lock icon (simple and sketch themes)
- drawio: src/main/webapp/js/diagramly/DiffSync.js (M): page attribute update carries locked
- drawio: src/main/webapp/js/grapheditor/Graph.js (M): editability predicates and insertion refusal on a locked page; refusal hook for the hint
- drawio: src/main/webapp/js/grapheditor/Actions.js (M): enable states of arrange, layer, insert, cell lock, undo and redo actions
- drawio: src/main/webapp/js/grapheditor/Dialogs.js (M): add-layer menu item disabled on a locked page
- drawio: src/main/webapp/js/grapheditor/EditorUi.js (M): updateActionStates guard for a locked page (outside plan.md S4 paths)
- drawio: src/main/webapp/resources/dia.txt (M): strings Lock page, Unlock page, Unlock this page?, the hint
- drawio: test/unit/ (A, 7 files: page-lock.test.js, page-lock-edit.test.js, page-lock-hint.test.js, page-lock-pages.test.js, page-lock-sync-and-strings.test.js, page-lock-undo-guard.test.js, page-tab-lock.test.js)
- drawio: test/e2e/ (A, 9 spec files and support.js), test/fixtures/ (A, 4 .drawio files), test/playwright.config.js, test/package.json, test/package-lock.json, test/.gitignore (A)

## Architecture
- Page lock flag read and written as locked="1" on the page's diagram element through DiagramPage (isPageLocked, setPageLocked) in src/main/webapp/js/diagramly/Pages.js (plan.md S1; research.md)
- Page tab menu Lock page / Unlock page items built in createPageMenu (Pages.js 4454-4487) with the actions in Menus.js; unlock uses the existing confirm helper (plan.md S2)
- Lock icon for a locked tab in createTabForPage (Pages.js 4097); footer page list icon for simple and sketch themes in Menus.js (implementation.md S3, Q15)
- Editing refused on the current page: per-cell predicates isCellEditable, isCellMovable, isCellResizable, isCellDeletable and the insertion path in grapheditor/Graph.js (research.md Q5; plan.md S4)
- Action enable states for arrange, layer, insert and cell lock actions in grapheditor/Actions.js and grapheditor/Dialogs.js; updateActionStates guard in grapheditor/EditorUi.js (plan.md S4; implementation.md Q14)
- Undo and redo refused for a step that changes the locked page, with the hint: diagramly/EditorUi.js and Actions.js (research.md Q9; plan.md S6)
- Hint on a refused gesture: Graph.js refusal hook, once per page switch reset in diagramly/EditorUi.js (plan.md S8)
- Collaboration: DiffSync.js sends the lock as a page attribute update, as viewBox is sent (DiffSync.js 663, 799; research.md Q8)
- Save and load: getFileData and the load path keep diagram attributes (EditorUi.js 3406, 3697; discovery Architecture Overview)
- Strings resource src/main/webapp/resources/dia.txt holds the new English texts (plan.md S9)

## Knowledge extraction
- Page attributes are read through DiagramPage (Pages.js 14-22, 59-191); locked follows the same pattern (discovery Existing Patterns)
- Page tab menu is the single place for page actions; do not build a second menu (Pages.js 4454-4487; Menus.js 337-347; discovery)
- Whole-file lock on mxfile is DrawioFile.js 2022-2044 and EditorUi.js 1295-1299; not changed (discovery Existing Capabilities)
- Cell lock action and locked style: Actions.js 534, Graph.js 1655 (discovery)
- graph.isEnabled wrapper at EditorUi.js 22298-22302 also disables selection and copy; the plan refines it to per-cell predicates (research.md Q5)
- DiffSync copies page attributes explicitly; the lock was not copied before (research.md Gap-5, Q8)
- Desktop app and cloud integrations call createPageMenu, renamePage and isLocked; they are out of scope and must not change (discovery Indirect Dependencies)
- Strings are taken from resources/dia.txt (discovery Existing Patterns)
- Discovery found no architecture document or ADR; /workspace/knowledge does not exist (discovery Existing Capabilities)

## Existing test assets
| Repository | Kind | Tool | Folder | Files | Branch |
|---|---|---|---|---|---|
| drawio | E2E | Playwright (browser) | test/e2e | 9 spec files (plus support.js) | story |
| drawio | Unit | node:test (Node built-in runner) | test/unit | 7 files | story |

## Testing standards
- drawio: a change needs appropriate unit or integration tests and the core tests must pass with it (docs/code-review.md, section 7)
- drawio: test with both single-page and multi-page diagrams for dialogs (docs/dialog-style-guide.md, Testing Dialogs)
- drawio: every new user-visible string comes from resources/dia.txt (discovery Existing Patterns)
- drawio: traceability IDs and test naming rules: none defined in the repository

## Acceptance criteria
| ID | Spec ID | Story or requirement | Priority | Criterion | Requirements | Link source | Testable |
|---|---|---|---|---|---|---|---|
| AC-1 | AC-1 | page_lock story | - | Lock page on an unlocked page without a prompt; tab shows lock icon, tooltip Locked; file marked changed | FR-001, FR-002, FR-004, FR-011, FR-016 | no scenario | yes |
| AC-2 | AC-2 | page_lock story | - | Unlock page asks Unlock this page?; confirm unlocks and removes icon; cancel changes nothing | FR-003, FR-004, FR-011, FR-016 | no scenario | yes |
| AC-3 | AC-3 | page_lock story | - | Each editing path of FR-005 and FR-006 leaves the locked page XML unchanged; the same path changes an unlocked page | FR-005, FR-006, FR-010 | no scenario | yes |
| AC-4 | AC-4 | page_lock story | - | Select, copy, export in every File export format, and print work on a locked page; output contains its shapes | FR-008 | no scenario | yes |
| AC-5 | AC-5 | page_lock story | - | Rename and Delete disabled on a locked page; Move and Duplicate work; the copy is unlocked | FR-007 | no scenario | yes |
| AC-6 | AC-6 | page_lock story | - | Undo and Redo never change a locked page | FR-009 | no scenario | yes |
| AC-7 | AC-7 | page_lock story | - | Save, close, reopen: locked="1" on that diagram only; page opens locked | FR-011, FR-012 | no scenario | yes |
| AC-8 | AC-8 | page_lock story | - | File saved from main with no edits: same content, no page locked | FR-013 | no scenario | yes |
| AC-9 | AC-9 | page_lock story | - | Unlocking a page keeps cell-locked shapes locked; mxfile gets no locked attribute | FR-014 | no scenario | yes |
| AC-10 | AC-10 | page_lock story | - | Read-only diagram: neither Lock page nor Unlock page shown; locked pages still show the icon | FR-001, FR-004 | no scenario | yes |
| AC-11 | AC-11 | page_lock story | - | Double-click or Delete on a locked page changes nothing and shows the hint once | FR-015, FR-016 | no scenario | yes |
| AC-12 | AC-12 | page_lock story | - | Diff against main: only under src/main/webapp/js or the strings resource; no cloud, sync or desktop file except the lock sync; no whitespace-only line | FR-017, FR-018 | no scenario | yes |

## Requirements
| ID | Spec ID | Kind | Text | Source | ACs | Testable |
|---|---|---|---|---|---|---|
| FR-001 | FR-001 | functional | Lock page and Unlock page in the existing page tab menu; shown only when the diagram is editable | spec.md FR-001 | AC-1, AC-10 | yes |
| FR-002 | FR-002 | functional | Lock page locks at once without a prompt, for any page | spec.md FR-002 | AC-1 | yes |
| FR-003 | FR-003 | functional | Unlock page asks Unlock this page? through the existing confirm; cancel keeps the lock | spec.md FR-003 | AC-2 | yes |
| FR-004 | FR-004 | functional | Locked page shows a lock icon with tooltip and accessible name Locked, in every theme with page tabs and on non-current tabs | spec.md FR-004 | AC-1, AC-2, AC-10 | yes |
| FR-005 | FR-005 | functional | Every content change is refused on a locked page: insert, move, resize, delete, cut, text, style, Edit Data, Edit Link, Edit Tooltip, arrange, layers, Find and Replace replace, cell lock; controls disabled | spec.md FR-005 | AC-3 | yes |
| FR-006 | FR-006 | functional | Page settings do not change on a locked page: background, grid, guides, page view, page size, page scale, style options | spec.md FR-006 | AC-3 | yes |
| FR-007 | FR-007 | functional | Rename and Delete disabled on a locked page; Move and Duplicate work; the copy is unlocked and the original stays locked | spec.md FR-007 | AC-5 | yes |
| FR-008 | FR-008 | functional | Selection, copy, copy as image or SVG, export, print, zoom, pan, links, tooltips, page switch and Find without replace work on a locked page | spec.md FR-008 | AC-4 | yes |
| FR-009 | FR-009 | functional | Undo and redo never change a locked page; lock and unlock are not in undo history | spec.md FR-009 | AC-6 | yes |
| FR-010 | FR-010 | functional | Changes on unlocked pages work while other pages are locked | spec.md FR-010 | AC-3 | yes |
| FR-011 | FR-011 | functional | Lock and unlock mark the file modified; written with the next save, including autosave | spec.md FR-011 | AC-1, AC-2, AC-7 | yes |
| FR-012 | FR-012 | functional | Lock stored as locked="1" on the diagram element; survives save, reopen, Save as, other computer or user | spec.md FR-012 | AC-7 | yes |
| FR-013 | FR-013 | functional | A file with no locked attribute opens and saves with the same content | spec.md FR-013 | AC-8 | yes |
| FR-014 | FR-014 | functional | Whole-file lock and cell-level lock keep their behaviour; page lock and unlock do not change cell locks | spec.md FR-014 | AC-9 | yes |
| FR-015 | FR-015 | functional | Refused gesture with no disabled control shows the hint, at most once per page switch | spec.md FR-015 | AC-11 | yes |
| FR-016 | FR-016 | functional | New user-visible text is English from the strings resource | spec.md FR-016 | AC-1, AC-2, AC-11 | yes |
| FR-017 | FR-017 | functional | Scope: only src/main/webapp/js, the strings resource and the test folders; DiffSync.js only for the lock attribute; desktop and cloud unchanged | spec.md FR-017 | AC-12 | yes |
| FR-018 | FR-018 | functional | No text calls the lock secure or a permission | spec.md FR-018 | AC-12 | yes |
| NFR-001 | - | non-functional | Performance: the lock check is a flag lookup; no noticeable slowdown | spec.md Non-Functional Requirements, Performance | - | yes |
| NFR-002 | - | non-functional | Reliability: no editing path including undo, redo and paste changes a locked page; a failure in lock code never blocks opening | spec.md Non-Functional Requirements, Reliability | - | yes |
| NFR-003 | - | non-functional | Compatibility: files without locks behave as FR-013; files with locks open locked | spec.md Non-Functional Requirements, Compatibility | - | yes |
| NFR-004 | - | non-functional | Accessibility: the lock icon has an accessible name; disabled controls are reported as disabled | spec.md Non-Functional Requirements, Accessibility | - | yes |
| NFR-005 | - | non-functional | Privacy: no data is sent to a server | spec.md Non-Functional Requirements, Privacy | - | yes |
| EC-1 | - | edge case | One page, locked: no edit, rename or delete; a new page can be added and edited | spec.md Edge Cases (feature file EC-1) | - | yes |
| EC-2 | - | edge case | All pages locked: no edit; a new page is unlocked | spec.md Edge Cases (feature file EC-2) | - | yes |
| EC-4 | - | edge case | A page other than the current one is locked: the current page stays editable | spec.md Edge Cases (feature file EC-4) | - | yes |
| EC-7 | - | edge case | A text editor open on a shape when its page is locked: the edit is cancelled, text unchanged | spec.md Edge Cases (feature file EC-7) | - | yes |
| EC-8 | - | edge case | Real-time collaboration: another user sees the lock and the page becomes read-only for them | spec.md Edge Cases (feature file EC-8) | - | yes |
| EC-9 | - | edge case | Cell-locked shapes on a page that is unlocked remain locked | spec.md Edge Cases (feature file EC-9) | - | yes |
| EC-10 | - | edge case | Older app version opens the page editable; a save by it may drop the lock (accepted) | spec.md Edge Cases (feature file EC-10) | - | yes |
| EC-11 | - | edge case | Export of all pages or printing all pages includes the locked page | spec.md Edge Cases (feature file EC-11) | - | yes |
| EC-12 | - | edge case | locked value other than 1 is read as unlocked and kept unchanged on save | spec.md Edge Cases (feature file EC-12) | - | yes |
| TR-001 | - | technical | locked="1" on a diagram element marks the page locked; no attribute means unlocked | contracts/page-lock-file-format.md; data-model.md | - | yes |
| TR-002 | - | technical | Other values of locked are read as unlocked and kept as they are | contracts/page-lock-file-format.md; data-model.md | - | yes |
| TR-003 | - | technical | The page lock does not change the cell locked style of any shape and does not touch mxfile locked | contracts/page-lock-file-format.md; data-model.md | - | yes |
| TR-004 | - | technical | Collaboration sends the lock as a page attribute update with the same string | contracts/page-lock-file-format.md (S7); research.md Q8 | - | yes |

## Decisions
- Clarified: AC-12 folder drawio-clean/src/main/webapp/js is read as src/main/webapp/js, the only such folder (spec.md Clarifications; features/Feature Page Lock.md AC-12)
- Clarified: a lock made by one user reaches other users during the session (EC-8) (spec.md Clarifications)
- Clarified: undo and redo are blocked only for changes on the locked page (FR-009) (spec.md Clarifications)
- Clarified: browser harness is Playwright under test/; unit tests use node:test (spec.md Clarifications; plan.md Tests)
- Clarified: DiffSync.js may change only to carry the lock attribute; the test/ harness is allowed under AC-12 (spec.md FR-017, Clarifications)
- Assumed: feature-file open questions taken at their defaults: Delete of a locked page blocked; Duplicate gives an unlocked copy; Unlock confirmed; layer show and hide blocked; hint shown (spec.md Assumptions)
- Assumed: the hint is shown once per page switch (implementation.md Defaults taken Q12)
- Assumed: sketch theme shows the lock icon in its footer page list only, without Lock page or Unlock page items (implementation.md Defaults taken Q13)
- Assumed: the footer page list lock icon lives in diagramly/Menus.js, not Simple.js (implementation.md Defaults taken Q15)
- Assumed: the updateActionStates guard in grapheditor/EditorUi.js is outside the plan's S4 paths (implementation.md Defaults taken Q14)

## Spec checks
- T1: open the three-page fixture, lock page 2 from its tab; icon, tooltip, modified state, no prompt (AC-1)
- T2: unlock prompt; cancel keeps lock; confirm removes icon (AC-2)
- T3: each refused path on locked page 2 leaves XML unchanged; unlocked page 1 is the control (AC-3)
- T4: selection, copy, image and SVG copy, export, print, zoom, pan, link, tooltip, page switch, Find work on locked page (AC-4)
- T5: Rename and Remove disabled, Move enabled; Duplicate gives an unlocked copy (AC-5)
- T6: undo and redo on locked page do nothing; undo on unlocked page works; lock not in history (AC-6)
- T7: saved file has locked="1" on page 2 only; reopened page is locked (AC-7)
- T8: file without locked attributes saves with the same XML apart from the header (AC-8)
- T9: cell-locked shape stays locked after unlock; mxfile lock unchanged (AC-9)
- T10: default, simple and sketch themes show icon and menu items; read-only diagram shows neither item (AC-10)
- T11: double-click and Delete on locked page show the hint; no second hint on the same page (AC-11)
- T12: git diff lists only the allowed paths; git diff --check clean; no added secure or permission wording (AC-12)
- T13: lock change sent as locked attribute in DiffSync output and applied by a second client (AC-1, AC-7)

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
| E1 | drawio | DiagramPage isPageLocked and setPageLocked | function | changed (S1) | src/main/webapp/js/diagramly/Pages.js:14-22, 59-191 |
| E2 | drawio | createPageMenu Lock page and Unlock page items | function | changed (S2, S5) | src/main/webapp/js/diagramly/Pages.js:4454-4487 |
| E3 | drawio | page tab menu actions | file | changed (S2) | src/main/webapp/js/diagramly/Menus.js:337-347 |
| E4 | drawio | createTabForPage lock icon | function | changed (S3) | src/main/webapp/js/diagramly/Pages.js:4097 |
| E5 | drawio | footer page list lock icon (simple and sketch themes) | function | changed (Q15) | src/main/webapp/js/diagramly/Menus.js (around 6263) |
| E6 | drawio | removePage, renamePage, duplicatePage | function | changed (S5) | src/main/webapp/js/diagramly/Pages.js:2390, 2637, 2451 |
| E7 | drawio | isCellEditable, isCellMovable, isCellResizable, isCellDeletable and the insertion path | function | changed (S4, S8) | src/main/webapp/js/grapheditor/Graph.js (around 34440) |
| E8 | drawio | current-page lock check, undo and redo handlers, page switch hint reset | function | changed (S4, S6, S8) | src/main/webapp/js/diagramly/EditorUi.js (around 22298) |
| E9 | drawio | updateActionStates guard for a locked page | function | changed, not in plan.md S4 paths (Q14) | src/main/webapp/js/grapheditor/EditorUi.js |
| E10 | drawio | enable states of arrange, layer, insert, cell lock, undo and redo actions | file | changed (S4, S6) | src/main/webapp/js/grapheditor/Actions.js |
| E11 | drawio | add-layer menu item | function | changed (S4) | src/main/webapp/js/grapheditor/Dialogs.js:5645 |
| E12 | drawio | DiffSync page attribute sync of locked | function | changed (S7) | src/main/webapp/js/diagramly/DiffSync.js:663, 799 |
| E13 | drawio | English strings for the feature | file | changed (S9) | src/main/webapp/resources/dia.txt |
| E14 | drawio | whole-file lock on mxfile (DrawioFile isLocked) | function | unchanged (regression) | src/main/webapp/js/diagramly/DrawioFile.js:2022-2044 |
| E15 | drawio | cell lock action and locked style | function | unchanged (regression) | src/main/webapp/js/grapheditor/Actions.js:534; Graph.js:1655 |
| E16 | drawio | Playwright E2E harness | file | added (S10) | test/e2e/, test/playwright.config.js, test/fixtures/ |
| E17 | drawio | node:test unit harness | file | added (S10) | test/unit/ |
| E18 | drawio | Simple.js footer page menu | file | unchanged (plan.md S3 names it) | src/main/webapp/js/diagramly/Simple.js:108-112 |

## Automation repositories
| Scope | Automation | Tool | Repository | Tooling | Tool source |
|---|---|---|---|---|---|
| E2E | E2E (real browser journeys) | Playwright (browser) | drawio | established (added by the story) | test/playwright.config.js; test/e2e/lock-page-from-tab.spec.js |
| UI | UI (one screen in a real browser; the repository has no DOM-rendering tool) | Playwright (browser) | drawio | established (added by the story) | test/playwright.config.js (the same tool as E2E; no second UI tool set up) |
| API | API | None | - | none: not supported | no repository of the story has an HTTP or GraphQL API (drawio is a static web app) |
| Unit level | Unit | node:test (Node built-in runner) | drawio | established (added by the story) | test/unit/page-lock.test.js; plan.md Tests |
| Manual | Manual check | - | drawio | - | item is not checked by an automation tool |

## Item scope
| Item | Elements | Level | Repository | Runnable now | Existing test | Reason |
|---|---|---|---|---|---|---|
| AC-1 | E2, E4, E8 | E2E | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt | Playwright checks the menu, icon, modified state and no prompt |
| AC-2 | E2, E4 | E2E | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T2: Unlock page asks first; Cancel keeps the lock, confirming removes the icon | Prompt, cancel and confirm checked in the real menu |
| AC-3 | E7, E8, E10, E11 | E2E | drawio | yes | drawio:test/e2e/refused-edits-locked-page.spec.js::T3: refused edits on a locked page; the same paths on the unlocked page 1 still work | Covers insert, move, edit, arrange and layout probes with page 1 as control; paste, drop, Edit Data, layers and page settings are not asserted |
| AC-4 | E7, E8, E10 | E2E | drawio | yes | drawio:test/e2e/locked-page-allowed.spec.js::T4: on a locked page selection, zoom, copy and export still work and the locked rectangle is exported | Covers selection, zoom, copy and export; print and links are in the second T4 test |
| AC-5 | E2, E6 | E2E | drawio | yes | drawio:test/e2e/locked-page-tab-menu.spec.js::T5: a locked page tab menu disables Rename and Remove, keeps Move; Duplicate gives an unlocked copy | Menu states and the unlocked duplicate are asserted |
| AC-6 | E8, E10 | E2E | drawio | yes | drawio:test/e2e/undo-locked-page.spec.js::T6: undo on a locked page does nothing and undo on an unlocked page works | Undo on locked page asserted unchanged; redo not in this test |
| AC-7 | E1, E8 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T7: a lock is saved as locked="1" on its page and reopens locked | Save and reopen asserted on page 2 only |
| AC-8 | E1 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T8: a file with no locked attribute is saved without one | Checks no locked attribute is written; byte equality of the whole content is not asserted |
| AC-9 | E1, E15 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock | Cell lock and file lock asserted after unlock |
| AC-10 | E2, E4 | E2E | drawio | yes | drawio:test/e2e/locked-tab-themes.spec.js::T10 (read-only): a locked tab shows the icon and its menu offers neither Lock nor Unlock page | Read-only menu and icon asserted |
| AC-11 | E7, E8 | E2E | drawio | yes | drawio:test/e2e/locked-page-delete-hint.spec.js::T11: a refused double-click or Delete on a locked page shows the hint | Hint asserted for double-click and Delete; once-per-page-switch is in unit tests only |
| AC-12 | E13, E12, E16, E17 | Manual | drawio | - | - | Diff check against dev (git diff --name-status); no automation tool of the repository checks it |
| FR-001 | E2, E3 | E2E | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt | Lock item asserted; Unlock item and read-only hiding are in T2 and T10 |
| FR-002 | E2, E4 | E2E | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt | Lock without prompt asserted |
| FR-003 | E2 | E2E | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T2: Unlock page asks first; Cancel keeps the lock, confirming removes the icon | Confirm and cancel asserted |
| FR-004 | E4, E5 | E2E | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt | Icon, tooltip and accessible name on the tab asserted; other themes in T10 |
| FR-005 | E7, E8, E10, E11 | E2E | drawio | no, a test to write | - | T3 covers insert, move, edit, arrange, group, rotation, layout; no test for paste, drop, Edit Data, Edit Link, Edit Tooltip, layers, Find and Replace, cell lock action |
| FR-006 | E7, E8 | E2E | drawio | no, a test to write | - | No test changes or refuses a page setting (background, grid, page size) on a locked page |
| FR-007 | E2, E6 | E2E | drawio | yes | drawio:test/e2e/locked-page-tab-menu.spec.js::T5: a locked page tab menu disables Rename and Remove, keeps Move; Duplicate gives an unlocked copy | Rename, Remove, Move and Duplicate asserted |
| FR-008 | E7, E8, E10 | E2E | drawio | yes | drawio:test/e2e/locked-page-allowed.spec.js::T4: on a locked page selection, zoom, copy and export still work and the locked rectangle is exported | Selection, zoom, copy, export asserted; print, links, tooltip, Find in second T4 test |
| FR-009 | E8, E10 | E2E | drawio | yes | drawio:test/e2e/undo-locked-page.spec.js::T6: undo on a locked page does nothing and undo on an unlocked page works | Undo asserted; redo and history not asserted here |
| FR-010 | E7, E8 | E2E | drawio | yes | drawio:test/e2e/refused-edits-locked-page.spec.js::T3: refused edits on a locked page; the same paths on the unlocked page 1 still work | Unlocked page 1 control asserted to change |
| FR-011 | E1, E8 | E2E | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt | Modified state asserted; autosave not tested |
| FR-012 | E1 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T7: a lock is saved as locked="1" on its page and reopens locked | Save and reopen asserted; Save as and other user only partly (T13) |
| FR-013 | E1 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T8: a file with no locked attribute is saved without one | No locked attribute written; full content equality not asserted |
| FR-014 | E1, E15 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock | Independence asserted after unlock |
| FR-015 | E7, E8 | E2E | drawio | yes | drawio:test/e2e/locked-page-delete-hint.spec.js::T11: a refused double-click or Delete on a locked page shows the hint | Hint shown; once-per-page-switch checked only in unit tests |
| FR-016 | E13 | E2E | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T2: Unlock page asks first; Cancel keeps the lock, confirming removes the icon | Unlock this page? prompt asserted; other strings in T1 and T11 |
| FR-017 | E13, E12, E16, E17 | Manual | drawio | - | - | Diff check on changed paths (quickstart T12); no automated check |
| FR-018 | E13 | Manual | drawio | - | - | Wording read in the strings resource; the unit test checks strings only, not every text |
| NFR-001 | E7 | Manual | drawio | - | - | Performance not measured by any test |
| NFR-002 | E7, E8, E10 | E2E | drawio | yes | drawio:test/e2e/refused-edits-locked-page.spec.js::T3: refused edits on a locked page; the same paths on the unlocked page 1 still work | No edit path changes the page (T3, T6); a lock-code failure never blocks opening is not tested |
| NFR-003 | E1 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T8: a file with no locked attribute is saved without one | Files without locks (T8); files with locks open locked (T7); older versions are EC-10 |
| NFR-004 | E4 | E2E | drawio | yes | drawio:test/e2e/lock-page-from-tab.spec.js::T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt | Accessible name Locked asserted on the icon; disabled-state reporting not asserted |
| NFR-005 | E8 | Manual | drawio | - | - | No network traffic is checked by any test |
| EC-1 | E7, E8 | E2E | drawio | no, a test to write | - | No test with a single locked page |
| EC-2 | E7, E8 | E2E | drawio | no, a test to write | - | No test with all pages locked |
| EC-4 | E7, E8 | E2E | drawio | no, a test to write | - | No test locks a page while another page is current |
| EC-7 | E7, E8 | E2E | drawio | no, a test to write | - | No test with a text editor open when the page is locked |
| EC-8 | E12 | E2E | drawio | yes | drawio:test/e2e/lock-reaches-other-client.spec.js::T13: a page lock change is sent as a locked attribute and applied by a second client | Second client shows the lock; unit test checks the sync block |
| EC-9 | E1, E15 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock | Cell-level locks kept after unlock |
| EC-10 | - | Manual | drawio | - | - | An older app build is not run by any test |
| EC-11 | E8 | E2E | drawio | no, a test to write | - | T4 exports and prints the locked page; export of all pages with a locked page is not asserted |
| EC-12 | E1 | Unit level | drawio | yes | drawio:test/unit/page-lock.test.js::any other locked value reads as unlocked and is kept on save | Value read and kept in code |
| TR-001 | E1 | Unit level | drawio | yes | drawio:test/unit/page-lock.test.js::locked="1" reads as locked | Attribute read in code |
| TR-002 | E1 | Unit level | drawio | yes | drawio:test/unit/page-lock.test.js::any other locked value reads as unlocked and is kept on save | Other values read and kept in code |
| TR-003 | E1, E15 | E2E | drawio | yes | drawio:test/e2e/lock-persisted.spec.js::T9: unlocking a page keeps the cell-level lock of its shapes and the file lock | Independence of cell lock asserted after unlock |
| TR-004 | E12 | Unit level | drawio | yes | drawio:test/unit/page-lock-sync-and-strings.test.js::the page attribute sync applies locked="1" and clears it on an empty value | Sync block checked in code |

## Regression targets
| ID | Element | Behaviour to keep | Source |
|---|---|---|---|
| REG-001 | E14 | Whole-file lock on mxfile keeps its behaviour and is not changed by a page lock | spec.md FR-014 |
| REG-002 | E15 | Cell-level lock action and locked style keep their behaviour | spec.md FR-014 |
| REG-003 | E7, E8 | Selection, copy, export, zoom and pan on a locked page keep working | spec.md FR-008, AC-4 |
| REG-004 | E6 | Rename, Remove and Duplicate on unlocked pages keep their behaviour | spec.md FR-007, FR-010 |
| REG-005 | E1 | Files without locked attributes open and save with the same content | spec.md FR-013, AC-8 |

## Risks
| ID | Risk | Elements | Items | Source |
|---|---|---|---|---|
| RISK-001 | The guard is tested by calling graph methods and action states directly, not real gestures; paste, drop, Edit Data, layers, Find and Replace and page settings have no test, so a path may stay open | E7, E8, E10 | FR-005, FR-006, AC-3 | test/e2e/refused-edits-locked-page.spec.js:6-35; quickstart.md T3 |
| RISK-002 | grapheditor/EditorUi.js is changed but not named in plan.md S4 paths | E9 | FR-005, AC-3 | implementation.md Defaults taken Q14; plan.md S4 |
| RISK-003 | The sketch theme has no Lock page or Unlock page item; only the footer icon is shown | E5 | FR-001, FR-004, AC-10 | implementation.md Defaults taken Q13 |
| RISK-004 | Lock propagation to other users goes through DiffSync; only one client pair is tested | E12 | EC-8, AC-1, AC-7 | plan.md S7; test/e2e/lock-reaches-other-client.spec.js |
| RISK-005 | Undo and redo refuse a step that touches a locked page; a step spanning pages may still be refused | E8, E10 | AC-6, FR-009, FR-010 | research.md Q9; quickstart.md T6 |
| RISK-006 | The feature file names drawio-clean/src/main/webapp/js for AC-12; the repository has src/main/webapp/js | - | AC-12, FR-017 | features/Feature Page Lock.md AC-12; spec.md Clarifications |
| RISK-007 | The feature file AC-12 lists no test/ paths, while FR-017 of the spec allows them | - | AC-12, FR-017 | features/Feature Page Lock.md AC-12; spec.md FR-017 |

## Environment needs
- Node 20 for the unit tests (node --test test/unit/)
- Chromium through Playwright (cd test && npm install && npx playwright install --with-deps chromium)
- The web app served from src/main/webapp by the static server of test/playwright.config.js (port 8123) and opened with ?dev=1; no ant build, Java or minified bundle
- Fixtures in test/fixtures/: three-pages.drawio, page-locked.drawio, page-locked-other-value.drawio, page-locked-link.drawio
- No roles, no account, no data store, no network service

## Process notes
- Implementation status is ready after pass 5; self-check in implementation/page_lock/self-check.md (implementation/page_lock/status.md)
- The spec's Simple.js path for S3 was not changed; the footer icon is in Menus.js (implementation.md Q15; git diff --name-status)
- The docs repository is also the product repository; story files are excluded from the changed files (story-folder skill)
- src/main/webapp/resources/CONTRIBUTING.md exists and has no testing rule; discovery said no contribution file was found (discovery Existing Patterns)
- Test titles start with quickstart.md check IDs (T1 to T13) and are not traceability IDs (test/e2e/*.spec.js)
- No test-plan folder or test-cases-log existed before this step; no Rework line in the task description

## Counts
- Items: 48 (acceptance criteria 12, requirements 36)
- Level: E2E 38, UI 0, API 0, Unit level 4, Manual 6, Covered elsewhere 0, Blocked 0
- Existing test links: 35 of 48 items
- Regression targets: 5; risks: 7; decisions: 10; spec checks: 13

