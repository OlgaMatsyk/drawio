# Self-check: Self-Contained Revision History

Status: complete
Pass: 1
Task: 45831def-2d7b-47ba-bb52-4f4128289f94
Code: drawio af68eda
Unit tests: 15 passed, 0 failed
Integration tests: 14 passed, 0 failed
Screenshots: 5
Not shown: 1

| Change | Covers | Shows | Screenshots |
|---|---|---|---|
| S1 | AC-1, AC-6, AC-13, AC-16 | no visible change: covered by the unit tests and integration tests of revision-count and save-failures | - |
| S2 | AC-1, AC-12, AC-17 | no visible change: covered by device-save.spec.js and load-stored.spec.js | - |
| S3 | AC-2, AC-12 | no visible change: covered by storage-save.spec.js | - |
| S4 | AC-12 | no visible change: covered by load-stored.spec.js | - |
| S5 | AC-3, AC-4, AC-8, AC-9, AC-16 | the revision dialog lists "Current" first, then the two snapshots (times) | screenshots/S5-01-revision-list.png |
| S6 | AC-9, AC-10, AC-11 | the status bar reads "All changes saved · Revision History (2)" and the dialog title "Revision History (2 saved)" | screenshots/S6-01-status-count.png, screenshots/S6-02-dialog-title.png |
| S7 | AC-5, AC-10, AC-17 | not shown: restore through the dialog's restore function failed in the script: `TypeError: Cannot read properties of null (reading 'isDiagramModified')` (page.evaluate). The restore is covered by restore.spec.js (9 integration tests pass) | - |
| S8 | AC-7 | the status bar reads "All changes saved · Revision History (0)" after the removal save (the menu item itself is not in a picture) | screenshots/S8-01-removed-status.png; output/S8-status-text.txt |
| S9 | AC-13, AC-14, AC-16 | the message "The diagram was saved, but its revision history could not be saved." after an over-limit save | screenshots/S9-01-history-not-saved.png |
| S10 | AC-15 | no visible change: covered by export-no-history.spec.js | - |
| S11 | AC-7, AC-11, AC-13, AC-14 | strings shown in S6-01, S6-02, S8-01 and S9-01 | - |
| S12 | AC-1 to AC-17 | no visible change: the test set-up | - |

## Environment
- Unit tests: `cd tests && node --test unit/*.test.js` (Node 20.18.1). Output: output/unit-tests.md.
- Integration tests: `cd tests && npx playwright test --reporter=line` (headless Chromium, tests/integration/serve.js on port 8080). Output: output/integration-tests.md.
- Screenshots: self-check-script/capture.spec.js, run with the Playwright binary of tests/ (see self-check-script/README.md). Application served as in the integration tests, `/index.html?dev=1`, with a stub file handle.
- Not run: the T checks of quickstart.md other than the screenshots above; the menu item of S8 is not in a picture; the restore (S7) has no picture.
- Outside the Factory: none.
