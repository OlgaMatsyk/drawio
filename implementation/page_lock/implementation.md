Pass: 4

- S1: done - drawio - unit 066e53c, integration T1 and T2 (c998913), T7, T8, T9 (ea37c74)
- S2: done - drawio - code 9f9c5b5, unit 46e39d6, integration T1 and T2 (c998913)
- S3: done - drawio - code 7827f1c, 6017f60, 3271dda; unit 46e39d6; integration T10 for default, simple and sketch (21b9410) and read-only (3f6fc19)
- S4: done - drawio - code 3307eaa, unit 874121a, enable states 5fcedba, integration T3 5c14452; integration T4 (1dd69c5, extended in pass 3 by 1ab877f): selection, zoom, copy, copy as SVG/image, XML export, print (action enabled and runs), follow link, tooltip, Find without replace
- S5: done - drawio - code and unit 902be05; integration T5 59f71a5 (test/e2e/locked-page-tab-menu.spec.js)
- S6: done - drawio - code 1d1535e, integration T6 7393f7c
- S7: done - drawio - code e61d75b, integration T13 d0f32cc
- S8: done - drawio - code 3594bc5, unit 68076f7, hint reference and dblclick/Delete hook f65d609; integration T11 (once-per-page hint on double-click and Delete)
- S9: done - drawio - 05f2fd0 (strings in the S2 commit)
- S10: done - drawio - 11370b8 (harness under test/)

## Items of this pass
Pass: 4, Task: ea61d938-b8b9-455d-af8b-3922189bebd5
- B1 (turn action Rotate / Reverse, Ctrl+R enabled on a locked page): done - drawio - 37da48b; 'turn' added to the refused-action list in Actions.js; T3 probes it
- B2 (decision: grapheditor/EditorUi.js outside S4 paths): done with default A - drawio - kept in the code; plan.md is not edited in this step (see Defaults taken)

## Tests
### drawio
- Pass 3 e2e: npx playwright test -> 16 passed. Unit: node --test test/unit/ -> 20 passed.
- Unit tests: unchanged from pass 1 - install: none - command: `node --test test/unit/` - result: passed (20 passed, 0 failed)
- Integration tests: test/e2e/lock-reaches-other-client.spec.js (T13, now also checks the locked tab icon in a second browser page), test/e2e/locked-page-allowed.spec.js (T4, now also copy, copy as SVG, copy as image, XML export) - install: `cd test && npm install && npx playwright install --with-deps chromium` - command: `cd test && npx playwright test` - result: passed (15 passed, 0 failed) in this run
- No test: none new; T4 print, follow link, tooltip and Find are not covered yet (B3 open)

## Differences (pass 4)
- B2 default A: the updateActionStates change in src/main/webapp/js/grapheditor/EditorUi.js (line 8813, `!graph.isPageLockedForEdit()` in `unlocked`) is outside the S4 paths in plan.md. plan.md is not edited by this step; the reviewer must add the path at Implementation Review, or option B moves the guard into diagramly/EditorUi.js.
- S4 turn action: the Ctrl+R and menu action 'turn' now report disabled on a locked page; the screenshot S4-01 predates this and must be retaken by Self-check.

## Differences (pass 3)
- B1 (Actions.js rotation and autosize, EditorUi.js layout and insert menus): rotation and autosize are refused on a locked page in Actions.js (818174c); the Layout and Insert menus use the page lock in EditorUi.js updateActionStates. T3 covers both.
- B2 (T4): print is checked as enabled and as running without error, not as a printed page. Follow link uses the new fixture test/fixtures/page-locked-link.drawio (a linked cell on the locked page); tooltip and Find without replace (showSearchWindow(false), window visible) are checked.

## Differences (pass 1, batch 11)
- S8 defect fixed: the hint helper read this.editor.ui, which is never set, so no hint was ever shown (the unit test had encoded that). It now reads graph.editorUi, set in EditorUi.js next to isPageLockedForEdit. Unit test page-lock-hint.test.js updated to match.
- S8: double-click on a locked page now shows the hint (Graph.prototype.dblClick, Graph.js), and Delete with a selection on a locked page shows it (deleteCells in Actions.js). Without this the double-click did not reach startEditingAtCell on a locked cell, so no hint was shown.
- T12 (diff check against origin/dev): `git diff --check` reports trailing whitespace only in features/Feature Page Lock.md, a story file from the BA step, not product code. The word "permission" appears only in the feature file and the spec, not in added product code or tests.
- T4 remains partial (copy, print, links, Find not yet checked).

## Differences (pass 1, batch 10)
- T4: covers select all, zoom and SVG export of the locked page (the exported SVG contains "Page-2"). Copy, Copy as Image, the other export formats, print, pan, link following, tooltip and Find are not checked in this run.
- T7: the saved file is read with the page's getXmlFileData (uncompressed); reopening passes that XML in the URL hash.
- T9: the unlock goes through the tab menu and its OK prompt, as T2 does.

## Differences (pass 1, batch 9)
- T10 sketch: in the sketch theme the page tabs are not shown; pages are listed in the footer page menu (button named after the current page). The lock icon is checked there. The tab menu with Lock page / Unlock page is not reachable in the sketch theme: the footer list has no per-page menu. See Defaults taken Q13.
- T1 and T2 use the tab menu of the default theme; the menu is opened by a right click on the tab, and the lock icon is checked after selecting another page, since the icon shows only on non-current pages (S3).

## Differences (pass 1, batch 8)
- S7 (T13): the second client is a page copy, not a second running editor. The tab icon is not checked there; the lock is checked as the page attribute that a real client's tab reads.

## Differences (pass 1, batch 7)
- S4: the enable states of the arrange, group, ungroup, align, distribute and insert-image/insert-link actions are set in Actions.js (isEditableGraphEnabled, after removeFromGroup and at insertLink). Layer actions: the Add layer menu item is guarded in Dialogs.js (earlier batch); the Layers window action itself is not disabled.
- S4 (T3): the probe checks XML by serialization and selects a cell before reading action state, because action enable states are updated from the selection.

## Differences (pass 1, batch 6)
- S10: the app's EditorUi instance is local to App.main, so test/e2e/support.js wraps the App constructor in a Proxy (captureUiScript) to reach it as window.__ui. No product code is changed for this.
- S6: the undo and redo guards now show the locked-page hint (this.editor.graph.showLockedPageHint) as Q9 says; before they returned silently.
- test/.gitignore lists test-results/ and playwright-report/ (test output, not shipped).

## Differences (pass 1, batch 5)
- S8: the hint is hooked at addCells (insert refusal) and startEditingAtCell (text edit refusal). The Delete key path (T11) is not hooked yet. The once-flag ui.lockedPageHintShown is reset in EditorUi.prototype.selectPage in Pages.js, which is not in S8's listed paths (path deviation, same kind as S3's Menus.js).
- S3: the footer page-menu icon is in Menus.js, not Simple.js (see earlier batch).
- S5: Rename and Remove of a locked tab are disabled items; removePage and renamePage refuse a locked page.
- S6: undo and redo return at once while the current page is locked; their actions are disabled there.
- S7: the page hash (EditorUi.js, getHashValueForPages) ignores the lock attribute, so whether a lock reaches other clients depends on the dirty-page path in the sync. T13 checks it (see batch 8).

## Defaults taken
- Q1: code folder - options: A) src/main/webapp/js, B) another folder - default taken: A - from: spec open question
- Q2: real-time lock propagation - options: A) reaches other users in the session, B) on load only - default taken: A - from: spec open question
- Q3: undo scope - options: A) only the locked page, B) all undo while locked - default taken: A - from: spec open question
- Q4: test harness - options: A) Playwright under test/, B) manual checks - default taken: A
- Q5: editing guard - options: A) per-cell predicates, B) extend graph.isEnabled - default taken: A
- Q6: unit runner - options: A) node:test, B) mocha - default taken: A
- Q7: browser harness - options: A) test/e2e with test/package.json, B) etc/ - default taken: A
- Q8: real-time sync - options: A) page attribute update in DiffSync.js, B) resend page node - default taken: A
- Q9: undo on locked page - options: A) refuse step and show hint, B) remove edits from history - default taken: A
- Q10: DiffSync.js allowed - options: A) yes, only for the lock attribute, B) no - default taken: A
- Q11: test paths under FR-017 - default taken: A
- Q12: hint once per page switch - options: A) once per page switch, flag reset in selectPage, B) once per session - default taken: A - from: S8 description in plan.md
- Q13: sketch theme tab menu - options: A) lock icon in the sketch footer page list only; Lock page / Unlock page stay on the tab menu (not reachable in sketch), B) add a per-page menu to the sketch footer list - default taken: A - from: decision; A1 names the tab menu for every theme that shows page tabs, and sketch shows no tabs

- Q14: B2 (grapheditor/EditorUi.js outside S4 paths) - options: A) keep the change and add the path to plan.md S4, B) move the guard into diagramly/EditorUi.js - default taken: A - from: decision finding B2 of implementation-review.md pass 3

## Investigation
