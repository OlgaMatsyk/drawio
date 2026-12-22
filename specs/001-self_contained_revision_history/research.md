# Research: Self-Contained Revision History

Status: planned (Plan step, pass 1)

## R1. Where the stored content lives and what a save replaces
- Decision: the previous content is `DrawioFile.data`, read with `getData()` before `updateFileData()` replaces it. The file is not read again at save time.
- Rationale: FR-001 forbids re-reading; discovery High-Level Flow shows `updateFileData()` (around line 1970) sets `data` from `createData()` before the write.
- Alternatives: read the stored file at save (rejected by FR-001, and it costs a read per save); keep a separate copy (rejected: a second copy can diverge).

## R2. One snapshot per user save, not per retry
- Decision: capture in the top-level entries only: `LocalFile.saveFile` (base) and `StorageFile.save`. The conflict retries (`StorageFile.saveFile` with `retrySave`, which calls `updateFileData()` again) do not capture.
- Rationale: FR-007 and AC-14/EC-9; discovery Risks "Conflict retry" shows the second `updateFileData()` would add a second snapshot.
- Alternatives: a per-save token checked inside `updateFileData()` (rejected: `updateFileData()` is shared with the desktop path and the cloud classes).

## R3. Desktop app isolation
- Decision: no change to `DrawioFile.updateFileData()`, `fileSaved()`, `ElectronApp.js`, `DriveFile.js` or the cloud classes. The base `LocalFile.saveFile` is the only place reached by device saves on the web; ElectronApp overrides `LocalFile.saveFile` and `saveAs` wholesale, so the capture is not reached there. The enablement hook also checks `!EditorUi.isElectronApp`.
- Rationale: FR-026, FR-029, AC-8; discovery Executive Summary (hard point 3) and Avoid Modifying.
- Alternatives: gate with `EditorUi.isElectronApp` inside shared code (Q5 option A, not taken: it touches the shared path).

## R4. Restore writes nothing
- Decision: `getRevisions` for local files passes a `restoreFn` as the second success argument; `RevisionDialog` calls it instead of `file.save(true)`. `restoreFn` loads the version with `replaceFileData`, cancels the pending autosave with `clearAutosave`, sets modified and the unsaved status.
- Rationale: FR-016, AC-5; discovery Restore path (`Dialogs.js` 8879, `Menus.js` 869).
- Alternatives: suspend the autosave listener during restore (rejected: more state, same effect); call `setData` directly (rejected: the editor must show the version).

## R5. Opened-from-storage flag
- Decision: an explicit flag set in the load paths (Q4 default in status.md). The flag is not inferred from the stored content, because a new diagram also has none.
- Rationale: FR-008 and AC-12; discovery Question 3 and High-Level Flow (new-diagram paths `fileCreated`, temp `LocalFile`).
- Alternatives: infer from stored content (rejected: a new diagram has no content); treat every first save as a snapshot (rejected by AC-12).

## R6. Status-bar link and count
- Decision: the count is cached in `revisionCount`, recomputed on load and on save; `addAllSavedStatus` builds the link only for the "All changes saved" state.
- Rationale: NFR-002; discovery Performance Risks.
- Alternatives: recount on each status redraw (rejected by NFR-002).

## R7. Snapshot encoding and size
- Decision: an entry is the whole previous file, with its own `revision` children removed, compressed with the editor's existing `Graph.compress`. The size limit counts the compressed characters of the entries. The exact entry point is read during implementation (discovery Gap-6).
- Rationale: FR-004, FR-005, AC-13; discovery Reusable Components.
- Alternatives: a new compression library (rejected: pako is listed in dependencies but the editor already has its own entry point; a new library is a dependency change).

## R8. Export and sharing
- Decision: the export, Copy and Publish path builds its copy of the file node with `revision` children removed (S10). Verified by the search in T15.
- Rationale: FR-027, AC-15; discovery Security Risks: `getXmlFileData` shallow-clones `fileNode`, so a copy could carry them.
- Alternatives: rely on the shallow clone (rejected: discovery says it must be verified, not assumed; the explicit removal makes the result certain).

## R9. Unit and integration test set-up (the repository has none)
- Decision: unit tests with the built-in `node:test` runner and a `vm` sandbox for the source files; integration tests with Playwright Test and headless Chromium against `?dev=1`.
- Rationale: no install is needed for the unit set-up; Chromium can be installed in the image with sudo (discovery Gap-5); the tests live under `tests/` and are not shipped.
- Alternatives: Jest with a Babel transform (rejected for now: needs a transform for classic scripts); a plain Puppeteer script (listed as Q7 option B).

## R10. Production bundles
- Decision: the sources change; the bundles `js/app.min.js` and `js/integrate.min.js` are not hand-edited and not rebuilt here (Q8).
- Rationale: the build needs Java, Ant and the Closure Compiler, which the image does not have (discovery Execution Environment).
- Alternatives: rebuild in this change (not possible in the image); hand-edit bundles (rejected: generated code).
