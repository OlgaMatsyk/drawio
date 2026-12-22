# Feature Specification: Page Lock

Status: written
Pass: 1

Feature file: features/Feature Page Lock.md
Discovery: discovery/page_lock-discovery.md
Target: drawio web app (front), target branch dev

## Purpose

A user can mark one page of a multi-page diagram read-only, so that an approved page cannot be changed by accident while the other pages stay editable. The lock is an accident guard only: it is not access control, has no password and no permission check, and any user who can edit the file can unlock the page.

## Requirements

### FR-001 Lock action on the page tab menu

The page tab context menu shows "Lock page" on an unlocked page and "Unlock page" on a locked page. The menu is the existing page tab menu; no second menu is introduced. Lock page and Unlock page are shown only when the diagram is editable.
Covers: AC-1, AC-10

### FR-002 Locking without a prompt

Choosing "Lock page" locks that page at once without any prompt. It applies to any page of the file, not only the current page.
Covers: AC-1

### FR-003 Unlocking with confirmation

Choosing "Unlock page" asks the user "Unlock this page?" through the app's existing confirmation prompt. The page is unlocked only when the user confirms; cancelling leaves the page locked and changes nothing.
Covers: AC-2

### FR-004 Lock indication on the tab

A locked page shows a lock icon on its tab next to the page name, with the tooltip "Locked" and the accessible name "Locked". The icon is shown in every interface theme that shows page tabs, and on tabs that are not the current tab.
Covers: AC-1, AC-2, AC-10

### FR-005 Editing is refused on a locked page

While a page is locked, every change to its content is refused, whatever the editing path: adding shapes (menus, shape libraries, drag and drop from libraries or from the desktop, paste, duplicate, templates, double-click on the background), moving and resizing, deleting and cutting, editing text and labels, changing styles, Edit Data, Edit Link, Edit Tooltip, arrange actions (align, distribute, group, ungroup, order, layouts), layer actions (add, delete, rename, reorder, show or hide, lock), Find and Replace replace actions, and the cell-level lock action. The controls for these actions are disabled while the locked page is shown.
Covers: AC-3

### FR-006 Page settings are refused on a locked page

While a page is locked, its settings do not change: background colour and image, grid, guides, page view, page size, page scale, and the other diagram-wide style options of the page.
Covers: AC-3

### FR-007 Page-level actions on a locked page

On a locked page, Rename and Delete are disabled in the page tab menu and everywhere else they are offered. Move (reordering pages) and Duplicate work. The copy made by Duplicate is unlocked; the original stays locked.
Covers: AC-5

### FR-008 Read-only actions work on a locked page

On a locked page the following work as on an unlocked page: selecting shapes (click, rubber band, Select All, select vertices or edges), copying (Copy, Copy as Image, Copy as SVG), exporting (every export format of the File menu, for the locked page and for all pages), printing, zooming, panning, following links, opening tooltips, switching pages, and Find without replace.
Covers: AC-4

### FR-009 Undo and redo never change a locked page

Undo and redo never change a locked page. Locking and unlocking are not recorded in the undo history. Changes made to a page before it was locked cannot be undone while it is locked.
Covers: AC-6

### FR-010 Other pages are unaffected

Changes on unlocked pages work as before while other pages of the same file are locked.
Covers: AC-3

### FR-011 Lock changes mark the file as modified

Locking and unlocking mark the file as changed. The lock state is written with the next save, including autosave where the storage uses it.
Covers: AC-1, AC-2, AC-7

### FR-012 Lock state is stored in the file

The lock state is stored as the attribute `locked="1"` on the page's `diagram` element, and an unlocked page has no such attribute. Opening a file shows each page with that value as locked. The state survives save, reopen, Save as, and opening the file on another computer or by another user.
Covers: AC-7

### FR-013 Files without page locks are unchanged

A file with no `locked` attribute on its `diagram` elements opens and saves with the same content as before, apart from changes the user makes.
Covers: AC-8

### FR-014 Other lock kinds are independent

The whole-file lock (`locked` on the `mxfile` element) and the cell-level lock (the `locked` style of a shape) keep their current behaviour. A page lock does not change the cell-level lock of any shape on the page, and unlocking a page does not unlock any shape or the whole file.
Covers: AC-9

### FR-015 Hint on a refused gesture

When a user attempts an edit on a locked page through a gesture that has no disabled control (for example a double-click on a shape or a key press), nothing changes and the hint "This page is locked. Right-click its tab to unlock it." is shown, at most once per page switch.
Covers: AC-11

### FR-016 English strings

All new user-visible text is English and is taken from the app's existing strings resource: "Lock page", "Unlock page", "Unlock this page?", "Locked" (existing), and the hint of FR-015.
Covers: AC-1, AC-2, AC-11

### FR-017 Scope of the change

The change touches only the page, editing, file-format and strings code of the web app under `src/main/webapp/js`, the strings resource, and the test harness folders `test/unit/`, `test/e2e/` and `test/fixtures/` with the test package file `test/package.json` (the harness of Q4, Q6 and Q7). The one exception under `src/main/webapp/js` is the collaboration sync code, `src/main/webapp/js/diagramly/DiffSync.js`, which may change only to carry the page lock as a page attribute update (EC-8). It contains no unrelated line and no whitespace-only line. The desktop application and the cloud storage integrations are not changed. AC-12 as the analyst wrote it lists neither the test folders nor the sync file; both exceptions are the documented defaults (Q4, Q10) and are kept only until a person answers them.
Covers: AC-12

### FR-018 Security wording

The product describes the lock as protection against accidental changes. No text, dialog or documentation of this feature calls it secure or a permission.
Covers: AC-12

## Edge Cases

- A file with one page that is locked: the page cannot be edited, renamed or deleted; a new page can be added and edited (FR-005, FR-007, FR-010).
- All pages locked: no page can be edited; a new page added to the file is unlocked (FR-010).
- Locking a page other than the current one: the lock applies and the current page stays editable (FR-002, FR-010).
- A page locked while a text editor is open on one of its shapes: the edit is cancelled and the text is unchanged (FR-005).
- Real-time collaboration: a lock made by one user is seen by the other users of the file and the page becomes read-only for them after the change arrives. Assumption taken from the analyst's expectation (see Assumptions).
- Cell-level locked shapes on a page that is then unlocked remain locked (FR-014).
- A file opened in an older version of the app: the page opens editable there; a save by that version may drop the lock. Accepted (FR-012, Out of Scope).
- Export of all pages or printing of all pages while one page is locked: the locked page is included as usual (FR-008).
- A `locked` attribute on a `diagram` element with a value other than `1`: the page is unlocked, and the value is kept unchanged on save.

## Non-Functional Requirements

- **Performance:** the lock check is a flag lookup; switching pages and editing unlocked pages are not noticeably slower than today.
- **Reliability:** no editing path, including undo, redo and paste, changes a locked page; a failure in the lock code never prevents a file from opening.
- **Compatibility:** files without locks behave as in FR-013; files with locks open with the lock in this app.
- **Accessibility:** the lock icon has an accessible name; disabled controls use the app's existing disabled styling and are reported as disabled.
- **Privacy:** no data is sent to a server; the lock state lives in the file.

## Scope

In scope: the Lock page and Unlock page items of the page tab menu; the lock icon and its tooltip; the editing refusals of FR-005 to FR-007 and FR-015; storage of the lock in the file (FR-012); the strings in FR-016.

Out of scope: the desktop application; Google Drive, OneDrive, GitHub and other cloud storage integrations; passwords, roles or any permission model; locking several pages or all pages at once; locking from places other than the page tab menu; recording who locked a page and when; preventing edits made to the `.drawio` file outside the application; keeping the lock when an older app version saves the file; translations other than English.

## Assumptions

- The analyst's open questions in the feature file are taken at their stated defaults: Delete of a locked page is blocked (FR-007); Duplicate makes an unlocked copy (FR-007); Unlock asks for confirmation (FR-003); show and hide of layers is blocked on a locked page (FR-005); the hint of FR-015 is shown.
- Real-time collaboration (EC-8 in the feature file) is specified as propagation of the lock to other users; the discovery's default of checking the lock on load only is not taken, because the analyst's edge case expects the change to arrive.
- Undo scope (discovery Question 1): undo and redo are blocked only for changes on the locked page; other pages keep their undo (FR-009, FR-010).
- Test harness (discovery Question 2): the story adds a browser-driven check set (Playwright) for the checks of quickstart.md, as the BA task expects; manual checks are recorded only where the harness cannot show the case.
- Location of the code (see Clarifications): the web app code is under src/main/webapp/js of the drawio repository.

## Clarifications

Q: Which folder holds the web app code named as drawio-clean/src/main/webapp/js in the feature file (AC-12)? A: src/main/webapp/js of the drawio repository, which is the only such folder. Source: default, not answered yet.

Q: Must a lock made by one user reach the other users of the file during the session (EC-8)? A: yes, the lock propagates during the session; checking on load only is not taken. Source: default, not answered yet (status.md Q2). The discovery's default was checking on load only; this takes the opposite, because EC-8 of the BA task expects the change to arrive.

Q: When a page is locked, is undo blocked for the whole file or only for changes on that page? A: only for changes on the locked page (FR-009). Source: discovery default, not answered yet.

Q: Does the story add a browser-driven test harness? A: yes, Playwright under test/ as the BA task expects. Source: discovery default, not answered yet.

Q: May the collaboration sync file DiffSync.js change, which AC-12 does not list, so that the lock reaches other users (EC-8)? A: yes, only to carry the page lock as a page attribute update (FR-017). Source: default, not answered yet (status.md Q10).

Q: Is the test harness (test/unit/, test/e2e/, test/fixtures/, test/package.json) allowed under AC-12, which lists no test/ paths? A: yes, FR-017 allows exactly those paths for the harness of Q4, Q6 and Q7. Source: default, not answered yet (status.md Q11).

## Key Entities

- **Page:** a `diagram` element of the file. Attributes: name, identifier and the lock state of FR-012. Content is unchanged by the lock.
- **Lock state:** locked or unlocked, per page. Independent of the whole-file lock and of the cell-level lock.

## Traceability
- AC-1: FR-001, FR-002, FR-004, FR-011, FR-016
- AC-2: FR-003, FR-004, FR-011, FR-016
- AC-3: FR-005, FR-006, FR-010
- AC-4: FR-008
- AC-5: FR-007
- AC-6: FR-009
- AC-7: FR-011, FR-012
- AC-8: FR-013
- AC-9: FR-014
- AC-10: FR-001, FR-004
- AC-11: FR-015, FR-016
- AC-12: FR-017, FR-018
