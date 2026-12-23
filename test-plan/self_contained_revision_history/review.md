Status: done
Pass: 2
Reviewed test cases pass: 2
Fixed: 3
Open: 1
## Fixed
- TC-007: Sources path "dia.txt" did not exist → cited src/main/webapp/resources/dia.txt:897
- TC-003, TC-006, TC-009, TC-010, TC-011, TC-016: Sources quoted composed dialog and status titles that are not in the files → quote the template text (dia.txt:931, :933) with the composing code (Dialogs.js:8510 or DrawioFile.js:3341)
- TC-010: Sources line for the template cited DrawioFile.js only → added dia.txt:931
## Open
- Reanalyze: NFR-002: its result is visible (status-bar link and dialog title, AC-010), so it is not Unit level

## Checks

Test cases: 21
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
Sources notes: 0
Test check fixed: 0
Test check notes: 0
ID changes: 0
Spec ID problems: 0
