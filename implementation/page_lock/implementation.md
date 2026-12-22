Pass: 1

- S1: done - drawio - 066e53c (code 5f7f2a6, unit tests 066e53c)
- S2: not done - drawio - 9f9c5b5 (code pushed; its tests are not written yet, so it is not done)
- S3: not done - drawio - 6017f60 (tab icon code pushed; tests not written yet; the simple and sketch footer page menu part of S3 is not built yet)
- S4: not started - drawio
- S5: not started - drawio
- S6: not started - drawio
- S7: not started - drawio
- S8: not started - drawio
- S9: not done - drawio - strings lockPage, unlockPage, unlockThisPage added to dia.txt in the S2 commit; "locked" reused for S3; the hint string of S8 not yet added
- S10: not started - drawio

## Items of this pass
Pass: 1, Task: ea61d938-b8b9-455d-af8b-3922189bebd5
- S1: done
- S2: not done
- S3: not done
- S4: not started
- S5: not started
- S6: not started
- S7: not started
- S8: not started
- S9: not done
- S10: not started

## Tests
### drawio
- Test set-up added: Node built-in runner `node:test`, folder test/unit/, install: none, run: `node --test test/unit/` - no separate set-up commit (the runner is built in; the test file is the first test of the kind)
- Unit tests: test/unit/page-lock.test.js (S1: 5 tests) - install: none - command: `node --test test/unit/` - result: passed (5 passed, 0 failed)
- Integration tests: not written yet (Playwright set-up in test/e2e/ is not added in this pass)
- No test: none yet
- Outside the Factory: none

Differences from the spec: the unit test loads only the DiagramPage part of Pages.js (sliced from the source) in a vm context, because the rest of Pages.js needs the full mxGraph runtime at load time.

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
