# Self-check: Self-Contained Revision History

Status: complete
Pass: 4
Task: 45831def-2d7b-47ba-bb52-4f4128289f94
Code: drawio e1b4b6e

Unit tests: 15 passed, 0 failed
Integration tests: 15 passed, 0 failed
Screenshots: 9
Not shown: 0

| Change | Covers | Shows | Screenshots |
|---|---|---|---|
| S1 | AC-1, AC-6, AC-13, AC-16 | no visible change: covered by the unit tests in tests/unit (revision helpers) | - |
| S2 | AC-1, AC-12, AC-17 | no visible change: covered by device-save.spec.js (save twice, count revision children) | - |
| S3 | AC-2, AC-12 | no visible change: covered by storage-save.spec.js and save-failures.spec.js | - |
| S4 | AC-12 | no visible change: covered by load-stored.spec.js | - |
| S5 | AC-3, AC-4, AC-8, AC-9, AC-16 | the revision list of a device file after three saves: "Current" first, then the two snapshots, newest first | screenshots/S5-01-revision-list.png |
| S6 | AC-9, AC-10, AC-11 | the status bar link reads "Revision History (2)" (dimmed by the overlay); the dialog title reads "Revision History (2 saved)" | screenshots/S6-01-status-count.png, screenshots/S6-02-dialog-title.png |
| S7 | AC-5, AC-10, AC-17 | before restore: the dialog with the oldest snapshot selected. After Restore and OK the picture still shows the revision dialog open with its Restore button, not the restored state; restore.spec.js and restore-dialog.spec.js (integration, pass) cover the restore | screenshots/S7-01-before-restore.png, screenshots/S7-02-after-restore-click.png |
| S8 | AC-7 | the File menu lists "Remove Revision History" under "Revision History..."; an "Error loading file: Not a diagram file" popup sits over the menu (kept as taken). The confirmation dialog and the status text after removal ("Revision History (0)") follow | screenshots/S8-01-file-menu.png, screenshots/S8-02-confirm-dialog.png, screenshots/S8-03-removed-status.png |
| S9 | AC-13, AC-14, AC-16 | the status text after an over-limit save reads "The diagram was saved, but its revision history could not be saved." (dimmed); the refused storage write is covered by save-failures.spec.js | screenshots/S9-01-history-not-saved.png |
| S10 | AC-15 | no visible change: covered by export-no-history.spec.js | - |
| S11 | AC-7, AC-11, AC-13, AC-14 | strings only; shown in the S5, S6, S8 and S9 pictures | - |
| S12 | AC-1 to AC-17 | no visible change: test set-up only (tests/) | - |

## Environment
- Application: drawio clone at branch self_contained_revision_history, code commit e1b4b6e. Started by tests/integration/serve.js on port 8080 (web app at /index.html?dev=1), headless Chromium (Playwright in tests/node_modules).
- Unit tests: `cd tests && node --test unit/*.test.js` (output/unit-tests.md; the saved output is the last 12 lines of the run, which holds the totals).
- Integration tests: `cd tests && npx playwright test --reporter=line` (output/integration-tests.md).
- Screenshots: self-check-script/capture.spec.js, run from the drawio clone's tests folder (see self-check-script/README.md). This pass added the setFileData call after fileLoaded in the S7 and S8 setups; the pictures still show the states described above. S8 and S7 pictures are kept as taken.
- Quickstart checks T1-T18 were not run in this pass as separate steps; their coverage is by the integration tests named in the table.
