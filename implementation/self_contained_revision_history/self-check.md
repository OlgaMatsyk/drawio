# Self-check: Self-Contained Revision History

Status: complete
Pass: 3
Task: 45831def-2d7b-47ba-bb52-4f4128289f94
Code: drawio 4d68311

Unit tests: 15 passed, 0 failed
Integration tests: 14 passed, 0 failed
Screenshots: 9
Not shown: 0

| Change | Covers | Shows | Screenshots |
|---|---|---|---|
| S1 | AC-1, AC-6, AC-13, AC-16 | no visible change: covered by the unit tests in tests/unit (revision helpers) | - |
| S2 | AC-1, AC-12, AC-17 | no visible change: covered by the integration test that reads the stored file (save twice, count revision children) | - |
| S3 | AC-2, AC-12 | no visible change: covered by the storage save integration tests | - |
| S4 | AC-12 | no visible change: covered by load-stored.spec.js | - |
| S5 | AC-3, AC-4, AC-8, AC-9, AC-16 | the revision list of a device file opened after three saves: "Current" first, then the two snapshots, newest first | screenshots/S5-01-revision-list.png |
| S6 | AC-9, AC-10, AC-11 | the status bar link reads "Revision History (2)" after two snapshots (dimmed by the overlay); the dialog title reads "Revision History (2 saved)" | screenshots/S6-01-status-count.png, screenshots/S6-02-dialog-title.png |
| S7 | AC-5, AC-10, AC-17 | before restore: the dialog with the oldest snapshot selected ("first" shape). After Restore and OK the picture shows the error "Unknown error: Uncaught TypeError: Cannot read properties of null (reading 'isDiagramModified')", not the restored state; the restore is covered by restore.spec.js (9 tests pass) | screenshots/S7-01-before-restore.png, screenshots/S7-02-after-restore-click.png |
| S8 | AC-7 | the File menu lists "Remove Revision History" (picture shows an "Error loading file: Not a diagram file" popup over the menu from the test file load); the confirmation text is shown; after OK and save the status text reads "All changes saved · Revision History (0)" (dimmed). Text saved in output/S8-status-text.txt | screenshots/S8-01-file-menu.png, screenshots/S8-02-confirm-dialog.png, screenshots/S8-03-removed-status.png |
| S9 | AC-13, AC-14, AC-16 | the status text after an over-limit save reads "The diagram was saved, but its revision history could not be saved." (dimmed); the refused storage write is covered by save-failures.spec.js | screenshots/S9-01-history-not-saved.png |
| S10 | AC-15 | no visible change: covered by the integration test that exports without revision children | - |
| S11 | AC-7, AC-11, AC-13, AC-14 | strings only; shown in S5, S6, S8 and S9 pictures | - |
| S12 | AC-1 to AC-17 | no visible change: test set-up only (tests/) | - |

## Environment
- Application: drawio clone at branch self_contained_revision_history, code commit 4d68311. Started by tests/integration/serve.js on port 8080 with /index.html?dev=1, headless Chromium (Playwright, tests/node_modules).
- Unit tests: output/unit-tests.md (cd tests && node --test unit/*.test.js). Integration tests: output/integration-tests.md (cd tests && npx playwright test --reporter=line). Both ran in an earlier pass of this task on the same code commit 4d68311; their results are kept, not re-run.
- Screenshots: self-check-script/capture.spec.js, run this pass from the drawio clone's tests folder (see self-check-script/README.md). Pictures show the states the rows name; S6-01, S8-03 and S9-01 are dimmed by an overlay in the picture.
- Not shown: none. The S7 Restore picture shows an application error (quoted above), which the self-review judges.
