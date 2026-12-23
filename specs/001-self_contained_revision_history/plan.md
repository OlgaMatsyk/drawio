# Implementation Plan: Self-Contained Revision History

Status: planned
Pass: 3

**Spec**: spec.md (clarified, 0 open questions, 5 defaults in status.md Q1 to Q5)
**Design files**: quickstart.md (checks T1 to T17 and test data), research.md (decisions), data-model.md (snapshot entity), contracts/snapshot-format.md (the `revision` element in the `.drawio` file)
**Repository**: drawio (front), target branch `dev`, web app at `src/main/webapp` (see status.md Q1)

## Summary

Device files and browser-storage files of the draw.io web app keep their previous versions inside their own stored content, as `revision` children of `mxfile` placed after the diagram pages. Each save appends the version that was replaced; the dialog that already lists Google Drive revisions lists them too; a status-bar link and the dialog title show the count; a File menu item removes the history. All new behaviour lives in the web-only `LocalFile` and `StorageFile` classes and in the shared `DrawioFile` helpers they call. The desktop overrides in `ElectronApp.js`, the cloud classes and `DriveFile.js` are not changed, and `updateFileData()` is not changed.

## Technical Context

- **Language and runtime**: JavaScript, classic script files (no modules) loaded as globals (`mxUtils`, `mxResources`, `Graph`, `DrawioFile`). Browser-only at run time.
- **Code layout**: `src/main/webapp/js/diagramly/` (file classes, menus, dialogs, `App.js`), `src/main/webapp/js/grapheditor/` (`Graph.js` compression, `EditorUi.js` base), strings in `src/main/webapp/resources/dia.txt`.
- **Snapshot encoding**: the editor's existing XML compression (`Graph.compress` / `Graph.decompress`, `grapheditor/Graph.js` around lines 3838 and 3856). The entry point is read in full during implementation (discovery Gap-6); the same encoding is used for reading and writing.
- **Storage**: device files through the File System Access handle (`LocalFile`, file handle write and `createWritable`), browser storage through `StorageFile.writeFile` (IndexedDB with localStorage fallback).
- **Build**: `etc/build/build.xml` (Ant, Closure Compiler) produces `js/app.min.js` and `js/integrate.min.js`. Not rebuilt by this change (decision Q8).
- **Performance**: NFR-001 to NFR-003 from the spec. Counts are computed on load and save and cached (`revisionCount`), never per status redraw.
- **Constraints**: no backend, no network request carries snapshot data, no whitespace-only lines, no change to cloud or desktop files (FR-026, FR-027, FR-029, FR-030).

## Constitution Check

No constitution in this brownfield story. The coding standards applied are the repository's own (`docs/code-review.md`, `docs/dialog-style-guide.md`, tab indentation, JSDoc on each prototype method, `mxUtils.bind` for callbacks, `EditorUi.debug` for traces, English strings through `mxResources.get`), as listed in discovery "Existing Patterns".

## Design

### Where the code is placed

1. **Capture of the replaced version (once per user save).** `LocalFile.prototype.saveFile` (`LocalFile.js` line 157) and `StorageFile.prototype.save` (`StorageFile.js` line 161) are the top-level save entries that reach `updateFileData()`. The previous content is `this.getData()` at that moment, before `updateFileData()` replaces it. Capture happens there, not inside `updateFileData()` and not in `retrySave` or the conflict-retry branch of `StorageFile.saveFile` (FR-007, research R2).
2. **Desktop isolation by placement.** `ElectronApp.js` replaces `LocalFile.prototype.saveFile` and `saveAs` wholesale and never calls the base `saveFile`, so capture in the base `saveFile` is not reached by the desktop app. `StorageFile` is not used on desktop by the web-only path. The gate is `!EditorUi.isElectronApp` on the enablement hook as a second guard (research R3).
3. **Restore without write.** `RevisionDialog` (`Dialogs.js` 8879) calls the `restoreFn` given as the second argument of the `getRevisions` success callback when one is given. Local files pass one (S7), so `file.save(true)` is never called on restore.
4. **Helpers.** Constants and the three helpers are prototype methods on `DrawioFile` (the "Hook for subclassers" pattern used by `isRevisionHistorySupported`), so `LocalFile` and `StorageFile` share one implementation (decision Q9).

### Snapshot life cycle

- Load: `setData` / file load computes `revisionCount` from the stored `revision` children (readable ones only, FR-011).
- Save: capture the previous content, build an entry (time, compressed whole previous file with its own `revision` children removed), append it, trim the oldest entries until the count is at most 10 and the compressed total is at most 2,097,152 characters, write the file, update `revisionCount`.
- Oversize single version (replaced version alone over the limit): no entry, existing entries unchanged, message (FR-009).
- First save of a diagram not opened from device or storage: no entry (FR-008, Q4 default: explicit opened flag set in the load paths).
- Restore: nothing is written; after a Restore and a save, the entry holds the stored content before the Restore (FR-017).
- Remove: the menu action sets a flag on the file; the next save writes the diagram without `revision` children and adds no entry (FR-020).

## Project Structure

Existing product files change as listed in "## Changes" (S1 to S11). No file is added to `src/`, and no build file is changed. The only new files are the test set-up under `tests/` (S12), which is not shipped; whether FR-029 allows it is decision Q11.

## Tests

### drawio
- Unit tests: Node built-in test runner `node:test` (no install, Node 20 is in the image) - folder `tests/unit/` - install: none - run: `node --test tests/unit/` - to add: the repository has no test runner. The helpers of `DrawioFile.prototype` (read, build, trim, count) and the pure part of the status-bar text are loaded into a `vm` sandbox with stubs for `mxUtils`, `mxResources` and `mxEventSource`, together with `grapheditor/Graph.js` for the compression. Nothing under `src/` changes; the folder is not shipped.
- Integration tests: Playwright Test with headless Chromium - folder `tests/integration/` with `tests/package.json` - install: `npm --prefix tests install && npx --prefix tests playwright install --with-deps chromium` - run: `npx --prefix tests playwright test` - to add: the repository has no test runner. The web app is served from `src/main/webapp` by `tests/integration/serve.js` (a small `node:http` static server, started by the Playwright `webServer` option) and opened with `?dev=1`. A File System Access file handle is an in-page stub that counts its writes. Browser storage is the real IndexedDB of the browser profile.
- Outside the Factory: none. The Java and Closure Compiler build of the production bundles is not run here (decision Q8); the `?dev=1` sources are what the integration tests run.

## Changes

### drawio
- S1: Add the two named constants (10 snapshots, 2,097,152 characters) and the helpers on `DrawioFile`: read the `revision` children of a stored file, decompress and parse each, skip the unreadable ones, return them oldest first; build an entry from the previous content (ISO time, whole previous file compressed, its own `revision` children removed); trim the oldest entries to the count and size limits; compute `revisionCount` - paths: src/main/webapp/js/diagramly/DrawioFile.js - covers: AC-1, AC-6, AC-13, AC-16
- S2: Capture the replaced version in the base `LocalFile.saveFile` before the first `updateFileData()` of a user save, append the entry, and write the `revision` children after the diagram pages; apply the first-save rule with the opened flag; consume the remove-history flag (S8) - paths: src/main/webapp/js/diagramly/LocalFile.js - covers: AC-1, AC-12, AC-17
- S3: Capture the replaced version in `StorageFile.save` before `DrawioFile.save` runs its `updateFileData()`, so the conflict retry in `StorageFile.saveFile` / `retrySave` adds nothing; apply the first-save rule and the remove-history flag - paths: src/main/webapp/js/diagramly/StorageFile.js - covers: AC-2, AC-12
- S4: Set the opened flag on `LocalFile` and `StorageFile` instances in the load paths: `EditorUi.fileLoaded` (`EditorUi.js` around line 4989) for files loaded from a device handle, a dropped or opened file and browser storage; `App.loadFileSystemEntry` (`App.js` around 5584) and the storage hash load (`App.js` around 6945) are checked to reach it. The new-diagram paths (`fileCreated`, temp `LocalFile`, templates) never set it - paths: src/main/webapp/js/diagramly/EditorUi.js, src/main/webapp/js/diagramly/App.js - covers: AC-12
- S5: Override `isRevisionHistorySupported` (true for editable local and storage files when `!EditorUi.isElectronApp`) and `getRevisions` in `LocalFile` and `StorageFile`: the list is the snapshots oldest first with the current content last, so the existing dialog shows "Current" first and the snapshots newest first; the current-content row is added only when at least one readable snapshot exists, so a file with none shows an empty list (FR-014); extend `EditorUi.isRevisionHistoryEnabled` (`EditorUi.js` 41229) to these two classes only, leaving `DriveFile` unchanged - paths: src/main/webapp/js/diagramly/LocalFile.js, src/main/webapp/js/diagramly/StorageFile.js, src/main/webapp/js/diagramly/EditorUi.js - covers: AC-3, AC-4, AC-8, AC-9, AC-16
- S6: Counts and status bar: the title of `RevisionDialog` (`Dialogs.js` around 8509) reads "Revision History (N saved)" for local and storage files, unchanged for Drive; `DrawioFile.addAllSavedStatus` (around 3113 to 3122) appends the link "Revision History (N)" after "All changes saved" with the separator U+00A0 U+00B7 U+00A0 for local and storage files, shown only in that state; N is the cached `revisionCount` - paths: src/main/webapp/js/diagramly/Dialogs.js, src/main/webapp/js/diagramly/DrawioFile.js - covers: AC-9, AC-10, AC-11
- S7: Restore: pass a `restoreFn` from `LocalFile` and `StorageFile` `getRevisions` that replaces the editor content with the chosen version (`EditorUi.replaceFileData`), cancels the pending autosave (`clearAutosave`), marks the file modified and shows the unsaved status, with no call to `save`; the link is hidden until the next save; the count is kept - paths: src/main/webapp/js/diagramly/LocalFile.js, src/main/webapp/js/diagramly/StorageFile.js, src/main/webapp/js/diagramly/DrawioFile.js - covers: AC-5, AC-10, AC-17
- S8: Remove history: action `removeRevisionHistory` in `Menus.js` next to `revisionHistory...`, placed directly after the Revision item in the embed branch (around 6831), the minimal-theme branch (around 6964 to 6966), the default branch (around 7090 to 7092), and in the `save` and `diagram` submenus where the Revision item is shown (around 6805, 6658 and 6766); shown only when the stored content holds a snapshot; asks with `ui.confirm` and sets the flag on the file, which marks it modified; the flag is consumed by the next save in `LocalFile` and `StorageFile` - paths: src/main/webapp/js/diagramly/Menus.js, src/main/webapp/js/diagramly/DrawioFile.js, src/main/webapp/js/diagramly/LocalFile.js, src/main/webapp/js/diagramly/StorageFile.js - covers: AC-7
- S9: Failure handling: when the replaced version alone is over the limit, no entry is added and the save proceeds with the message (FR-009); when `StorageFile.writeFile` is refused for content with history, the diagram is written again without `revision` children and the message is shown (FR-010); any error while building an entry is caught so the save proceeds as it would without the feature; an unreadable snapshot is skipped by the S1 read helper, and the existing best-effort recovery of a failed load (FR-028) is left unchanged, so it is never blocked by the snapshots - paths: src/main/webapp/js/diagramly/StorageFile.js, src/main/webapp/js/diagramly/LocalFile.js, src/main/webapp/js/diagramly/DrawioFile.js - covers: AC-13, AC-14, AC-16
- S10: Exports and shares: the copy of the file node that `EditorUi.getXmlFileData` (`diagramly/EditorUi.js` around 2915) builds for export, Copy and Publish has its `revision` children removed, so no output or request carries `<revision`; the stored file keeps them - paths: src/main/webapp/js/diagramly/EditorUi.js - covers: AC-15
- S11: New English strings in `resources/dia.txt`: "Remove Revision History", the confirmation text (FR-025), "Revision History (N)" and "Revision History (N saved)" as format strings, and "The diagram was saved, but its revision history could not be saved." - paths: src/main/webapp/resources/dia.txt - covers: AC-7, AC-11, AC-13, AC-14
- S12: Test set-up, not shipped: `tests/unit/` (node:test files and the `vm` loader for the S1 helpers and the status-bar text), `tests/integration/` (Playwright specs, `serve.js` static server, fixtures) and `tests/package.json` with the Playwright dependency; no file under `src/` or in the build is touched - paths: tests/ - covers: AC-1, AC-2, AC-3, AC-4, AC-5, AC-6, AC-7, AC-8, AC-9, AC-10, AC-11, AC-12, AC-13, AC-14, AC-15, AC-16, AC-17

## Complexity Tracking

No constitution gate is violated. The only extra element is the opened flag (S4), which the spec's first-save rule requires because the code has no existing flag for "opened from storage" (discovery Question 3).
