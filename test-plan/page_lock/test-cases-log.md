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
