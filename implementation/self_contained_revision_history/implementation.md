Pass: 1

## Items of this pass
Pass: 1, Task: 45831def-2d7b-47ba-bb52-4f4128289f94
- S1 done: snapshot helpers on DrawioFile (DrawioFile.js). Code 6956403 (tests to follow), c49a7cc. Unit tests in 15b9b76. No integration test of its own; the helpers are exercised through the S2 and S3 integration tests.
- S2 done: snapshot on device-file save (LocalFile.js saveFile). Code 634228d (tests to follow), a2681e5. Unit tests 15b9b76, integration tests/integration/device-save.spec.js.
- S3 done: snapshot on browser-storage save (StorageFile.js save/writeFile). Code 31653fc (tests to follow), 8ac7c8c. Integration tests/integration/storage-save.spec.js.
- S4 done: stored-version flag set on file load (EditorUi.js fileLoaded). Code a222d2f (tests to follow), a1e2d0f (tests). Integration tests/integration/load-stored.spec.js.
- S5 not started (three source files: its own batch).
- S6 not started.
- S7 not started.
- S8 not started.
- S9 not started.
- S10 not started.
- S11 done in an earlier pass (c01adbc).
- S12 not started (test set-up is in place, commit 5831cd7; its remaining tests are taken last).

## Tests
### drawio
- Set-up: Playwright Test with headless chromium (commit 5831cd7, tests/). Static server tests/integration/serve.js; js/main.js is routed to expose window.__ui.
- Unit (tests/unit/*.test.js, node:test, vm loader tests/unit/load.js): 11 pass (`npm --prefix tests run test:unit`). S4 has no unit test: its change is one condition in EditorUi.fileLoaded, which the vm loader does not load; it is covered by the integration tests.
- Integration (tests/integration/*.spec.js): 4 pass (`npx --prefix tests playwright test` in the repository root; the config is tests/playwright.config.js). Files: device-save, storage-save, load-stored (S4: a loaded device file keeps its first-save snapshot; a file never loaded keeps none).
- Quickstart checks T1-T18 are not run yet (later passes).

## Differences from the spec
- Unit tests need an XML DOM: `@xmldom/xmldom` is a devDependency of tests/ (the plan said no install for unit tests). The run command is `node --test unit/*.test.js` from tests/ (a directory argument is not accepted by Node 20).
- S10 is a no-op: getXmlFileData shallow-clones the file node, so revision children are never written out. No code added.
- A re-save after a failed or conflicting attempt captures the attempted, unsaved content as the replaced version (capture uses getData() at save entry). Not fixed in this pass; the retry path has no test yet.
- S4 sets `storedVersion` (not `opened`, which is set for every current file) as the flag the first-save rule reads; see Defaults taken.

## Defaults taken
- Q1-Q11: defaults as written in the spec's Clarifications; no question was answered by a person in this pass.
- storedVersion flag (not DrawioFile.prototype.opened) decides whether a first save adds a snapshot, because opened is set for every current file.

## Investigation
- Leftover edits from an earlier attempt are in stash@{0} (not applied; do not build on them).
