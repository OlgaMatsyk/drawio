# Traceability matrix

Story: self_contained_revision_history (issue: https://github.com/OlgaMatsyk/drawio/issues/2, merge request: https://github.com/OlgaMatsyk/drawio/pull/3, specification: specs/001-self_contained_revision_history/spec.md)
Spec at: 0a88ef49338c56acb28f6580354941802658f95b
Test cases pass: 7

## Matrix

| AC id | Requirement id | Test case id | Automation | Tool | Repository | Automated test |
|---|---|---|---|---|---|---|
| AC-001 | FR-001 | [TC-001](test-cases/TC-001.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/device-save.spec.js::a device file saved twice keeps the replaced versions as two revision elements after the pages |
| AC-001 | FR-003 | [TC-001](test-cases/TC-001.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/device-save.spec.js::a device file saved twice keeps the replaced versions as two revision elements after the pages |
| AC-001 | FR-004 | [TC-001](test-cases/TC-001.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/device-save.spec.js::a device file saved twice keeps the replaced versions as two revision elements after the pages |
| AC-001 | FR-006 | [TC-001](test-cases/TC-001.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/device-save.spec.js::a device file saved twice keeps the replaced versions as two revision elements after the pages |
| - | TR-001 | [TC-001](test-cases/TC-001.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/device-save.spec.js::a device file saved twice keeps the replaced versions as two revision elements after the pages |
| AC-002 | - | [TC-002](test-cases/TC-002.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/storage-save.spec.js::a browser-storage file saved twice keeps two snapshots of the replaced versions in its stored entry |
| AC-003 | FR-013 | [TC-003](test-cases/TC-003.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/revision-list.spec.js::a device file saved twice lists the current content first and then the snapshots newest first |
| AC-003 | FR-014 | [TC-003](test-cases/TC-003.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/revision-list.spec.js::a device file saved twice lists the current content first and then the snapshots newest first |
| AC-004 | FR-015 | [TC-004](test-cases/TC-004.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/revision-list.spec.js::selecting a version in the Revision History dialog previews it without changing the file |
| AC-005 | FR-016 | [TC-005](test-cases/TC-005.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/restore.spec.js::a restore of a device file with a pending autosave loads the version without writing the file |
| - | NFR-003 | [TC-005](test-cases/TC-005.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/restore.spec.js::a restore of a device file with a pending autosave loads the version without writing the file |
| - | RISK-002 | [TC-005](test-cases/TC-005.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/restore.spec.js::a restore of a device file with a pending autosave loads the version without writing the file |
| AC-006 | FR-002 | [TC-006](test-cases/TC-006.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/device-save.spec.js::twelve saves keep ten snapshots and drop the two oldest |
| AC-007 | FR-018 | [TC-007](test-cases/TC-007.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/remove-history.spec.js::removing the revision history from the File menu asks first and the next save writes no history |
| AC-007 | FR-019 | [TC-007](test-cases/TC-007.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/remove-history.spec.js::removing the revision history from the File menu asks first and the next save writes no history |
| AC-007 | FR-020 | [TC-007](test-cases/TC-007.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/remove-history.spec.js::removing the revision history from the File menu asks first and the next save writes no history |
| AC-009 | FR-012 | [TC-009](test-cases/TC-009.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/revision-list.spec.js::a file without snapshots opens unchanged and its dialog lists no rows |
| AC-010 | FR-021 | [TC-010](test-cases/TC-010.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/revision-count.spec.js::the status bar link and the dialog title show the number of kept snapshots after each change |
| AC-010 | FR-022 | [TC-010](test-cases/TC-010.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/revision-count.spec.js::the status bar link and the dialog title show the number of kept snapshots after each change |
| AC-011 | FR-023 | [TC-011](test-cases/TC-011.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/revision-count.spec.js::the status text separates the all-saved message from the history link with a gap, and the link is hidden in other states |
| AC-011 | FR-024 | [TC-011](test-cases/TC-011.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/revision-count.spec.js::the status text separates the all-saved message from the history link with a gap, and the link is hidden in other states |
| AC-012 | FR-008 | [TC-012](test-cases/TC-012.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/device-save.spec.js::the first save of a new diagram keeps no snapshot and the second save keeps one |
| AC-013 | FR-002 | [TC-013](test-cases/TC-013.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/save-failures.spec.js::a replaced version over the size limit is not kept and the save still succeeds |
| AC-013 | FR-005 | [TC-013](test-cases/TC-013.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/save-failures.spec.js::a replaced version over the size limit is not kept and the save still succeeds |
| AC-013 | FR-009 | [TC-013](test-cases/TC-013.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/save-failures.spec.js::a replaced version over the size limit is not kept and the save still succeeds |
| - | FR-025 | [TC-013](test-cases/TC-013.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/save-failures.spec.js::a replaced version over the size limit is not kept and the save still succeeds |
| AC-014 | FR-010 | [TC-014](test-cases/TC-014.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/save-failures.spec.js::a browser-storage file that refuses the history is stored again without it |
| AC-015 | FR-027 | [TC-015](test-cases/TC-015.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/export-no-history.spec.js::a file with two revisions exports without revision elements while its stored data keeps them |
| - | FR-030 | [TC-015](test-cases/TC-015.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/export-no-history.spec.js::a file with two revisions exports without revision elements while its stored data keeps them |
| AC-016 | FR-011 | [TC-016](test-cases/TC-016.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/load-stored.spec.js::a file with one unreadable snapshot of three opens with its diagram and lists the two readable snapshots |
| AC-017 | FR-017 | [TC-017](test-cases/TC-017.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/restore.spec.js::a restore followed by a save keeps the file as stored before the restore in one new snapshot |
| - | FR-007 | [TC-018](test-cases/TC-018.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/save-failures.spec.js::a save retried after a conflict adds no second snapshot |
| - | RISK-001 | [TC-018](test-cases/TC-018.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/save-failures.spec.js::a save retried after a conflict adds no second snapshot |
| - | REG-001 | [TC-019](test-cases/TC-019.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/revision-count.spec.js::a Google Drive file keeps its Revision History title and its status text |
| - | FR-028 | [TC-020](test-cases/TC-020.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/load-stored.spec.js::a file that fails to load still opens when its snapshots are read |
| - | EC-3 | [TC-021](test-cases/TC-021.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/device-save.spec.js::a two-page file keeps one snapshot that covers both pages |
| - | NFR-001 | [TC-022](test-cases/TC-022.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/save-timing.spec.js::saving a typical diagram with history is not noticeably slower than without it |
| - | NFR-002 | [TC-023](test-cases/TC-023.md) | E2E/UI | Playwright Test (browser) | drawio | drawio:tests/integration/revision-count.spec.js::the status bar link keeps the snapshot count of the stored file while the diagram is edited but not saved |
| - | FR-002 | - | - | node:test (Node built-in) | drawio | drawio:tests/unit/revisions.test.js::trimming keeps at most the newest ten snapshots |
| - | FR-005 | - | - | node:test (Node built-in) | drawio | drawio:tests/unit/revisions.test.js::trimming drops the oldest snapshots until the size limit holds |
| - | EC-4 | - | - | node:test (Node built-in) | drawio | drawio:tests/unit/revisions.test.js::trimming keeps at most the newest ten snapshots |
| - | TR-002 | - | - | node:test (Node built-in) | drawio | drawio:tests/unit/revisions.test.js::limits are defined once |

## Not covered

- RISK-003 (the shared DrawioFile.js and EditorUi.js edits reach the desktop app, which has no test; checked by review of the diff, REG-002 Manual)
- RISK-004 (FR-029 limits the change to the web app while tests/ sits at the repository root; checked by review of the diff, AC-008 and FR-029 Manual)
- RISK-005 (the BA task names drawio-clean/src/main/webapp, the repository has src/main/webapp; decided in the specification as Q1, no test can show the path)
- SC-001 (untestable, see analysis.md)
- SC-002 (untestable, see analysis.md)
- SC-003 (untestable, see analysis.md)
- SC-004 (untestable, see analysis.md)
- EC-1 (untestable, see analysis.md)
- EC-2 (untestable, see analysis.md)

## Item IDs

Item IDs and TC IDs are fixed: later workflows keep them, never renumber them and never give one of them another meaning; a new item or case takes the next free number. Spec ID is the ID the specification or the project rules give the item ("-" when the ID is the test plan's own): a test title carries the Spec ID, never the item ID. This list is part of the test plan: Matrix Update leaves it as it is.

- AC-001: Spec ID AC-1; Acceptance criteria; device file saved twice: two revision children, the first holds the opened version, diagram elements unchanged
- AC-002: Spec ID AC-2; Acceptance criteria; browser-storage entry saved twice: two snapshots of the previous versions
- AC-003: Spec ID AC-3; Acceptance criteria; File > Revision history or status-bar link: "Current" first, then the versions newest first
- AC-004: Spec ID AC-4; Acceptance criteria; selecting a version in the open dialog previews it
- AC-005: Spec ID AC-5; Acceptance criteria; restore with a pending autosave: version shown as unsaved change, unsaved-changes message, no write until Save
- AC-006: Spec ID AC-6; Acceptance criteria; 12 saves of an empty history: 10 snapshots after save 10, still 10 after 11 and 12, the two oldest gone; dialog lists 10 plus "Current"
- AC-007: Spec ID AC-7; Acceptance criteria; File > Remove Revision History, confirm, save: no revision element, diagram unchanged, menu item gone, counts 0
- AC-008: Spec ID AC-8; Acceptance criteria; diff against main: no cloud, sync or desktop file; dialog differs only in its title; no whitespace-only line; Drive file gets no count and no link
- AC-009: Spec ID AC-9; Acceptance criteria; file without snapshots: opens unchanged, link "Revision History (0)", dialog "Revision History (0 saved)" with an empty list
- AC-010: Spec ID AC-10; Acceptance criteria; link and title read N after 1, 2 and 10 saves, after Restore, after the next save, after a saved removal (N = 1, 2, 10, 0); link hidden after Restore
- AC-011: Spec ID AC-11; Acceptance criteria; "All changes saved", U+00A0, "·", U+00A0, "Revision History (N)" with a gap each side; link hidden in Saving..., unsaved-changes and its error states
- AC-012: Spec ID AC-12; Acceptance criteria; new diagram never opened from storage: first save has no snapshot, second has one
- AC-013: Spec ID AC-13; Acceptance criteria; over 2,097,152 characters: oldest dropped, cap kept; replaced version alone over the limit: history unchanged, no entry, "could not be saved" message
- AC-014: Spec ID AC-14; Acceptance criteria; browser-storage write refused: stored without revision elements, message shown, count 0
- AC-015: Spec ID AC-15; Acceptance criteria; PNG, SVG, HTML with XML, XML, Copy and Publish: no output or request contains "<revision", the .drawio file does
- AC-016: Spec ID AC-16; Acceptance criteria; file with one unreadable snapshot of three: current pages shown, "Current" and two snapshots listed, title and link read 2
- AC-017: Spec ID AC-17; Acceptance criteria; restore then save: one more snapshot holding the file as stored before the Restore
- FR-001: Spec ID FR-001; Functional requirements; every save of a device or storage file keeps a snapshot of the replaced version, from the stored content, without reading the file again
- FR-002: Spec ID FR-002; Functional requirements; at most 10 snapshots; the oldest is removed when a save would exceed it; limit defined once
- FR-003: Spec ID FR-003; Functional requirements; each snapshot carries the replaced time in ISO-8601 form
- FR-004: Spec ID FR-004; Functional requirements; snapshot is a revision child of mxfile after the pages, the whole previous file compressed, oldest first; pages unchanged
- FR-005: Spec ID FR-005; Functional requirements; no more than 2,097,152 characters of compressed history; oldest dropped until it fits
- FR-006: Spec ID FR-006; Functional requirements; every save creates a snapshot, also with no change and after a restore
- FR-007: Spec ID FR-007; Functional requirements; one user save creates at most one snapshot; a retry after a conflict adds none
- FR-008: Spec ID FR-008; Functional requirements; a new diagram never opened from device or storage has no snapshot on its first save; an opened one has one
- FR-009: Spec ID FR-009; Functional requirements; replaced version alone over the limit: no snapshot, existing kept, save succeeds, message
- FR-010: Spec ID FR-010; Functional requirements; a save never fails because of history; refused storage write stores the diagram without history and shows the message
- FR-011: Spec ID FR-011; Functional requirements; unreadable snapshot is not listed and not counted; the others are listed; the diagram opens
- FR-012: Spec ID FR-012; Functional requirements; opening a file without snapshots changes nothing in its content
- FR-013: Spec ID FR-013; Functional requirements; File > Revision History and the status-bar link are available and enabled for device and storage files
- FR-014: Spec ID FR-014; Functional requirements; dialog lists "Current" first, then snapshots newest first; no readable snapshot gives an empty list without "Current"
- FR-015: Spec ID FR-015; Functional requirements; any kept version can be previewed; a snapshot covers all pages
- FR-016: Spec ID FR-016; Functional requirements; restore loads the version without writing the file; pending autosave cancelled; file marked modified; unsaved status shown
- FR-017: Spec ID FR-017; Functional requirements; restore then save creates one snapshot with the content stored before the restore
- FR-018: Spec ID FR-018; Functional requirements; File menu item "Remove Revision History..." after Revision History in every variant; shown only with at least one snapshot
- FR-019: Spec ID FR-019; Functional requirements; choosing it asks for confirmation with the FR-025 text; confirming writes nothing and marks the file modified
- FR-020: Spec ID FR-020; Functional requirements; the next save writes the diagram without history and adds no snapshot; the menu item is then gone
- FR-021: Spec ID FR-021; Functional requirements; dialog title "Revision History (N saved)", N = readable snapshots; equals the snapshot rows
- FR-022: Spec ID FR-022; Functional requirements; status-bar link "Revision History (N)" with the stored count
- FR-023: Spec ID FR-023; Functional requirements; link shown only next to "All changes saved"; hidden in the other three states and after a restore
- FR-024: Spec ID FR-024; Functional requirements; between "All changes saved" and the link: U+00A0, middle dot, U+00A0; visible gap each side
- FR-025: Spec ID FR-025; Functional requirements; new user-visible text is English and comes from the strings resource: "Remove Revision History", the confirmation, "Revision History (N)", "Revision History (N saved)", the could-not-be-saved message
- FR-026: Spec ID FR-026; Functional requirements; Google Drive and other cloud files and the desktop app behave as before; Drive keeps its title and status text
- FR-027: Spec ID FR-027; Functional requirements; exports, Copy and Publish carry no snapshots; no request carries snapshot data
- FR-028: Spec ID FR-028; Functional requirements; existing best-effort recovery of a failed load may use snapshots; it never blocks loading
- FR-029: Spec ID FR-029; Functional requirements; no unrelated and no whitespace-only line; limited to the web app and the code this feature needs; no new dialog
- FR-030: Spec ID FR-030; Functional requirements; all diagram data, current and historical, stays client-side
- NFR-001: Spec ID NFR-001; Non-functional requirements; saving with history is not noticeably slower; the list opens without a noticeable wait
- NFR-002: Spec ID NFR-002; Non-functional requirements; the count is computed on load and save and kept, not recomputed on each status redraw
- NFR-003: Spec ID NFR-003; Non-functional requirements; a restored snapshot yields exactly the content that was stored
- SC-001: Spec ID SC-001; Success criteria; a user can recover a previous version of a local diagram without manual copies
- SC-002: Spec ID SC-002; Success criteria; File > Revision History is available for 100% of device and browser-storage files
- SC-003: Spec ID SC-003; Success criteria; no restore silently overwrites a file
- SC-004: Spec ID SC-004; Success criteria; no shared file carries history the author did not mean to share
- EC-1: Spec ID -; Edge cases; file changed outside the app since it was loaded: snapshot holds the app's copy (accepted limit)
- EC-2: Spec ID -; Edge cases; file written by an older app version may lose its history (accepted)
- EC-3: Spec ID -; Edge cases; file of several pages: one snapshot covers all pages
- EC-4: Spec ID -; Edge cases; ten snapshots and another save: the oldest is removed and the new one kept
- TR-001: Spec ID -; Technical requirements; revision element: child of mxfile after the diagram pages, attribute modified in ISO-8601, text the compressed previous file
- TR-002: Spec ID -; Technical requirements; limits: 10 snapshots and 2,097,152 characters, each defined once
- REG-001: Spec ID -; Regression targets; Google Drive file keeps its revision dialog title and status text
- REG-002: Spec ID -; Regression targets; desktop app save path is unchanged
- RISK-001: Spec ID -; Risks; a re-save after a failed or conflicting attempt captures the attempted, unsaved content as the replaced version
- RISK-002: Spec ID -; Risks; a Restore on a file loaded without content raised a TypeError (ui.currentPage null) in a probe; the real Restore button path passes
- RISK-003: Spec ID -; Risks; the shared DrawioFile.js and EditorUi.js edits reach the desktop app, which has no test
- RISK-004: Spec ID -; Risks; FR-029 limits the change to the web app, while S12 adds tests/ at the repository root outside src/ (decided by Q11)
- RISK-005: Spec ID -; Risks; the BA task names drawio-clean/src/main/webapp, the repository has src/main/webapp (Q1)
