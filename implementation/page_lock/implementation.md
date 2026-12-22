Pass: 1

- S1: not started - drawio - unit tests done (066e53c); integration tests T7, T8, T9 not written yet
- S2: done - drawio - code 9f9c5b5, unit 46e39d6, integration T1 and T2 (c998913)
- S3: not started - drawio - code 7827f1c, 6017f60, 3271dda; unit 46e39d6; integration T10 for default, simple and sketch done (21b9410); the read-only case of T10 not written yet
- S4: not started - drawio - code 3307eaa, unit 874121a, enable states 5fcedba, integration T3 5c14452; integration T4 (non-editing paths keep working) not written yet
- S5: not started - drawio - code and unit 902be05; integration T5 not written yet
- S6: done - drawio - code 1d1535e, integration T6 7393f7c
- S7: done - drawio - code e61d75b, integration T13 d0f32cc
- S8: not started - drawio - code 3594bc5, unit 68076f7; integration T11 (Delete key path, once-per-page hint) not written yet; the Delete key path is not hooked yet
- S9: done - drawio - 05f2fd0 (strings in the S2 commit)
- S10: done - drawio - 11370b8 (harness under test/)

## Items of this pass
Pass: 1, Task: ea61d938-b8b9-455d-af8b-3922189bebd5
- S1: not started (integration tests T7, T8, T9)
- S2: done
- S3: not started (T10 read-only case)
- S4: not started (T4)
- S5: not started (T5)
- S6: done
- S7: done
- S8: not started (T11, and the Delete key hook)
- S9: done
- S10: done

## Tests
### drawio
- Unit tests: test/unit/page-lock.test.js (S1), test/unit/page-tab-lock.test.js (S2, S3), test/unit/page-lock-edit.test.js (S4), test/unit/page-lock-pages.test.js (S5), test/unit/page-lock-hint.test.js (S8) - install: none - command: `node --test test/unit/` - result: passed (20 passed, 0 failed) on Node 20.18.1
- Integration tests: test/e2e/ with Playwright - install: `cd test && npm install && npx playwright install --with-deps chromium` - command: `cd test && npx playwright test` - result: passed (8 passed, 0 failed) in this run, specs: T1 and T2 (lock-page-from-tab.spec.js, new in this run), T3 (refused-edits-locked-page.spec.js), T6 (undo-locked-page.spec.js), T10 default, simple and sketch (locked-tab-themes.spec.js, new in this run), T13 (lock-reaches-other-client.spec.js)
- Test set-up: test/ (Playwright config, package.json, fixtures, support) from S10, commit 11370b8. support.js gained an optional theme argument (`openFile(page, name, theme)`) in this run.
- No test: S4 has no unit test for the Graph predicates (Graph.js is not loadable without the full mxGraph runtime); its refusal is covered by T3.
- No test: S6 and S7 have no unit test (the guard sits in the undo/redo closure of EditorUi.js; DiffSync methods need the sync runtime). Their integration tests are T6 and T13.
- Not yet run: T4, T5, T7, T8, T9, T11, the read-only case of T10, and T12 (diff check of the paths).
- Fails on target too: none so far.
- Outside the Factory: none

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

## Investigation
