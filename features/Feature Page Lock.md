Issue: https://github.com/OlgaMatsyk/drawio/issues/4
Docs repository: https://github.com/OlgaMatsyk/drawio

Docs repository: https://github.com/OlgaMatsyk/drawio (front, target branch `dev`). 


# Feature: Page Lock

Dec 17, 2026 · @Olga Matsyk

## AI Context

### Business Intent

A single page of a diagram can be marked read-only, so that an approved page, such as an architecture overview, cannot be changed by accident while the other pages of the same diagram stay editable. Today protection is all or nothing: the whole diagram is editable, or the whole diagram is read-only (for example through file permissions).

The lock prevents accidents. It is not a security control: anyone who can edit the diagram can unlock the page, without a password.

Repository: Repository: https://github.com/OlgaMatsyk/drawio (front, target branch `dev`). 


Story slug and branch: `page_lock`, created from `main`.

### Primary User

- People who maintain multi-page diagrams in the draw.io web app, where some pages are approved or final and others are still being worked on.
- Reviewers and team members who open a shared `.drawio` file and should not change its approved pages by mistake.

### User Goal

Protect one page of a diagram from accidental changes while continuing to edit the other pages.

### Success Metrics

- A user can lock and unlock a page in two clicks from its tab.
- Zero changes reach a locked page through any editing path: canvas, menus, toolbar, Format panel, keyboard shortcuts, paste, drag and drop, undo and redo.
- 100% of locked pages are still locked after the file is saved, closed and reopened, and after it is opened by another user.
- Selecting, copying and exporting a locked page work exactly as on an unlocked page.

### Constraints

- **Technical:** Change only the draw.io web app under `drawio-clean/src/main/webapp/js` (page handling, editing guards, file format) and the strings resource for new text. Discovery identifies the files. Reuse the existing page tab context menu; do not build a second menu.
- **Technical:** A file without locked pages, and a file written by an older version of the app, must open and save exactly as before.
- **Technical:** The change contains no unrelated line and no whitespace-only line.
- **Business:** The desktop (Electron) app and the cloud storage integrations are not changed. Their code is not touched.
- **Security:** The lock is a guard against accidents only. No password, no permission check, no encryption.

### Key Decisions

| Topic | Decision |
|---|---|
| Entry point | Page tab context menu: "Lock page" on an unlocked page, "Unlock page" on a locked page. |
| Storage | Attribute `locked="1"` on the page's `<diagram>` element. An unlocked page has no such attribute. |
| File-level lock | The existing `locked` attribute of `<mxfile>` (whole-file lock) is a different thing and is not changed. |
| What is blocked | Every change to the content or the page settings of a locked page. |
| What works | Selecting, copying, exporting, printing, zooming, panning, following links, switching pages. |
| Page-level actions | Rename and Delete are disabled for a locked page. Move (reorder) and Duplicate work. |
| Duplicate of a locked page | The copy is unlocked. |
| Unlock | Asks for confirmation ("Unlock this page?"). Lock does not ask. |
| Undo | Locking and unlocking are not added to the undo history. Undo and redo never change a locked page. |
| Modified state | Locking or unlocking marks the file as changed; it is written with the next save. |
| Older app versions | They ignore the attribute and may drop it when they save. Accepted. |

### Known Unknowns

Discovery answers these from the code on `main`:

- Which files and functions must change, and which must stay untouched.
- Where the page tab context menu is built (`EditorUi.prototype.createPageMenu` in `diagramly/Pages.js`, and its overrides such as `diagramly/PageOverview.js`), and every UI theme that shows page tabs.
- How a page's `<diagram>` element is written and read, and whether its attributes survive save, reload, duplicate page, real-time collaboration patches and file merge.
- Whether the name `locked` on `<diagram>` can be confused with the existing file-level `locked` attribute on `<mxfile>` (`DrawioFile.prototype.isLocked`), and how to keep them apart.
- The single place, or the smallest set of places, where a change to the graph model of the current page can be refused: the graph's enabled state, `isCellsEditable` and related checks, or the model's change handling. Which one covers every editing path, including undo, paste, drag and drop from libraries, Find and Replace, Edit Data, layouts and plugins.
- How the Format panel and the toolbar react to a read-only graph today (for example a read-only file), and whether that behaviour can be reused per page.
- How the undo manager records page switches and changes on other pages, and how undo and redo can be kept from changing a locked page.
- How page settings (background, grid, page size, page view) are stored, and which actions change them.
- How the existing cell-level "Lock/Unlock" action and the `locked` cell style behave, so that the page lock does not interfere with it.
- How the desktop app reuses the page code, and how to keep it out of this feature.

## Summary

### Feature Description

A user can lock a single page of a diagram from the page tab's context menu. A locked page shows a lock icon on its tab. On a locked page the user can look at, select, copy and export shapes, but cannot add, move, delete or edit them, and cannot change the page's settings. The lock is saved in the `.drawio` file, so it stays after reopening and when the file is shared. Unlocking is a deliberate action from the same menu, with a confirmation and no password.

### Business Problem

Multi-page diagrams often mix finished, approved pages with pages still in progress. Today the only protection is to make the whole file read-only, which blocks work on the other pages. Approved pages are therefore changed by accident: a shape is dragged, a label is overwritten, a page is deleted.

### Business Value

Approved content stays as approved without splitting a diagram into several files and without taking edit rights away from the team. Users can share one file in which the finished pages are protected and the working pages are open.

### Success Criteria

- A page can be locked and unlocked from its tab's context menu.
- A locked page is recognisable from its tab.
- No editing path changes a locked page.
- Selecting, copying and exporting work on a locked page.
- The lock is stored in the file and survives save, reopen and sharing.

## Current State

### Existing Behavior

- **Current functionality:** A diagram is either fully editable or fully read-only. Read-only comes from the file's permissions, the whole-file lock (`locked` on `<mxfile>`), or viewer/embed modes. Individual shapes can be locked with Arrange > Lock/Unlock, which sets the `locked` style of those shapes.
- **Current workflow:** Right-clicking a page tab shows Open in New Window, Duplicate, Move, Group, Rename and Delete.
- **Current limitations:** There is no protection per page. Locking every shape on a page by hand does not stop new shapes from being added, the page from being renamed or deleted, or its settings from being changed, and it is undone by Select All + Unlock.

### Pain Points

- **User:** An approved page can be changed or deleted by accident while working on another page of the same file.
- **User:** Making the whole file read-only blocks the pages that still need work.
- **User:** Locking all shapes of a page is tedious, incomplete and easy to undo by mistake.
- **Business:** Approved diagrams drift from what was approved without anyone noticing.

## Proposed Solution

Add a per-page lock flag to the page, stored on its `<diagram>` element in the file. The page tab context menu toggles it. While the current page is locked, the editor refuses every change to that page and its settings, and the controls that would change it are disabled; read-only actions stay available.

### Proposed Behavior

The user right-clicks a page tab and chooses "Lock page". The tab shows a lock icon, and the file is marked as changed. On that page, editing controls are disabled and editing gestures have no effect; the user can still select shapes, copy them, export and print. Switching to another page restores normal editing there. To make changes, the user right-clicks the tab, chooses "Unlock page" and confirms. After the file is saved, reopening it, or opening it on another computer, shows the page locked.

### File Format

```
<mxfile ...>
  <diagram id="..." name="Architecture overview" locked="1">...</diagram>
  <diagram id="..." name="Work in progress">...</diagram>
</mxfile>
```

- `locked="1"` on a `diagram` element marks that page as locked.
- An unlocked page has no `locked` attribute. Unlocking removes it.
- The page content inside the `diagram` element is exactly what it would be without the lock.
- Readers that do not know the attribute ignore it.
- The whole-file `locked` attribute on `mxfile` is unrelated and unchanged.

### User Impact

Users can protect finished pages without losing the ability to edit the rest of the diagram. Users who never lock a page see only two new menu items. Desktop and cloud users see no change beyond what the shared web app code shows them.

## Functional Requirements

### FR-1

The page tab context menu shows "Lock page" for an unlocked page and "Unlock page" for a locked page. The item is shown only when the diagram is editable; it is hidden in read-only files, viewer, lightbox and embed modes that do not allow editing.

### FR-2

Choosing "Lock page" locks that page at once, without a prompt. It works for any page, not only the current one.

### FR-3

Choosing "Unlock page" asks "Unlock this page?" with the app's existing confirm prompt. The page is unlocked only if the user confirms.

### FR-4

A locked page shows a lock icon on its tab, next to the page name, with the tooltip "Locked". The icon is shown in every UI theme that shows page tabs, and also for pages whose tab is not the current one.

### FR-5

On a locked page the following do not change the page: adding shapes (Insert menu, shape libraries, drag and drop, paste, duplicate shapes, templates, double-click on the background), moving and resizing, deleting and cutting, editing text and labels, changing styles, Edit Data, Edit Link, Edit Tooltip, Arrange actions (align, distribute, group, ungroup, order, layouts), layers (add, delete, rename, reorder, show/hide, lock), Find and Replace's replace actions, and the cell-level Lock/Unlock action. The controls for these actions are disabled while the locked page is shown.

### FR-6

On a locked page the page settings do not change: background colour and image, grid, guides, page view, page size, page scale and the page's shadow and other diagram-wide style options.

### FR-7

On a locked page Rename and Delete are disabled in the page tab context menu and everywhere else they are offered. Move (reorder pages) and Duplicate work. The copy made by Duplicate is unlocked.

### FR-8

On a locked page the following work as on an unlocked page: selecting shapes (click, rubber band, Select All, Select Vertices/Edges), copying (Copy, Copy as Image, Copy as SVG), exporting (all export formats of the File menu, for the locked page and for all pages), printing, zooming, panning, following links, opening tooltips, switching pages, and Find (without replace).

### FR-9

Undo and redo never change a locked page. Locking and unlocking are not added to the undo history. Changes made before the page was locked cannot be undone while it is locked.

### FR-10

Changes on other, unlocked pages work as before while some pages are locked.

### FR-11

Locking and unlocking mark the file as changed. The lock state is written with the next save, in the form of File Format. Autosave, where the storage uses it, saves it like any other change.

### FR-12

Opening a file shows every page with `locked="1"` as locked. The lock state survives save and reopen, Save as, and opening the file on another computer or by another user.

### FR-13

A file without any `locked` attribute on its `diagram` elements opens and saves byte for byte as before (apart from changes the user makes).

### FR-14

The whole-file lock (`locked` on `mxfile`) and the cell-level lock (`locked` style of a shape) keep their current behaviour. A page lock does not change the `locked` style of any shape on the page, and unlocking a page does not unlock any shape.

### FR-15

When the user tries to edit on a locked page through a gesture that has no disabled control (for example a double-click on a shape or a key press), nothing changes and the hint "This page is locked. Right-click its tab to unlock it." is shown, at most once per page switch.

### FR-16

All new user-visible text is English and comes from the app's existing strings resource:

- Menu item: "Lock page"
- Menu item: "Unlock page"
- Confirmation: "Unlock this page?"
- Tab tooltip: "Locked" (existing string)
- Hint: "This page is locked. Right-click its tab to unlock it."

## User Flow

### Main Flow

1. User opens a multi-page diagram in the web app.
2. User right-clicks the tab of the "Architecture overview" page and chooses "Lock page".
3. System shows a lock icon on that tab and marks the file as changed.
4. User saves the file.
5. User selects shapes on the locked page, copies them and exports the page as PNG; all of this works.
6. User tries to drag a shape and to delete it; nothing changes and the hint is shown.
7. User switches to another page and edits it normally.
8. User reopens the file later, or a colleague opens the shared file; the page is still locked.

### Alternative Flows

#### AF-1

User needs to change a locked page. User right-clicks its tab, chooses "Unlock page" and confirms. The lock icon disappears, editing works, and the file is marked as changed.

#### AF-2

User chooses "Unlock page" and cancels the confirmation. The page stays locked and nothing changes.

#### AF-3

User duplicates a locked page. The copy is unlocked and editable; the original stays locked.

#### AF-4

The file is read-only as a whole. The page tab menu shows neither "Lock page" nor "Unlock page"; locked pages still show their lock icon.

## Business Rules

### BR-1

A page lock prevents accidental changes. It is not access control: any user who can edit the file can unlock the page.

### BR-2

Nothing on a locked page changes until it is unlocked: its shapes, its layers, its name, its settings, and its existence.

### BR-3

Read-only actions are never blocked by a page lock.

### BR-4

The lock state is part of the file and travels with it.

### BR-5

Unlocking always needs a confirmation; locking never does.

### BR-6

A page lock, the whole-file lock and the cell-level lock are independent of each other.

## Scope

### In Scope

- "Lock page" and "Unlock page" in the page tab context menu.
- Lock icon and tooltip on the tab of a locked page.
- Editing guards for the content and settings of a locked page, for every editing path of the web app.
- Disabling Rename and Delete for a locked page.
- Storing the lock state on the `diagram` element in the `.drawio` file.
- Hint on a blocked edit gesture.
- English strings for anything new the user sees.

### Out of Scope

- The desktop (Electron) app.
- Google Drive, OneDrive, GitHub and other cloud storage integrations.
- Passwords, roles or any permission model for locking or unlocking.
- Locking several pages at once, or locking all pages.
- Locking from places other than the page tab context menu (for example the File menu, the Format panel or the Pages panel of other themes), unless Discovery finds that a theme has no page tabs.
- Recording who locked a page or when.
- Preventing a locked page from being changed by editing the `.drawio` file outside the app.
- Keeping the lock when an older version of the app saves the file.
- Translations other than English.

## User Interface Considerations

### Entry Point

Right-click (or long press on touch devices) on a page tab.

### UI Changes

- **New actions:** "Lock page" and "Unlock page" in the page tab context menu, placed before Rename.
- **New controls:** A lock icon on the tab of a locked page, with the tooltip "Locked".
- **New pages or dialogs:** None. Unlock uses the app's existing confirm prompt.
- **Modified existing components:** On a locked page the toolbar, menus, Format panel, shape libraries and page tab menu show editing controls as disabled, the same way they appear for a read-only diagram.

### Validation

- **Input validation:** None; the feature adds no free-text input.
- **Selection rules:** "Lock page" only for unlocked pages; "Unlock page" only for locked pages; neither in a read-only diagram.
- **Business validation:** Unlocking asks for confirmation (FR-3).

### Error Handling

- **Validation messages:** The hint of FR-15 on a blocked edit gesture.
- **Error scenarios:** An unknown value of `locked` on a `diagram` element (anything other than `1`) is treated as unlocked and kept unchanged on save.
- **Recovery behavior:** None needed; a locked page can always be unlocked from its tab.

## Permissions and Security

### Access Requirements

Anyone who can edit the diagram in the web app can lock and unlock its pages.

### Authorization Rules

None. The lock is not tied to a user.

### Security Considerations

- The lock is not a protection against intent: the file can be changed in another tool, by an older app version, or by unlocking the page. The UI does not call it secure.
- No data is sent to a server; the lock state lives in the file.

## Edge Cases

### EC-1

The file has only one page and it is locked. Expected: the page cannot be edited, renamed or deleted; a new page can still be added and edited.

### EC-2

All pages are locked. Expected: no page can be edited; adding a new page works and the new page is unlocked.

### EC-3

The user edits a page, locks it, and presses Undo. Expected: the page does not change.

### EC-4

The user locks a page that is not the current page. Expected: the lock applies; the current page stays editable.

### EC-5

The clipboard holds shapes and the user pastes on a locked page. Expected: nothing is pasted; the hint is shown.

### EC-6

The user drags a shape from a library or a file from the desktop onto a locked page. Expected: nothing is added.

### EC-7

A shape on a locked page is in edit mode (text editor open) when the page is locked, for example through real-time collaboration. Expected: the edit is cancelled and the text is unchanged.

### EC-8

Two users edit the same file in real-time collaboration and one locks a page. Expected: the other user sees the lock icon and the page becomes read-only for them after the change arrives. Discovery confirms how page attributes are synchronised.

### EC-9

A locked page contains shapes with the cell-level `locked` style. Expected: after unlocking the page, those shapes are still locked.

### EC-10

The file is opened in an older version of the app. Expected: the page is editable there; if that version saves the file, the lock may be lost. Accepted.

### EC-11

The user exports "All pages" or prints all pages while one is locked. Expected: the locked page is included as usual.

### EC-12

The `locked` attribute holds a value other than `1`. Expected: the page is unlocked; the value is kept on save.

## Non-Functional Requirements

### Performance

Switching to a locked page, and editing actions on unlocked pages, are not noticeably slower than today. The lock check is a flag lookup, not a scan of the page.

### Reliability

No editing path, including undo, redo and paste, changes a locked page. A failure in the lock code never prevents a file from opening.

### Compatibility

Files with locked pages open in the app with the lock. Files without locked pages behave as in FR-13. Older app versions open files with locked pages as normal editable pages.

### Accessibility

The lock icon has an accessible name ("Locked"). Disabled controls use the app's existing disabled styling and are reported as disabled to assistive technology.

### Privacy

No data is sent to a server.

## Technical Considerations

### Impacted Components

- **UI:** Yes. Discovery names the files. The areas are: page tab menu and page tab rendering (`diagramly/Pages.js` and theme overrides); editing guards on the graph and the actions; page settings; the file format code that writes and reads `diagram` elements; the strings resource.
- **Backend:** None.
- **Database:** None. Data lives in the `.drawio` file.
- **APIs:** None.
- **Integrations:** None changed. Cloud storage integrations and the desktop app are verified unchanged from the diff.

### Dependencies

- The existing page tab context menu.
- The existing read-only handling of the graph and the UI.
- The `.drawio` file format and its `diagram` element.
- The existing confirm prompt.

### Risks

- **Technical:** Editing paths are many (menus, shortcuts, Format panel, libraries, paste, drop, plugins, Find and Replace, undo). A guard placed only on the UI misses some of them. The guard must sit where every change to the page passes.
- **Technical:** The name `locked` is already used for the whole file and for shapes. Mixing them up would lock or unlock the wrong thing.
- **Technical:** Disabling the graph on a locked page could also disable selection or copy, which must keep working.
- **Technical:** The undo history spans pages; undoing across a locked page needs care.
- **Business:** Users may take the lock for a security feature. The wording avoids "protected" and "secure".
- **Operational:** Older app versions drop the lock when they save.

### Assumptions

- Unknown attributes on the `diagram` element are kept by the current file writer, or the writer can keep them with a small change. Discovery confirms it.
- The app's existing read-only behaviour can be applied to one page without reloading the file. Discovery confirms it.
- Source changes are checked with `?dev=1`, which loads the individual source files; without it the app runs the built script and shows none of the changes.
- User-visible text comes from the app's strings resource.

## Verification

### Environment

- Serve the web app folder with a static server and open it with `?dev=1` in a headless Chromium browser driven by a script. Reuse the existing harness in `drawio-clean/test` where possible.
- No Google Drive account and no desktop build are available. "Cloud and desktop unchanged" is proven from the diff, not by running them.
- Each check commits its own evidence (screenshot, output file) right after it runs. A check with no evidence counts as not run.

### Rules for Checks

- Drive the real UI: right-click the real page tab, use the real menus, toolbar, Format panel, keyboard shortcuts and drag and drop. Do not call internal functions in place of user actions.
- For "nothing changes", compare the XML of the locked page before and after each attempted edit, byte for byte.
- Read the saved file as text and check the `locked` attribute of each `diagram` element; do not infer it from the UI.
- Run every edit path listed in FR-5, FR-6 and FR-7 on a locked page, each with its own before/after comparison, and the same path on an unlocked page as a control that does change it.
- For read-only actions, check that the clipboard and each export output contain the locked page's shapes.
- For the diff against `main`: list the changed files and confirm that no cloud integration, sync or desktop file is among them and that no changed line is whitespace-only.

### Test Data

- A three-page device file with shapes, layers, a background colour and a link on each page.
- A file in which one page holds shapes with the cell-level `locked` style.
- A file saved from `main` before the change, with no page locks.
- A file with a `diagram` element whose `locked` attribute holds `true`.

## Acceptance Criteria

### AC-1

**Given** an editable diagram with several pages

**When** the user right-clicks the tab of an unlocked page and chooses "Lock page"

**Then** the page is locked without a prompt, its tab shows a lock icon with the tooltip "Locked", and the file is marked as changed

### AC-2

**Given** a locked page

**When** the user right-clicks its tab and chooses "Unlock page"

**Then** the prompt "Unlock this page?" is shown; on confirm the page is unlocked and the icon disappears; on cancel nothing changes

### AC-3

**Given** a locked page

**When** the user tries each editing path of FR-5 and FR-6

**Then** the page's XML is unchanged after every attempt, and the same path on an unlocked page changes that page

### AC-4

**Given** a locked page

**When** the user selects shapes, copies them, exports the page in every File > Export format, and prints it

**Then** each action works and its output contains the locked page's shapes

### AC-5

**Given** a locked page

**When** the user opens its tab menu

**Then** Rename and Delete are disabled, Move and Duplicate work, and the copy made by Duplicate is unlocked

### AC-6

**Given** a page that was edited and then locked

**When** the user presses Undo and Redo, several times

**Then** the locked page does not change

### AC-7

**Given** a file with a locked page

**When** the user saves, closes and reopens it

**Then** the saved file has `locked="1"` on that page's `diagram` element and on no other, and the page opens locked

### AC-8

**Given** a file saved from `main` before the change

**When** the user opens and saves it without changes

**Then** the saved content is the same as before and no page is locked

### AC-9

**Given** a locked page with shapes that have the cell-level `locked` style, in a file without the whole-file lock

**When** the user unlocks the page

**Then** those shapes are still locked, and the `mxfile` element has no new `locked` attribute

### AC-10

**Given** a read-only diagram

**When** the user right-clicks a page tab

**Then** neither "Lock page" nor "Unlock page" is shown, and locked pages still show their lock icon

### AC-11

**Given** a locked page

**When** the user double-clicks a shape or presses Delete

**Then** nothing changes and the hint "This page is locked. Right-click its tab to unlock it." is shown once

### AC-12

**Given** the change as a diff against `main`

**When** the changed files are listed

**Then** all of them are under `drawio-clean/src/main/webapp/js` or the strings resource, no cloud integration, sync or desktop file is among them, and no changed line is whitespace-only

## Open Questions

### Question 1

UX: Should Delete of a locked page be blocked, or allowed with a confirmation? Default if not answered: blocked until the page is unlocked.

### Question 2

UX: Should the copy made by Duplicate keep the lock? Default if not answered: the copy is unlocked, because the user duplicates a page to work on it.

### Question 3

UX: Should Unlock ask for confirmation, or is the menu item deliberate enough? Default if not answered: confirmation, as in FR-3.

### Question 4

UX: Should layer visibility (show/hide) stay available on a locked page, since it is often used to view a diagram? It is saved in the file. Default if not answered: blocked, like every other change to the page.

### Question 5

UX: Is the hint of FR-15 wanted, or are disabled controls enough? Default if not answered: show the hint.

## Definition of Done

- [ ] Functional requirements FR-1 to FR-16 implemented
- [ ] Acceptance criteria AC-1 to AC-12 satisfied, each with committed evidence
- [ ] Lock state stored on the `diagram` element and kept through save and reopen
- [ ] Every editing path of FR-5 to FR-7 proven blocked on a locked page, with an unlocked control
- [ ] Selection, copy, export and print proven to work on a locked page
- [ ] Whole-file lock and cell-level lock verified unchanged
- [ ] Cloud-backed files and the desktop app verified unchanged from the diff
- [ ] Diff holds no unrelated and no whitespace-only line
- [ ] New strings added to the strings resource
- [ ] Code review completed
- [ ] QA validation completed
