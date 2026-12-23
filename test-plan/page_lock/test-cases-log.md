## Pass 1
- Added: TC-001 to TC-023, TC-025 to TC-028 (27 cases); SU-01, SU-02 (setups.md)
- Changed: none
- Withdrawn: TC-024: drafted and removed in this pass (same check as TC-025, and it covered the Unit-level item TR-003)
- Not covered: AC-12 (Manual: checked by reading the diff against dev, quickstart T12)
- Not covered: RISK-004 (product files changed outside the plan's paths: Menus.js and grapheditor/EditorUi.js; a file-placement fact checked by the diff review, not by a test)
- Not covered: RISK-005 (spec FR-017 and the feature file AC-12 disagree on which test and sync files may change; decided by the Assumed lines of analysis.md, no expected result depends on it)
- Not covered: RISK-006 (the path drawio-clean/src/main/webapp/js named by AC-12 does not exist; decided by the analysis, the diff review checks the paths)
- Question: Q-01: the spec says "Delete" for a locked page's tab menu entry; the code has "Remove {1}" = "Remove Page" (src/main/webapp/resources/dia.txt:897, src/main/webapp/js/diagramly/Pages.js:4561) → the plan follows "Remove Page" as the disabled entry; cases: TC-008, TC-020
- Question: Q-02: the spec does not say what the sketch theme shows for a locked page; implementation.md Q13 says only the footer page list shows the lock icon, with no Lock page or Unlock page item → the plan follows the footer icon only; cases: TC-016
- Question: Q-03: the spec's Assumptions say show and hide of layers is blocked on a locked page; the spec text of FR-005 does not name it → the plan follows "blocked" (analyst default); cases: TC-004
- Question: Q-04: the spec's Clarifications say a lock by one user reaches the other users during the session; the status.md Q2 default is to propagate it, not only on load → the plan follows propagation during the session; cases: TC-025
- Question: Q-05: the spec says the hint is "shown once"; implementation.md Q12 says once per page switch (Pages.js:2267 resets the flag) → the plan follows once per page switch; cases: TC-017

## Pass 2
- Added: none
- Changed: TC-002: Sources give dia.txt:158 (cancel) and :779 (ok); TC-003 and TC-004: Changes S4 only (S7 is the collaboration sync, not exercised); TC-005: Sources for Background, Grid, Guides, Size and Page Scale; TC-007: Existing test is locked-page-allowed.spec.js::T4 (zoom, copy, export) as analysis.md gives for FR-008, Test action update, tooltip, Open Link, Find and Print lines missing; TC-008: Sources give the composed "Remove {1}" and "Rename {1}" with page=Page; TC-015: Sources for Locked, Unlock page and Lock page; TC-023: Disputed Q-06; TC-026: steps and expected results made concrete (conditional Lock page step removed); TC-027: step 4 reads Move, Sources for Move; setups.md: window 1280 x 720 CSS pixels, English in SU-01 and SU-02
- Withdrawn: none
- Not covered: AC-12 (Manual: checked by reading the diff against dev, quickstart T12)
- Not covered: RISK-004 (product files changed outside the plan's paths: Menus.js and grapheditor/EditorUi.js; a file-placement fact checked by the diff review, not by a test)
- Not covered: RISK-005 (spec FR-017 and the feature file AC-12 disagree on which test and sync files may change; decided by the Assumed lines of analysis.md, no expected result depends on it)
- Not covered: RISK-006 (the path drawio-clean/src/main/webapp/js named by AC-12 does not exist; decided by the analysis, the diff review checks the paths)
- R9 → SU-01 and SU-02 give the window size; no other precondition changed
- R10 → TC-007: the existing T4 test that analysis.md gives for FR-008 asserts zoom, copy and export only; the print, link, tooltip and Find lines are missing, so Test action update
- R13 → TC-023: its Assumed text editor stays open during a tab menu action decides the expected result
- Question: Q-01: the spec says "Delete" for a locked page's tab menu entry; the code has "Remove {1}" = "Remove Page" (src/main/webapp/resources/dia.txt:897, src/main/webapp/js/diagramly/Pages.js:4564) → the plan follows "Remove Page" as the disabled entry; cases: TC-008, TC-020
- Question: Q-02: the spec does not say what the sketch theme shows for a locked page; implementation.md Q13 says only the footer page list shows the lock icon, with no Lock page or Unlock page item → the plan follows the footer icon only; cases: TC-016
- Question: Q-03: the spec's Assumptions say show and hide of layers is blocked on a locked page; the spec text of FR-005 does not name it → the plan follows "blocked" (analyst default); cases: TC-004
- Question: Q-04: the spec's Clarifications say a lock by one user reaches the other users during the session; the status.md Q2 default is to propagate it, not only on load → the plan follows propagation during the session; cases: TC-025
- Question: Q-05: the spec says the hint is "shown once"; implementation.md Q12 says once per page switch (Pages.js:2267 resets the flag) → the plan follows once per page switch; cases: TC-017
- Question: Q-06: the spec (EC-4) says a page locked during a text edit cancels the edit; the spec does not say whether the tab menu of the page can be used while the text editor is open; the code's setPageLock (src/main/webapp/js/diagramly/Pages.js:2470-2478) stops the editor → the plan assumes the menu is reachable and the lock closes the editor; cases: TC-023

## Pass 3
- Added: none
- Changed: TC-006: Covers AC-4, EC-8 (FR-008 removed, it is walked by TC-007); Existing test none, Test action new, Test check removed; TC-007: Existing test locked-page-allowed.spec.js::T4 (print, link, tooltip and Find without replace), Test action reuse, Test check lines to the assertions at lines 64, 75, 81 and 92; TC-009: Existing test none, Test action new, Test check removed; TC-017: Existing test none, Test action new, Test check removed; TC-025: steps and expected results follow existing T13 (lock of page 2 by client A, check of the locked attribute and the lock icon on client B; the refused insert step and its expected result removed), Test action reuse, Test check lines to the assertions at lines 20, 21, 41, 42 and 43
- Withdrawn: none
- Not covered: AC-12 (Manual: checked by reading the diff against dev, quickstart T12)
- Not covered: RISK-004 (product files changed outside the plan's paths: Menus.js and grapheditor/EditorUi.js; a file-placement fact checked by the diff review, not by a test)
- Not covered: RISK-005 (spec FR-017 and the feature file AC-12 disagree on which test and sync files may change; decided by the Assumed lines of analysis.md, no expected result depends on it)
- Not covered: RISK-006 (the path drawio-clean/src/main/webapp/js named by AC-12 does not exist; decided by the analysis, the diff review checks the paths)
- R1 → TC-007 Existing test is the second T4 test of locked-page-allowed.spec.js (print, link, tooltip, Find); Test action reuse
- R2 → TC-006, TC-009, TC-017 Test action new with Existing test -; FR-008 removed from TC-006 Covers
- R3 → TC-025 steps and expected results match existing T13; Test action reuse
- R4 → Reanalyze lines of review.md ignored; no change
- R9 → SU-01 and SU-02 unchanged; no other precondition changed
- R13 → TC-023: its Assumed text editor stays open during a tab menu action decides the expected result
- Question: Q-01: the spec says "Delete" for a locked page's tab menu entry; the code has "Remove {1}" = "Remove Page" (src/main/webapp/resources/dia.txt:897, src/main/webapp/js/diagramly/Pages.js:4564) → the plan follows "Remove Page" as the disabled entry; cases: TC-008, TC-020
- Question: Q-02: the spec does not say what the sketch theme shows for a locked page; implementation.md Q13 says only the footer page list shows the lock icon, with no Lock page or Unlock page item → the plan follows the footer icon only; cases: TC-016
- Question: Q-03: the spec's Assumptions say show and hide of layers is blocked on a locked page; the spec text of FR-005 does not name it → the plan follows "blocked" (analyst default); cases: TC-004
- Question: Q-04: the spec's Clarifications say a lock by one user reaches the other users during the session; the status.md Q2 default is to propagate it, not only on load → the plan follows propagation during the session; cases: TC-025
- Question: Q-05: the spec says the hint is "shown once"; implementation.md Q12 says once per page switch (Pages.js:2267 resets the flag) → the plan follows once per page switch; cases: TC-017
- Question: Q-06: the spec (EC-4) says a page locked during a text edit cancels the edit; the spec does not say whether the tab menu of the page can be used while the text editor is open; the code's setPageLock (src/main/webapp/js/diagramly/Pages.js:2470-2478) stops the editor → the plan assumes the menu is reachable and the lock closes the editor; cases: TC-023

## Pass 4
- Added: none
- Changed: TC-006: Sources added for Select All, Zoom In, Copy, Copy as Image, Copy as SVG and Export (R4); TC-007: title no longer says "switch page", which its steps and Existing test do not walk; Q-03 corrected (see Question)
- Withdrawn: none
- Not covered: AC-12 (Manual: checked by reading the diff against dev, quickstart T12)
- Not covered: RISK-004 (product files changed outside the plan's paths: Menus.js and grapheditor/EditorUi.js; a file-placement fact checked by the diff review, not by a test)
- Not covered: RISK-005 (spec FR-017 and the feature file AC-12 disagree on which test and sync files may change; decided by the Assumed lines of analysis.md, no expected result depends on it)
- Not covered: RISK-006 (the path drawio-clean/src/main/webapp/js named by AC-12 does not exist; decided by the analysis, the diff review checks the paths)
- R4 → TC-006 Sources lines added for the labels it names
- R8 → TC-007 title matches its steps and Existing test (print, link, tooltip, Find)
- Question: Q-01: the spec says "Delete" for a locked page's tab menu entry; the code has "Remove {1}" = "Remove Page" (src/main/webapp/resources/dia.txt:897, src/main/webapp/js/diagramly/Pages.js:4564) → the plan follows "Remove Page" as the disabled entry; cases: TC-008, TC-020
- Question: Q-02: the spec does not say what the sketch theme shows for a locked page; implementation.md Q13 says only the footer page list shows the lock icon, with no Lock page or Unlock page item → the plan follows the footer icon only; cases: TC-016
- Question: Q-03: the spec's FR-005 (spec.md:38) names show or hide of layers as refused, and the spec's Assumptions (spec.md:134) say blocked on a locked page; the code was not checked for it → the plan follows "blocked" (analyst default); cases: TC-004
- Question: Q-04: the spec's Clarifications say a lock by one user reaches the other users during the session; the status.md Q2 default is to propagate it, not only on load → the plan follows propagation during the session; cases: TC-025
- Question: Q-05: the spec says the hint is "shown once"; implementation.md Q12 says once per page switch (Pages.js:2267 resets the flag) → the plan follows once per page switch; cases: TC-017
- Question: Q-06: the spec (EC-4) says a page locked during a text edit cancels the edit; the spec does not say whether the tab menu of the page can be used while the text editor is open; the code's setPageLock (src/main/webapp/js/diagramly/Pages.js:2470-2478) stops the editor → the plan assumes the menu is reachable and the lock closes the editor; cases: TC-023

## Pass 5
- Added: none
- Changed: none (analysis.md 7d00dd0 adds one process note on the Reanalyze lines of review.md; no item or case changed)
- Withdrawn: none
- Not covered: AC-12 (Manual: checked by reading the diff against dev, quickstart T12)
- Not covered: RISK-004 (product files changed outside the plan's paths: Menus.js and grapheditor/EditorUi.js; a file-placement fact checked by the diff review, not by a test)
- Not covered: RISK-005 (spec FR-017 and the feature file AC-12 disagree on which test and sync files may change; decided by the Assumed lines of analysis.md, no expected result depends on it)
- Not covered: RISK-006 (the path drawio-clean/src/main/webapp/js named by AC-12 does not exist; decided by the analysis, the diff review checks the paths)
- R1 → analysis.md Process notes line on the Reanalyze lines copied to test-plan.md; no case change
- Question: Q-01: the spec says "Delete" for a locked page's tab menu entry; the code has "Remove {1}" = "Remove Page" (src/main/webapp/resources/dia.txt:897, src/main/webapp/js/diagramly/Pages.js:4564) → the plan follows "Remove Page" as the disabled entry; cases: TC-008, TC-020
- Question: Q-02: the spec does not say what the sketch theme shows for a locked page; implementation.md Q13 says only the footer page list shows the lock icon, with no Lock page or Unlock page item → the plan follows the footer icon only; cases: TC-016
- Question: Q-03: the spec's FR-005 (spec.md:38) names show or hide of layers as refused, and the spec's Assumptions (spec.md:134) say blocked on a locked page; the code was not checked for it → the plan follows "blocked" (analyst default); cases: TC-004
- Question: Q-04: the spec's Clarifications say a lock by one user reaches the other users during the session; the status.md Q2 default is to propagate it, not only on load → the plan follows propagation during the session; cases: TC-025
- Question: Q-05: the spec says the hint is "shown once"; implementation.md Q12 says once per page switch (Pages.js:2267 resets the flag) → the plan follows once per page switch; cases: TC-017
- Question: Q-06: the spec (EC-4) says a page locked during a text edit cancels the edit; the spec does not say whether the tab menu of the page can be used while the text editor is open; the code's setPageLock (src/main/webapp/js/diagramly/Pages.js:2470-2478) stops the editor → the plan assumes the menu is reachable and the lock closes the editor; cases: TC-023

## Pass 6
- Added: none
- Changed: none (rework of 11:58: traceability-matrix.md deleted and rebuilt by tp_trace.py, so the old links of TC-009 and TC-017 are gone; both have Existing test "-")
- Withdrawn: none (TC-024 stays withdrawn; no case renumbered)
- Not covered: AC-12 (Manual: checked by reading the diff against dev, quickstart T12)
- Not covered: RISK-004, RISK-005, RISK-006 (as in Pass 5)
- Reanalyze lines of review.md ignored, per the rework comment
- Question: Q-01 to Q-06 unchanged (see Pass 1 to Pass 5)
