# Feature Specification: Self-Contained Revision History

Status: written
Pass: 2

**Feature file**: features/Feature Self-Contained Revision History.md
**Discovery**: discovery/self_contained_revision_history-discovery.md
**Scope**: the draw.io web app only. Device files and browser-storage files get revision history; cloud-backed files and the desktop app do not change.

Requirement ids keep the order of the BA task's functional requirements; the BA id is given in brackets.

## User Scenarios

### Scenario 1: Recover an earlier version of a device file
A user opens a diagram from their device, changes it and saves. Each save keeps the version that was replaced. The user opens File > Revision History, sees the kept versions with their dates, previews one and restores it into the editor. The file is written only when the user saves.

### Scenario 2: Diagram in browser storage
The same as scenario 1 for a diagram kept in browser storage.

### Scenario 3: Limit and counts
A user saves one file many times. The diagram keeps at most 10 versions. The dialog title and the status-bar link show how many versions are kept.

### Scenario 4: Remove history before sharing
A user removes the revision history of a file from the File menu, confirms, and saves. The saved file holds no history and the diagram is unchanged.

### Scenario 5: New diagram
A brand-new diagram that was never opened from the device or from browser storage gets no snapshot on its first save; the second save creates one.

## Requirements

### Snapshots on save

- **FR-001** [FR-1]: Every save of a device file or a browser-storage file keeps a snapshot of the version being replaced, inside the diagram's own stored content. The replaced version is the content the app last loaded or last saved for that file. The stored file is not read again at save time.
- **FR-002** [FR-2]: A diagram keeps at most 10 snapshots. When a save would exceed this, the oldest snapshot is removed. The limit is defined once.
- **FR-003** [FR-3]: Each snapshot carries the date and time at which its version was replaced, in ISO-8601 form.
- **FR-004** [FR-1, Snapshot Format]: A snapshot is stored as a revision entry of the diagram file, placed after the diagram pages, never as a page. Its content is the whole previous file (all pages), compressed in the app's existing XML compression, with any history it itself carried removed. A snapshot is always compressed, whatever the diagram's own compression setting. Entries are kept oldest first. A reader that does not know the entry ignores it, and the diagram pages of a file with history are identical to those of the same file without it.
- **FR-005** [BR-2]: No more than 2 MB (2,097,152 characters) of compressed history are kept per diagram. The limit is defined once. When a save would exceed it, the oldest snapshots are dropped until the history fits.
- **FR-006** [FR-13, BR-1]: Every save creates a snapshot, including a save with no change in content and a save after a restore. The snapshot is the version that was stored before that save.
- **FR-007** [FR-11, EC-9]: One user save creates at most one snapshot. A save retried after a conflict carries the history forward and adds no second snapshot.
- **FR-008** [FR-12]: A new diagram that was never opened from the device or from browser storage creates no snapshot on its first save. A diagram opened from the device or from browser storage, by any path the app offers, creates a snapshot of the version it was opened with on its first save.
- **FR-009** [FR-14, EC-6]: If the replaced version alone is larger than the 2 MB limit, no snapshot is kept, existing snapshots stay unchanged, the save succeeds, and the user is told that the diagram was saved but its history was not.
- **FR-010** [FR-15, EC-7]: A save never fails because of history. If browser storage refuses a diagram that has history, the diagram is stored again without history, and the user is told that the diagram was saved but its history was not. Any failure while building a snapshot leaves the save as it would be without this feature.
- **FR-011** [FR-16, EC-10]: A snapshot that cannot be read (cannot be decompressed or parsed) is skipped: it is not listed and not counted. The other snapshots are still listed. A file whose history is damaged opens with its current diagram.
- **FR-012** [BR-6]: Opening a file without snapshots changes nothing in its content. Its next save follows FR-001 and FR-008.

### Revision history for local files

- **FR-013** [FR-4]: File > Revision History is available and enabled for editable device files and browser-storage files. The status-bar "Revision History" link is shown for these files too and opens the same dialog.
- **FR-014** [FR-5, AC-3]: For these files the existing Revision History dialog lists "Current" first, then the snapshots newest first. Its listing, preview and restore behave as they do for Google Drive files. A file with no readable snapshot shows an empty list, without a "Current" row.
- **FR-015** [FR-6, AC-4]: The user can preview any kept version in the dialog. A snapshot covers all pages of the diagram.
- **FR-016** [FR-7, AC-5, EC-12]: Restoring a version loads it into the editor without writing the file. No byte of the stored file changes between the Restore and the user's next Save: not by the restore itself, not by an autosave that was pending before it, and not by an autosave triggered by loading the version. A pending autosave is cancelled. After the Restore the diagram is marked as modified and the status bar shows the unsaved-changes message.
- **FR-017** [AF-3, AC-17]: A restore followed by a Save creates one more snapshot whose content is the file as it was stored before the Restore.

### Removing the history

- **FR-018** [FR-8, BR-5, AC-7]: The File menu contains "Remove Revision History...", directly after the Revision History item, in every variant of the File menu. It is shown only for device files and browser-storage files whose stored content, as last loaded or last saved, holds at least one snapshot. It is not part of the Revision History dialog.
- **FR-019** [FR-8, FR-23]: Choosing the action asks for confirmation with the text in FR-025. Confirming writes nothing and marks the file as modified. The current diagram does not change.
- **FR-020** [FR-9, AC-7]: The next save writes the diagram without history and adds no snapshot for that save. Afterwards the stored content holds no snapshots and the menu item is no longer shown.

### Counts and status bar

- **FR-021** [FR-19, AC-10, AC-16]: For a local file the dialog title reads "Revision History (N saved)", where N is the number of readable snapshots in the stored content. "Current" is not counted. With no snapshots it reads "Revision History (0 saved)". The title always equals the number of snapshot rows in the dialog.
- **FR-022** [FR-20, AC-10]: For a local file the status-bar link reads "Revision History (N)" with the same N. The count is the stored count: after a Restore it is unchanged, and after a saved removal it is 0.
- **FR-023** [FR-21, AC-11]: The status-bar link is shown only next to "All changes saved". It is hidden while "Saving...", on the unsaved-changes message, on the unsaved-changes error message, and after a Restore until the next save.
- **FR-024** [FR-22, AC-11]: Between "All changes saved" and the link the status text reads: a non-breaking space, a middle dot, a non-breaking space. The dot is plain text, not part of the link. The gap is visible on each side of the dot.
- **FR-025** [FR-23]: All new user-visible text is English and comes from the app's existing strings resource:
  - Menu item: "Remove Revision History"
  - Confirmation: "This removes the revision history from the file, including earlier content that was deleted from the diagram. The current diagram is not changed. The file is changed when you save it. Remove the revision history?"
  - Status-bar link: "Revision History (N)"
  - Dialog title: "Revision History (N saved)"
  - Message: "The diagram was saved, but its revision history could not be saved."

### Boundaries and recovery

- **FR-026** [FR-10, BR-8, AC-8]: Google Drive and other cloud-backed files and the desktop app behave as before. A Google Drive file keeps its dialog title and status-bar text. The new behaviour applies only to device files and browser-storage files of the web app.
- **FR-027** [FR-17, BR-7, AC-15]: Exports and shares never contain snapshots: PNG, SVG and HTML export with embedded XML, XML export, Copy and Publish carry only the current diagram. No request made by the app carries snapshot data, and no snapshot data leaves the client.
- **FR-028** [FR-18, EC-8]: Existing best-effort recovery of a file that fails to load may use the snapshots, in the order that recovery expects. A failed recovery never prevents a file from loading.
- **FR-029** [Constraints, AC-8]: The change contains no unrelated line and no whitespace-only line, and it is limited to the draw.io web app and to the code this feature needs. No dialog other than the Revision History dialog is added, and that dialog changes only in its title.
- **FR-030** [Constraints]: All diagram data, current and historical, stays client-side.

## Non-Functional Requirements

- **NFR-001**: Saving a typical diagram with history is not noticeably slower than saving without it. Opening Revision History lists the snapshots without a noticeable wait.
- **NFR-002**: The count shown in the title and the status link is not recomputed by decompressing every snapshot on each status redraw; it is computed when the stored content changes (load, save) and kept.
- **NFR-003**: A restored snapshot yields exactly the content that was stored.

## Assumptions

- The replaced version is available at save time without an extra read of the stored file (BA task and discovery agree).
- The existing Revision History dialog can list snapshots that come from the stored content, as it does for Google Drive files.
- Every write, including autosave, is a save and creates a snapshot (BA open question 1; default taken, see status.md Q2).
- The link and dialog wording keep the casing "Revision History" of the existing menu item (BA open question 2; default taken, see status.md Q3).
- Snapshot content is not compared with the current content: a save with no change still creates a snapshot (FR-006).

## Edge Cases

- A file that was changed outside the app since it was loaded: its snapshot holds the app's copy of the previous version, not the external one. Accepted limit.
- A file written by an older app version may lose its history when that version saves it. Accepted.
- A file of several pages: one snapshot covers all pages; preview can show each page.
- Ten snapshots already kept and another save: the oldest is removed and the new one kept (AC-6).

## Key Entities

- **Diagram file**: the device `.drawio` file or the browser-storage entry. Holds the diagram pages and its snapshots. The only place history is kept (BA BR-3).
- **Snapshot**: one kept earlier version: the time it was replaced, and the compressed whole previous file.

## Out of Scope

- The desktop app.
- Google Drive, OneDrive, GitHub and other cloud integrations.
- A new or redesigned Revision History dialog, and changing its order.
- A warning or prompt when a file is exported or shared.
- The remove action inside the Revision History dialog.
- Skipping a snapshot when the content did not change.
- Keeping history when an older app version saves the file.
- Comparing two versions side by side; naming, pinning or annotating versions.
- History kept outside the diagram's own content.
- Translations other than English.

## Success Criteria

- **SC-001**: A user can recover a previous version of a local diagram from the app, without manual copies.
- **SC-002**: File > Revision History is available for 100% of device and browser-storage files.
- **SC-003**: No restore silently overwrites a file.
- **SC-004**: No shared file carries history the author did not mean to share.

## Clarifications

- Q: Where is the web app source? A: `src/main/webapp`, the layout of this repository; the spec names no path. Source: default, not answered yet (status.md Q1)
- Q: Do autosave writes create snapshots? A: Yes: every write, including autosave, creates a snapshot (FR-006). Source: default, not answered yet (status.md Q2; discovery Question 1)
- Q: Is the casing "Revision History (N)" final? A: Yes: "Revision History", as the existing menu item (FR-025). Source: default, not answered yet (status.md Q3; discovery Question 2)
- Q: How does the app know that a diagram was opened from the device or from browser storage (FR-008)? A: Each open path that loads such a diagram records that it was opened; a brand-new diagram has no record. Source: discovery default, not answered yet (status.md Q4; discovery Question 3)
- Q: Is the desktop app kept out of the new behaviour? A: Yes: the new behaviour lives only in the web-only device-file and browser-storage handling; the shared update path is unchanged, so the desktop app behaves as before (FR-010). Source: discovery default, not answered yet (status.md Q5; discovery Question 4)

## Traceability
- AC-1: FR-001, FR-003, FR-004, FR-006, FR-008
- AC-2: FR-001, FR-004, FR-010, FR-013
- AC-3: FR-013, FR-014, FR-021
- AC-4: FR-015
- AC-5: FR-016, FR-024
- AC-6: FR-002, FR-021, FR-022
- AC-7: FR-018, FR-019, FR-020, FR-022
- AC-8: FR-026, FR-029
- AC-9: FR-012, FR-021, FR-022
- AC-10: FR-021, FR-022, FR-023
- AC-11: FR-023, FR-024
- AC-12: FR-008, FR-006
- AC-13: FR-002, FR-005, FR-009
- AC-14: FR-010
- AC-15: FR-027
- AC-16: FR-011, FR-021
- AC-17: FR-006, FR-017
