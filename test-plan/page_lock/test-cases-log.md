# Test cases log: page_lock

## Pass 1

Added:
- TC-016 to TC-021: cases for FR-006, RISK-001, EC-1, EC-2, EC-4, EC-7, EC-11, EC-12, TR-002, TR-003, TR-004 (no existing test covers them)

Changed:
- TC-001 to TC-015: written from analysis.md Acceptance criteria and Existing test assets

Withdrawn:
- TC-011 and TC-012 (the simple-theme split of the default-theme tab checks): repeat TC-001, TC-002 and TC-010 and were flagged redundant (R12); TC-012 was merged into TC-011 and both were withdrawn; the simple-theme walk is not in pass 1 (see Not covered FR-004)

Question:
- Q-01: AC-12 (diff scope and no whitespace-only lines) is a repository check, not a UI check; no case is written, level Manual (analysis.md Item scope)
- Q-02: TC-013 assumes the sketch theme shows the lock icon in the footer page list only, with no Lock page or Unlock page items (implementation.md Defaults taken Q13)
- Q-03: TC-014 assumes the hint is shown once per page switch (implementation.md Defaults taken Q12)

Rework:
- none

- Not covered: FR-004 (the simple theme tab icon and menu are not walked by any pass 1 case; the default theme and the read-only tab are covered by TC-001, TC-002, TC-010)
- Not covered: REG-004 (no test is planned for this regression target in pass 1)
- Not covered: RISK-005 (no test is planned for this risk in pass 1)
- Not covered: RISK-006 (no test is planned for this risk in pass 1)
- Not covered: RISK-007 (no test is planned for this risk in pass 1)

## Pass 2

Added:
- TC-022: EC-7 (text edit cancelled when its page is locked), split from TC-018 (R8: a negative path with other preconditions is its own case)

Changed:
- TC-002, TC-005, TC-008, TC-009, TC-010: Test action update → reuse (every Test check line names an assertion of the existing test: R10)
- TC-003: kept update (FR-005 paste, drop, Edit Data, layers and Find and Replace are not asserted by T3; analysis.md gives no Existing test for FR-005)
- TC-015: Assumes "Assumed: ... reaches other users" → "-"; the decision is in spec.md Clarifications and analysis.md Decisions (EC-8)
- TC-016: Assumes "Assumed: page settings listed in FR-006" → "-" (the list is spec.md FR-006); Page Size step uses the label "Page Setup" (dia.txt:820, no "Page Size" label exists); Sources for Replace, Show, Hide, Grid, Guides, Page View, Page Setup added
- TC-018: EC-7 part removed (now TC-022); Assumes "Assumed: ... cancelled" → "-" (spec.md Edge Cases EC-7)
- TC-019: Assumes "Assumed: All pages is the export option" → "-"; label "All Pages" (dia.txt:37) and Export (dia.txt:438) from the code; step text uses the label
- TC-005: Disputed names Q-04 (the feature-file default taken: Delete blocked, Duplicate unlocked)

Withdrawn:
- TC-020: covered EC-12 and TR-002, both Unit level in analysis.md (R7); NFR-003 stays covered by TC-007 and TC-008
- TC-021: TR-003 is already covered by TC-009 (R12); TR-004 is Unit level (R7); the mxfile check is in TC-009

Question:
- Q-04: TC-005 takes the feature-file defaults: Delete of a locked page is blocked and Duplicate gives an unlocked copy (analysis.md Decisions, spec.md Assumptions); is this the intended behaviour?

Rework:
- none

- Not covered: FR-004 (the default theme tab icon is walked by TC-001, the sketch footer icon by TC-013 and the read-only tab by TC-010; the simple theme tab icon and menu are walked by no case, and the existing test T10 (simple theme) is not linked to any item in analysis.md)
- Not covered: REG-004 (Rename, Remove and Duplicate on unlocked pages: no E2E case in pass 2; the unit test on duplicate of an unlocked page covers the copy only)
- Not covered: RISK-005 (undo or redo over a step that spans two pages: no case; the existing test T6 covers one page only)
- Not covered: RISK-006 (the feature file names drawio-clean for AC-12 while the repository has src/main/webapp/js: a question for analysis.md, not product behaviour; no case can check it)
- Not covered: RISK-007 (the feature file lists no test/ paths for AC-12; AC-12 is a repository check at Level Manual, so no case)
