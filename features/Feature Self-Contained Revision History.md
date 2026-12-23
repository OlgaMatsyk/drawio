Issue: https://github.com/OlgaMatsyk/drawio/issues/2
Docs repository: https://github.com/OlgaMatsyk/drawio

Docs repository: https://github.com/OlgaMatsyk/drawio (front, target branch `dev`). 


# Feature: Self-Contained Revision History

Dec 16, 2026 · @Olga Matsyk

## AI Context

### Business Intent

Diagrams saved to the device or to browser storage get a revision history, so that a previous version of a local diagram can be previewed and brought back. Today only cloud-backed files have this, because the cloud provider keeps the versions. Local storage should not be the weaker choice for a reason the user cannot see.

Repository: https://github.com/OlgaMatsyk/drawio (front, target branch `dev`). 

### Primary User

- People who draw diagrams in the draw.io web app and keep them on their device.
- People who keep diagrams in browser storage.
- Anyone who shares `.drawio` files with others.

### User Goal

Go back to an earlier version of a local diagram without having made manual copies of the file.

### Success Metrics

- A user can recover a previous version of a local diagram without leaving the app.
- File > Revision history is available for 100% of device and browser-storage files, not only cloud files.
- Zero reports of a restore that silently overwrote a file.
- Zero shared files that carry history the author did not mean to share.

### Constraints

- **Technical:** Change only the draw.io web app under `drawio-clean/src/main/webapp`, and only the code this feature needs. Discovery identifies the files. Reuse the existing Revision history dialog; do not build a second one. A file with no history, and a file written by an older version of the app, must still open as before.
- **Technical:** The change contains no unrelated line and no whitespace-only line.
- **Business:** The desktop (Electron) app and the cloud storage integrations behave exactly as before. No cloud integration, sync or desktop file is changed.
- **Regulatory / Privacy:** All data stays client-side. Nothing is sent to or stored on draw.io servers.

### Key Decisions

| Topic | Decision |
|---|---|
| Number of versions | 10 snapshots per diagram, defined once as a named constant. |
| Storage form | One `<revision modified="ISO-8601">` child of `<mxfile>` per snapshot, always compressed (see Snapshot Format). |
| Size cap | 2 MB of compressed history per diagram, defined once as a named constant; oldest dropped first. |
| Remove action | File menu only, directly after Revision history. Not in the dialog. |
| Export and share | No warning or prompt. Exports and shares never contain snapshots. |
| Recovery | Snapshots are offered to the existing recovery logic, best effort. |
| First save | A diagram opened from the device or from browser storage gets a snapshot on its first save. A brand-new diagram does not. |
| Order in the dialog | The shared dialog's own order: "Current" first, then snapshots newest first. |
| Restore | Writes nothing, not even through a pending autosave. |
| Count | Shown in the dialog title and in the status-bar link, for local files only. |
| Wording | "Revision History", with the casing of the existing menu item. |
| Older app versions | They may drop the history when they save the file. Accepted. |
| Identical saves | Every save creates a snapshot, also when the content did not change. |

### Known Unknowns

Discovery answers these from the code on `main`:

- Which files and functions must change, and which must stay untouched.
- Where the app keeps the content of a file as last loaded or last saved, and how that differs from the editor's in-memory content.
- Every path that opens a device or browser-storage diagram (file picker, file handle, storage entry, link), and how a brand-new diagram differs from an opened one.
- Every path that writes a file: Save, Save as, autosave, and a save retried after a conflict.
- How the shared Revision history dialog orders its list, which entry it treats as the current version, and which of its restore paths writes the file.
- Whether anything can write the file after a Restore without the user saving, such as a pending autosave or a change listener.
- How the status bar shows the revision history entry today, whether it is visible text or only a tooltip, and how its layout treats spaces between parts.
- Every place where the File menu is built, including each UI theme.
- How the desktop app reuses or overrides local-file handling, and how to keep it out of this feature.
- How exports, Copy and Publish build their output, and whether stored content can reach them.
- How the existing recovery-version logic reads a file's revisions, and in which order.

## Summary

### Feature Description

Every save of a local diagram (device or browser storage) keeps a snapshot of the previous version inside the diagram's own stored content: the `.drawio` file or the browser-storage entry. File > Revision history works for those diagrams with the same dialog that Google Drive files use. Users can preview and restore any of the last 10 versions, see how many versions a diagram holds, and strip the history before sharing a file.

### Business Problem

Local files have no revision history: every save permanently overwrites the previous version. A user who saves a mistake, or wants to see what a diagram looked like earlier, has no way back unless they made copies by hand.

### Business Value

Local and browser-storage users get the same safety net as cloud users, without sending any data to a server, in line with the product's promise that diagram data stays client-side.

### Success Criteria

- Saving a local diagram keeps the previous version as a snapshot inside its stored content.
- File > Revision history and the status-bar link list those snapshots for device and browser-storage diagrams.
- A snapshot can be previewed and restored from the existing dialog.
- Restoring never writes the file by itself.
- The user sees the number of kept versions.
- A user can remove the history from a diagram.

## Current State

The web app stores diagrams where the user chooses. For cloud-backed files such as Google Drive, File > Revision history opens a dialog that lists earlier versions kept by the cloud provider, with preview and restore. For diagrams saved to the device or to browser storage there is no such list.

### Existing Behavior

- **Current functionality:** The app has revision-history support that only Google Drive files use. Device files and browser-storage files report that revision history is not supported.
- **Current workflow:** The Revision history menu item and dialog ask the open file whether history is supported and for its revisions. The menu item is shown only when the file says yes. When a file fails to load, the app looks through the file's revisions for a recovery version.
- **Current limitations:** Each save of a local diagram replaces the stored content; the previous version is gone.

### Pain Points

- **User:** Every save of a local file permanently overwrites the previous version.
- **User:** There is no way to see or return to an earlier state of a local diagram; users must make manual copies to protect themselves.
- **User:** The Revision history menu item does not appear for local files, with no explanation.
- **Business:** Local storage looks less safe than cloud storage, which works against the client-side privacy promise.

## Proposed Solution

Keep the last 10 previous versions of a device or browser-storage diagram inside its own stored content, and expose them through the app's existing revision-history support so that the existing menu item, status-bar link and dialog work for these diagrams.

### Proposed Behavior

When the user saves a local diagram, the version being replaced is stored as a snapshot inside the same content, with the time it was replaced. When there are more than 10 snapshots, or more than 2 MB of compressed history, the oldest are dropped. File > Revision history and the status-bar link open the existing dialog, which shows "Current" first and then the snapshots newest first, and lets the user preview and restore each one. Restoring loads the chosen version into the editor as an unsaved change: the file is written only when the user saves. The dialog title and the status-bar link show how many snapshots the diagram holds. A File menu action removes all snapshots with the next save.

### Snapshot Format

```
<mxfile ...>
  <diagram ...>...</diagram>
  <revision modified="2026-12-16T10:15:00.000Z">COMPRESSED-WHOLE-PREVIOUS-FILE</revision>
  <revision modified="2026-12-16T10:20:00.000Z">COMPRESSED-WHOLE-PREVIOUS-FILE</revision>
</mxfile>
```

- `revision` is a direct child of `mxfile`, after the `diagram` elements, never a diagram page. The `diagram` elements are exactly what they would be without history.
- `modified` is the ISO-8601 time at which that content was replaced.
- The element text is the whole previous file (all pages), compressed with the editor's existing XML compression, with that file's own `revision` children removed first. A snapshot never contains snapshots. It is always compressed, whatever the file's own compression setting.
- Document order is oldest first.
- Readers that do not know the element ignore it.
- The same form is used in a `.drawio` file on the device and in a browser-storage entry.

### User Impact

Users of device and browser storage can recover from a bad save and look back at earlier versions without manual copies, and can decide whether a file they share carries its history. Cloud and desktop users see no change.

## Functional Requirements

### FR-1

Each save of a device file or a browser-storage file keeps a snapshot of the version being replaced, stored inside the diagram's own content in the form of Snapshot Format. The replaced version is the content the app last loaded or last saved for that file; the stored file is not read again at save time.

### FR-2

A diagram keeps at most 10 snapshots. The number is one named constant. When the limit is exceeded, the oldest snapshot is removed.

### FR-3

Each snapshot carries the date and time at which that version was replaced, in ISO-8601 form.

### FR-4

File > Revision history is available and enabled for device files and browser-storage files that are editable. The status-bar "Revision History" link is shown for these files too, uses the same support check as the menu item, and opens the same dialog.

### FR-5

Revision history for local files uses the same dialog as Google Drive files. Its listing, preview and restore are not changed. It lists "Current" first, then the snapshots newest first. A file with no readable snapshot gives an empty list, without a "Current" row.

### FR-6

The user can preview any of the kept versions in the dialog. A snapshot covers all pages.

### FR-7

Restoring a version loads it into the editor without writing the file. No byte of the stored file changes between the Restore and the user's next Save: not by the restore itself, not by an autosave that was pending before it, and not by an autosave triggered by loading the version. After the Restore the file is marked as modified and the status bar shows the unsaved-changes message.

### FR-8

The File menu contains "Remove Revision History...", directly after the Revision history item, in every variant of the File menu. It is shown only for device and browser-storage files whose stored content (as loaded or as last saved) holds at least one snapshot; the check never uses the editor's in-memory content. It asks for confirmation; the confirmation says that earlier content, including deleted content, is removed, that the current diagram is not changed, and that the file changes when it is saved. It is not added to the Revision history dialog.

### FR-9

Confirming the removal writes nothing; it marks the file as changed. The next save writes the diagram with no `revision` element and adds no snapshot for that save. After that save the stored content holds no snapshots, the diagram is unchanged, and the menu item is gone.

### FR-10

Google Drive and other cloud-backed files, and the desktop app, behave as before. A Google Drive file keeps the dialog title and the status-bar text it has today. The new behaviour is reached only for device files and browser-storage files of the web app.

### FR-11

One user save creates at most one snapshot. A save that is retried after a conflict carries the history forward and adds no second snapshot.

### FR-12

A new diagram that was never opened from the device or from browser storage creates no snapshot on its first save. A diagram opened from the device or from browser storage, by any path the app offers, creates a snapshot of the version it was opened with on its first save.

### FR-13

Every save creates a snapshot, including a save with no content change and a save after a Restore. A save after a Restore snapshots the version that was stored before that save (the version from before the Restore), not the restored version.

### FR-14

The compressed text of all snapshots of one diagram is at most 2 MB (2,097,152 characters; one named constant). When a save would exceed it, the oldest snapshots are dropped until it fits. If the new snapshot alone is larger than the cap, it is not kept, the existing snapshots stay unchanged, the save of the diagram succeeds, and the user is told that the diagram was saved but its history was not.

### FR-15

The save of the diagram never fails because of history. If browser storage refuses the write of a diagram with history, for example because of its quota, the diagram is written again without history, the app's record of the stored content matches what was actually written, and the user is told that the diagram was saved but its history was not. Any error while building a snapshot leaves the save as it would be without this feature.

### FR-16

A snapshot that cannot be decompressed or parsed is skipped: it is not listed and not counted, and it does not prevent the others from being listed. A file whose history is damaged opens with its current diagram.

### FR-17

Exports and shares never contain snapshots: PNG, SVG and HTML export with embedded XML, XML export, Copy, and Publish carry only the current diagram. No request made by the app carries snapshot data.

### FR-18

The snapshots are available to the app's existing recovery-version logic, which is not changed, in the order it expects. A failed recovery never prevents a file from loading.

### FR-19

For a local file the dialog title reads "Revision History (N saved)", where N is the number of readable snapshots in the stored content. "Current" is not counted. With no snapshots it reads "Revision History (0 saved)". The title always equals the number of snapshot rows in the dialog.

### FR-20

For a local file the status-bar link is visible text that reads "Revision History (N)" with the same N; with no snapshots "Revision History (0)". After a Restore the count is still the stored count. After a removal is saved it is 0.

### FR-21

The status-bar link is shown only next to "All changes saved". It is hidden during "Saving...", on the "Unsaved changes" message, on the unsaved-changes error message, and after a Restore until the next save.

### FR-22

Between "All changes saved" and the link, the status text contains a non-breaking space (U+00A0), a middle dot (U+00B7) and a non-breaking space (U+00A0), so it reads "All changes saved · Revision History (3)". The dot is plain status text, not part of the link. No margin, padding or extra element draws the gap.

### FR-23

All new user-visible text is English and comes from the app's existing strings resource:

- Menu item: "Remove Revision History"
- Confirmation: "This removes the revision history from the file, including earlier content that was deleted from the diagram. The current diagram is not changed. The file is changed when you save it. Remove the revision history?"
- Status-bar link: "Revision History (N)"
- Dialog title: "Revision History (N saved)"
- Message: "The diagram was saved, but its revision history could not be saved."

## User Flow

### Main Flow

1. User opens a diagram stored on the device or in browser storage.
2. User edits the diagram and saves.
3. System keeps the replaced version as a snapshot inside the stored content. The status bar reads "All changes saved · Revision History (1)".
4. User edits and saves again, several times.
5. User opens File > Revision history, or clicks the status-bar link.
6. System lists "Current" and the kept versions with their dates, newest first, in the existing dialog titled "Revision History (N saved)".
7. User selects a version and sees its preview.
8. User restores that version.
9. System shows the restored version in the editor as an unsaved change. The status bar shows the unsaved-changes message and no link.
10. User saves when they decide to. The link is shown again with the new count.

### Alternative Flows

#### AF-1

The diagram has never been saved with this feature, or its history was removed. The menu item and the link are shown, the link reads "Revision History (0)", and the dialog shows an empty list titled "Revision History (0 saved)".

#### AF-2

User chooses File > Remove Revision History and confirms. The file is marked as changed; nothing is written. After the next save the stored content holds no snapshots, the diagram is unchanged, and the menu item is gone.

#### AF-3

User restores a version, then decides against it and does not save. The stored content is unchanged, byte for byte.

#### AF-4

User creates a new diagram and saves it for the first time. No snapshot is created. The second save creates the first one.

## Business Rules

### BR-1

A snapshot is the version that was stored before the save, not the version being saved.

### BR-2

No more than 10 snapshots and no more than 2 MB of compressed history are kept per diagram; the oldest is removed first.

### BR-3

Snapshots are stored inside the diagram's own content: the `.drawio` file on the device, or the entry in browser storage. There is no separate history store. History in a `.drawio` file travels with the file.

### BR-4

Restoring a version never writes the file automatically.

### BR-5

Removing the history does not change the current diagram.

### BR-6

Opening a file without snapshots changes nothing in its content. Its only visible difference from today is that the Revision history menu item and the status-bar link are shown, with the count 0. Its next save follows FR-1 and FR-12.

### BR-7

Snapshot data never leaves the client, and never leaves the stored content through an export or share.

### BR-8

Only device files and browser-storage files of the web app are in this feature; cloud-backed files keep using their provider's history, and files of the desktop app have none.

### BR-9

The list, the dialog title, the status-bar link and the remove check all read the same source: the stored content as last loaded or last saved.

## Scope

### In Scope

- Snapshot of the previous version on every save of a device file.
- Snapshot of the previous version on every save of a browser-storage file.
- Limit of 10 snapshots and 2 MB per diagram.
- File > Revision history and the status-bar link for those files, with the existing dialog.
- Preview and restore of a kept version, restore as an unsaved change.
- Count of kept versions in the dialog title and the status-bar link.
- File menu action to remove the history.
- English strings for anything new the user sees.

### Out of Scope

- The desktop (Electron) app.
- Google Drive, OneDrive, GitHub and other cloud storage integrations.
- A new or redesigned Revision history dialog; changing the order of its list.
- A warning or prompt about history when a file is exported or shared.
- The remove action inside the Revision history dialog.
- Skipping the snapshot when the content did not change.
- Keeping history when an older app version saves the file.
- Comparing two versions side by side.
- Naming, pinning or annotating versions.
- History kept outside the diagram's own content (on a server or in a separate store).
- Translations other than English.

## User Interface Considerations

### Entry Point

File > Revision history, and the status-bar link next to "All changes saved".

### UI Changes

- **New actions:** File > Remove Revision History..., with a confirmation that uses the app's existing confirm prompt.
- **New controls:** A visible, underlined status-bar link "Revision History (N)" for local files.
- **New pages or dialogs:** None. The existing Revision history dialog is reused.
- **Modified existing components:** The Revision history menu item appears and is enabled for device and browser-storage files. The existing dialog lists local snapshots and, for local files only, shows the count in its title; nothing else in the dialog changes.

### Validation

- **Input validation:** None; the feature adds no free-text input.
- **Selection rules:** The remove action is offered only for local files whose stored content holds at least one snapshot.
- **Business validation:** Removing the history asks for confirmation with the text of FR-23.

### Error Handling

- **Validation messages:** "The diagram was saved, but its revision history could not be saved.", shown with the app's existing error dialog.
- **Error scenarios:** A snapshot that cannot be read is skipped and does not prevent the others from being listed. A file whose history section is damaged still opens with its current diagram.
- **Recovery behavior:** If a snapshot cannot be stored (over the 2 MB cap, or browser storage refuses the write), the save of the diagram itself still succeeds and the user is told.

## Permissions and Security

### Access Requirements

Anyone who can open and save the file in the web app.

### Authorization Rules

None beyond the browser's own access to the file or to its storage.

### Security Considerations

- Snapshots contain earlier content of the diagram, including content the author later deleted. A shared `.drawio` file discloses that content unless the history is removed first; the remove confirmation says so.
- All snapshot data stays on the client.
- Removing the history actually removes the data from the saved content, not only hides it.
- Exports and Publish never contain snapshots.

## Edge Cases

### EC-1

A new diagram is saved for the first time. Expected: no snapshot. A diagram opened from the device or from browser storage is saved for the first time in this session. Expected: one snapshot, of the version it was opened with.

### EC-2

The diagram already holds 10 snapshots and is saved again. Expected: the oldest snapshot is removed and the new one is added.

### EC-3

The file was created by a version of the app without this feature. Expected: it opens normally; history starts with the next save. If such a version saves a file that has history, the history may be lost; accepted.

### EC-4

The user restores a version and then saves. Expected: one more snapshot, whose content is the version that was stored before this save (from before the Restore).

### EC-5

The diagram has several pages. Expected: a snapshot covers the whole file, all pages; preview can show each page.

### EC-6

The history would exceed 2 MB. Expected: older snapshots are dropped until it fits. The replaced version alone is over 2 MB. Expected: no new snapshot, existing ones kept, diagram saved, user told.

### EC-7

Browser storage refuses the write. Expected: the diagram is saved without history and the user is told. The count then reads 0.

### EC-8

A file fails to load and the app looks for a recovery version. Expected: snapshots may be offered, best effort; this never breaks loading.

### EC-9

A save hits a conflict and is retried. Expected: one snapshot for that save, not two.

### EC-10

One snapshot of three is damaged. Expected: the dialog lists "Current" and the two readable ones, and the title and the link read 2.

### EC-11

The file was changed outside the app since it was loaded. Expected: the snapshot holds the app's copy of the previous version, not the external one. Accepted limit.

### EC-12

An edit is pending autosave when the user restores a version. Expected: the pending autosave is cancelled; nothing is written.

## Non-Functional Requirements

### Performance

Saving a typical diagram with history is not noticeably slower than today. Opening Revision history lists the snapshots without a noticeable wait. The status bar is redrawn often, so the count is not recomputed by decompressing every snapshot on each redraw; it is computed when the stored content changes (load, save) and kept.

### Reliability

A snapshot restores exactly the content that was stored. A failure in the history never causes loss of the current diagram and never fails a save.

### Compatibility

Files with history open in the app; files without history behave as in BR-6. The `diagram` elements of a file with history are identical to those of the same file without it.

### Privacy

No diagram data, current or historical, is sent to a server.

### Scalability

History grows a diagram's stored content by at most 2 MB of compressed text; this matters most for browser storage.

## Technical Considerations

### Impacted Components

- **UI:** Yes. Discovery names the files. The areas are: handling of device files and of browser-storage files (open, save, autosave, retry); the app's revision-history support; the File menu; the Revision history dialog (title only); the status bar; the strings resource.
- **Backend:** None.
- **Database:** None. Data lives in the `.drawio` file or in browser storage.
- **APIs:** None.
- **Integrations:** None changed. Cloud storage integrations and the desktop app are verified unchanged.

### Dependencies

- The app's existing revision-history support and its Google Drive implementation, as the reference.
- The existing Revision history dialog.
- The editor's existing XML compression.
- The `.drawio` file format.

### Risks

- **Technical:** History makes stored content larger, which matters most for browser storage. Bounded by the 2 MB cap and the fallback of FR-15.
- **Technical:** An older app version may drop the history when it saves the file. Accepted.
- **Technical:** Enabling revision history for local files also enables the existing recovery-version logic for them.
- **Technical:** A write that the user did not ask for, such as an autosave, can break "restore writes nothing" if it is not accounted for.
- **Technical:** Autosave is a save. For diagrams that autosave, 10 snapshots can cover a short time span. See Open Questions.
- **Business:** Old content travels with a shared `.drawio` file unless the user removes it.
- **Operational:** The repository has no automated test suite for the web app, so verification needs its own browser harness.

### Assumptions

- The previous version is available to the app at save time without an extra read. Discovery confirms it.
- The existing dialog can show snapshots that come from the stored content instead of from a cloud provider. Discovery confirms it.
- Source changes are checked with `?dev=1`, which loads the individual source files; without it the app runs the built script and shows none of the changes.
- User-visible text comes from the app's strings resource.

## Verification

### Environment

- Serve the web app folder with a static server and open it with `?dev=1` in a headless Chromium browser driven by a script.
- Device files need the File System Access API. Use an in-memory stub of the file handle, and count its writes.
- No Google Drive account and no desktop build are available. "Cloud and desktop unchanged" is proven from the diff, not by running them.
- Each check commits its own evidence (screenshot, output file) right after it runs. A check with no evidence counts as not run.

### Rules for Checks

- Drive the real UI: File > Save as for a new diagram, the real menu items, the real export dialogs. Do not call internal functions in place of user actions.
- Read the saved content as text and count `revision` children of `mxfile`; do not infer it from the UI.
- For the limit of 10, save one file 12 times through the UI, each save after a different edit, and open the dialog after every save. After saves 1 to 10 the saved file and the dialog hold 1 to 10 snapshots; after saves 11 and 12 they still hold 10, and the two oldest versions are gone. Record the count and the `modified` dates read from the saved file, with a screenshot of the dialog after each save. Do not build the 10-snapshot state by editing the file text.
- For the counts, read the status-bar link and the dialog title after save 1, save 2 and save 10 of the same file, with a screenshot of each.
- For "restore writes nothing", compare the stored bytes before and after, and require a write count of 0 between Restore and Save, with an edit pending autosave before the Restore.
- For the status bar, read the DOM text and check the code points U+00A0, U+00B7, U+00A0 in order, measure the rendered width of each gap (more than 0 px, about one space wide), and take a cropped screenshot for each state: saved, saving, unsaved, error.
- For the oversize case, measure the compressed length of the test content before the check; it must exceed 2,097,152. Random text of about 3 MB does; repeated text does not.
- State for each test file whether it is a new diagram or opened from storage, because the first-save rule changes the expected counts. Give each check that counts saves its own file.
- For exports, search every exported output and every recorded request body for `<revision`, and confirm it is present in the `.drawio` file as a control.
- For the diff against `main`: list the changed files and confirm that no cloud integration, sync or desktop file is among them, that the Revision history dialog differs only where its title is set, and that no changed line is whitespace-only.

### Test Data

- A two-page device file, saved once before the change.
- A small one-shape device file for the 12-save check, and a separate copy for the count check.
- A file saved from `main` before the change, with no `revision` children.
- A file of about 300 shapes with long labels for the 2 MB cap.
- An oversize file whose compressed content alone is over 2 MB.
- A file with exactly three snapshots, and a copy in which one snapshot's text is replaced by text that does not decompress.
- One browser-storage entry.

## Acceptance Criteria

### AC-1

**Given** a diagram opened from the device

**When** the user changes it and saves, twice

**Then** the saved `.drawio` file contains two `revision` children of `mxfile`, each with a `modified` date and compressed text, the first holding the version that was opened, and its `diagram` elements are the same as without history

### AC-2

**Given** a diagram opened from browser storage

**When** the user changes it and saves, twice

**Then** the stored entry contains two snapshots of the previous versions

### AC-3

**Given** a local file with snapshots

**When** the user opens File > Revision history, or clicks the status-bar link

**Then** the same dialog as for Google Drive files lists "Current" first and then those versions with their dates, newest first

### AC-4

**Given** the Revision history dialog is open for a local file

**When** the user selects a version

**Then** that version is previewed

### AC-5

**Given** a local file with snapshots and an edit that is pending autosave

**When** the user restores a version

**Then** the editor shows that version as an unsaved change, the status bar shows the unsaved-changes message, and no write reaches the stored content until the user saves

### AC-6

**Given** a local file with no snapshots

**When** the user changes and saves it 12 times

**Then** after save 10 it holds 10 snapshots, after saves 11 and 12 it still holds 10, they are the 10 newest (the two oldest versions are gone), and the dialog lists those 10 plus "Current"

### AC-7

**Given** a local file with snapshots

**When** the user chooses File > Remove Revision History, confirms and saves

**Then** the saved content contains no `revision` element, the diagram is unchanged, the menu item is gone, and the counts read 0

### AC-8

**Given** the change as a diff against `main`

**When** the changed files are listed

**Then** no cloud integration, sync or desktop file is among them, the Revision history dialog differs only where its title is set, no changed line is whitespace-only, and a Google Drive file gets no count and no new link

### AC-9

**Given** a `.drawio` file without snapshots, created before this change

**When** the user opens it

**Then** it opens as before, its content is unchanged, the link reads "Revision History (0)", and the dialog shows an empty list titled "Revision History (0 saved)"

### AC-10

**Given** a local file after 1, 2 and 10 saves, after a Restore, after the save that follows it, and after a saved removal

**When** the user reads the status-bar link and the dialog title

**Then** they read "Revision History (N)" and "Revision History (N saved)" with N = 1, 2, 10 and 0; after the Restore the title keeps the stored count and the link is hidden until the next save

### AC-11

**Given** a local file with snapshots

**When** the status bar shows "All changes saved", "Saving...", the unsaved-changes message, or the unsaved-changes error

**Then** with "All changes saved" the text reads "All changes saved", U+00A0, "·", U+00A0, "Revision History (N)" with a visible gap on each side of the dot, and in the other three states the link is hidden

### AC-12

**Given** a new diagram that was never opened from storage

**When** it is saved for the first time, and then changed and saved again

**Then** the first saved file has no snapshot and the second has one

### AC-13

**Given** a large file whose snapshots would exceed 2 MB, and a file whose content alone compresses to more than 2 MB

**When** each is changed and saved

**Then** the first keeps at most 2,097,152 characters of snapshot text with the oldest dropped; the second is saved with its existing history unchanged, no new snapshot, and the "history could not be saved" message

### AC-14

**Given** a browser-storage file with history and a storage write that is refused

**When** the user saves

**Then** the diagram is stored without `revision` elements, the "history could not be saved" message is shown, and the count reads 0

### AC-15

**Given** a local file with snapshots

**When** the user exports PNG, SVG and HTML with embedded XML, exports XML, uses Copy, and uses Publish

**Then** none of the outputs and none of the requests contains `<revision`, while the `.drawio` file does

### AC-16

**Given** a file with three snapshots, one of them unreadable

**When** the user opens it and opens Revision history

**Then** the diagram shows its current pages, the dialog lists "Current" and two snapshots, and the title and link read 2

### AC-17

**Given** the user restored a version

**When** the user saves

**Then** the file holds one more snapshot, whose decompressed content equals the file as it was stored before the Restore

## Open Questions

### Question 1

Business: Should autosave writes create snapshots? If every write is a save, 10 snapshots can cover only the last minutes of work for a diagram that autosaves. Options: every write creates a snapshot; only an explicit Save does; or a minimum time between snapshots. Default if not answered: every write creates a snapshot.

### Question 2

UX: Is the casing "Revision History (N)" final, or should the new strings read "Revision history (N)"? Default if not answered: keep the casing of the existing menu item.

## Definition of Done

- [ ] Functional requirements FR-1 to FR-23 implemented
- [ ] Acceptance criteria AC-1 to AC-17 satisfied, each with committed evidence
- [ ] Snapshot on save implemented for device files and browser-storage files
- [ ] Limits of 10 snapshots and 2 MB enforced, each from one named constant
- [ ] File > Revision history and the status-bar link work for both with the existing dialog
- [ ] Restore proven to write nothing, with an autosave pending
- [ ] Remove-history action implemented in every File menu variant
- [ ] Counts shown in the dialog title and the status-bar link
- [ ] Exports and Publish proven free of snapshots
- [ ] Cloud-backed files and the desktop app verified unchanged from the diff
- [ ] Diff holds no unrelated and no whitespace-only line
- [ ] New strings added to the strings resource
- [ ] Code review completed
- [ ] QA validation completed
