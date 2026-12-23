Status: approved

# Test plan: page_lock

Pass: 2
Feature: page_lock
Story: https://github.com/OlgaMatsyk/drawio/issues/4
Merge request: https://github.com/OlgaMatsyk/drawio/pull/5
Spec: specs/001-page_lock/spec.md at d181f9114e019438088d986e402edd28eed597d7

## Scope

Test the page lock of the drawio web application: lock and unlock from the page tab menu, the lock icon in each theme, refused edits and page settings on a locked page, tab menu states, undo and redo, save and reopen of the lock attribute, real-time sync of the lock, and the refused-gesture hint. Elements of analysis.md "## Elements": E1, E2, E3, E4, E5, E6, E7, E8, E9, E10, E11, E12, E13, E14, E15, E16, E17, E18. Product code is only read; the tests cover the story branch page_lock.

## Automation scope

| Scope | Level | P1 | P2 | P3 | Total | Not runnable now | Reuse | Update | New | Tool | Repository | Tooling |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| page_lock | E2E | 11 | 7 | 0 | 18 | 5 | 6 | 7 | 5 | Playwright (browser) | drawio | established (added by the story) |

## Coverage

| Items | Total | Testable | Covered by test cases | Unit level | Manual | Covered elsewhere | Blocked | Untestable | Not covered (explained) | Not covered (unexplained) |
|---|---|---|---|---|---|---|---|---|---|---|
| Acceptance criteria | 12 | 12 | 11 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Functional requirements | 18 | 18 | 16 | 0 | 2 | 0 | 0 | 0 | 0 | 0 |
| Non-functional requirements | 5 | 5 | 3 | 0 | 2 | 0 | 0 | 0 | 0 | 0 |
| Edge cases | 9 | 9 | 7 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |
| Technical requirements | 4 | 4 | 1 | 3 | 0 | 0 | 0 | 0 | 0 | 0 |
| Regression targets | 5 | 5 | 4 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| Risks | 7 | 7 | 4 | 0 | 0 | 0 | 0 | 0 | 3 | 0 |

## Assumptions

- TC-003: Assumed: the refused paths are checked through the controls that the test reaches on page 2; paste, drop, Edit Data and layers are not in this case (TC-016)
- TC-004: Assumed: the print, link, tooltip and Find checks are in the second T4 test of the same file (its line 45 on); the Existing test names the first T4 test
- TC-005: Assumed: Delete of a locked page is blocked and Duplicate gives an unlocked copy (feature file open questions at their defaults, spec.md Assumptions); disputed, Q-04
- TC-013: Assumed: the sketch theme shows the lock icon in its footer page list only, without Lock page or Unlock page items (implementation.md Defaults taken Q13); Q-02
- TC-014: Assumed: the hint is shown at most once per page switch (implementation.md Defaults taken Q12); Q-03
- TC-015: Assumed: the lock reaches other users during the session, and the page becomes read-only for them after the change arrives (spec.md Clarifications, EC-8); the second client is a second browser session of the same file
- TC-016: Assumed: the page settings are the ones listed in FR-006 (background, grid, guides, page view, page size, page scale, style options)
- TC-017: Assumed: the all-locked diagram is made from SU-02 by locking Page-1 and Page-3 from their tab menus
- TC-018: Assumed: the text editor is cancelled and the text stays as it was before the edit started (spec.md Edge Cases EC-7)
- TC-019: Assumed: "All pages" is the export option of the export dialog (the same as the other export options, FR-008)

## Approach

Each acceptance criterion is walked by one case or more (see test-cases/ and traceability-matrix.md). Existing Playwright tests in test/e2e/ are reused where their assertions match the case (Test action reuse) or extended (Test action update). Five new cases (TC-016, TC-017, TC-018, TC-019, TC-022) cover paths no existing test asserts. Items at Level Unit (EC-12, TR-001, TR-002, TR-004) stay with their existing node:test tests in test/unit/ and are not walked by a new case. Items at Level Manual (AC-12, FR-017, FR-018, NFR-001, NFR-005, EC-10) are checked by hand. TC-011, TC-012, TC-020 and TC-021 were withdrawn (test-cases-log.md).

## Regression

Regression targets REG-001, REG-002, REG-003 and REG-005 are covered by TC-009 (REG-001, REG-002), TC-004 (REG-003) and TC-008 (REG-005). REG-004 is not covered in pass 2 (see test-cases-log.md).

## Risks

RISK-001 (refused edits through real gestures) is covered by TC-016, which is not yet runnable. RISK-002, RISK-003 and RISK-004 are covered by TC-003, TC-013 and TC-015. RISK-005, RISK-006 and RISK-007 are not covered in pass 2. RISK-006 and RISK-007 concern the feature file wording of AC-12 and are a question for the team.

## Entry and exit criteria

Entry: the story branch page_lock contains the product changes listed in analysis.md "## Implemented changes". The tests start the application themselves (test/playwright.config.js webServer). Exit: every case in test-cases/ that is runnable now passes, and the not-runnable cases are written by Tests Creation.

## Process notes

Pass 2 of test plan creation (review and fix). No test was written or run in this step. Questions Q-01 to Q-04 are in test-cases-log.md.

## Architecture

Playwright E2E tests in test/e2e/ and node:test unit tests in test/unit/, as described in analysis.md "## Architecture".

## Test environment and data needs

- Node 20 for the unit tests
- Chromium through Playwright
- The web app from src/main/webapp on port 8123 with ?dev=1
- Fixtures in test/fixtures/: three-pages.drawio, page-locked.drawio, page-locked-other-value.drawio, page-locked-link.drawio

## Testing standards

- drawio: a change needs appropriate unit or integration tests and the core tests must pass with it (docs/code-review.md, section 7)
- drawio: every new user-visible string comes from resources/dia.txt
- drawio: traceability IDs and test naming rules: none defined in the repository

## Final status

Approved. Every blocking check passes: 18 test cases; every acceptance criterion is covered or explained; no linked existing test is missing; Spec ID, ID-change and unexplained-coverage checks are 0; the specification has not changed since Spec at d181f91. The open findings below do not block.

Open questions for review: 1
Disputed P1 cases: TC-005

## Questions for review

- Q-04: is Delete blocked and Duplicate unlocked on a locked page the intended behaviour? TC-005 uses this default (Delete blocked, Duplicate gives an unlocked copy). Cases: TC-005. Open.
- Q-01 (pass 1, see test-cases-log.md): AC-12 is a repository check with no test case. Cases: none. Open.
- Q-02 (pass 1): sketch theme shows the lock icon in its footer page list only. Cases: TC-013. Open.
- Q-03 (pass 1): the refused-gesture hint is shown once per page switch. Cases: TC-014. Open.

## Open findings

- FR-004: the simple theme tab icon and menu are covered by no case (review.md Open 3).
- REG-004: Rename, Remove and Duplicate on unlocked pages have no E2E case (review.md Open 4).
- RISK-005: undo or redo over a step that spans two pages has no case (review.md Open 5).
- RISK-006: the feature file names drawio-clean for AC-12, the repository has src/main/webapp/js (review.md Open 6).
- RISK-007: the feature file lists no test/ paths for AC-12 (review.md Open 7).
- TC-007 save dialog handling (R4) and the TC-016 and TC-017 split were not re-verified in pass 2 (review.md Open 8).
