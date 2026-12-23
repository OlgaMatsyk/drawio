Status: done
Pass: 2
Reviewed test cases pass: 2
Fixed: 8
Open: 7
## Fixed
- TC-002: "Cancel" and "OK" had no Sources line → added dia.txt:158 and dia.txt:779
- TC-003, TC-004: Changes named S7 (DiffSync), which the cases do not exercise → Changes now S4 only
- TC-005: labels Background, Grid, Guides, Size, Page Scale had no Sources line → added dia.txt:131, :549, :554, :1005, :821
- TC-008: Sources for "Remove Page" and "Rename Page" lacked the composed-label citation → added removeIt/renameIt, page=Page and Pages.js lines
- TC-026: step 3 was conditional and the expected result was not concrete → steps and expected result rewritten; whole-file lock set before the steps
- TC-027: expected "Move is enabled" had no step → added step 4 (read the entry "Move")
- setups.md: no window size (R9) → SU-01 and SU-02 state 1280 x 720 CSS pixels, English
- TC-023: expected result rested on an unrecorded assumption → Q-06 added to test-cases-log.md Pass 2 and TC-023 marked Disputed: Q-06
## Open
- TC-008: Sources notes: "Remove Page" and "Rename Page" are composed from removeIt, renameIt and page=Page, so the literal text is not in the files; kept as a note, both source lines are cited
- TC-007: the Existing test is locked-page-allowed.spec.js::T4 (zoom, copy, export); print, Open Link, tooltip and Find without replace are not asserted by it, and its Test check lines for them are missing; the case stays as written and Tests Creation must add the checks
- Reanalyze: FR-008: print, Open Link, tooltip and Find without replace are not asserted by locked-page-allowed.spec.js::T4 (zoom, copy and export); analysis.md must name the Existing test that asserts them or mark the item New
- Reanalyze: TR-004: Level Unit level, but its result is on screen (the duplicated page tab shows no lock icon); analysis.md must set the Level to UI or give a unit-level assertion
- Reanalyze: TR-005: Level Unit level, but its result is on screen (the hint is shown in the status line); analysis.md must set the Level to UI or give a unit-level assertion
- Reanalyze: TR-006: Level Unit level, but its result is on screen (the lock icon on the page tab); analysis.md must set the Level to UI or give a unit-level assertion
- Reanalyze: TR-008: Level Unit level, but its result is on screen (the hint is shown again on the screen); analysis.md must set the Level to UI or give a unit-level assertion

## Checks

Test cases: 27
Redundant cases: 0
Unknown IDs in cases: 0
Cases with missing fields: 0
Not covered (unexplained): 0
Regression targets without a case: 0
Level problems: 0
Acceptance criteria count: matches
Existing tests not found: 0
Existing tests not in the form repository:path::title: 0
Sources problems: 0
Sources notes: 2
- TC-008: "Remove Page" is not in the files given
- TC-008: "Rename Page" is not in the files given
Test check fixed: 0
Test check notes: 0
ID changes: 0
Spec ID problems: 0
