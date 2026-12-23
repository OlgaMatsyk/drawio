# Research: Page Lock

## Q5 Editing guard
- Decision: per-cell editability predicates for the current page (Graph.isCellEditable, isCellMovable, isCellResizable, isCellDeletable), plus the page-level checks for styles, settings and layers; graph.isEnabled stays as it is.
- Rationale: EditorUi.js:22298 wraps graph.isEnabled with `!ui.isLocked()`. Extending it for a locked page would also block selection, copy, export and zoom (FR-008, AC-4). The discovery recommended this wrapper; this plan refines it.
- Alternatives: extend graph.isEnabled (rejected, breaks AC-4).

## Q6 Unit tests
- Decision: node:test under test/unit, with the source loaded in a vm context.
- Rationale: Node 20 is in the image, the runner needs no install, and nothing is shipped.
- Alternatives: mocha (adds a dependency to install).

## Q7 Browser tests
- Decision: Playwright with Chromium under test/e2e, own package.json.
- Rationale: BA task asks for browser-driven checks; the discovery found no harness. The browser is installed under /workdir by the install command.

## Q8 Collaboration
- Decision: sync the lock as a page attribute in DiffSync.js, like viewBox (DiffSync.js:663, 799).
- Rationale: DiffSync copies page attributes explicitly; the lock is not copied today (Gap-5). Resending the whole page node would send the diagram body for every lock change.

## Q9 Undo
- Decision: an undo or redo step whose changes touch a locked page is refused and the hint is shown.
- Rationale: mxUndoManager is created by mxGraph (Gap-3); blocking the step keeps the history and the other pages' undo intact (FR-009, FR-010).

## Loading the app from source
- Finding: main.js calls App.main() when `dev=1`, and index.html loads the source scripts; the checks need no ant build, no Java and no minified bundle.
