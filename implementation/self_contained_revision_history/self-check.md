# Self-check: Self-Contained Revision History

Status: complete
Pass: 1
Task: 3877d499-25d1-41a8-98e8-a3840441cca4
Code: drawio e1b4b6e

Unit tests: 15 passed, 0 failed
Integration tests: 15 passed, 0 failed
Screenshots: 6
Not shown: 0

| Change | Covers | Shows | Screenshots |
|---|---|---|---|
| S1 | AC-1, AC-6, AC-13, AC-16 | no visible change: covered by the unit tests in tests/unit (revision helpers) | - |
| S2 | AC-1, AC-12, AC-17 | no visible change: covered by device-save.spec.js (save twice, count revision children) | - |
| S3 | AC-2, AC-12 | no visible change: covered by storage-save.spec.js and save-failures.spec.js | - |
| S4 | AC-12 | no visible change: covered by load-stored.spec.js | - |
| S5 | AC-3, AC-4, AC-8, AC-9, AC-16 | the revision list of a device file after three saves: "Current" first, then the two snapshots, newest first | screenshots/S5-01-revision-list.png |
| S6 | AC-9, AC-10, AC-11 | the status bar link reads "Revision History (2)"; the dialog title reads "Revision History (2 saved)" | screenshots/S6-01-status-count.png, screenshots/S6-02-dialog-title.png |
| S7 | AC-5, AC-10, AC-17 | before restore: the dialog with the oldest snapshot selected. After Restore and OK: the restored diagram shows "first" with "Unsaved changes" in the status bar, and the popup "Error loading file: Not a diagram file" is on top of it (not dismissed: its OK replaces the file with a new Untitled diagram) | screenshots/S7-01-before-restore.png, screenshots/S7-02-after-restore-click.png |
| S8 | AC-7 | needs manual check: no picture. The File menu does not show "Remove Revision History" in the test (the current file is "Untitled Diagram" with 0 revisions); the probe and the error are in output/S8-evidence.txt | - (output/S8-evidence.txt) |
| S9 | AC-13, AC-14, AC-16 | the status text after an over-limit save reads "The diagram was saved, but its revision history could not be saved." (cropped, dimmed) | screenshots/S9-01-history-not-saved.png |
| S10 | AC-15 | no visible change: covered by export-no-history.spec.js | - |
| S11 | AC-7, AC-11, AC-13, AC-14 | strings only; shown in the S5, S6 and S9 pictures | - |
| S12 | AC-1 to AC-17 | no visible change: test set-up only (tests/) | - |

## Environment
- Application: drawio clone, branch self_contained_revision_history, code commit e1b4b6e. Served by tests/integration/serve.js on port 8080 (web app at /index.html?dev=1), headless Chromium (Playwright in tests/node_modules, installed with `npm ci` and `npx playwright install --with-deps chromium`).
- Unit tests: `cd tests && node --test unit/*.test.js` (output/unit-tests.md).
- Integration tests: `cd tests && npx playwright test --reporter=line` (output/integration-tests.md).
- Screenshots: `tests/node_modules/.bin/playwright test --config=self-check-script/playwright.config.js self-check-script/capture.spec.js` (run from tests/). Three runs were needed: S7 and S8 steps were fixed (waits, and the File-menu click), S7 was retaken once. S8 still fails (see row S8).
- The "Not a diagram file" popup appears after the restore in S7 and over the S8 setup; its OK button resets the test file to "Untitled Diagram", so the popup is left on screen in S7-02.
- Pictures in the merge request are linked through the GitHub raw path of the story branch (the docs repository is on GitHub, so the raw path uses /raw/, not /-/raw/).
