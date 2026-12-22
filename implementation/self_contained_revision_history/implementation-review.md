Pass: 3
Blocking: 2
Environment: 0
Decision: 0

- B1: drawio src/main/webapp/js/diagramly/Pages.js (SelectPage.execute, reached from the restore) - S7 (AC-5, FR-016) - screenshots/S7-02-after-restore-click.png shows "Unknown error: Uncaught TypeError: Cannot read properties of null (reading 'isDiagramModified')" after Restore and OK, not the restored diagram with the unsaved-changes status; the restore integration test calls the restore function directly, so it does not catch this - trace why ui.currentPage is null when the restored content is loaded, fix it, add an integration test that clicks Restore in the dialog and asserts no error, then retake the picture of the restored state.
- B2: screenshots/S8-01-file-menu.png - S8 (AC-7, FR-018) - the File menu shows "Remove Revision History" after "Revision History...", but an "Error loading file: Not a diagram file" popup covers the menu, so the picture shows an error on the screen; the code does what the spec asks, so the picture is to be taken again by the self-check with the menu open on a clean page.

## Notes
- drawio src/main/webapp/js/diagramly/StorageFile.js: the new `isRevisionHistorySupported` and `getRevisions` sit between the JSDoc of `rename` and `StorageFile.prototype.rename`, so `rename` loses its comment and the new methods get it; move the two methods above that comment.
- drawio tests/package.json adds `@xmldom/xmldom`, while plan.md Tests says "install: none" for unit tests; implementation.md "Differences from the spec" records it, so the plan should be updated at the next spec change.
- S10 has no code change (plan.md names one); the integration test export-no-history.spec.js covers the outcome, as implementation.md states.
