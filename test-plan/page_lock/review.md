Status: done
Pass: 4
Reviewed test cases pass: 4
Fixed: 3
Open: 5
## Fixed
- TC-006: "Select All", "Zoom In", "Copy", "Copy as Image", "Copy as SVG" and "Export" had no Sources line → added dia.txt:958, :1124, :250, :1398, :1400, :438
- TC-007: title said "switch page", which its steps and Existing test do not walk → title now "On a locked page print, follow a link, show its tooltip and use Find without replace still work"
- Q-03 (test-cases-log.md): the question said the spec's FR-005 does not name show or hide of layers; spec.md:38 (FR-005) names it → Q-03 restated in "## Pass 4" with the correct fact, TC-004 unchanged
## Open
- TC-008: Sources notes: "Remove Page" and "Rename Page" are composed from removeIt, renameIt and page=Page, so the literal text is not in the files; kept as a note, both source lines are cited
- Reanalyze: TR-004: its result is visible (the duplicated page tab shows no lock icon), so it is not Unit level
- Reanalyze: TR-005: its result is visible (the hint is shown in the status line), so it is not Unit level
- Reanalyze: TR-006: its result is visible (the lock icon on the page tab), so it is not Unit level
- Reanalyze: TR-008: its result is visible (the hint is shown again on the screen), so it is not Unit level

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
