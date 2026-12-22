Pass: 1

- S1: done - drawio - 6956403 (tests to follow), c49a7cc
- S2: done - drawio - 634228d (tests to follow), a2681e5
- S3: done - drawio - 31653fc (tests to follow), 8ac7c8c
- S4: done - drawio - a222d2f (tests to follow), a1e2d0f
- S5: done - drawio - 75bfeb4 (tests to follow), 13b6203
- S6: done - drawio - 1b7f8bf (code 68b95f7)
- S7: done - drawio - 71dd85b (code 4d3d460, tests and the save-base fix 71dd85b)
- S8: done - drawio - 446f169 (code cf69222)
- S9: not started - drawio
- S10: not started - drawio (the code does not write revision children into exports: see Differences)
- S11: done - drawio - c01adbc (earlier pass)
- S12: not started - drawio (test set-up is in place, commit 5831cd7; its remaining tests are taken last)

## Items of this pass
Pass: 1, Task: 45831def-2d7b-47ba-bb52-4f4128289f94
- S1 done: snapshot helpers on DrawioFile (DrawioFile.js). Unit tests 15b9b76. No integration test of its own; exercised by the S2 and S3 integration tests.
- S2 done: snapshot on device-file save (LocalFile.js saveFile). Integration tests/integration/device-save.spec.js.
- S3 done: snapshot on browser-storage save (StorageFile.js save/writeFile). Integration tests/integration/storage-save.spec.js.
- S4 done: stored-version flag on file load (EditorUi.js fileLoaded). Integration tests/integration/load-stored.spec.js.
- S5 done: revision list for device and storage files (LocalFile.js, StorageFile.js getRevisions and isRevisionHistorySupported; EditorUi.js isRevisionHistoryEnabled). Integration tests/integration/revision-list.spec.js.
- S6 done: revision count (DrawioFile.getRevisionCount, DrawioFile.js) in the status bar link and the dialog title (Dialogs.js RevisionDialog). Unit tests tests/unit/revisions.test.js; integration tests tests/integration/revision-count.spec.js.
- S7 done: restore (DrawioFile.restoreRevisionData, passed as the second argument of getRevisions in LocalFile.js and StorageFile.js). Integration tests/integration/restore.spec.js (2); unit test in tests/unit/revisions.test.js (1).
- S8 done: remove revision history (Menus.js action and menu items, DrawioFile.js addRevisionSnapshot and finishRevisionHistoryRemoval, LocalFile.js and StorageFile.js success paths). Unit tests tests/unit/revisions.test.js (1); integration tests tests/integration/remove-history.spec.js (1).
- S9 not started.
- S10 not started.
- S11 done in an earlier pass (c01adbc).
- S12 not started (test set-up is in place, commit 5831cd7; its remaining tests are taken last).

## Tests
### drawio
- Set-up: Playwright Test with headless chromium (commit 5831cd7, tests/). Static server tests/integration/serve.js; js/main.js is routed to expose window.__ui.
- Unit (tests/unit/*.test.js, node:test, vm loader tests/unit/load.js): 15 pass (`cd tests && npm run test:unit`). S4 and S5 have no unit test: S4 is one condition in EditorUi.fileLoaded, S5 overrides methods of LocalFile and StorageFile, which the vm loader does not load; both are covered by integration tests.
- Integration (tests/integration/*.spec.js): 10 pass; remove-history (S8) is the new file (`cd tests && npx playwright test --config playwright.config.js`). Files: device-save, storage-save, load-stored (S4), revision-list (S5), revision-count (S6), restore (S7: a device file and a browser-storage file; the device test also checks that a save after the restore keeps the earlier history and the version stored before the restore).
- Quickstart checks T1-T18 are not run yet (later passes).

## Differences from the spec
- Unit tests need an XML DOM: `@xmldom/xmldom` is a devDependency of tests/ (the plan said no install for unit tests). The run command is `node --test unit/*.test.js` from tests/ (a directory argument is not accepted by Node 20).
- S6: the count is read from storedData, or from getData() when nothing was saved yet, and cached in revisionCount. The integration test covers a file saved in the session; a file loaded with snapshots has no test yet (the status-bar count after load is not checked).
- S7 found a defect in S2/S3: the base of a snapshot was read with getData(), which is the data of the last updateFileData(). After a save it holds the content without its snapshots, and a restore changes it. A second save therefore dropped the earlier snapshots, and a save after a restore did not keep the version stored before the restore (FR-017). Fixed in S7: the base is storedData (the bytes last written) when set, in LocalFile.saveFile and StorageFile.save; restoreRevisionData sets storedData to getData() first when nothing was stored yet.
- S10 is a no-op: getXmlFileData shallow-clones the file node, so revision children are never written out. No code added; its check is still to be made in a later pass.
- A re-save after a failed or conflicting attempt captures the attempted, unsaved content as the replaced version (capture uses getData() at save entry). Not fixed in this pass; the retry path has no test yet.
- S4 sets `storedVersion` (not `opened`, which is set for every current file) as the flag the first-save rule reads; see Defaults taken.
- S5: the list reads the bytes last written (`storedData`, set in LocalFile.saveFile and StorageFile.writeFile), because `getData()` holds the editor's model without the snapshots after a save. `storedData` is not in the plan; the change is in the S5 files.
- S5: the list-building code is written in LocalFile and StorageFile separately (about 20 lines each), not shared, to keep to the S5 paths.

## Defaults taken
- S8 removal: the menu item asks with the confirmation text (FR-025); the request sets revisionHistoryRemoved and marks the file modified; the next successful save writes it without snapshots and clears the request. A failed save keeps the request.
- Q1-Q11: defaults as written in the spec's Clarifications; no question was answered by a person in this pass.
- storedVersion flag (not DrawioFile.prototype.opened) decides whether a first save adds a snapshot, because opened is set for every current file.
- S7 restore: the restored content is loaded with replaceFileData and the file is marked modified; no save and no autosave (FR-016).

## Investigation
- Leftover edits from an earlier attempt are in stash@{0} (not applied; do not build on them).
