Status: analyzed
Story: self_contained_revision_history
Spec format: spec-kit
Spec repository: drawio
Spec directory: specs/001-self_contained_revision_history
Main specification file: specs/001-self_contained_revision_history/spec.md
Spec at: 0a88ef49338c56acb28f6580354941802658f95b
ID convention: none (drawio has no constitution, openspec/project.md or openspec/config.yaml)
Implementation status: ready (implementation/self_contained_revision_history/status.md, Step: Self-review, Pass: 2)
## Repositories
| Name | Role | Interfaces | State | Target branch | Story branch | Merge request | Changed files |
|---|---|---|---|---|---|---|---|
| drawio | front | web user interface | brownfield | dev | self_contained_revision_history | https://github.com/OlgaMatsyk/drawio/pull/3 (draft) | 24 (7 M, 17 A) |
## Implemented changes
- drawio: src/main/webapp/js/diagramly/DrawioFile.js (M): constants, snapshot read/build/trim/count helpers, status-bar count link
- drawio: src/main/webapp/js/diagramly/LocalFile.js (M): capture on save, snapshot list, restore without write, remove flag
- drawio: src/main/webapp/js/diagramly/StorageFile.js (M): capture on save, refused-write retry without history, snapshot list, restore
- drawio: src/main/webapp/js/diagramly/EditorUi.js (M): storedVersion flag on load, enablement for local and storage files, export copy
- drawio: src/main/webapp/js/diagramly/Dialogs.js (M): RevisionDialog title with the count
- drawio: src/main/webapp/js/diagramly/Menus.js (M): Remove Revision History item in the File menu variants
- drawio: src/main/webapp/resources/dia.txt (M): five new English strings
- drawio: tests/ (A): unit tests (node:test) and integration tests (Playwright), 17 files, not shipped
## Architecture
- File menu and status-bar link open RevisionDialog, which calls file.getRevisions with a restore callback (src/main/webapp/js/diagramly/Menus.js, Dialogs.js)
- LocalFile.saveFile and StorageFile.save take the stored bytes as the replaced version, then append a revision entry through DrawioFile helpers (LocalFile.js, StorageFile.js, DrawioFile.js)
- StorageFile.writeFile refuses a diagram with history: it is written again without revision children and the message is shown (StorageFile.js)
- Restore calls replaceFileData and marks the file modified; it never calls save, so the stored bytes do not change (LocalFile.js, StorageFile.js, Dialogs.js)
- EditorUi.fileLoaded sets storedVersion on device and storage loads; a new diagram does not have it, so its first save adds no entry (EditorUi.js, App.js)
- EditorUi.getXmlFileData shallow-copies the file node, so export, Copy and Publish carry no revision children (EditorUi.js)
- DrawioFile.addAllSavedStatus shows "Revision History (N)" next to "All changes saved" from the cached revisionCount (DrawioFile.js)
- No request carries snapshot data; all data stays in the client (spec.md FR-027, FR-030)
## Knowledge extraction
- Restore must not write: the shared dialog calls save unless the provider gives a restore callback, and replacing content can schedule an autosave (discovery Executive Summary)
- The replaced version is read from the bytes last written, not from the editor model, which holds no snapshots after a save (implementation.md Differences)
- Production bundles app.min.js and integrate.min.js are build outputs and are not rebuilt by this story (discovery Gap, plan.md Tests)
- The BA task names drawio-clean/src/main/webapp; this repository has src/main/webapp (discovery Gap-1)
- Desktop behaviour is kept by placement in the web-only classes; ElectronApp.js overrides the save path (plan.md Design 2)
## Existing test assets
| Repository | Kind | Tool | Folder | Files | Branch |
|---|---|---|---|---|---|
| drawio | Unit | node:test (Node built-in) | tests/unit | 2 | story |
| drawio | E2E | Playwright Test (browser) | tests/integration | 10 | story |
| drawio | UI | none | - | 0 | - |
## Testing standards
- drawio: ensure that the tests are passing and up to date (docs/code-review.md, section 7)
- drawio: check whether the code needs appropriate unit or integration tests (docs/code-review.md, section 7)
## Acceptance criteria
| ID | Spec ID | Story or requirement | Priority | Criterion | Requirements | Link source | Testable |
|---|---|---|---|---|---|---|---|
| AC-001 | AC-1 | Self-Contained Revision History | - | device file saved twice: two revision children, the first holds the opened version, diagram elements unchanged | FR-001, FR-003, FR-004, FR-006, FR-008 | no scenario | yes |
| AC-002 | AC-2 | Self-Contained Revision History | - | browser-storage entry saved twice: two snapshots of the previous versions | FR-001, FR-004, FR-010, FR-013 | no scenario | yes |
| AC-003 | AC-3 | Self-Contained Revision History | - | File > Revision history or status-bar link: "Current" first, then the versions newest first | FR-013, FR-014, FR-021 | no scenario | yes |
| AC-004 | AC-4 | Self-Contained Revision History | - | selecting a version in the open dialog previews it | FR-015 | no scenario | yes |
| AC-005 | AC-5 | Self-Contained Revision History | - | restore with a pending autosave: version shown as unsaved change, unsaved-changes message, no write until Save | FR-016, FR-024 | no scenario | yes |
| AC-006 | AC-6 | Self-Contained Revision History | - | 12 saves of an empty history: 10 snapshots after save 10, still 10 after 11 and 12, the two oldest gone; dialog lists 10 plus "Current" | FR-002, FR-021, FR-022 | no scenario | yes |
| AC-007 | AC-7 | Self-Contained Revision History | - | File > Remove Revision History, confirm, save: no revision element, diagram unchanged, menu item gone, counts 0 | FR-018, FR-019, FR-020, FR-022 | no scenario | yes |
| AC-008 | AC-8 | Self-Contained Revision History | - | diff against main: no cloud, sync or desktop file; dialog differs only in its title; no whitespace-only line; Drive file gets no count and no link | FR-026, FR-029 | no scenario | yes |
| AC-009 | AC-9 | Self-Contained Revision History | - | file without snapshots: opens unchanged, link "Revision History (0)", dialog "Revision History (0 saved)" with an empty list | FR-012, FR-021, FR-022 | no scenario | yes |
| AC-010 | AC-10 | Self-Contained Revision History | - | link and title read N after 1, 2 and 10 saves, after Restore, after the next save, after a saved removal (N = 1, 2, 10, 0); link hidden after Restore | FR-021, FR-022, FR-023 | no scenario | yes |
| AC-011 | AC-11 | Self-Contained Revision History | - | "All changes saved", U+00A0, "·", U+00A0, "Revision History (N)" with a gap each side; link hidden in Saving..., unsaved-changes and its error states | FR-023, FR-024 | no scenario | yes |
| AC-012 | AC-12 | Self-Contained Revision History | - | new diagram never opened from storage: first save has no snapshot, second has one | FR-006, FR-008 | no scenario | yes |
| AC-013 | AC-13 | Self-Contained Revision History | - | over 2,097,152 characters: oldest dropped, cap kept; replaced version alone over the limit: history unchanged, no entry, "could not be saved" message | FR-002, FR-005, FR-009 | no scenario | yes |
| AC-014 | AC-14 | Self-Contained Revision History | - | browser-storage write refused: stored without revision elements, message shown, count 0 | FR-010 | no scenario | yes |
| AC-015 | AC-15 | Self-Contained Revision History | - | PNG, SVG, HTML with XML, XML, Copy and Publish: no output or request contains "<revision", the .drawio file does | FR-027 | no scenario | yes |
| AC-016 | AC-16 | Self-Contained Revision History | - | file with one unreadable snapshot of three: current pages shown, "Current" and two snapshots listed, title and link read 2 | FR-011, FR-021 | no scenario | yes |
| AC-017 | AC-17 | Self-Contained Revision History | - | restore then save: one more snapshot holding the file as stored before the Restore | FR-006, FR-017 | no scenario | yes |
## Requirements
| ID | Spec ID | Kind | Text | Source | ACs | Testable |
|---|---|---|---|---|---|---|
| FR-001 | FR-001 | functional | every save of a device or storage file keeps a snapshot of the replaced version, from the stored content, without reading the file again | spec.md | AC-1, AC-2 | yes |
| FR-002 | FR-002 | functional | at most 10 snapshots; the oldest is removed when a save would exceed it; limit defined once | spec.md | AC-6, AC-13 | yes |
| FR-003 | FR-003 | functional | each snapshot carries the replaced time in ISO-8601 form | spec.md | AC-1 | yes |
| FR-004 | FR-004 | functional | snapshot is a revision child of mxfile after the pages, the whole previous file compressed, oldest first; pages unchanged | spec.md | AC-1, AC-2 | yes |
| FR-005 | FR-005 | functional | no more than 2,097,152 characters of compressed history; oldest dropped until it fits | spec.md | AC-13 | yes |
| FR-006 | FR-006 | functional | every save creates a snapshot, also with no change and after a restore | spec.md | AC-1, AC-12, AC-17 | yes |
| FR-007 | FR-007 | functional | one user save creates at most one snapshot; a retry after a conflict adds none | spec.md | - | yes |
| FR-008 | FR-008 | functional | a new diagram never opened from device or storage has no snapshot on its first save; an opened one has one | spec.md | AC-1, AC-12 | yes |
| FR-009 | FR-009 | functional | replaced version alone over the limit: no snapshot, existing kept, save succeeds, message | spec.md | AC-13 | yes |
| FR-010 | FR-010 | functional | a save never fails because of history; refused storage write stores the diagram without history and shows the message | spec.md | AC-2, AC-14 | yes |
| FR-011 | FR-011 | functional | unreadable snapshot is not listed and not counted; the others are listed; the diagram opens | spec.md | AC-16 | yes |
| FR-012 | FR-012 | functional | opening a file without snapshots changes nothing in its content | spec.md | AC-9 | yes |
| FR-013 | FR-013 | functional | File > Revision History and the status-bar link are available and enabled for device and storage files | spec.md | AC-2, AC-3 | yes |
| FR-014 | FR-014 | functional | dialog lists "Current" first, then snapshots newest first; no readable snapshot gives an empty list without "Current" | spec.md | AC-3 | yes |
| FR-015 | FR-015 | functional | any kept version can be previewed; a snapshot covers all pages | spec.md | AC-4 | yes |
| FR-016 | FR-016 | functional | restore loads the version without writing the file; pending autosave cancelled; file marked modified; unsaved status shown | spec.md | AC-5 | yes |
| FR-017 | FR-017 | functional | restore then save creates one snapshot with the content stored before the restore | spec.md | AC-17 | yes |
| FR-018 | FR-018 | functional | File menu item "Remove Revision History..." after Revision History in every variant; shown only with at least one snapshot | spec.md | AC-7 | yes |
| FR-019 | FR-019 | functional | choosing it asks for confirmation with the FR-025 text; confirming writes nothing and marks the file modified | spec.md | AC-7 | yes |
| FR-020 | FR-020 | functional | the next save writes the diagram without history and adds no snapshot; the menu item is then gone | spec.md | AC-7 | yes |
| FR-021 | FR-021 | functional | dialog title "Revision History (N saved)", N = readable snapshots; equals the snapshot rows | spec.md | AC-3, AC-6, AC-9, AC-10, AC-16 | yes |
| FR-022 | FR-022 | functional | status-bar link "Revision History (N)" with the stored count | spec.md | AC-6, AC-7, AC-9, AC-10 | yes |
| FR-023 | FR-023 | functional | link shown only next to "All changes saved"; hidden in the other three states and after a restore | spec.md | AC-10, AC-11 | yes |
| FR-024 | FR-024 | functional | between "All changes saved" and the link: U+00A0, middle dot, U+00A0; visible gap each side | spec.md | AC-5, AC-11 | yes |
| FR-025 | FR-025 | functional | new user-visible text is English and comes from the strings resource: "Remove Revision History", the confirmation, "Revision History (N)", "Revision History (N saved)", the could-not-be-saved message | spec.md | - | yes |
| FR-026 | FR-026 | functional | Google Drive and other cloud files and the desktop app behave as before; Drive keeps its title and status text | spec.md | AC-8 | yes |
| FR-027 | FR-027 | functional | exports, Copy and Publish carry no snapshots; no request carries snapshot data | spec.md | AC-15 | yes |
| FR-028 | FR-028 | functional | existing best-effort recovery of a failed load may use snapshots; it never blocks loading | spec.md | - | yes |
| FR-029 | FR-029 | functional | no unrelated and no whitespace-only line; limited to the web app and the code this feature needs; no new dialog | spec.md | AC-8 | yes |
| FR-030 | FR-030 | functional | all diagram data, current and historical, stays client-side | spec.md | - | yes |
| NFR-001 | NFR-001 | non-functional | saving with history is not noticeably slower; the list opens without a noticeable wait | spec.md | - | yes |
| NFR-002 | NFR-002 | non-functional | the count is computed on load and save and kept, not recomputed on each status redraw | spec.md | - | yes |
| NFR-003 | NFR-003 | non-functional | a restored snapshot yields exactly the content that was stored | spec.md | - | yes |
| SC-001 | SC-001 | success criterion | a user can recover a previous version of a local diagram without manual copies | spec.md | - | no |
| SC-002 | SC-002 | success criterion | File > Revision History is available for 100% of device and browser-storage files | spec.md | - | no |
| SC-003 | SC-003 | success criterion | no restore silently overwrites a file | spec.md | - | no |
| SC-004 | SC-004 | success criterion | no shared file carries history the author did not mean to share | spec.md | - | no |
| EC-1 | - | edge case | file changed outside the app since it was loaded: snapshot holds the app's copy (accepted limit) | spec.md | - | no |
| EC-2 | - | edge case | file written by an older app version may lose its history (accepted) | spec.md | - | no |
| EC-3 | - | edge case | file of several pages: one snapshot covers all pages | spec.md | - | yes |
| EC-4 | - | edge case | ten snapshots and another save: the oldest is removed and the new one kept | spec.md | AC-6 | yes |
| TR-001 | - | technical | revision element: child of mxfile after the diagram pages, attribute modified in ISO-8601, text the compressed previous file | specs/001-self_contained_revision_history/contracts/snapshot-format.md | AC-1 | yes |
| TR-002 | - | technical | limits: 10 snapshots and 2,097,152 characters, each defined once | specs/001-self_contained_revision_history/data-model.md | AC-6, AC-13 | yes |
## Decisions
- Assumed: where is the web app source? → src/main/webapp, the repository layout; the spec names no path (A: follow the repository layout, default) (specs/001-self_contained_revision_history/status.md Q1)
- Assumed: do autosave writes create snapshots? → yes, every write, including autosave (FR-006) (status.md Q2; feature file Question 1)
- Assumed: casing of the link and title → "Revision History", as the existing menu item (FR-025) (status.md Q3; feature file Question 2)
- Assumed: how a diagram is known to be opened from device or storage (FR-008) → each open path that loads one sets storedVersion; a new diagram has none. The flag is storedVersion, not opened, because opened is set for every file (status.md Q4; implementation.md Defaults taken)
- Assumed: the desktop app is kept out of the new behaviour → the new behaviour lives in the web-only classes; the shared update path is unchanged (status.md Q5)
- Assumed: unit tests run with node:test and a vm loader; the repository has no runner → node:test, no install (status.md Q6)
- Assumed: integration tests run with Playwright Test and headless Chromium → chosen as the default (status.md Q7)
- Assumed: production bundles js/app.min.js and js/integrate.min.js are not rebuilt by this change → regenerated by the release build; checks run on the ?dev=1 sources (status.md Q8)
- Assumed: snapshot helpers are prototype methods on DrawioFile, shared by LocalFile and StorageFile → one implementation in the existing file (status.md Q9)
- Assumed: exports are kept free of history by removing revision children from the file-node copy → the copy is shallow, so no code change is needed; checked by an integration test (status.md Q10; implementation.md S10)
- Assumed: the tests/ folder may be added outside the web app → it is not shipped and the checks need it (status.md Q11)
- Assumed: a first save of a file opened from storage or device creates a snapshot, and an existing file without snapshots keeps its bytes until its first save → FR-008 and FR-012 as written (spec.md)
## Spec checks
- T1: device file saved twice, revision children and diagram equality (AC-001)
- T2: browser-storage entry saved twice, two snapshots (AC-002)
- T3: Revision History dialog lists Current first, newest first, screenshot (AC-003)
- T4: selecting a row previews that version, screenshot (AC-004)
- T5: restore with pending autosave writes nothing, status shows unsaved changes (AC-005)
- T6: 12 saves, snapshot count 1 to 10, then 10 (AC-006)
- T7: remove history, save, no revision element, counts 0 (AC-007)
- T8: diff against dev: no cloud, sync or desktop file, no whitespace-only line (AC-008)
- T9: file without snapshots opens unchanged, link reads 0 (AC-009)
- T10: counts after 1, 2, 10 saves, restore, save, removal (AC-010)
- T11: status text code points and gaps in four states (AC-011)
- T12: new diagram first save has no snapshot, second has one (AC-012)
- T13: 2 MB cap and oversize file with message (AC-013)
- T14: browser-storage write refused, stored without history (AC-014)
- T15: exports, Copy and Publish request bodies have no revision (AC-015)
- T16: unreadable snapshot skipped, title and link read 2 (AC-016)
- T17: restore then save, new snapshot equals stored content before restore (AC-017)
- T18: every open path sets storedVersion; brand-new diagram adds none on first save (AC-012)
## Out of scope
- The desktop app
- Google Drive, OneDrive, GitHub and other cloud integrations
- A new or redesigned Revision History dialog, and changing its order
- A warning or prompt when a file is exported or shared
- The remove action inside the Revision History dialog
- Skipping a snapshot when the content did not change
- Keeping history when an older app version saves the file
- Comparing two versions side by side; naming, pinning or annotating versions
- History kept outside the diagram's own content
- Translations other than English
## Elements
| ID | Repository | Name | Kind | Change | Source |
|---|---|---|---|---|---|
| E-001 | drawio | DrawioFile.js: limit constants, snapshot read/build/trim/count helpers, status-bar count link | file, prototype methods | changed | src/main/webapp/js/diagramly/DrawioFile.js |
| E-002 | drawio | LocalFile.js: saveFile capture and append, getRevisions, restoreFn, isRevisionHistorySupported, remove flag | file, methods | changed | src/main/webapp/js/diagramly/LocalFile.js |
| E-003 | drawio | StorageFile.js: save capture, writeFile refused-write retry, getRevisions, restoreFn, remove flag | file, methods | changed | src/main/webapp/js/diagramly/StorageFile.js |
| E-004 | drawio | EditorUi.js: fileLoaded storedVersion flag, isRevisionHistoryEnabled, getXmlFileData copy | file, methods | changed | src/main/webapp/js/diagramly/EditorUi.js |
| E-005 | drawio | Dialogs.js: RevisionDialog title and restore callback | file, dialog | changed | src/main/webapp/js/diagramly/Dialogs.js |
| E-006 | drawio | Menus.js: Remove Revision History action in File menu variants | file, menu action | changed | src/main/webapp/js/diagramly/Menus.js |
| E-007 | drawio | dia.txt: five new strings | resource | changed | src/main/webapp/resources/dia.txt |
| E-008 | drawio | App.js load paths (file system open, storage hash load) | file, functions | not changed (reach E-004) | src/main/webapp/js/diagramly/App.js |
| E-009 | drawio | DriveFile.js and ElectronApp.js: cloud and desktop boundary | file | not changed | src/main/webapp/js/diagramly/DriveFile.js |
| E-010 | drawio | callers of getXmlFileData: App.js, Dialogs.js, Pages.js, export.js | functions | impacted | src/main/webapp/js/diagramly/App.js |
| E-011 | drawio | callers of addAllSavedStatus: App.js, DrawioFileSync.js | functions | impacted | src/main/webapp/js/diagramly/DrawioFileSync.js |
| E-012 | drawio | callers of getRevisions and replaceFileData: DriveFile.js, DrawioFileSync.js, plugins/nextcloud.js | functions | impacted | src/main/webapp/js/diagramly/DriveFile.js |
| E-013 | drawio | callers of isRevisionHistoryEnabled: App.js, plugins/nextcloud.js | functions | impacted | src/main/webapp/js/diagramly/App.js |
## Automation repositories
| Scope | Automation | Tool | Repository | Tooling | Tool source |
|---|---|---|---|---|---|
| E2E | browser journeys: save, reopen, restore, export | Playwright Test (browser) | drawio | established (added by the story) | tests/playwright.config.js, tests/integration/*.spec.js |
| UI | one dialog or status text in a browser | Playwright Test (browser) | drawio | established (added by the story) | tests/integration/revision-list.spec.js (no DOM-rendering tool exists in the repository) |
| API | none | - | drawio | none: not supported | drawio has the web user interface only (role front) |
## Item scope
| Item | Elements | Level | Repository | Runnable now | Existing test | Reason |
|---|---|---|---|---|---|---|
| AC-001 | E-001, E-002 | E2E | drawio | yes | drawio:tests/integration/device-save.spec.js::saving a device file keeps the replaced version as a snapshot | - |
| AC-002 | E-001, E-003 | E2E | drawio | yes | drawio:tests/integration/storage-save.spec.js::saving a browser-storage file keeps the replaced version in the stored entry | - |
| AC-003 | E-002, E-003, E-005 | E2E | drawio | yes | drawio:tests/integration/revision-list.spec.js::a device file lists its snapshot and then the current content | - |
| AC-004 | E-005 | UI | drawio | yes | - | no test selects and previews a row |
| AC-005 | E-002, E-003, E-005 | E2E | drawio | yes | drawio:tests/integration/restore.spec.js::a restore of a device file loads the snapshot without writing the file | - |
| AC-006 | E-001, E-002, E-003, E-005 | E2E | drawio | yes | - | the 12-save sequence is not tested end to end |
| AC-007 | E-006, E-002, E-003 | E2E | drawio | yes | drawio:tests/integration/remove-history.spec.js::removing the revision history of a device file takes effect on the next save | - |
| AC-008 | E-009, E-005 | Manual | drawio | yes | - | a diff check on the change set, not an application behaviour; checked by review of the diff |
| AC-009 | E-002, E-003, E-004 | E2E | drawio | yes | - | - |
| AC-010 | E-005, E-004, E-001 | E2E | drawio | yes | drawio:tests/integration/revision-count.spec.js::a device file shows its snapshot count in the status bar and the dialog title | - |
| AC-011 | E-007, E-004, E-001 | E2E | drawio | yes | - | - |
| AC-012 | E-004, E-002, E-003 | E2E | drawio | yes | drawio:tests/integration/load-stored.spec.js::a new file that was never loaded keeps no snapshot on its first save | - |
| AC-013 | E-001, E-002, E-003, E-007 | E2E | drawio | yes | drawio:tests/integration/save-failures.spec.js::a replaced version over the size limit is not kept and the save still succeeds | - |
| AC-014 | E-003, E-007 | E2E | drawio | yes | drawio:tests/integration/save-failures.spec.js::a browser-storage file that refuses the history is stored again without it | - |
| AC-015 | E-004 | E2E | drawio | yes | drawio:tests/integration/export-no-history.spec.js::an export of a file with history carries no revision and the stored file keeps it | - |
| AC-016 | E-001, E-002, E-003 | E2E | drawio | yes | - | - |
| AC-017 | E-002, E-003, E-005 | E2E | drawio | yes | drawio:tests/integration/restore.spec.js::a restore of a device file loads the snapshot without writing the file | - |
| FR-001 | E-002, E-003 | E2E | drawio | yes | drawio:tests/integration/device-save.spec.js::saving a device file keeps the replaced version as a snapshot | - |
| FR-002 | E-001 | Covered elsewhere | drawio | yes | drawio:tests/unit/revisions.test.js::trimming keeps at most the newest ten snapshots | at most 10 snapshots: tests/unit/revisions.test.js:72; oldest removed: tests/unit/revisions.test.js:73 |
| FR-003 | E-001 | Covered elsewhere | drawio | yes | drawio:tests/unit/revisions.test.js::a snapshot holds the whole previous file without its own snapshots | ISO-8601 replaced time: tests/unit/revisions.test.js:42 |
| FR-004 | E-001, E-002, E-003 | E2E | drawio | yes | drawio:tests/integration/device-save.spec.js::saving a device file keeps the replaced version as a snapshot | - |
| FR-005 | E-001 | Covered elsewhere | drawio | yes | drawio:tests/unit/revisions.test.js::trimming drops the oldest snapshots until the size limit holds | oldest dropped until the history fits 2 MB: tests/unit/revisions.test.js:86 |
| FR-006 | E-002, E-003 | E2E | drawio | yes | drawio:tests/integration/device-save.spec.js::saving a device file keeps the replaced version as a snapshot | - |
| FR-007 | E-002, E-003 | E2E | drawio | yes | - | the retry after a conflict has no test (implementation.md Differences) |
| FR-008 | E-004 | E2E | drawio | yes | drawio:tests/integration/load-stored.spec.js::a device file opened in the editor keeps its replaced version on the first save | - |
| FR-009 | E-001, E-002, E-003 | E2E | drawio | yes | drawio:tests/integration/save-failures.spec.js::a replaced version over the size limit is not kept and the save still succeeds | - |
| FR-010 | E-003 | E2E | drawio | yes | drawio:tests/integration/save-failures.spec.js::a browser-storage file that refuses the history is stored again without it | - |
| FR-011 | E-001 | E2E | drawio | yes | - | - |
| FR-012 | E-001 | E2E | drawio | yes | - | - |
| FR-013 | E-004, E-006 | E2E | drawio | yes | drawio:tests/integration/revision-list.spec.js::a device file lists its snapshot and then the current content | - |
| FR-014 | E-002, E-003 | E2E | drawio | yes | drawio:tests/integration/revision-list.spec.js::a device file lists its snapshot and then the current content | - |
| FR-015 | E-005 | UI | drawio | yes | - | no test selects and previews a row |
| FR-016 | E-002, E-003, E-005 | E2E | drawio | yes | drawio:tests/integration/restore.spec.js::a restore of a device file loads the snapshot without writing the file | - |
| FR-017 | E-002, E-003 | E2E | drawio | yes | drawio:tests/integration/restore.spec.js::a restore of a device file loads the snapshot without writing the file | - |
| FR-018 | E-006 | E2E | drawio | yes | drawio:tests/integration/remove-history.spec.js::removing the revision history of a device file takes effect on the next save | - |
| FR-019 | E-006 | E2E | drawio | yes | drawio:tests/integration/remove-history.spec.js::removing the revision history of a device file takes effect on the next save | - |
| FR-020 | E-002, E-003 | E2E | drawio | yes | drawio:tests/integration/remove-history.spec.js::removing the revision history of a device file takes effect on the next save | - |
| FR-021 | E-005, E-001 | E2E | drawio | yes | drawio:tests/integration/revision-count.spec.js::a device file shows its snapshot count in the status bar and the dialog title | - |
| FR-022 | E-001 | E2E | drawio | yes | drawio:tests/integration/revision-count.spec.js::a device file shows its snapshot count in the status bar and the dialog title | - |
| FR-023 | E-001 | E2E | drawio | yes | - | - |
| FR-024 | E-001 | E2E | drawio | yes | - | - |
| FR-025 | E-007 | E2E | drawio | yes | drawio:tests/integration/save-failures.spec.js::a replaced version over the size limit is not kept and the save still succeeds | - |
| FR-026 | E-009 | Manual | drawio | yes | - | a diff check (AC-008); no test runs against the cloud or desktop code |
| FR-027 | E-004 | E2E | drawio | yes | drawio:tests/integration/export-no-history.spec.js::an export of a file with history carries no revision and the stored file keeps it | - |
| FR-028 | E-002, E-003 | E2E | drawio | yes | - | - |
| FR-029 | E-001, E-002, E-003, E-004, E-005, E-006, E-007 | Manual | drawio | yes | - | a diff check (AC-008) |
| FR-030 | E-001, E-002, E-003 | E2E | drawio | yes | - | - |
| NFR-001 | E-001, E-002, E-003 | E2E | drawio | yes | - | no timing assertion exists (specification status N1) |
| NFR-002 | E-001 | E2E | drawio | yes | - | count shown after load and save (AC-010, drawio:tests/integration/revision-count.spec.js) but no test asserts it is not recomputed on each status redraw |
| NFR-003 | E-002, E-003 | E2E | drawio | yes | - | - |
| EC-3 | E-001, E-002 | E2E | drawio | yes | - | - |
| EC-4 | E-001 | Covered elsewhere | drawio | yes | drawio:tests/unit/revisions.test.js::trimming keeps at most the newest ten snapshots | oldest removed: tests/unit/revisions.test.js:73; newest kept: tests/unit/revisions.test.js:74 |
| TR-001 | E-001 | E2E | drawio | yes | drawio:tests/integration/device-save.spec.js::saving a device file keeps the replaced version as a snapshot | - |
| TR-002 | E-001 | Covered elsewhere | drawio | yes | drawio:tests/unit/revisions.test.js::limits are defined once | 10 snapshots: tests/unit/revisions.test.js:16; 2,097,152 characters: tests/unit/revisions.test.js:17 |
## Regression targets
| ID | Element | Behaviour to keep | Level | Existing test | Reason | Source |
|---|---|---|---|---|---|---|
| REG-001 | E-009, E-012 | Google Drive file keeps its revision dialog title and status text | E2E | - | no test at dev: dev has no test files (searched tests/ at origin/dev: none) | spec.md FR-026 |
| REG-002 | E-009 | desktop app save path is unchanged | Manual | - | no test at dev or story runs the desktop app; checked by review of the diff | spec.md FR-026, AC-008 |
## Risks
| ID | Risk | Elements | Items | Source |
|---|---|---|---|---|
| RISK-001 | a re-save after a failed or conflicting attempt captures the attempted, unsaved content as the replaced version | E-002, E-003 | FR-007 | implementation.md Differences ("not fixed in this pass; the retry path has no test yet") |
| RISK-002 | a Restore on a file loaded without content raised a TypeError (ui.currentPage null) in a probe; the real Restore button path passes | E-005 | FR-016 | implementation.md Investigation |
| RISK-003 | the shared DrawioFile.js and EditorUi.js edits reach the desktop app, which has no test | E-001, E-004, E-009 | FR-026, AC-008 | specification status Q5; plan.md Design 2 |
| RISK-004 | FR-029 limits the change to the web app, while S12 adds tests/ at the repository root outside src/ (decided by Q11) | E-001, E-007 | FR-029, AC-008 | spec.md FR-029; plan.md S12 |
| RISK-005 | the BA task names drawio-clean/src/main/webapp, the repository has src/main/webapp (Q1) | E-002, E-003 | AC-008 | feature file Constraints; discovery Gap-1 |
## Environment needs
- Node.js 20 for the unit tests (node --test in tests/)
- Chromium for Playwright, installed with npx --prefix tests playwright install chromium
- The web app served from src/main/webapp with ?dev=1 by tests/integration/serve.js (no build)
- Browser storage (IndexedDB with localStorage fallback) and a File System Access stub in the page
- No Java, Ant or Closure Compiler needed (production bundles are not rebuilt)
## Process notes
- drawio's origin/dev has no test runner; tests/ is added by the story (plan.md Tests, status.md Q6 to Q7) (specs/001-self_contained_revision_history/plan.md)
- plan.md header says "5 defaults (Q1 to Q5)"; status.md lists Q1 to Q11 (specs/001-self_contained_revision_history/status.md N2)
- plan.md says unit tests need no install; implementation.md adds @xmldom/xmldom as a tests/ devDependency (implementation/self_contained_revision_history/implementation.md Differences)
- quickstart.md lists T1 to T18; plan.md lists T1 to T17 (specs/001-self_contained_revision_history/quickstart.md)
- quickstart T18 was not run by the self-check (implementation review note) (implementation/self_contained_revision_history/implementation-review.md)
- merge request #3 is a draft; no test-plan folder existed on the story branch before this analysis (https://github.com/OlgaMatsyk/drawio/pull/3)
## Counts
Acceptance criteria: 17. Requirements: 43. Items by Level: E2E 44, UI 2, API 0, Unit level 0, Manual 3, Covered elsewhere 5, Blocked 0. Items with an existing test: 34.
