Pass: 5

- S1: done - drawio - unit 066e53c, integration T1 and T2 (c998913), T7, T8, T9 (ea37c74)
- S2: done - drawio - code 9f9c5b5, unit 46e39d6, integration T1 and T2 (c998913)
- S3: done - drawio - code 7827f1c, 6017f60, 3271dda; unit 46e39d6; footer lock icon in Menus.js (default A, see Defaults taken Q15); integration T10 for default, simple and sketch (21b9410) and read-only (3f6fc19)
- S4: done - drawio - code 3307eaa, unit 874121a, enable states 5fcedba and 818174c, 37da48b; integration T3 (5c14452, extended in passes 3 and 4) and T4 (1dd69c5, 1ab877f)
- S5: done - drawio - code and unit 902be05; integration T5 59f71a5
- S6: done - drawio - code 1d1535e, integration T6 7393f7c; unit c3300f9 (test/unit/page-lock-undo-guard.test.js)
- S7: done - drawio - code e61d75b, integration T13 d0f32cc; unit 22a4a93 (test/unit/page-lock-sync-and-strings.test.js)
- S8: done - drawio - code 3594bc5, unit 68076f7, hint reference and dblclick/Delete hook f65d609; integration T11
- S9: done - drawio - strings in the S2 commit; unit 22a4a93 (same file as S7)
- S10: done - drawio - 11370b8 (harness under test/)

## Items of this pass
Pass: 5, Task: ea61d938-b8b9-455d-af8b-3922189bebd5
- B1 (S6 undo/redo guard has no unit test): done - drawio - c3300f9
- B2 (S7 DiffSync.js lock attribute has no unit test): done - drawio - 22a4a93
- B3 (S9 dia.txt strings have no unit test): done - drawio - 22a4a93
- B4 (decision: S3 footer lock icon in Menus.js outside S3 paths): done with default A - kept in Menus.js; plan.md not edited in this step (see Defaults taken Q15)

## Tests
### drawio
- Unit tests: node --test test/unit/ -> 26 passed, 0 failed (6 new: 3 undo/redo guard, 1 DiffSync locked attribute, 2 strings)
- Integration tests: unchanged in this pass (last run pass 4: 16 passed in test/e2e). No product behaviour changed in this pass.
- Install and run: unit `cd test && node --test unit/`; integration `cd test && npm install && npx playwright install --with-deps chromium && npx playwright test`
- No test: none new; S10 harness only needed by integration tests
- Note: the unit tests of B2 and B3 read DiffSync.js and dia.txt as source and run the sync block and the strings directly; the undo/redo guard test loads the real EditorUi.js guard code with stubbed editor state.

## Differences (pass 5)
- B4 default A: the footer page-list lock icon lives in src/main/webapp/js/diagramly/Menus.js (around line 6263). S3 paths in plan.md name Simple.js only. plan.md is not edited in this step; the reviewer adds Menus.js to S3 paths at Implementation Review, or option B moves it into Simple.js.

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
