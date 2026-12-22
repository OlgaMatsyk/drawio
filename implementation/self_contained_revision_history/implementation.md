Pass: 1

- S1: done - drawio - 6956403 (tests to follow), c49a7cc
- S2: done - drawio - 634228d (tests to follow), a2681e5
- S3: done - drawio - 31653fc (tests to follow), 8ac7c8c
- S4: done - drawio - a222d2f (tests to follow), a1e2d0f
- S5: done - drawio - 75bfeb4 (tests to follow), 13b6203
- S6: done - drawio - 1b7f8bf (code 68b95f7)
- S7: not started - drawio
- S8: not started - drawio
- S9: not started - drawio
- S10: not started - drawio
- S11: done - drawio - c01adbc (earlier pass)
- S12: not started - drawio (test set-up is in place, commit 5831cd7; its remaining tests are taken last)

## Items of this pass
Pass: 1, Task: 45831def-2d7b-47ba-bb52-4f4128289f94
- S1 done: snapshot helpers on DrawioFile (DrawioFile.js). Unit tests 15b9b76. No integration test of its own; exercised by the S2 and S3 integration tests.
- S2 done: snapshot on device-file save (LocalFile.js saveFile). Integration tests/integration/device-save.spec.js.
- S3 done: snapshot on browser-storage save (StorageFile.js save/writeFile). Integration tests/integration/storage-save.spec.js.
- S4 done: stored-version flag on file load (EditorUi.js fileLoaded). Integration tests/integration/load-stored.spec.js.
- S5 done: revision list for device and storage files (LocalFile.js, StorageFile.js getRevisions and isRevisionHistorySupported; EditorUi.js isRevisionHistoryEnabled). Integration tests/integration/revision-list.spec.js.
- S6 done: revision count (DrawioFile.getRevisionCount, DrawioFile.js) in the status bar link and the dialog title (Dialogs.js RevisionDialog). Unit tests tests/unit/revisions.test.js (2 added); integration tests tests/integration/revision-count.spec.js (1 added).
- S7 not started.
- S8 not started.
- S9 not started.
- S10 not started.
- S11 done in an earlier pass (c01adbc).
- S12 not started (test set-up is in place, commit 5831cd7; its remaining tests are taken last).

## Tests
### drawio
- Set-up: Playwright Test with headless chromium (commit 5831cd7, tests/). Static server tests/integration/serve.js; js/main.js is routed to expose window.__ui.
- Unit (tests/unit/*.test.js, node:test, vm loader tests/unit/load.js): 13 pass (`cd tests && npm run test:unit`). S4 and S5 have no unit test: S4 is one condition in EditorUi.fileLoaded, S5 overrides methods of LocalFile and StorageFile, which the vm loader does not load; both are covered by integration tests.
- Integration (tests/integration/*.spec.js): 7 pass (revision-count.spec.js added with S6) (`npx --prefix tests playwright test --config tests/playwright.config.js`). Files: device-save, storage-save, load-stored (S4), revision-list (S5: a device file and a browser-storage file list their snapshot and then the current content).
- Quickstart checks T1-T18 are not run yet (later passes).

## Differences from the spec
- Unit tests need an XML DOM: `@xmldom/xmldom` is a devDependency of tests/ (the plan said no install for unit tests). The run command is `node --test unit/*.test.js` from tests/ (a directory argument is not accepted by Node 20).
- S6: the count is read from storedData, or from getData() when nothing was saved yet, and cached in revisionCount. The integration test covers a file saved in the session; a file loaded with snapshots has no test yet (the status-bar count after load is not checked).
- S10 is a no-op: getXmlFileData shallow-clones the file node, so revision children are never written out. No code added.
- A re-save after a failed or conflicting attempt captures the attempted, unsaved content as the replaced version (capture uses getData() at save entry). Not fixed in this pass; the retry path has no test yet.
- S4 sets `storedVersion` (not `opened`, which is set for every current file) as the flag the first-save rule reads; see Defaults taken.
- S5: the list reads the bytes last written (`storedData`, set in LocalFile.saveFile and StorageFile.writeFile), because `getData()` holds the editor's model without the snapshots after a save. `storedData` is not in the plan; the change is in the S5 files.
- S5: the list-building code is written in LocalFile and StorageFile separately (about 20 lines each), not shared, to keep to the S5 paths.

## Defaults taken
- Q1-Q11: defaults as written in the spec's Clarifications; no question was answered by a person in this pass.
- storedVersion flag (not DrawioFile.prototype.opened) decides whether a first save adds a snapshot, because opened is set for every current file.

## Investigation
- Leftover edits from an earlier attempt are in stash@{0} (not applied; do not build on them).
