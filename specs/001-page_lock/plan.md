# Implementation Plan: Page Lock

Spec: spec.md (AC-1 to AC-12, FR-001 to FR-018)
Discovery: discovery/page_lock-discovery.md
Repository: drawio (front), target dev, story branch page_lock

## Approach

The lock is a flag on the page's `<diagram>` element, read and written through the existing `DiagramPage` wrapper (src/main/webapp/js/diagramly/Pages.js). The page menu and the tab rendering get the new items and icon. Editing is refused per cell for the current page through the editability predicates, not through `graph.isEnabled`, because `graph.isEnabled` also disables selection, copy and export, which must keep working (FR-008; Q5). Undo and redo are guarded per edit (Q9). Collaboration carries the flag as a page attribute, as `viewBox` already is (Q8). No file outside the listed paths changes (FR-017); the one exception is DiffSync.js, which changes only to carry the lock attribute (Q10, FR-017 as amended in spec pass 2).

The web application is run from source with `index.html?dev=1` (main.js calls `App.main()` directly in dev mode and the page loads the source scripts), so no ant build, no Java and no minified bundle is needed for the checks.

## Tests

### drawio
- Unit tests: Node built-in test runner (`node:test`, Node 20 is in the image) - folder test/unit/ - install: none - run: `node --test test/unit/` - to add: no runner exists in the repository; the built-in runner needs no install and is not shipped. The unit tests load the lock accessor and the page-state helpers from src/main/webapp/js/diagramly/Pages.js in a `vm` context with stubbed `mxUtils` and `Editor` globals (Q6).
- Integration tests: Playwright with Chromium - what they run against: the web app served from src/main/webapp by a static server started by Playwright's `webServer` (python3 http.server), opened with `?dev=1`, with the fixtures of quickstart.md - folder test/e2e/ with its own test/package.json - install: `cd test && npm install && npx playwright install --with-deps chromium` (browser cache under /workdir) - run: `cd test && npx playwright test` - to add: no browser test harness exists; the story adds it as the BA task requires (Q7).
- Outside the Factory: none. Every part of the drawio web app runs in the execution image's browser. The desktop application and the cloud integrations are not built or run (out of scope, FR-017).

Test files live only under test/ at the repository root. The build (etc/build) reads src/main/webapp and does not pick them up, so nothing shipped changes.

## Changes

### drawio
- S1: Page lock flag: read and write `locked="1"` on the page's `diagram` element through DiagramPage (isPageLocked, setPageLocked); any other value is read as unlocked and kept unchanged on save; separate from `<mxfile locked>` and the cell `locked` style - paths: src/main/webapp/js/diagramly/Pages.js (lines 14-22 and 59-191) - covers: AC-7, AC-8, AC-9
- S2: Lock page and Unlock page items in the page tab menu (shown only when the diagram is editable); unlock asks "Unlock this page?" through the existing confirm helper; lock changes mark the file modified - paths: src/main/webapp/js/diagramly/Pages.js (createPageMenu, 4454-4487), src/main/webapp/js/diagramly/Menus.js (action definitions, 337-347) - covers: AC-1, AC-2, AC-10
- S3: Lock icon on a locked tab next to the name, with tooltip and accessible name "Locked", on tabs that are not current, in every theme that shows page tabs: the default theme through createTabForPage, the tab code all themes share, and the simple and sketch themes through their footer page menu - paths: src/main/webapp/js/diagramly/Pages.js (createTabForPage, 4097), src/main/webapp/js/diagramly/Simple.js (footer page menu of the simple and sketch themes, 108-112) - covers: AC-1, AC-2, AC-10
- S4: Editing refused on the current page when it is locked: (a) the per-cell predicates (isCellEditable, isCellMovable, isCellResizable, isCellDeletable) and the page-level change checks for styles, page settings and layers return false; (b) insertions are refused: every insertion of cells (add from menus, shape libraries, drag and drop, paste, duplicate, templates, double-click on the background) goes through the Graph cell-insert path, which is guarded so that nothing is added to a locked page; (c) the add-layer action (Dialogs.js 5645 menu item and the layer actions in Actions.js) is disabled on a locked page; the controls of all these actions are disabled while the locked page is shown; selection, copy, export, zoom, pan and links are not touched - paths: src/main/webapp/js/grapheditor/Graph.js (isCellEditable, 34440, and the predicate overrides next to it; an override of addCells, the insertion path of paste, drop, templates and duplicate), src/main/webapp/js/diagramly/EditorUi.js (page lock predicate and graph enablement hooks, near 22298), src/main/webapp/js/grapheditor/Actions.js (enable state of arrange, layer, insert and cell-lock actions), src/main/webapp/js/grapheditor/Dialogs.js (add-layer menu item, 5645) - covers: AC-3, AC-4
- S5: Rename and Remove disabled for a locked page in the page tab menu and wherever offered; Move kept; Duplicate makes an unlocked copy and keeps the original locked - paths: src/main/webapp/js/diagramly/Pages.js (removePage 2390, duplicatePage 2451, renamePage 2637, createPageMenu 4454-4487) - covers: AC-5
- S6: Undo and redo never change a locked page; lock and unlock are not recorded in the undo history; undo of edits on unlocked pages works - paths: src/main/webapp/js/diagramly/EditorUi.js (undo and redo enablement and handlers), src/main/webapp/js/grapheditor/Actions.js (undo and redo actions) - covers: AC-6
- S7: A lock change reaches other collaborators as a page attribute update, the way viewBox is sent, so the other users see the page read-only; the change in this file is limited to the lock attribute (FR-017, Q10) - paths: src/main/webapp/js/diagramly/DiffSync.js (page attribute sync, 663 and 799) - covers: AC-1, AC-7
- S8: Hint "This page is locked. Right-click its tab to unlock it." on a refused gesture with no disabled control, once per page switch - paths: src/main/webapp/js/grapheditor/Graph.js (refusal hook used by S4), src/main/webapp/js/diagramly/EditorUi.js (page switch resets the once-flag) - covers: AC-11
- S9: English strings "Lock page", "Unlock page", "Unlock this page?", the hint of S8, and "Locked" reused; wording with no "secure" or "permission" - paths: src/main/webapp/resources/dia.txt - covers: AC-1, AC-2, AC-11, AC-12
- S10: Test harness: node:test unit tests of the lock accessor and page-state helpers, Playwright config and e2e specs, and the .drawio fixtures of quickstart.md; no file under src/ or etc/ - paths: test/unit/, test/e2e/, test/fixtures/, test/package.json - covers: AC-12
