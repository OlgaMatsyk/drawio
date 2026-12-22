Pass: 5
Blocking: 2
Environment: 0
Decision: 0

- B1: implementation/self_contained_revision_history/screenshots/S7-02-after-restore-click.png - S7 (AC-5, AC-10) - the picture shows the "Error loading file: Not a diagram file" popup on top of the restored diagram, so an error is on the screen where the spec asks for the restored state with the unsaved-changes status; the code and restore-dialog.spec.js do what the spec asks, so the self-check retakes the picture with the popup dismissed or not raised.
- B2: implementation/self_contained_revision_history/screenshots/S8-01-file-menu.png - S8 (AC-7) - the File menu shows "Remove Revision History" under "Revision History...", but the "Error loading file: Not a diagram file" popup is on screen over the menu; the code does what the spec asks, so the self-check retakes the picture on a clean page with the menu open.

## Notes
- drawio src/main/webapp/js/diagramly/StorageFile.js: the JSDoc of `rename` sits above the new `isRevisionHistorySupported` and `getRevisions` methods; move the two methods above that comment. Not blocking: comment placement only.
- drawio tests/package.json adds `@xmldom/xmldom` as a devDependency, while plan.md "## Tests" says "install: none" for the unit tests; implementation.md "Differences from the spec" records it. Update plan.md at the next spec change.
- S6-01 and S9-01 (and S8-03) are dimmed by the dialog overlay. The text is legible, so not blocking; retake them with the dialog closed when the self-check retakes B1 and B2.
