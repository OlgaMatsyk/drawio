Pass: 1
Blocking: 4
Environment: 0
Decision: 0

- B1: drawio src/main/webapp/js/diagramly/Menus.js:875 - AC-8 (FR-029) - the added action block leaves a whitespace-only line (two tabs) between the `removeRevisionHistory` and `revisionHistory...` actions; FR-029 forbids whitespace-only lines - delete that line.
- B2: drawio self-check.md row S7 (restore from the revision dialog) - AC-5, AC-10, AC-17 - not shown: the capture script's restore call failed with "TypeError: Cannot read properties of null (reading 'isDiagramModified')"; no picture of the restored diagram and the unsaved-changes status - fix the capture script so the restore is taken and screenshotted (the restore itself is covered by restore.spec.js).
- B3: drawio self-check.md row S8 (Remove Revision History menu item and its confirmation) - AC-7 - not shown: only the status-bar text after the removal is pictured (S8-01-removed-status.png); the menu item and the confirmation text are not shown - add a screenshot of the File menu item and of the confirmation dialog.
- B4: drawio implementation.md "## Tests" for S2 (LocalFile.saveFile) and S3 (StorageFile.writeFile) - no unit test and no "No test:" line - the save paths are not loaded by the unit loader, so the section must say so (as it does for S4, S5, S9, S10), or a unit test must be added.

## Notes
- StorageFile.js: the doc comment of `rename` ("Renames the file by saving it...") now sits above the new `isRevisionHistorySupported` and `getRevisions` methods, so `rename` loses its comment; move the new methods above that comment.
- Tests differ from plan.md: the unit run is `cd tests && node --test unit/*.test.js` (plan: `node --test tests/unit/`), and tests/package.json adds `@xmldom/xmldom` (plan: no install for unit tests). Both are documented in implementation.md "Differences from the spec" and sit in the S12 paths; a person may want plan.md updated at the next spec change.
- Checked and fine: the 15 unit and 14 integration tests pass with no "Fails on target too" entries; the shown screenshots (S5, S6, S8, S9) match their rows; no console, debugger or TODO lines were added under src/; no file outside the spec's paths changed in src/.
