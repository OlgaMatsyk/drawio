Pass: 6

- S1: done - drawio - 15b9b76 (unit tests in the same commit; see Tests)
- S2: done - drawio - 634228d (tests to follow), a2681e5
- S3: done - drawio - 31653fc (tests to follow), 8ac7c8c
- S4: done - drawio - a222d2f (tests to follow), a1e2d0f
- S5: done - drawio - 75bfeb4 (tests to follow), 13b6203
- S6: done - drawio - 1b7f8bf (code 68b95f7)
- S7: done - drawio - 71dd85b (code 4d3d460, tests and the save-base fix 71dd85b)
- S8: done - drawio - 446f169 (code cf69222)
- S9: done - drawio - 93ef0b4 (code 11ae73c, tests in 93ef0b4)
- S10: done - drawio - 693b661 (no code: getXmlFileData copies the file node shallowly, so revision children are not exported; integration test added)
- S11: done - drawio - c01adbc (earlier pass)
- S12: done - drawio - 5831cd7 (set-up), af68eda (remaining test: count of a file loaded with snapshots)

## Items of this pass
Pass: 6, Task: 45831def-2d7b-47ba-bb52-4f4128289f94 (rework round 1, from implementation-review.md pass 5)
- Every change S1 to S12 has its code and tests on the story branch: none open. The spec folder has no change since the notes commit 51d3483.
- B1 and B2 of implementation-review.md pass 5 are screenshot retakes (self-check items: the S7 restore picture and the S8 File menu picture show an "Error loading file" popup); no code change needed.
- No reviewer comment on merge request #3 after the last notes commit asks for code; the merge request is still draft.
- Note not built: the misplaced JSDoc of `rename` in StorageFile.js (not blocking).
- No reviewer comment on merge request #3 after the last notes commit asks for code.

Earlier pass 4 items, kept for the record:
- B1 done: the Restore button of the revision dialog loads the revision without an error. Trace: the capture script calls ui.fileLoaded(file) without loading any content, so ui.pages and ui.currentPage are null; the multi-page branch of EditorUi.replaceFileData then selects a page and SelectPage.execute reads null.currentPage (TypeError). With content loaded first (fileLoaded, then setFileData), the same restore runs clean. The product path is unchanged; the fault is the capture setup. Test: tests/integration/restore-dialog.spec.js, commit e1b4b6e, merge 1d4f5c7. Passes.
- B2 not built here: the S8-01 File menu picture must be taken again by the self-check (capture script); no code change.
- B1 of the S7 picture: the capture script needs ui.setFileData after ui.fileLoaded before the Restore click; that is a self-check script change, not made here.
- Note not built: the misplaced JSDoc of `rename` in StorageFile.js (not blocking).

## Tests" (S11 changes only strings in src/main/webapp/resources/dia.txt; no logic, so no unit or integration test). No code change.
- B2 not built here: the S7 restore screenshot is a self-check item (capture script); no code change needed.
- B3 not built here: the S8 File menu item and confirmation screenshot is a self-check item; no code change needed.
- B4 (pass 2): done, see "## Tests".
- Removed the "Investigation" line that named stash@{0}: no stash exists; nothing to apply.
- Notes not blocking, not built: the doc comment of `rename` in StorageFile.js (reviewer note) is left as is; the plan.md test command differs from the built one (see "Differences from the spec").
- No new reviewer comment on merge request #3 asks for code; spec unchanged since the last notes commit (git diff empty).
- B2 not built here: the S7 restore screenshot belongs to the self-check (capture script); no code change needed.
- B3 not built here: the S8 menu and confirmation screenshot belongs to the self-check; no code change needed.
- B4 done: "No test" lines added below for S2 and S3 (their save paths are covered by integration tests; the unit loader does not load them).
- Notes not blocking, not built: the doc comment of `rename` in StorageFile.js (reviewer note) is left as is.
- Spec unchanged since 1907db8 (git diff empty); no reviewer comment on merge request #3 asks for code.

No reviewer comment on merge request #3 asks for code; the spec is unchanged since the notes commit 139eb63 (git diff empty). Merge request #3 stays draft.

## Tests
### drawio
- Set-up: Playwright Test with headless chromium (commit 5831cd7, tests/). Static server tests/integration/serve.js; js/main.js is routed to expose window.__ui.
- Unit (tests/unit/*.test.js, node:test, vm loader tests/unit/load.js): 15 pass (`cd tests && node --test unit/*.test.js`). S4 and S5 have no unit test: S4 is one condition in EditorUi.fileLoaded, S5 overrides methods of LocalFile and StorageFile, which the vm loader does not load; both are covered by integration tests. S9 has no unit test: its paths are the save paths of LocalFile and StorageFile, which the vm loader does not load. S10 has no unit test: its path is in EditorUi.getXmlFileData, which needs the editor.
- Integration (tests/integration/*.spec.js): 14 pass (`cd tests && npx playwright test --reporter=line`). New in this pass: export-no-history.spec.js (S10): an export of a file with two snapshots has no `<revision`, the stored file still has it; revision-count.spec.js (S12): a file loaded with two snapshots counts 2 and shows "Revision History (2)" in the status bar after load.
- No test: S2 (LocalFile.saveFile) has no unit test - its save path is not loaded by the vm loader; its integration tests are device-save.spec.js.
- No test: S11 (strings in src/main/webapp/resources/dia.txt) has no unit or integration test - a change of text only; its visible result is covered by the self-check screenshots.
- No test: S3 (StorageFile.writeFile) has no unit test - its save path is not loaded by the vm loader; its integration tests are storage-save.spec.js and save-failures.spec.js.
- Integration (pass 4): restore-dialog.spec.js (B1): clicks the dialog Restore button and OK on a file with two saves; asserts no error, modified, and the restored page labels. 15 integration tests in total pass in this pass.
- Quickstart checks T1-T18 are not run in this pass (the self-check runs them).

## Differences from the spec
- Unit tests need an XML DOM: `@xmldom/xmldom` is a devDependency of tests/ (the plan said no install for unit tests). The run command is `node --test unit/*.test.js` from tests/ (a directory argument is not accepted by Node 20).
- S6: the count is read from storedData, or from getData() when nothing was saved yet, and cached in revisionCount. The open point of the previous notes is closed: a file loaded with snapshots now has a test (revision-count.spec.js, loaded case).
- S7 found a defect in S2/S3: the base of a snapshot was read with getData(), which is the data of the last updateFileData(). After a save it holds the content without its snapshots, and a restore changes it. A second save therefore dropped the earlier snapshots, and a save after a restore did not keep the version stored before the restore (FR-017). Fixed in S7: the base is storedData (the bytes last written) when set, in LocalFile.saveFile and StorageFile.save; restoreRevisionData sets storedData to getData() first when nothing was stored yet.
- S10 is a no-op in code: getXmlFileData shallow-clones the file node, so revision children are never written out. Checked by the integration test.
- A re-save after a failed or conflicting attempt captures the attempted, unsaved content as the replaced version (capture uses getData() at save entry). Not fixed in this pass; the retry path has no test yet.
- S4 sets `storedVersion` (not `opened`, which is set for every current file) as the flag the first-save rule reads; see Defaults taken.
- S5: the list reads the bytes last written (`storedData`, set in LocalFile.saveFile and StorageFile.writeFile), because `getData()` holds the editor's model without the snapshots after a save. `storedData` is not in the plan; the change is in the S5 files.
- S5: the list-building code is written in LocalFile and StorageFile separately (about 20 lines each), not shared, to keep to the S5 paths.
- S9: the message is written with editor.setStatus after the save, so it replaces the "All changes saved" link until the next change; the status bar count is not shown in that state.

## Defaults taken
- S8 removal: the menu item asks with the confirmation text (FR-025); the request sets revisionHistoryRemoved and marks the file modified; the next successful save writes it without snapshots and clears the request. A failed save keeps the request.
- Q1-Q11: defaults as written in the spec's Clarifications; no question was answered by a person in this pass.
- storedVersion flag (not DrawioFile.prototype.opened) decides whether a first save adds a snapshot, because opened is set for every current file.
- S7 restore: the restored content is loaded with replaceFileData and the file is marked modified; no save and no autosave (FR-016).
- S9 oversize: the message is the status text of revisionHistoryNotSaved after the save succeeds; existing snapshots are kept (FR-009).
- S9 refused write: the diagram is written again with no history, count 0, and the message is shown (FR-010); a retry is made once, and only for a write that carried history.

## Investigation
- Restore from the dialog gives "Unknown error: ... reading 'isDiagramModified'" | suspected: ui.currentPage null in SelectPage.execute after fileLoaded without content | check: probe restore after fileLoaded (no setFileData) | confirmed: TypeError reproduced with ui.fileLoaded only (ui.pages null, ui.currentPage null).
- Same restore with setFileData called after fileLoaded | suspected: content load sets the pages | check: restore-dialog.spec.js through the real Restore button | ruled out as a product fault: no error, restore completes.
