# Brownfield Feature Discovery: Self-Contained Revision History

Status: needs answer
Pass: 1

## Discovery Context
### Feature Name
Self-Contained Revision History (device files and browser-storage files of the draw.io web app)

### Source Feature Definition
features/Feature Self-Contained Revision History.md

### Discovery Goal
Answer the "Known Unknowns" of the feature document from the code: which files change and which stay untouched; where the last loaded or saved content lives compared with the editor's in-memory content; every open, write, restore and status path; how the shared Revision history dialog orders and restores entries; the File menu variants; desktop, export and recovery behaviour; plus coding standards and the execution environment.

### Repository Information
- Repository: https://github.com/OlgaMatsyk/drawio / Branch: dev (target) / Commit/SHA: c97c208 (read on local branch self_contained_revision_history, based on origin/dev) / Discovery Date: 2026-12-22

Layout note: the web app is at `src/main/webapp` in this clone, not `drawio-clean/src/main/webapp`. All paths below use the clone layout (relative to the repository root).

## Executive Summary
### Implementation Feasibility
Feasible, with three hard points. (1) Restore must not write: the shared dialog's restore path calls the file save unless the provider supplies a restore callback, and replacing the editor content fires the change listener, which can schedule an autosave. (2) The snapshot must be captured from `this.data` before `updateFileData()` overwrites it, and the conflict-retry path calls `updateFileData()` again, so a naive hook adds two snapshots on a retried save. (3) The shared save path is also used by the desktop app (ElectronApp overrides `LocalFile.saveFile` and `saveAs` but calls `updateFileData()` and `fileSaved()`), so the hook must be placed or gated so the desktop app is unchanged.

### Recommended Approach
Keep the feature in the web-only subclasses (LocalFile and StorageFile) and in the shared hook points only behind a web-only gate. Capture the previous stored content once per top-level save, before it is replaced. Expose the snapshots through the existing `isRevisionHistorySupported` / `getRevisions` hooks, with the current content as the last entry, so the existing RevisionDialog and `getRecoveryVersion` work unchanged. Make restore go through the dialog's restore callback and cancel any pending autosave. Add the File menu action in each `file` menu branch, a visible status-bar link, and the count in the dialog title.

### Estimated Change Surface
About 8 to 10 source files under `src/main/webapp/js/diagramly` plus `src/main/webapp/resources/dia.txt` and, if the feature needs it, a small addition in `src/main/webapp/js/grapheditor`. Estimated 300 to 500 changed lines. No backend, no cloud integration, no desktop file. Production bundles `src/main/webapp/js/app.min.js` and `integrate.min.js` contain the same code and are build outputs (see Gaps).

## Architecture Overview
### Relevant Domains
- Local file (device) load and save: `LocalFile` (file handle, download, and desktop overrides).
- Browser storage: `StorageFile` (IndexedDB with localStorage fallback), `StorageFile.getFileContent`, `writeFile`.
- File model and save state: `DrawioFile` (stored content `data`, `initialData`, modified flags, autosave, status bar text).
- Revision history: `DrawioFile.isRevisionHistorySupported`, `getRevisions`, `getRecoveryVersion`; `EditorUi` wrappers; `DriveFile` as the reference implementation.
- UI: `Menus.js` (File menu, `revisionHistory...` action), `Dialogs.js` (`RevisionDialog`), `App.js` (menu enablement, open and create paths), strings in `resources/dia.txt`.

### Existing Capabilities
- Revision dialog that lists `revs` oldest-to-newest with the last entry as "Current", preview, compare, merge, restore, open-in-new-window.
- Best-effort recovery that reads revisions newest-first (skipping the head) via `getRecoveryVersion`.
- XML compression helpers in `grapheditor/Graph.js` (`Graph.compress` at line 3838, `Graph.decompress` at 3856), and `Editor.defaultCompressed` / `isCompressed` for the file format.
- `ui.confirm`, `ui.handleError`, `ui.showError`, status bar (`addAllSavedStatus`, `addUnsavedStatus`), draft saving (`saveDraft`).

### High-Level Flow
Where the content lives, as the code shows it:
- Last loaded or last saved content: `DrawioFile.data`, set by the constructor (`DrawioFile.js` line 6-11, also copied to `initialData`), by `setData`, and by `updateFileData()` at save time (`DrawioFile.js` around line 1970). It is read by `getData()`. Recovery on close (`EditorUi.js` around 5220), `open()` (`DrawioFile.js` around 2590), `StorageFile.writeFile`, and `LocalFile.saveFile` all use it.
- Editor in-memory content: the graph model, serialized on demand by `ui.getFileData` / `createData()` (`EditorUi.js` `getFileData` around line 3406, `getXmlFileData` around 2915). It is not stored in the file object between saves.
- Important: `updateFileData()` replaces `data` with the new serialization BEFORE the write. The previous stored content must be captured before that call.

Load paths (device and storage):
1. File System Access picker and file handle: `App.loadFileSystemEntry` (`App.js` around 5584) creates `new LocalFile(..., fileHandle, ...)` and `EditorUi` file-handle open (`EditorUi.js` around 30211) calls `fileLoaded`.
2. Browser-storage entry via hash `#L...`: `App.js` around 6945 (`StorageFile.getFileContent`, then `fileLoaded(new StorageFile(...))`).
3. Legacy file load from URL or drop, plain data: `App.js` around 3929 (save fallback), `App.js` around 8792-8847 (import of `.pdf`, `.png`, Gliffy, plain data with temp `true`).
4. Brand-new diagram: `App.js` around 6699 (`fileCreated(new LocalFile(this, data, title, mode == null))`) and the template or new-diagram dialog at `App.js` around 4488 (`new LocalFile(this, xml, null)`), `Menus.js` around 818 (`new LocalFile(editorUi, emptyDiagramXml, null, true)`), and the `tempFile` creation paths (`EditorUi.js` around 4526, 5292).
5. Link or `?title=` and `#R`-style URL loads create temp `LocalFile` objects (`temp=true`, mode null), not device files.

A brand-new diagram is distinguished by `temp` / mode null or by going through `fileCreated`. A diagram opened from device or storage is distinguished only by the open paths above (`fileLoaded` of a `LocalFile` with a file handle or `StorageFile` with stored data). No flag exists today for "opened from storage"; one must be added (see Open Questions).

Save paths:
- Device with file handle: `LocalFile.save` -> `saveAs` -> `saveFile` (`LocalFile.js` 86, 111, 157). Inside `saveFile`, `generateData` calls `updateFileData()`, then `createWritable`, `getFile` (conflict check against `desc.lastModified`), `write`, `close`, `fileSaved`.
- Device without file handle (download or `doSaveLocalFile`): `LocalFile.saveFile` else branch.
- Browser storage: `StorageFile.save` (`StorageFile.js` 161) -> `DrawioFile.save` (`DrawioFile.js` 1838) -> `updateFileData()` -> `StorageFile.saveFile` (298) -> `getFileInfo` -> `getLatestVersion`/`mergeFile` on conflict -> `retrySave` -> `updateFileData()` again -> `writeFile`.
- Save As: `App.saveFile` (`App.js` 6187) -> `showSaveFilePicker` -> `file.fileHandle = ...` then `save`; or a new file via `App.fileCreated`.
- Autosave: `DrawioFile.autosave` (`DrawioFile.js` 4193) calls `this.save(...)` after the timer; enabled by `isAutosave` (2164) = `editor.autosave && !inConflictState`; `LocalFile.isAutosave` (LocalFile.js 25) additionally requires a file handle.

Restore path (existing dialog):
- `RevisionDialog` (`Dialogs.js` 8501). Restore button (8879): if `restoreFn` is given, call it with the XML; otherwise call `file.save(true, ...)` and then `editorUi.replaceFileData(currentXml)`. `restoreFn` is the second argument of the success callback of `EditorUi.getRevisions` (`Menus.js` 869). No provider passes it today, so Drive restore goes through `file.save(true)`, which WRITES the file.
- `replaceFileData` (`EditorUi.js` 2608) executes model edits inside `beginUpdate`/`endUpdate`. Model events reach `DrawioFile.installListeners` change listener (`DrawioFile.js` 3030), which calls `fileChanged` (3964) when `changeListenerEnabled` is true, and `fileChanged` schedules `autosave` for an autosave file. `replaceFileData` also calls `file.fileReplaced(patches)` (3877). Nothing in `replaceFileData` clears a pending autosave.

## Relevant Files
### Frontend
#### File
Path: src/main/webapp/js/diagramly/DrawioFile.js
Purpose: Base file model. Stored content (`data`, `initialData`, `setData`, `getData`), save pipeline (`save` 1838, `updateFileData` ~1970), `isRevisionHistorySupported` (2719, default false), `getRevisions` (2727, default null), `getRecoveryVersion` (2741), autosave (4193, `clearAutosave` 4294), `fileChanged` (3964), `fileSaved` (4079), `addAllSavedStatus` (~3113-3122), `addUnsavedStatus`, `installListeners` (3030).
Relevance: Core of every write and of the status-bar link. The default hooks are the extension points.
Potential Changes: Add the snapshot capture in the top-level save only (before `setData` in the save path, not on the conflict retry). Enable the status-bar link text for local files. Keep `DrawioFile` default behaviour for Drive and cloud files.

#### File
Path: src/main/webapp/js/diagramly/LocalFile.js
Purpose: Device files. `save` (86), `saveAs` (111), `saveFile` (157: file handle path with conflict check, and download path), `getLatestVersion` (file-handle reload), `isAutosave` (25), `rename`.
Relevance: The main device write path. Its `saveFile` calls `updateFileData()` inside `generateData`, so the previous content must be captured before that.
Potential Changes: Override `isRevisionHistorySupported` and `getRevisions` (snapshots plus current), add the first-save rule (opened flag), snapshot the previous content before the write, and the remove-history action.

#### File
Path: src/main/webapp/js/diagramly/StorageFile.js
Purpose: Browser-storage files. `save` (161), `saveAs` (176, rename), `saveFile` (298, conflict merge and `retrySave`, which calls `updateFileData()` again), `writeFile` (database write with localStorage fallback and error callback), `getFileContent` / `getFileInfo` / `listFiles`, `getLatestVersion`.
Relevance: Browser-storage writes, the retry path (FR-11), and the storage-refused fallback (FR-15).
Potential Changes: Override `isRevisionHistorySupported` and `getRevisions`; snapshot once per user save (not per retry); on a refused write, store without history and report the message.

#### File
Path: src/main/webapp/js/diagramly/DriveFile.js
Purpose: Reference implementation of the revision hooks: `isRevisionHistorySupported` (601, returns true), `getRevisions` (609, lists Drive revisions with `getXml` and `getUrl`).
Relevance: Shows the item shape the dialog needs (`modifiedDate`, `getXml`, `getUrl`, `title`).
Potential Changes: None. Must stay unchanged (cloud behaviour).

#### File
Path: src/main/webapp/js/diagramly/EditorUi.js
Purpose: Wrappers `isRevisionHistorySupported` (41202), `getRevisions` (41212), `isRevisionHistoryEnabled` (41229, currently only `file.constructor == DriveFile`), `replaceFileData` (2608), `setFileData` (3665), `getFileData` (3406) and `getXmlFileData` (~2915, shallow-clones `fileNode`), recovery call site `getRecoveryVersion` (~2544), `isElectronApp` flag (243), `fileLoaded` (4989), `openFileHandle` (~30211).
Relevance: Enablement of the menu and status link, the restore entry point, the recovery call, and the open path.
Potential Changes: Extend `isRevisionHistoryEnabled` to device and browser-storage files that are editable (FR-4), without matching DriveFile. Leave `replaceFileData` and `getFileData` unchanged if possible; they are shared with every file type.

#### File
Path: src/main/webapp/js/diagramly/Dialogs.js
Purpose: `RevisionDialog` (8501). Title (8509, `mxResources.get('revisionHistory')`), row loop (~8995, iterates `revs` from last to first, labels `revs[last]` as Current, selects last at start), restore (8879: `restoreFn` or `file.save(true)`), merge, open.
Relevance: Shared dialog. Its ordering and "Current" convention are the contract for snapshots.
Potential Changes: Title only: pass the count (FR-19) for local files; Drive keeps its title. No change to list, preview or restore logic.

#### File
Path: src/main/webapp/js/diagramly/Menus.js
Purpose: Action `revisionHistory...` (861, checks support, calls `getRevisions`, opens `RevisionDialog`). File menu builder `put('file', ...)` (6809) with three theme or mode branches: embed branch (6831, `urlParams['embed']=='1'`), minimal-theme branch (6861 onward, `minTheme` = simple, sketch or min; Revision item at 6964-6966 using `file.isRevisionHistorySupported()`), and the default branch (6979 onward; Revision item at 7090-7092 using `editorUi.isRevisionHistorySupported()`). Also `put('save', ...)` (6787, item at 6805) and `put('diagram', ...)` (6626, items at 6658-6660 and 6766-6768).
Relevance: Every File menu variant needs the new "Remove Revision History..." item directly after the Revision item. The `diagram` and `save` submenus also carry the Revision item for the same states.
Potential Changes: Add the remove action after the Revision item in the embed, minimal-theme and default branches (and in `save`/`diagram` where the Revision item is shown). Add the action definition next to `revisionHistory...`.

#### File
Path: src/main/webapp/js/diagramly/App.js
Purpose: Menu enablement `this.actions.get('revisionHistory').setEnabled(this.isRevisionHistoryEnabled())` (3363), `saveFile` (6187), `fileCreated` (6716, new-file creation including `StorageFile.insertFile` and `showSaveFilePicker`), `getEditBlankXml` (3342), open-in-new-window (6845), storage hash load (6945), file-handle open (5584 via `loadFileSystemEntry`).
Relevance: Enables the action, sets the opened flag on load, and handles the first-save and new-diagram distinction.
Potential Changes: Set the enablement for local files (3363 is shared), set the opened flag in the load paths listed under High-Level Flow.

#### File
Path: src/main/webapp/js/diagramly/ElectronApp.js
Purpose: Desktop overrides: `LocalFile.prototype.saveFile` (2019) and `saveAs` (2248) are replaced wholesale and call `updateFileData()` (138) and `fileSaved()`; `LocalFile.prototype.getRecoveryVersion` (1801, reads the `.bkp` file); `App.prototype.saveFile` (2419); `EditorUi.prototype.saveLocalFile` (2685).
Relevance: Desktop device files also use `LocalFile` with mode device. Any new behaviour in the shared `LocalFile` class or in `updateFileData()` reaches the desktop app.
Potential Changes: None. Must stay untouched. The feature must be gated so these overrides and the desktop file class are not affected.

#### File
Path: src/main/webapp/js/diagramly/DrawioFileSync.js
Purpose: Sync-based files (realtime and cloud). Status template with `data-action="revisionHistory"` (line 622).
Relevance: Cloud status-bar path. Not used by device or storage files.
Potential Changes: None. Must stay untouched.

#### File
Path: src/main/webapp/js/grapheditor/EditorUi.js
Purpose: Generic status-bar click dispatch (line 9107) that runs the action named in `data-action`; generic `saveFile` (10255) and the `save` action in `grapheditor/Actions.js` (132).
Relevance: Status-bar link click path; no change needed because the existing `data-action` is reused.
Potential Changes: None expected.

#### File
Path: src/main/webapp/js/grapheditor/Menus.js
Purpose: Base `put('file', ...)` menu (464) without a revision item; overridden by the diagramly builder.
Relevance: Only relevant if a generic UI path builds the file menu. Verify it is not used by the draw.io web app.
Potential Changes: None expected.

#### File
Path: src/main/webapp/resources/dia.txt
Purpose: English strings. `revisionHistory=Revision History` (928), `current=Current` (273), `allChangesSaved` (99), `recoverVersionFrom` (917).
Relevance: All new user-visible text (FR-23) goes here.
Potential Changes: Add the new keys (menu item, confirmation, link, dialog title with count, error message). Translated files (`dia_*.txt`) are not changed.

#### File
Path: src/main/webapp/styles/grapheditor.css
Purpose: Status-bar styles: `.geStatus` (1246, inline-flex, no-wrap), `.geStatus>*` (1238, inline-block), `.geStatus *[data-action]` (1254, pointer cursor).
Relevance: Layout of the status text and link (FR-22). No CSS change should be needed; the gap is a non-breaking-space text sequence.
Potential Changes: None expected.

#### File
Path: src/main/webapp/js/app.min.js and src/main/webapp/js/integrate.min.js
Purpose: Built bundles that contain the same diagramly code (found by search for `isRevisionHistorySupported`).
Relevance: Production runs these bundles. The feature doc says `?dev=1` loads sources; production would need a rebuild.
Potential Changes: Not hand-edited. Rebuild decision is a gap (see Gaps).

### Backend
None.

## Reusable Components
### Component
Name: RevisionDialog (constructor) and the `revisionHistory...` action
Location: src/main/webapp/js/diagramly/Dialogs.js (8501) and src/main/webapp/js/diagramly/Menus.js (861)
Purpose: Lists revisions, previews each (compare, zoom, page select), restores, and merges.
Recommended Reuse: Reuse unchanged apart from the title count. Feed it snapshot items that follow the same shape as Drive items (modified date, `getXml`, `getUrl`), oldest to newest, with the current content last.

### Component
Name: EditorUi.getRevisions / isRevisionHistorySupported / isRevisionHistoryEnabled
Location: src/main/webapp/js/diagramly/EditorUi.js (41202, 41212, 41229)
Purpose: Delegates to the current file's hooks; enablement for the menu item.
Recommended Reuse: Reuse; extend the enablement check for local files only.

### Component
Name: DrawioFile.getRecoveryVersion
Location: src/main/webapp/js/diagramly/DrawioFile.js (2741)
Purpose: Best-effort recovery: probes `revs[length-2]` downward (max 5), uses `getXml` and `ui.isFileDataLoadable`, never errors.
Recommended Reuse: Reuse as-is. Snapshots become recovery candidates automatically once `isRevisionHistorySupported` is true for the file.

### Component
Name: Graph.compress / Graph.decompress
Location: src/main/webapp/js/grapheditor/Graph.js (3838, 3856)
Purpose: The editor's existing XML compression used for `diagram` payloads.
Recommended Reuse: Reuse for snapshot text (always compressed, FR per Snapshot Format). Check the exact compression entry point in the implementation (see Gaps).

### Component
Name: DrawioFile.setData / getData / initialData
Location: src/main/webapp/js/diagramly/DrawioFile.js (2557, 2568; constructor line 11)
Purpose: Holds the last loaded or saved content.
Recommended Reuse: Read the previous content from here before `updateFileData()` replaces it. Do not re-read the file at save time (FR-1).

### Component
Name: EditorUi.replaceFileData
Location: src/main/webapp/js/diagramly/EditorUi.js (2608)
Purpose: Loads XML into the editor as one undoable step and calls `file.fileReplaced`.
Recommended Reuse: Reuse for restore, wrapped so that the change listener does not schedule an autosave and the file is marked modified with the unsaved status.

### Component
Name: DrawioFile.clearAutosave / setModified / addUnsavedStatus / contentChanged
Location: src/main/webapp/js/diagramly/DrawioFile.js (4294, 2123, ~3085-3125, and related)
Purpose: Cancels the pending autosave, marks the file modified, shows the unsaved message.
Recommended Reuse: Use in the restore path to cancel a pending autosave (EC-12).

### Component
Name: ui.confirm, ui.handleError, ui.showError, mxResources strings
Location: src/main/webapp/js/grapheditor/EditorUi.js and diagramly/EditorUi.js; resources/dia.txt
Purpose: Confirmation prompt, error dialog, translatable strings.
Recommended Reuse: Use for the remove confirmation and the "history could not be saved" message (FR-23).

## Existing Patterns
### Pattern
Description: draw.io web app (OlgaMatsyk/drawio): optional capability is exposed as a hook on the file class. `DrawioFile` defines defaults ("Hook for subclassers"), and subclasses override them. `isRevisionHistorySupported` returns false by default in `DrawioFile.js` and true in `DriveFile.js`; `getRevisions` is overridden the same way.
Reference Files: src/main/webapp/js/diagramly/DrawioFile.js (2717-2730), src/main/webapp/js/diagramly/DriveFile.js (599-612)
Reason for Reuse: The feature must make local and storage files support revision history without touching the shared callers. Overriding the two hooks in `LocalFile` and `StorageFile` matches how the app already extends files and keeps the cloud classes unchanged.

### Pattern
Description: draw.io web app (OlgaMatsyk/drawio): dialogs follow docs/dialog-style-guide.md (CustomDialog, auto height, pinned button row, `geDialog` CSS classes in `styles/grapheditor.css`).
Reference Files: docs/dialog-style-guide.md, src/main/webapp/js/diagramly/Dialogs.js (RevisionDialog at 8501)
Reason for Reuse: Any change to the Revision dialog title, and the new confirmation, must follow the style guide rather than new layout code. The feature asks for no new dialog.

### Pattern
Description: draw.io web app (OlgaMatsyk/drawio): review and code conventions are in docs/code-review.md (functionality, readability, structure) and in the surrounding source: tab indentation, JSDoc comments on each prototype method, `mxUtils.bind(this, ...)` for callbacks, `EditorUi.debug(...)` for debug traces, English strings through `mxResources.get`.
Reference Files: docs/code-review.md, src/main/webapp/js/diagramly/LocalFile.js, src/main/webapp/js/diagramly/StorageFile.js
Reason for Reuse: The change must follow the same style to pass the review guidelines and to keep the diff free of whitespace-only lines, as the feature requires.

## Dependency Analysis
### Direct Dependencies
- `DrawioFile.js`: save pipeline, hooks, autosave, status bar.
- `LocalFile.js` and `StorageFile.js`: write paths; the new hooks and snapshot logic.
- `EditorUi.js`: enablement, `replaceFileData`, `getXmlFileData`, recovery call.
- `Dialogs.js` (RevisionDialog): title count.
- `Menus.js`: action and three File menu branches.
- `App.js`: enablement, opened flag, open and create paths.
- `resources/dia.txt`: strings.

### Indirect Dependencies
- `ElectronApp.js` overrides `LocalFile.saveFile`, `saveAs`, `getRecoveryVersion` and `App.saveFile`; any change to `updateFileData()`, `fileSaved()` or `LocalFile` base methods reaches it.
- `DriveFile.js` and cloud classes (`DriveClient`, `OneDriveFile`, `GitHubFile`, `GitLabFile`, `TrelloFile`, `DrawioFileSync.js`) share `DrawioFile` base methods (save, status, recovery). Their behaviour must not change.
- `DrawioFile.getRecoveryVersion` and `EditorUi.js` recovery call site (around 2544): enabling support for local files enables recovery probing for them.
- `grapheditor/Graph.js` compression helpers and the status CSS.

### External Libraries
- pako 2.2.0 is listed in `etc/dependencies/package.json`; it is the likely deflate library behind `Graph.compress` (not verified in this pass).
- No other library is needed by the feature.

### Third-Party Services
None for this feature. Google Drive's revisions endpoint (`DriveFile.js` 613, `/files/{id}/revisions`) is the reference only and must not change. Snapshot data does not leave the client.

## Data Model Analysis
### Primary Entities
#### Entity
Name: Stored diagram file (device `.drawio` or browser-storage entry)
Fields: XML `mxfile` root with `diagram` children (pages) and, with this feature, `revision` children (`modified` attribute, compressed text); `vars` and other attributes as today.
Usage: Holds the diagram and its snapshots; the only storage for history (BR-3).

#### Entity
Name: Snapshot (`revision` element)
Fields: `modified` (ISO-8601 time the content was replaced), text (compressed whole previous file, with its own `revision` children removed).
Usage: Read by the revision list (decompress, parse, skip damaged ones) and counted for the title and status link.

#### Entity
Name: Browser-storage record
Fields: `files` store: `title`, `data`; `filesInfo` store: `title`, `size`, `lastModified`, `type` (`F` or `L`). localStorage fallback keyed by title.
Usage: `StorageFile.writeFile`, `getFileContent`, `getFileInfo`, `listFiles`.

#### Entity
Name: DrawioFile in-memory state
Fields: `data` (last loaded or saved content), `initialData`, `modified` / `shadowModified`, `savingFile`, `lastSaved`, `fileHandle`, `desc` / `etag`, `invalidFileHandle`, `autosaveThread`, `lastAutosave`, `inConflictState`.
Usage: Read by save, autosave, recovery and status; the snapshot source is `data`.

#### Entity
Name: Revision list item (dialog item)
Fields: `modifiedDate`, `title`, `getXml(success, error)`, `getUrl(page)`, optional `fileSize`, `lastModifyingUserName`.
Usage: Built by `getRevisions`; the dialog labels the last item "Current" and selects it first.

## API Analysis
### Existing Endpoints
None in the web app for local or storage files. Reference only: Google Drive `/files/{id}/revisions` (DriveFile.js 613) and the export `SAVE_URL` form post in `LocalFile.saveFile` (not changed).

### Potential Extension Points
- `DrawioFile.isRevisionHistorySupported` and `getRevisions` (DrawioFile.js 2719, 2727): override in `LocalFile` and `StorageFile`.
- `EditorUi.isRevisionHistoryEnabled` (41229): extend the check.
- `DrawioFile.getRecoveryVersion` (2741): no change; consumes the new items.

### New Endpoints Required
None. Backend: none. Privacy requirement holds (no network request carries snapshot data).

## Configuration Analysis
### Existing Configuration
- `Editor.defaultCompressed` (`diagramly/Editor.js` 286) and `config.compressXml` (3336) decide whether `diagram` payloads are compressed; the snapshot is always compressed regardless.
- `editor.autosave` and `DrawioFile.prototype.autosaveDelay` (1500 ms) and `maxAutosaveDelay` control autosave.
- `urlParams['dev']` (`?dev=1`) loads source files instead of the built bundle (feature verification relies on it).

### New Configuration Requirements
- Two named constants: maximum snapshots (10) and maximum compressed history in characters (2,097,152). Place them once, in the file class that owns them (feature FR-2, FR-14). No configuration file or environment setting.
- Strings in `resources/dia.txt` (FR-23).

## Execution Environment
draw.io (repo): Node.js for the `etc/imageResize` tool (`engines` `^20.19.0 || ^22.12.0 || >=23`) - asks for etc/imageResize/package.json - image has v20.18.1 - not in the execution image (the web app itself needs no Node build step to run from sources)
draw.io (repo): npm for the dependencies package (`etc/dependencies/package.json`, no engines field) - asks for etc/dependencies/package.json - image has 10.8.2 - installed by the build when needed
draw.io (repo): Java for the Ant build (`etc/build/build.xml`; CI uses JDK 8 per `.github/workflows/war.yml`) - asks for etc/build/build.xml and .github/workflows/war.yml - image has "java: command not found" - not in the execution image
draw.io (repo): Apache Ant to run `ant war` / `ant -f github-build.xml` - asks for etc/build/build.xml - image has "ant: command not found" - not in the execution image
draw.io (repo): Google Closure Compiler JAR configured in build.properties (not in the repository) - asks for etc/build/build.xml - image has no such file - not in the execution image
draw.io (repo): headless Chromium for the feature's browser checks (`?dev=1`) - asks for features/Feature Self-Contained Revision History.md (Verification) - image has no chromium, chromium-browser or google-chrome on PATH - not in the execution image

## Testing Analysis
### Existing Tests
No automated test suite for the web app was found in the repository (search for test or spec files found only SVG and template assets). CI (`.github/workflows/war.yml`, `.travis.yml`) only runs the Ant war build on tags.

### Impacted Test Suites
None automated. The build (`ant war`) is the only existing check and it does not exercise this code at runtime.

### New Tests Required
Unit Tests: none exist and no harness is in the repository; pure helpers (snapshot list, cap trimming, parse skip) could be exercised in a headless browser script outside the repository.
Integration Tests: save path with a file-handle stub (write count), storage write refused, retry after conflict; to be scripted outside the repository.
UI Tests: File menu items per variant, status-bar text code points (U+00A0, U+00B7, U+00A0), dialog title count, restore with an autosave pending; headless Chromium with `?dev=1` as the feature describes.
End-to-End Tests: the twelve-save limit check, export and Publish requests carrying no `<revision`, and the diff check against `main` (listed in the feature Verification section).

## Gaps Identified
### Gap-1
Description: The feature document says `drawio-clean/src/main/webapp`; this clone has the web app at `src/main/webapp`.
Impact: Path references in the feature and in the verification plan are wrong for this repository.
Recommendation: Confirm the target layout with the author and update the feature document paths before implementation.

### Gap-2
Description: Production bundles `js/app.min.js` and `js/integrate.min.js` contain the same code. Java, Ant and the Closure Compiler are not in the execution image, so a rebuild cannot be run here.
Impact: The feature cannot be delivered to production from source edits alone.
Recommendation: Decide whether the release process rebuilds the bundles (expected) or whether bundles must be updated in the same change; record this in the implementation plan.

### Gap-3
Description: Whether the translated resource files fall back to English for the new keys was not verified (mxResources loader not read).
Impact: A missing translation could show a raw key in other languages.
Recommendation: Check the resources loader before adding keys; the feature asks for English-only strings.

### Gap-4
Description: The Drive revision list is not sorted in code; the order is assumed to be oldest first from the Drive API.
Impact: The dialog's "newest first" order for local files relies on the same assumption, so the snapshot list must be built in oldest-first order explicitly.
Recommendation: Build the local list oldest first in code; do not rely on any sort.

### Gap-5
Description: No browser or test harness exists in the image (no Chromium); the feature verification needs one.
Impact: The UI, autosave and restore checks cannot be run in this environment.
Recommendation: Run the verification in an environment that has Chromium; record evidence per the feature document.

### Gap-6
Description: The exact compression entry point behind `Graph.compress` and the decompress/parse helpers were not read in full.
Impact: Snapshot size measurement (2 MB cap) depends on the exact encoding used.
Recommendation: Read `grapheditor/Graph.js` lines 3838-3870 during implementation and reuse that encoding.

## Risks
### Technical Risks
- Restore writes: `file.save(true)` writes the file; a restore through the default path breaks FR-7. Mitigation: pass the restore callback for local files.
- Restore and autosave: `replaceFileData` triggers the change listener, which schedules an autosave for autosave files; the status can stay on "Saving..." if the timer is cancelled without setting the unsaved status.
- Conflict retry: `StorageFile.saveFile` calls `updateFileData()` again on retry; a snapshot hook there adds a second snapshot (FR-11).
- Desktop: `updateFileData()` and `fileSaved()` are called by the desktop overrides; a shared hook there changes the desktop app.
- Recovery: enabling support for local files makes `getRecoveryVersion` probe snapshots on every failed load; it must stay best effort.
- Opened-flag: no flag for "opened from storage" exists; a wrong default could snapshot new diagrams (FR-12).

### Performance Risks
- Status-bar redraw is frequent; decompressing every snapshot per redraw would be slow. Compute the count on load and save and keep it (the feature NFR).
- Compressing the previous file on every save adds time for large files (300 shapes, 2 MB cap test).
- Browser-storage size grows by up to 2 MB per diagram; quota errors are possible (FR-15).

### Security Risks
- Snapshots contain deleted content; shared `.drawio` files disclose it unless removed (the remove confirmation addresses it).
- Exports and Publish: `getXmlFileData` shallow-clones `fileNode`, so stored `revision` children are not copied into exports today; this must be verified by the export checks, not assumed. Publish and "open in new window" use `file.getData()` (App.js 6744, 6845) in `fileCreated`; the new file's data is built from the editor, so it is not the stored content, but this must be checked.

### Operational Risks
- No automated tests; verification depends on an external browser harness.
- Built bundles must be regenerated for production (Gap-2).
- Older app versions save and may drop history (accepted in the feature).

### Mitigation Strategy
Gate all new behaviour to web device and browser-storage files (not desktop, not cloud). Capture the snapshot once per top-level save. Pass a restore callback that replaces the content, cancels the pending autosave and sets the unsaved status, with no call to `save`. Verify with the harness in the feature document (write counts, byte comparison, export search). Keep the diff limited to the files listed above and run a diff check against the base branch.

## Recommended Implementation Strategy
### Phase 1
Core data and rules, no UI: add the two named constants; build the snapshot list from the stored content (decompress, parse, skip unreadable entries, oldest first); add the snapshot capture on the top-level save of `LocalFile` and `StorageFile` (before the previous content is replaced, once per user save); add the first-save rule using an opened flag set in the load paths; handle the 2 MB cap and the storage-refused fallback. Verify with the harness that the saved file gets the `revision` elements and the `diagram` elements stay the same.

### Phase 2
UI: override `isRevisionHistorySupported` and `getRevisions` for local files (current content last); extend `isRevisionHistoryEnabled`; add the title count in `RevisionDialog`; add the status-bar link text with the non-breaking-space sequence in `addAllSavedStatus`; add the "Remove Revision History..." action and the confirmation to each File menu branch; implement the restore callback that writes nothing and cancels autosave; add strings to `resources/dia.txt`.

### Phase 3
Verification and build: run the feature harness (save counts, restore write count with an autosave pending, status and title counts, export and Publish search, remove-history save, storage refused write); diff check against the base branch (no cloud or desktop file, no whitespace-only lines, dialog changed only in its title); decide and record the bundle rebuild (Gap-2).

## AI Development Context
### Primary Entry Points
- `src/main/webapp/js/diagramly/DrawioFile.js`: `save` (1838), `updateFileData` (~1970), `getRecoveryVersion` (2741), `addAllSavedStatus` (~3113), `autosave` (4193).
- `src/main/webapp/js/diagramly/LocalFile.js`: `saveFile` (157).
- `src/main/webapp/js/diagramly/StorageFile.js`: `save` (161), `saveFile` (298), `writeFile`.
- `src/main/webapp/js/diagramly/Menus.js`: `revisionHistory...` (861), File menu builder (6809).

### Key Services
- `EditorUi.getRevisions`, `isRevisionHistorySupported`, `isRevisionHistoryEnabled` (EditorUi.js 41202-41229).
- `EditorUi.replaceFileData` (2608), `getXmlFileData` (~2915), `getFileData` (3406).
- `Graph.compress` / `Graph.decompress` (grapheditor/Graph.js 3838, 3856).

### Key Data Models
- `DrawioFile` instance state (`data`, `initialData`, modified and autosave fields).
- `mxfile` XML with `diagram` and `revision` children.
- Browser storage `files` / `filesInfo` records.
- Revision list item shape from `DriveFile.getRevisions` (`modifiedDate`, `getXml`, `getUrl`, `title`).

### Key UI Components
- `RevisionDialog` (Dialogs.js 8501).
- File menu variants (Menus.js 6831, 6966, 7092) and the `save` / `diagram` submenus.
- Status bar `addAllSavedStatus` output (`div` with `data-action="revisionHistory"`).

### Recommended Reuse
- Revision dialog, recovery probe, compression helpers, `replaceFileData`, `clearAutosave`, `ui.confirm`, `dia.txt` strings.

### Avoid Modifying
- `src/main/webapp/js/diagramly/ElectronApp.js` (desktop overrides of `LocalFile.saveFile`, `saveAs`, `getRecoveryVersion`, `App.saveFile`).
- `src/main/webapp/js/diagramly/DriveFile.js` and all cloud files and clients (`DriveClient.js`, `OneDriveFile.js`, `GitHubFile.js`, `GitLabFile.js`, `TrelloFile.js`, `DrawioFileSync.js`).
- `src/main/webapp/js/grapheditor/Graph.js` compression implementation (reuse only).
- `src/main/webapp/js/diagramly/Dialogs.js` list, preview and restore logic (title only).
- Translated `dia_*.txt` files.
- Built bundles, except through the release build (Gap-2).

### Implementation Notes
- Snapshot capture must happen once per top-level save; do not put it in `updateFileData()` unguarded, because the conflict retry and the desktop code call that path.
- The first-save rule needs an explicit opened flag; a brand-new diagram arrives through `fileCreated` or temp `LocalFile` objects.
- Restore: `EditorUi.getRevisions` success receives `(revs, restoreFn)`; the local implementation must pass `restoreFn` so that the dialog does not call `file.save(true)`. Cancel the autosave and set the unsaved status after `replaceFileData`.
- Status text: the current status is written as HTML with a single `div`; plain spaces collapse, so the separator needs non-breaking spaces. The visible link text does not exist today; only the tooltip (title) of the lastChange branch contains "Revision History".
- Existing recovery reads revisions oldest first and skips the head; keep the snapshot list in that order with the current content last.
- Exports: `getXmlFileData` shallow-clones `fileNode`; keep the stored `revision` children out of the editor's `fileNode` if they would be copied.

## Implementation Readiness Checklist
- [x] Relevant files identified
- [x] Reusable components identified
- [x] Dependencies mapped
- [x] Risks assessed
- [x] Technical approach proposed
- [x] Testing strategy documented
- [x] Execution environment checked
- [x] Open questions documented

## Open Questions
### Question 1
Should autosave writes create snapshots? Options: A) every write creates a snapshot (feature default); B) only an explicit Save creates a snapshot; C) a minimum time between snapshots. Default: A

### Question 2
Is the casing "Revision History (N)" final, or should the new strings read "Revision history (N)"? Options: A) keep "Revision History" with the casing of the existing menu key (`dia.txt` line 928); B) use "Revision history (N)" in the new strings only. Default: A

### Question 3
How should the feature know a diagram was opened from storage (for the first-save rule)? Options: A) an explicit opened flag set in each load path listed in the High-Level Flow; B) infer from the file having stored content at construction; C) treat every first save as a snapshot. Default: A

### Question 4
How should the desktop app be kept out? Options: A) gate the new behaviour in the shared `DrawioFile` / `EditorUi` code with the desktop flag (`EditorUi.isElectronApp`); B) put all new behaviour in the web-only `LocalFile` and `StorageFile` overrides and leave `updateFileData()` untouched. Default: B
