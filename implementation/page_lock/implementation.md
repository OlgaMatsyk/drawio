Pass: 1

- S1: done - drawio - 066e53c (code 5f7f2a6, unit tests 066e53c)
- S2: done (unit) - drawio - 46e39d6 (code 9f9c5b5; unit tests 46e39d6; the integration test waits for the S10 harness)
- S3: done - drawio - footer part (pass 1, batch 3) commit S3 (tests in same commit); the createTabForPage icon is now shared through appendPageLockIcon in Pages.js; the footer page list lock icon is added in Menus.js, the pages menu that the simple and sketch footer's page menu opens (see Differences)
- S4: done (unit) - drawio - code 3307eaa, unit tests 874121a (integration test waits for the S10 harness); part (c) partly done: the add-layer menu item in Dialogs.js is guarded, the enable states of the layer and arrange actions in Actions.js are not changed yet (see Differences)
- S5: not started - drawio
- S6: not started - drawio
- S7: not started - drawio
- S8: not started - drawio
- S9: done - drawio - strings lockPage, unlockPage, unlockThisPage in the S2 commit; lockedPageHint added (commit on page_lock); "locked" reused for S3
- S10: not started - drawio

## Items of this pass
Pass: 1, Task: ea61d938-b8b9-455d-af8b-3922189bebd5
- S1: done
- S2: done
- S3: done
- S4: done (batch 4: S4 names four source files, so it is built alone)
- S5: not started
- S6: not started
- S7: not started
- S8: not started
- S9: done
- S10: not started

## Tests
### drawio
- Unit tests: test/unit/page-lock.test.js (S1: 5 tests), test/unit/page-tab-lock.test.js (S2: 3 tests, S3: 4 tests) and test/unit/page-lock-edit.test.js (S4: 2 tests, loads EditorUi.prototype.isCurrentPageLocked from src/main/webapp/js/diagramly/EditorUi.js) - install: none - command: `node --test test/unit/` - result: passed (14 passed, 0 failed) on Node 20.18.1
- Integration tests: not written yet. The Playwright harness (S10: test/e2e/, test/package.json, test/fixtures/) is not set up in this pass; S1 to S4 integration tests follow once it exists.
- No test: S4 has no unit test for the Graph predicates (Graph.js is not loadable without the full mxGraph runtime); its refusal is covered by the integration test to follow.
- Outside the Factory: none

Differences from the spec: S3 footer part changes src/main/webapp/js/diagramly/Menus.js (the 'pages' menu item loop) instead of Simple.js, because the footer page menu opens that menu and the Simple.js footer only calls createPageMenuTab; S3 paths in plan.md do not list Menus.js, so this is a path deviation. The unit tests load the functions from Pages.js in a vm context with stubbed mxUtils, mxResources and document (not the full mxGraph runtime). setPageLocked was moved above the duplicatePage doc comment, which it had split from it.

S4 differences: the predicates are wrapped in Graph.js (isCellEditable, isCellMovable, isCellDeletable; isCellResizable checks inside its own override); the insertion guard is an override of Graph.prototype.addCells, which returns [] on a locked page; the page check is graph.isPageLockedForEdit, set in EditorUi.js and backed by EditorUi.prototype.isCurrentPageLocked (in EditorUi.js, not Pages.js, which is not in S4's paths). Not yet done: the enable states of the layer and arrange actions in Actions.js, and the insert controls, which the spec lists under (c). Whether every insertion path (paste, drop, templates, duplicate) goes through addCells is not verified in a browser yet; the S10 integration tests check it.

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
- Q11: test paths under FR-017 - default taken: A (recorded in status.md)
