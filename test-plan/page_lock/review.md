Status: in progress
Pass: 2
Reviewed test cases pass: 1
Fixed: 0
Open: 0
## Fixed
- none yet
## Open
- FR-008: Existing test locked-page-allowed.spec.js::T4 (zoom, copy, export) does not assert print, Open Link, tooltip or Find without replace; the second test T4 "print, follow link, tooltip and Find without replace" asserts them
- Reanalyze: FR-008: print, Open Link, tooltip and Find without replace are not asserted by locked-page-allowed.spec.js::T4 (zoom, copy and export)
- Reanalyze: TR-004: its result is visible (the duplicated page tab shows no lock icon), so it is not Unit level
- Reanalyze: TR-005: its result is visible (the hint is shown in the status line), so it is not Unit level
- Reanalyze: TR-006: its result is visible (the lock icon on the page tab), so it is not Unit level
- Reanalyze: TR-008: its result is visible (the hint is shown again on the screen), so it is not Unit level
- TC-023: Assumed text editor stays open during a tab menu action decides the expected result; no question in test-cases-log.md
- TC-007: Existing test is the second T4, not the one analysis.md gives for FR-008
- TC-002, TC-008: Sources notes (labels "Cancel" and "Remove Page" not quoted from their files)
- TC-005: labels Background, Grid, Guides, page size and scale have no Sources line
- TC-026: step 3 is conditional and expected result is not concrete
- TC-027: expected "Move is enabled" has no step
- TC-003, TC-004: Changes names S7 (DiffSync), which these cases do not exercise
- setups.md: no window size (R9)
