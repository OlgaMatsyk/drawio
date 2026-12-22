Pass: 4
Blocking: 2
Environment: 0
Decision: 0

- B1: implementation/self_contained_revision_history/screenshots/S7-02-after-restore-click.png - S7 (AC-5, FR-016) - the picture after Restore and OK still shows the Revision History dialog open with its Restore button, not the restored diagram with the unsaved-changes status; the code and tests do what the spec asks (restore-dialog.spec.js asserts no error, modified state and the restored page labels), so the picture is to be taken again by the self-check on the restored state, with the dialog closed.
- B2: implementation/self_contained_revision_history/screenshots/S8-01-file-menu.png - S8 (AC-7, FR-018) - the File menu shows "Remove Revision History" under "Revision History...", but an "Error loading file: Not a diagram file" popup covers the middle of the menu, so the picture shows an error on the screen; the code does what the spec asks, so the picture is to be taken again by the self-check on a clean page with the menu open.

## Notes
- drawio src/main/webapp/js/diagramly/StorageFile.js (around lines 511 to 524): the new `isRevisionHistorySupported` and `getRevisions` sit between the JSDoc of `rename` and `StorageFile.prototype.rename`, so `rename` loses its comment and the new methods get it; move the two methods above that comment. Not blocking: a comment placement, no behavior change.
- drawio tests/package.json adds `@xmldom/xmldom`, while plan.md "## Tests" says "install: none" for the unit tests; implementation.md "Differences from the spec" records it. The plan should be updated at the next spec change.
- Screenshots S6-01, S8-03 and S9-01 are dimmed by the dialog overlay; the text is legible but faint. Retake them with the dialog closed when the self-check retakes the pictures above.
