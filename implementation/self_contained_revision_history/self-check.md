# Self-check: Self-Contained Revision History

Status: complete
Pass: 2
Task: 45831def-2d7b-47ba-bb52-4f4128289f94
Code: drawio 4d68311

Unit tests: 15 passed, 0 failed
Integration tests: 14 passed, 0 failed
Screenshots: 8
Not shown: 0

| Change | Covers | Shows | Screenshots |
|---|---|---|---|
| S1 | AC-1, AC-6, AC-13, AC-16 | no visible change: covered by unit tests (tests/unit, helper read/build/trim/count) | - |
| S2 | AC-1, AC-12, AC-17 | no visible change: covered by device-save.spec.js | - |
| S3 | AC-2, AC-12 | no visible change: covered by storage-save.spec.js | - |
| S4 | AC-12 | no visible change: covered by load-stored.spec.js | - |
| S5 | AC-3, AC-4, AC-8, AC-9, AC-16 | the Revision History dialog lists "Current" first, then two dated snapshots, title "Revision History (2 saved)" | screenshots/S5-01-revision-list.png |
| S6 | AC-9, AC-10, AC-11 | status bar reads "All changes saved · Revision History (2)" (crop is dimmed and hard to read); dialog title reads "Revision History (2 saved)" | screenshots/S6-01-status-count.png, screenshots/S6-02-dialog-title.png |
| S7 | AC-5, AC-10, AC-17 | before: three shapes, unsaved-changes banner from the edits; after restoring the oldest snapshot, only "first" is shown and the banner reads unsaved changes. The restore function was called directly, not the dialog's Restore button | screenshots/S7-01-before-restore.png, screenshots/S7-02-restored-unsaved.png |
| S8 | AC-7 | confirmation dialog with the removal text, Cancel and OK; after OK, save, the status reads "All changes saved · Revision History (0)" (crop is dimmed). The menu item was not clicked: the action was started directly, see Environment | screenshots/S8-02-confirm-dialog.png, screenshots/S8-03-removed-status.png; output/S8-status-text.txt |
| S9 | AC-13, AC-14, AC-16 | after an over-limit save: "The diagram was saved, but its revision history could not be saved." (crop is dimmed) | screenshots/S9-01-history-not-saved.png |
| S10 | AC-15 | no visible change: covered by export-no-history.spec.js (export output has no `<revision`) | - |
| S11 | AC-7, AC-11, AC-13, AC-14 | the new strings appear in S6-01, S8-02 and S9-01 | (in the rows above) |
| S12 | AC-1 to AC-17 | no visible change: test set-up under tests/ (not shipped) | - |

## Environment
- Unit tests: `cd tests && node --test unit/*.test.js` in the drawio clone at 4d68311, Node v20.18.1. Output: output/unit-tests.md.
- Integration tests: `cd tests && npx playwright test --reporter=line`, headless Chromium from the Playwright cache, the server tests/integration/serve.js on port 8080. Output: output/integration-tests.md.
- Screenshots: `./node_modules/.bin/playwright test --config=<docs clone>/implementation/self_contained_revision_history/self-check-script/playwright.config.js <docs clone>/implementation/self_contained_revision_history/self-check-script/capture.spec.js`, run from the drawio tests folder. The app started on the first attempt; the S8 step failed twice in the script itself (a wrong OK selector), which was fixed in the script, not in the product, and the run then passed.
- The File menu does not open for a mouse click in this harness, so S8 and S7 start their actions through the action functions. The menu item and the dialog's Restore button are therefore not shown.
- Earlier attempt of this pass: the S8-01 picture (status after removal, taken with the flag not yet set) was removed; its row is replaced by S8-03.
- Test runs left tests/test-results in the drawio clone; removed before the step ends.
