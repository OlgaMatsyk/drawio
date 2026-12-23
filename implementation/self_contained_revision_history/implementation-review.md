Pass: 6
Blocking: 2
Environment: 0
Decision: 0

- B1: implementation/self_contained_revision_history/screenshots/S7-02-after-restore-click.png - S7 (AC-5, AC-10) - the picture shows an empty "Untitled Diagram" with no restored content and no unsaved-changes status, not the restored diagram the spec asks for; the Restore path itself works (restore.spec.js and restore-dialog.spec.js pass), so the self-check retakes the picture with the restored diagram on screen and no popup over it.
- B2: implementation/self_contained_revision_history/screenshots/S8-01-file-menu.png - S8 (AC-7) - the File menu shows "Remove Revision History" directly after "Revision History...", but an "Error loading file: Not a diagram file" popup is over the menu (output/S8-popup.txt records it); the self-check retakes it on a clean page with the menu open.

## Notes
- The code diff (drawio, origin/dev...origin/self_contained_revision_history, commit e1b4b6e) touches only the files plan.md lists: Dialogs.js, DrawioFile.js, EditorUi.js, LocalFile.js, Menus.js, StorageFile.js, resources/dia.txt, plus tests/. No whitespace-only added line, no console or debugger call and no commented-out code (the B1 finding of pass 5 is fixed).
- StorageFile.js: the JSDoc of `rename` sits above the new `isRevisionHistorySupported` and `getRevisions` methods; move the two methods above that comment. Comment placement only.
- tests/package.json adds `@xmldom/xmldom` as a devDependency, while plan.md "## Tests" says "install: none" for the unit tests; implementation.md "Differences from the spec" records it. Update plan.md at the next spec change.
