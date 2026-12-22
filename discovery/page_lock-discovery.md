# Brownfield Feature Discovery: Page Lock

Status: needs answer
Pass: 1

## Discovery Context
### Feature Name
Page Lock
### Source Feature Definition
features/Feature Page Lock.md
### Discovery Goal
Which code paths a per-page `locked="1"` flag on the `<diagram>` element touches, where editing can be refused for a single page, and what the execution image must provide for later steps.
### Repository Information
- Repository: drawio, https://github.com/OlgaMatsyk/drawio
- Branch: dev (target), story branch page_lock
- Commit/SHA: c72c9a98b7a6ce392556ed04c05e0ff19f43f5c3 (origin/dev at discovery start)
- Discovery Date: 2026-12-22

## Executive Summary
### Implementation Feasibility
Medium Complexity: the page model and tab menu are clear, but the editing guard must cover every path that changes the current page, and the current guard is per graph, not per page.
### Recommended Approach
Store the flag on the page's `<diagram>` node through the existing `DiagramPage` wrapper, toggle it from the existing page tab menu, and show the lock icon in the tab rendering. Block edits by extending the existing graph enabled check (`EditorUi.prototype.isLocked` / `graph.isEnabled` wrapper) so it also returns false while the current page is locked, and leave read-only actions enabled. Undo and page-switch handling need a separate look before implementation. Phases: (1) storage and menu, (2) editing guard, (3) tab icon and hint.
### Estimated Change Surface
Medium: about six files under `src/main/webapp/js` (`diagramly/Pages.js`, `diagramly/EditorUi.js`, `diagramly/Menus.js`, `diagramly/DrawioFile.js` read only, `grapheditor/Graph.js`, `grapheditor/Actions.js`) plus `src/main/webapp/resources/dia.txt`.

## Architecture Overview
### Relevant Domains
- Page model and file I/O: `diagramly/Pages.js` (DiagramPage wrapper), `diagramly/EditorUi.js` (load and save), `diagramly/DiffSync.js` (multi-page parsing).
- Page tabs and menus: `diagramly/Pages.js`, `diagramly/Simple.js` (simple and sketch themes), `diagramly/Menus.js`.
- Editing guard: `diagramly/EditorUi.js` (graph.isEnabled wrapper), `diagramly/App.js` (file editability), `grapheditor/Graph.js` (isCellLocked, isCellEditable), `grapheditor/EditorUi.js` (viewer mode).
- Existing file lock: `diagramly/DrawioFile.js` (`isLocked`, `setLocked` on `<mxfile locked>`), `diagramly/EditorUi.js` (`isLocked`).
### Existing Capabilities
- Page tab menu, with Open in New Window, Duplicate, Move, Group, Remove, Rename: `diagramly/Pages.js:4454-4487`; actions in `diagramly/Menus.js:337-347`.
- Whole-file lock on `<mxfile locked>`: `diagramly/DrawioFile.js:2022-2044`, `diagramly/EditorUi.js:1295-1299`.
- Cell lock action and `locked` style: `grapheditor/Actions.js:534`, `grapheditor/Graph.js:1655`.
- Editing guard hook: `diagramly/EditorUi.js:22298-22302` (graph.isEnabled wrapper returning false while the file is locked).
- Existing knowledge documents: docs/code-review.md (review rules), docs/dialog-style-guide.md (dialog style). No architecture document or ADR was found. /workspace/knowledge does not exist.
### High-Level Flow
Load: `EditorUi.js:3697` reads each `<diagram>`, `Pages.js` wraps it in `DiagramPage`. Edit: the graph calls `isEnabled` and `isCellEditable` before a change. Save: `EditorUi.js:3406` `getFileData` serialises the page nodes.

## Relevant Files
### Frontend
#### File
Path: src/main/webapp/js/diagramly/Pages.js
Purpose: page tabs, page menu, rename, delete, duplicate, move, DiagramPage wrapper.
Relevance: menu entries at 4454-4487; tab creation at 4097; attribute access at 14-22 and 59-191; removePage 2390, renamePage 2637, duplicatePage 2451, movePage 2661.
Potential Changes: menu items, lock icon in createTabForPage, disable Rename and Remove for a locked page, accessor for the flag.
#### File
Path: src/main/webapp/js/diagramly/EditorUi.js
Purpose: editor shell, load and save, graph editability.
Relevance: graph.isEnabled wrapper at 22298-22302; load of diagrams at 3697; getFileData 3406; setFileData 3665.
Potential Changes: current-page lock check in the editability wrapper; mark the file modified on lock change.
#### File
Path: src/main/webapp/js/diagramly/Menus.js
Purpose: action definitions.
Relevance: removePage 337, renamePage 342, duplicatePage 347.
Potential Changes: new actions lockPage and unlockPage (or inline in Pages.js).
#### File
Path: src/main/webapp/js/diagramly/Simple.js
Purpose: simple and sketch themes that build their own page menu tab.
Relevance: 108-112.
Potential Changes: none expected if the menu is reused; to verify.
#### File
Path: src/main/webapp/js/grapheditor/Graph.js
Purpose: graph model behaviour.
Relevance: isCellLocked 1655; isCellEditable 34440.
Potential Changes: possibly a page-aware editability check; not to be changed for the cell lock.
#### File
Path: src/main/webapp/js/diagramly/App.js
Purpose: file editability and graph enable state.
Relevance: graph.setEnabled(file.isEditable()) at 8640-8648.
Potential Changes: none expected; read-only handling reference.
#### File
Path: src/main/webapp/resources/dia.txt
Purpose: English strings.
Relevance: existing keys `locked=Locked` (673), `duplicateIt` (335), `removeIt` (897), `renameIt` (901).
Potential Changes: add "Lock page", "Unlock page", "Unlock this page?", "This page is locked. Right-click its tab to unlock it."
### Backend
None. The repository is a static web application.

## Reusable Components
### Component
Name: DiagramPage wrapper
Location: src/main/webapp/js/diagramly/Pages.js:14-22
Purpose: attribute access on a page's `<diagram>` node.
Recommended Reuse: read and write `locked` through it, as name and alt already are.
### Component
Name: graph.isEnabled wrapper
Location: src/main/webapp/js/diagramly/EditorUi.js:22298-22302
Purpose: central switch that disables all editing for a locked file.
Recommended Reuse: add the current-page check next to the file check.
### Component
Name: page tab menu
Location: src/main/webapp/js/diagramly/Pages.js:4454-4487
Purpose: the menu the feature must extend.
Recommended Reuse: add Lock page / Unlock page here; do not build a second menu.
### Component
Name: confirm dialog
Location: existing app confirm helper used by removePage (Pages.js:2390 area)
Purpose: confirmation prompts.
Recommended Reuse: reuse for "Unlock this page?".

## Existing Patterns
### Pattern
Description: Coding standards for drawio are not written in a contribution file in this repository; no CONTRIBUTING file was found. Rule 1: strings come from resources/dia.txt (observed at dia.txt lines 335-901).
Reference Files: src/main/webapp/resources/dia.txt
Reason for Reuse: every new user-visible text goes there.
### Pattern
Description: Page properties are stored as attributes on the `<diagram>` node and read through DiagramPage (Pages.js:59-191).
Reference Files: src/main/webapp/js/diagramly/Pages.js
Reason for Reuse: `locked` follows the same way.
### Pattern
Description: Editing is blocked by overriding graph.isEnabled and isCellEditable rather than by changing each action (EditorUi.js:22298; Graph.js:34440).
Reference Files: src/main/webapp/js/diagramly/EditorUi.js, src/main/webapp/js/grapheditor/Graph.js
Reason for Reuse: one guard covers many paths.

## Dependency Analysis
### Direct Dependencies
- Page tab menu depends on removePage, renamePage, duplicatePage, movePage in Pages.js.
- Editing depends on graph.isEnabled and isCellEditable, which depend on the current page (owner: frontend, this repository).
- Save depends on getFileData/getXmlFileData writing `<diagram>` nodes as they are (EditorUi.js:2906, 3406).
### Indirect Dependencies
- Desktop (ElectronApp.js) and cloud integrations (DrawioFileSync.js, DrawioFile.js) call createPageMenu, renamePage and isLocked. They are out of scope and must not change.
### External Libraries
- mxGraph (mxUndoManager, mxGraph model); bundled, not inspected in detail.
### Third-Party Services
None in the code path of this feature.

## Data Model Analysis
### Primary Entities
#### Entity
Name: `<diagram>` element (page)
Fields: id, name, locked (new, value "1" or absent), viewBox, alt, group attributes; child content (graph model, possibly compressed).
Usage: the page; written and read through DiagramPage.

## API Analysis
### Existing Endpoints
None. The lock is in the file.
### Potential Extension Points
None.
### New Endpoints Required
None.

## Configuration Analysis
### Existing Configuration
Editor.currentTheme (simple and sketch change the page menu; Simple.js:38-44, 108-112). Embed, viewer and read-only modes are set by URL parameters and file state.
### New Configuration Requirements
None.

## Execution Environment
- drawio (web app): plain JavaScript loaded by the page, no root package.json, no .nvmrc; the build tooling is under etc/build and etc/dependencies/package.json (not inspected in detail) - asks for Node (version not stated at root) - image has Node v20.18.1 and npm 10.8.2 - ok for the Node tooling; the build runs as needed.
- drawio: a browser to verify the feature - image has no browser checked by this step - installed by the build when needed (Playwright can install it under /workdir).
- drawio: Java - not stated by the repository; image has no java - not in the execution image, not needed unless the build requires it (to verify in etc/build).

## Testing Analysis
### Existing Tests
No test/ folder, and no mocha, karma or cypress configuration at the repository root (see Gaps Identified).
### Impacted Test Suites
None found.
### New Tests Required
#### Unit Tests
None found in the repository; the test set-up must be decided at Spec Review.
#### Integration Tests
Browser-driven checks of the real UI, as the BA task describes (Playwright), with a three-page file; not present yet.
#### UI Tests
Same as integration; the BA task requires them.
#### End-to-End Tests
None.

## Gaps Identified
### Gap-1
Description: The BA task names `drawio-clean/src/main/webapp/js`; the repository has `src/main/webapp/js` at its root, and no `drawio-clean` folder.
Impact: all file references in the BA task need a path confirmation.
Recommendation: the analyst confirms the path; this discovery uses src/main/webapp/js.
### Gap-2
Description: `diagramly/PageOverview.js` named in the BA task does not exist; the menu is only in Pages.js (and Simple.js for the simple theme).
Impact: the list of files to change is shorter than the BA task assumes.
Recommendation: treat Pages.js and Simple.js as the page menu files.
### Gap-3
Description: No undo-manager handling for page switches was located; `undoManager` is created by mxGraph.
Impact: EC-3 and FR-9 need a dedicated finding before implementation.
Recommendation: investigate in the plan step.
### Gap-4
Description: No test harness exists in the repository.
Impact: the verification in the BA task needs a harness that the story installs, which is a decision for Spec Review.
Recommendation: see Open Questions.
### Gap-5
Description: Real-time collaboration: whether `locked` on `<diagram>` is kept or merged by DiffSync.js is not verified.
Impact: EC-8 cannot be decided yet.
Recommendation: verify in the plan step.
### Gap-6
Description: A browser and a Java runtime, if the build needs it, are not in the execution image as checked.
Impact: the later steps must install a browser under /workdir.
Recommendation: note in the constitution step.

## Risks
### Technical Risks
- Editing paths are many (menus, shortcuts, libraries, paste, drop, Find and Replace, undo); a guard only in the UI misses some. The guard must sit at graph.isEnabled and the model change path.
- Name clash: `locked` on `<mxfile>` (DrawioFile.js:2038) and on cells (style). The page lock must use a separate reader.
- Disabling the graph can also disable selection and copy, which must keep working.
### Performance Risks
- The check must be a flag lookup; nothing found suggests a scan is needed.
### Security Risks
- None beyond the accepted fact that the lock is not access control (the BA task says so).
### Operational Risks
- Older app versions drop the attribute on save (accepted in the BA task).
### Mitigation Strategy
Single guard point, a control test per editing path, and a file diff check against the cloud and Electron files.

## Recommended Implementation Strategy
### Phase 1
Storage and menu: read and write `locked` on the page through DiagramPage; add Lock page and Unlock page to the menu in Pages.js and to the simple theme menu if it differs; add the strings.
### Phase 2
Editing guard: extend the graph.isEnabled wrapper and the model change path so the current page's lock refuses changes; keep selection, copy and export working; resolve undo behaviour (Gap-3).
### Phase 3
Tab icon, Rename and Remove disabling, the hint on a blocked gesture, and the checks on the real UI.

## AI Development Context
### Primary Entry Points
- src/main/webapp/js/diagramly/Pages.js (createPageMenu 4454, createTabForPage 4097, DiagramPage 14)
- src/main/webapp/js/diagramly/EditorUi.js (graph.isEnabled wrapper 22298, getFileData 3406)
### Key Services
None.
### Key Data Models
`<diagram>` element as described in Data Model Analysis.
### Key UI Components
Page tab strip (Pages.js 3160-3320); page menu (4454).
### Recommended Reuse
DiagramPage accessors; graph.isEnabled wrapper; existing confirm dialog; dia.txt strings.
### Avoid Modifying
ElectronApp.js, DrawioFileSync.js and cloud integration files; the `<mxfile locked>` code in DrawioFile.js; the cell lock in Actions.js:534.
### Implementation Notes
Treat "locked" on `<diagram>` as a different attribute from `<mxfile locked>`.

## Implementation Readiness Checklist
- [x] Relevant files identified
- [x] Reusable components identified
- [x] Dependencies mapped
- [x] Risks assessed
- [ ] Technical approach proposed
- [ ] Testing strategy documented
- [x] Execution environment checked
- [x] Open questions documented

## Open Questions
### Question 1
Undo across pages: when a page is locked, should undo be blocked globally or only for changes on that page? A) block only changes on the locked page, B) block all undo while the current page is locked. Default: A
### Question 2
Test harness: the repository has no test runner. Should the story add a browser-driven check set (Playwright) as in the BA task, or accept manual checks? A) add Playwright harness under test/ in the story, B) manual checks recorded as evidence. Default: A
### Question 3
Path: the BA task names drawio-clean/...; the repository has src/main/webapp/js. Is src/main/webapp/js the intended location? A) yes, use it, B) no, a different folder. Default: A
### Question 4
Layer visibility on a locked page (BA task Question 4): block or allow show/hide? A) block, B) allow. Default: A
### Question 5
Real-time collaboration: must a lock made by one user be seen by another in real time? A) yes, verify DiffSync keeps the attribute, B) no, the lock is checked on load only. Default: B
