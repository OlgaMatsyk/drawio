Pass: 1

- S1: done - drawio - 066e53c (code 5f7f2a6, unit tests 066e53c)
- S2: done (unit) - drawio - 46e39d6 (code 9f9c5b5; unit tests 46e39d6; integration test waits for S10)
- S3: done - drawio - 7827f1c, 3271dda (createTabForPage icon in Pages.js; footer page-menu icon in Menus.js; unit tests in the same commits; integration test waits for S10)
- S4: done - drawio - code 3307eaa, unit tests 874121a, enable states 5fcedba (arrange, group, insert actions in Actions.js), integration test T3 5c14452
- S5: done - drawio - 902be05 (code and unit tests)
- S6: done - drawio - code 1d1535e, tests 7393f7c (integration test T6, test/e2e/undo-locked-page.spec.js); undo and redo on a locked page show the hint (7393f7c); no unit test (the guard sits in the undo/redo closure of EditorUi.js)
- S7: done - drawio - code e61d75b, integration test T13 d0f32cc (test/e2e/lock-reaches-other-client.spec.js); no unit test (DiffSync methods need the sync runtime)
- S8: done - drawio - 3594bc5 (code), 68076f7 (unit tests). Hint shown from addCells and startEditingAtCell refusals; the Delete key path is not hooked yet (see Differences)
- S9: done - drawio - strings in the S2 commit; lockedPageHint in dia.txt (05f2fd0)
- S10: done - drawio - 11370b8 (test/package.json, test/playwright.config.js, test/e2e/support.js, test/fixtures/, test/.gitignore)

## Items of this pass
Pass: 1, Task: ea61d938-b8b9-455d-af8b-3922189bebd5
- S1: done
- S2: done
- S3: done
- S4: done (predicates, insertion guard, add-layer menu, Actions.js enable states, T3)
- S5: done
- S6: done
- S7: done
- S8: done
- S9: done
- S10: done

## Tests
### drawio
- Unit tests: test/unit/page-lock.test.js (S1), test/unit/page-tab-lock.test.js (S2, S3), test/unit/page-lock-edit.test.js (S4), test/unit/page-lock-pages.test.js (S5), test/unit/page-lock-hint.test.js (S8) - install: none - command: `node --test test/unit/` - result: passed (20 passed, 0 failed) on Node 20.18.1
- Integration tests: `cd test && npx playwright test` (install: `cd test && npm install && npx playwright install --with-deps chromium`; browser cache under /workdir). Written so far: T6 (test/e2e/undo-locked-page.spec.js) - passed; T3 (test/e2e/refused-edits-locked-page.spec.js) - passed; T13 (test/e2e/lock-reaches-other-client.spec.js) - passed (1 passed, 0 failed). Still to write: T1, T2, T4, T5, T7 to T11 (integration tests for S1 to S3, S5, S8).
- No test: S4 has no unit test for the Graph predicates (Graph.js is not loadable without the full mxGraph runtime); its refusal is covered by the integration test T3.
- No test: S6 and S7 have no unit test (see the item list); their integration tests are T6 and T13.
- T13 runs in the browser: it diffs a page copy with diffPages, applies the diff to a second copy with patchPages, and checks the diff holds only `locked` = "1" and the applied page's attributes. The tab icon of the second client is not asserted; the attribute is what the lock reaches.
- Outside the Factory: none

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
- S7: the page hash (EditorUi.js, getHashValueForPages) ignores the lock attribute, so whether a lock reaches other clients depends on the dirty-page path in the sync. T13 checks it: the diff carries the lock attribute (see batch 8).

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
