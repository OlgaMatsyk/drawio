## Pass 1
- Added: TC-001, TC-002, TC-003, TC-004, TC-005, TC-006, TC-007, TC-009, TC-010, TC-011, TC-012, TC-013, TC-014, TC-015, TC-016, TC-017, TC-018, TC-019, TC-020, TC-021, TC-022 (TC-008 is not used: AC-008 has Level Manual)
- Changed: none
- Withdrawn: none
- Not covered: RISK-003 (the shared DrawioFile.js and EditorUi.js edits reach the desktop app, which has no test; checked by review of the diff, REG-002 Manual)
- Not covered: RISK-004 (FR-029 limits the change to the web app while tests/ sits at the repository root; checked by review of the diff, AC-008 and FR-029 Manual)
- Not covered: RISK-005 (the BA task names drawio-clean/src/main/webapp, the repository has src/main/webapp; decided in the specification as Q1, no test can show the path)
- Not covered: REG-002 (Level Manual: no test runs the desktop app; checked by review of the diff)
- Question: Q-01: the specification says a save with history is "not noticeably slower" and gives no number; the case assumes more than 1 second longer is noticeable → the plan follows 1 second; cases: TC-022

## Pass 2
- Added: none
- Changed: TC-003, TC-006, TC-009, TC-010, TC-011, TC-016: Sources quote the dialog and status titles as their templates (dia.txt:931 and :933, with the composing code in Dialogs.js:8510 or DrawioFile.js:3341); TC-007: Sources path of dia.txt is src/main/webapp/resources/dia.txt:897
- Withdrawn: none
- Not covered: RISK-003 (the shared DrawioFile.js and EditorUi.js edits reach the desktop app, which has no test; checked by review of the diff, REG-002 Manual)
- Not covered: RISK-004 (FR-029 limits the change to the web app while tests/ sits at the repository root; checked by review of the diff, AC-008 and FR-029 Manual)
- Not covered: RISK-005 (the BA task names drawio-clean/src/main/webapp, the repository has src/main/webapp; decided in the specification as Q1, no test can show the path)
- Not covered: REG-002 (Level Manual: no test runs the desktop app; checked by review of the diff)
- R3 → the composed visible titles quoted by template with both code places in Sources (TC-003, TC-006, TC-009, TC-010, TC-011, TC-016)
- R9 → none
- Question: Q-01: the specification says a save with history is "not noticeably slower" and gives no number; the case assumes more than 1 second longer is noticeable → the plan follows 1 second; cases: TC-022

## Pass 3
- Added: TC-023
- Changed: none
- Withdrawn: none
- Not covered: RISK-003 (the shared DrawioFile.js and EditorUi.js edits reach the desktop app, which has no test; checked by review of the diff, REG-002 Manual)
- Not covered: RISK-004 (FR-029 limits the change to the web app while tests/ sits at the repository root; checked by review of the diff, AC-008 and FR-029 Manual)
- Not covered: RISK-005 (the BA task names drawio-clean/src/main/webapp, the repository has src/main/webapp; decided in the specification as Q1, no test can show the path)
- Not covered: REG-002 (Level Manual: no test runs the desktop app; checked by review of the diff)
- Rework: NFR-002 Level changed from Unit level to E2E (analysis.md, commit 1e18f7c: its count is visible in the status bar and dialog title) → TC-023 added as new (no Existing test)
- Question: Q-01: the specification says a save with history is "not noticeably slower" and gives no number; the case assumes more than 1 second longer is noticeable → the plan follows 1 second; cases: TC-022

## Pass 4
- Added: none
- Changed: none
- Withdrawn: none
- Reanalyze (analysis.md, not a case fix): AC-004 stored-file check is a round trip, so the item is E2E (review.md)

## Pass 5
- Added: none
- Changed: TC-001 (step 1 removed, so the file is saved twice only once by SU-03), TC-002, TC-003, TC-005, TC-007, TC-010, TC-012, TC-013, TC-015, TC-017 (Test action update → new, Existing test "-", "## Test check" removed)
- Withdrawn: none
- Not covered: RISK-003 (the shared DrawioFile.js and EditorUi.js edits reach the desktop app, which has no test; checked by review of the diff, REG-002 Manual)
- Not covered: RISK-004 (FR-029 limits the change to the web app while tests/ sits at the repository root; checked by review of the diff, AC-008 and FR-029 Manual)
- Not covered: RISK-005 (the BA task names drawio-clean/src/main/webapp, the repository has src/main/webapp; decided in the specification as Q1, no test can show the path)
- Not covered: REG-002 (Level Manual: no test runs the desktop app; checked by review of the diff)
- R1 → rework comment: every update case set to Test action new with Existing test "-" (10 cases); TC-001 step 1 (the extra save) removed. Analysis Existing test change was already in analysis.md (commit 1d8e741); the Reanalyze line in review.md is ignored as asked
- R3 → the composed visible titles quoted by template with both code places in Sources (TC-003, TC-006, TC-009, TC-010, TC-011, TC-016)
- R9 → none
- Question: Q-01: the specification says a save with history is "not noticeably slower" and gives no number; the case assumes more than 1 second longer is noticeable → the plan follows 1 second; cases: TC-022

## Pass 6
- Added: none
- Changed: TC-006 (Expected result: the snapshots holding "first" and "v1" are not listed, "v2" to "v11" are listed), TC-011 (Setup SU-01 and one save after the label change to "second" instead of SU-03; step 1 reads the status text after that save), TC-013 (Setup SU-01 with the page content replaced by content over 2,097,152 characters instead of SU-04; test data and step 1 changed to that content; the expected result about dropping the oldest snapshots removed, the unit test of FR-005 covers it; Title changed to match: no longer claims the drop)
- Withdrawn: none
- Not covered: RISK-003 (the shared DrawioFile.js and EditorUi.js edits reach the desktop app, which has no test; checked by review of the diff, REG-002 Manual)
- Not covered: RISK-004 (FR-029 limits the change to the web app while tests/ sits at the repository root; checked by review of the diff, AC-008 and FR-029 Manual)
- Not covered: RISK-005 (the BA task names drawio-clean/src/main/webapp, the repository has src/main/webapp; decided in the specification as Q1, no test can show the path)
- Not covered: REG-002 (Level Manual: no test runs the desktop app; checked by review of the diff)
- Rework R1 → TC-006 expected result changed to the snapshots named in the comment
- Rework R2 → TC-011 precondition changed from SU-03 to SU-01 with one save
- Rework R3 → TC-013 precondition changed from SU-04 to SU-01 with content over the limit; oldest-snapshot expectation removed
- Question: Q-01: the specification says a save with history is "not noticeably slower" and gives no number; the case assumes more than 1 second longer is noticeable → the plan follows 1 second; cases: TC-022

## Pass 7
- Added: none
- Changed: TC-013 (Title, Test action reuse with Existing test drawio:tests/integration/save-failures.spec.js::a replaced version over the size limit is not kept and the save still succeeds; preconditions, test data and steps written as that test does: the size limit is lowered to 10 characters for the second save; expected result about the dialog title removed; expected result "the file holds the new content" removed because the test does not assert it; Sources limit line removed; Test check added)
- Withdrawn: none
- Not covered: RISK-003 (the shared DrawioFile.js and EditorUi.js edits reach the desktop app, which has no test; checked by review of the diff, REG-002 Manual)
- Not covered: RISK-004 (FR-029 limits the change to the web app while tests/ sits at the repository root; checked by review of the diff, AC-008 and FR-029 Manual)
- Not covered: RISK-005 (the BA task names drawio-clean/src/main/webapp, the repository has src/main/webapp; decided in the specification as Q1, no test can show the path)
- Not covered: REG-002 (Level Manual: no test runs the desktop app; checked by review of the diff)
- R1 → TC-013 changed as the rework comment asks; no other case changed
- Question: Q-01: the specification says a save with history is "not noticeably slower" and gives no number; the case assumes more than 1 second longer is noticeable → the plan follows 1 second; cases: TC-022
