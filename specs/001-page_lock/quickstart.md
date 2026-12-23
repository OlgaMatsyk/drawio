# Quickstart: Page Lock

Run the web app from source: serve src/main/webapp (static server) and open `index.html?dev=1`. No build is needed.

## Checks
- T1: open the three-page fixture, right-click the tab of page 2, choose "Lock page"; the tab shows the lock icon, its tooltip and accessible name read "Locked", the file shows as modified, and no prompt appears - evidence: screenshot - covers: AC-1
- T2: right-click the locked tab, choose "Unlock page"; the prompt "Unlock this page?" appears; Cancel keeps the page locked and the icon shown; repeat and confirm, the icon is gone - evidence: screenshot - covers: AC-2
- T3: on a locked page (page 2 of the three-page fixture), try each refused path, one case per group; in each case the control is disabled or the gesture shows the hint, and the model XML of page 2 is unchanged. The same path is then run on page 1 (unlocked) as the control, and its XML changes there, so a refusal is not mistaken for a broken path - evidence: test output - covers: AC-3
  - insert: Insert menu shape, shape library click and drag, drag from the desktop, paste, Duplicate of a cell, template insert, double-click on the background
  - edit: move, resize, delete, cut, edit text and label, change style, Edit Data, Edit Link, Edit Tooltip
  - arrange: align, distribute, group, ungroup, order (front, back), layouts
  - layers: add, delete, rename, reorder, show or hide, lock
  - cell lock: the cell-level lock action on a shape
  - replace: Find and Replace, replace action
  - page settings: background colour, background image, grid, guides, page view, page size, page scale, shadow
- T4: on a locked page, select all, rubber band, copy, Copy as Image, Copy as SVG, every export format, print, zoom, pan, follow a link, show a tooltip, switch page and Find without replace all work; the exported SVG and the exported XML contain the rectangle of the locked page - evidence: test output - covers: AC-4
- T5: on a locked page, the tab menu has Rename and Remove disabled and Move enabled; Duplicate creates a copy that is unlocked while the original stays locked - evidence: test output - covers: AC-5
- T6: make an edit on page 1, lock page 2; undo on page 2 does nothing and shows the hint; undo on page 1 undoes the edit; lock and unlock do not appear in the undo history - evidence: test output - covers: AC-6
- T7: lock page 2, save, reopen the file; the `diagram` element of page 2 carries `locked="1"` and page 1 has no `locked` attribute; after reopening, page 2 opens locked (its tab shows the icon and its menu offers Unlock page) - evidence: api - covers: AC-7
- T8: open a file with no `locked` attribute on any `diagram`, save without edits; the XML matches the input apart from the save header - evidence: api - covers: AC-8
- T9: lock page 2 while a shape on it has the cell-level `locked` style; unlock the page; the shape is still locked; the whole-file lock is unchanged - evidence: test output - covers: AC-9
- T10: in the default theme and in the simple and the sketch themes, a locked tab shows the icon and the tab menu shows Lock page or Unlock page; on a read-only diagram (opened without edit rights) the tab menu of a locked tab shows neither Lock page nor Unlock page, and the lock icon still shows - evidence: screenshot - covers: AC-10
- T11: double-click a shape on a locked page, and press Delete with it selected; the hint appears; a second refused gesture on the same page shows no second hint; after switching page and back the hint may show again - evidence: test output - covers: AC-11
- T12: `git diff --stat origin/dev...HEAD` lists only the paths of S1 to S10 (the test folders test/unit/, test/e2e/, test/fixtures/ and test/package.json included, per FR-017); `git diff --check origin/dev...HEAD` is clean; `git diff origin/dev...HEAD` has no added line with "secure" or "permission" in the lock text - evidence: api - covers: AC-12
- T13: a lock change made by one client is sent as a page attribute update in the DiffSync output (`locked` attribute with value "1"), and applying that update in a second client shows the page locked and its tab with the icon; no other attribute of the page changes - evidence: test output - covers: AC-1, AC-7

## Test data
- test/fixtures/three-pages.drawio: three `diagram` elements, each with one rectangle; no `locked` attribute. Created by Implement and committed with the tests.
- test/fixtures/page-locked.drawio: the same file with `locked="1"` on the second `diagram` element; a cell with the `locked=1` style on page 2.
- test/fixtures/page-locked-other-value.drawio: `locked="2"` on a `diagram`, read as unlocked and kept on save (AC-8 edge).
- The Playwright tests load the fixtures through `index.html?dev=1#R{encoded}` or by the file open path of the app, then read the page state through `ui.pages` in `page.evaluate`.
