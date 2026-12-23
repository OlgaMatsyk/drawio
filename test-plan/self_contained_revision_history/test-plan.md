Status: approved
Story: self_contained_revision_history
Spec format: spec-kit
Spec at: 0a88ef49338c56acb28f6580354941802658f95b
Test cases pass: 3
Implementation status: ready (implementation/self_contained_revision_history/status.md, Step: Self-review, Pass: 2)
## Story
- Issue: https://github.com/OlgaMatsyk/drawio/issues/2; story merge request: https://github.com/OlgaMatsyk/drawio/pull/3; feature file: features/Feature Self-Contained Revision History.md; specification: specs/001-self_contained_revision_history/spec.md
- Intent: a user keeps earlier versions of a device or browser-storage diagram, previews, restores or removes them, and the file itself stays as it was.
## Repositories
| Name | Role | State | Merge request | Repository |
|---|---|---|---|---|
| drawio | front | brownfield, target dev | [PR #3 (draft)](https://github.com/OlgaMatsyk/drawio/pull/3) | [OlgaMatsyk/drawio](https://github.com/OlgaMatsyk/drawio) |
## Architecture
- File menu and status-bar link open RevisionDialog, which calls file.getRevisions with a restore callback (src/main/webapp/js/diagramly/Menus.js, Dialogs.js)
- LocalFile.saveFile and StorageFile.save take the stored bytes as the replaced version, then append a revision entry through DrawioFile helpers (LocalFile.js, StorageFile.js, DrawioFile.js)
- StorageFile.writeFile refuses a diagram with history: it is written again without revision children and the message is shown (StorageFile.js)
- Restore calls replaceFileData and marks the file modified; it never calls save, so the stored bytes do not change (LocalFile.js, StorageFile.js, Dialogs.js)
- EditorUi.fileLoaded sets storedVersion on device and storage loads; a new diagram does not have it, so its first save adds no entry (EditorUi.js, App.js)
- EditorUi.getXmlFileData shallow-copies the file node, so export, Copy and Publish carry no revision children (EditorUi.js)
- DrawioFile.addAllSavedStatus shows "Revision History (N)" next to "All changes saved" from the cached revisionCount (DrawioFile.js)
- No request carries snapshot data; all data stays in the client (spec.md FR-027, FR-030)
## Scope
- E-001 drawio: DrawioFile.js: limit constants, snapshot read/build/trim/count helpers, status-bar count link (changed)
- E-002 drawio: LocalFile.js: saveFile capture and append, getRevisions, restoreFn, isRevisionHistorySupported, remove flag (changed)
- E-003 drawio: StorageFile.js: save capture, writeFile refused-write retry, getRevisions, restoreFn, remove flag (changed)
- E-004 drawio: EditorUi.js: fileLoaded storedVersion flag, isRevisionHistoryEnabled, getXmlFileData copy (changed)
- E-005 drawio: Dialogs.js: RevisionDialog title and restore callback (changed)
- E-006 drawio: Menus.js: Remove Revision History action in File menu variants (changed)
- E-007 drawio: dia.txt: five new strings (changed)
- E-008 drawio: App.js load paths (file system open, storage hash load) (not changed (reach E-004))
- E-009 drawio: DriveFile.js and ElectronApp.js: cloud and desktop boundary (not changed)
- E-010 drawio: callers of getXmlFileData: App.js, Dialogs.js, Pages.js, export.js (impacted)
- E-011 drawio: callers of addAllSavedStatus: App.js, DrawioFileSync.js (impacted)
- E-012 drawio: callers of getRevisions and replaceFileData: DriveFile.js, DrawioFileSync.js, plugins/nextcloud.js (impacted)
- E-013 drawio: callers of isRevisionHistoryEnabled: App.js, plugins/nextcloud.js (impacted)
- Out of scope:
  - The desktop app
  - Google Drive, OneDrive, GitHub and other cloud integrations
  - A new or redesigned Revision History dialog, and changing its order
  - A warning or prompt when a file is exported or shared
  - The remove action inside the Revision History dialog
  - Skipping a snapshot when the content did not change
  - Keeping history when an older app version saves the file
  - Comparing two versions side by side; naming, pinning or annotating versions
  - History kept outside the diagram's own content
  - Translations other than English
## Approach
- E2E: browser journeys in the web app that check the saved bytes, the Revision History dialog, restore, removal, the status-bar count, the size limit, storage refusal and export; the story changes user-visible save and file behaviour, which only a browser run shows. Tool: Playwright Test (browser).
- UI: one dialog row selected and previewed in a browser (AC-004, FR-015); the dialog is a DOM element, so only a browser run shows it.
- Already automated (Level Covered elsewhere; traced in the matrix, no case):
  - FR-002: existing test drawio:tests/unit/revisions.test.js::trimming keeps at most the newest ten snapshots
  - FR-003: existing test drawio:tests/unit/revisions.test.js::a snapshot holds the whole previous file without its own snapshots
  - FR-005: existing test drawio:tests/unit/revisions.test.js::trimming drops the oldest snapshots until the size limit holds
  - EC-4: existing test drawio:tests/unit/revisions.test.js::trimming keeps at most the newest ten snapshots
  - TR-002: existing test drawio:tests/unit/revisions.test.js::limits are defined once
- Unit level: none (no item has Level Unit level)
- Not automated: AC-008 (Manual): a diff check on the change set, not an application behaviour; checked by review of the diff
- Not automated: FR-026 (Manual): a diff check (AC-008); no test runs against the cloud or desktop code
- Not automated: FR-029 (Manual): a diff check (AC-008)
- Not automated: REG-002 (Manual): no test runs the desktop app; checked by review of the diff
## Automation scope
| Level | Automation | Tool | Repository | Tooling | P1 | P2 | P3 | Not runnable now | Reuse | Update | New |
|---|---|---|---|---|---|---|---|---|---|---|---|
| E2E | E2E/UI | Playwright Test (browser) | drawio | established (added by the story) | 10 | 10 | 1 | 0 | 1 | 10 | 10 |
| UI | E2E/UI | Playwright Test (browser) | drawio | established (added by the story) | 1 | 0 | 0 | 0 | 0 | 0 | 1 |
- Tool source: E2E: tests/playwright.config.js, tests/integration/*.spec.js; UI: tests/integration/revision-list.spec.js (no DOM-rendering tool exists in the repository); API: none, drawio has the web user interface only (role front)
## Tooling to set up
- none (E2E and UI are established by the story; no Level needs a bootstrap)
## Test environment and data needs
- Node.js 20 for the unit tests (node --test in tests/)
- Chromium for Playwright, installed with npx --prefix tests playwright install chromium
- The web app served from src/main/webapp with ?dev=1 by tests/integration/serve.js (no build)
- Browser storage (IndexedDB with localStorage fallback) and a File System Access stub in the page
- No Java, Ant or Closure Compiler needed (production bundles are not rebuilt)
## Process notes
- drawio's origin/dev has no test runner; tests/ is added by the story (plan.md Tests, status.md Q6 to Q7) (specs/001-self_contained_revision_history/plan.md)
- plan.md header says "5 defaults (Q1 to Q5)"; status.md lists Q1 to Q11 (specs/001-self_contained_revision_history/status.md N2)
- plan.md says unit tests need no install; implementation.md adds @xmldom/xmldom as a tests/ devDependency (implementation/self_contained_revision_history/implementation.md Differences)
- quickstart.md lists T1 to T18; plan.md lists T1 to T17 (specs/001-self_contained_revision_history/quickstart.md)
- quickstart T18 was not run by the self-check (implementation review note) (implementation/self_contained_revision_history/implementation-review.md)
- merge request #3 is a draft; no test-plan folder existed on the story branch before this analysis (https://github.com/OlgaMatsyk/drawio/pull/3)
## Testing standards
- drawio: ensure that the tests are passing and up to date (docs/code-review.md, section 7)
- drawio: check whether the code needs appropriate unit or integration tests (docs/code-review.md, section 7)
## Entry and exit criteria
- Entry: the story is implemented, every case to run has "Runnable now: yes", and every line of analysis.md "## Environment needs" holds (the application is served from src/main/webapp by tests/integration/serve.js, Node.js 20, Chromium for Playwright).
- Entry: none (the process notes do not stop or limit a run)
- Exit: every P1 case passes, no acceptance criterion is "Not covered (unexplained)", and every case named by an open question for review (TC-022, Q-01) is reported with the assumption it follows.
## Not runnable now
- none
## Assumptions
- Assumed: where is the web app source? → src/main/webapp, the repository layout; the spec names no path (A: follow the repository layout, default) (specs/001-self_contained_revision_history/status.md Q1)
- Assumed: do autosave writes create snapshots? → yes, every write, including autosave (FR-006) (status.md Q2; feature file Question 1)
- Assumed: casing of the link and title → "Revision History", as the existing menu item (FR-025) (status.md Q3; feature file Question 2)
- Assumed: how a diagram is known to be opened from device or storage (FR-008) → each open path that loads one sets storedVersion; a new diagram has none. The flag is storedVersion, not opened, because opened is set for every file (status.md Q4; implementation.md Defaults taken)
- Assumed: the desktop app is kept out of the new behaviour → the new behaviour lives in the web-only classes; the shared update path is unchanged (status.md Q5)
- Assumed: unit tests run with node:test and a vm loader; the repository has no runner → node:test, no install (status.md Q6)
- Assumed: integration tests run with Playwright Test and headless Chromium → chosen as the default (status.md Q7)
- Assumed: production bundles js/app.min.js and js/integrate.min.js are not rebuilt by this change → regenerated by the release build; checks run on the ?dev=1 sources (status.md Q8)
- Assumed: snapshot helpers are prototype methods on DrawioFile, shared by LocalFile and StorageFile → one implementation in the existing file (status.md Q9)
- Assumed: exports are kept free of history by removing revision children from the file-node copy → the copy is shallow, so no code change is needed; checked by an integration test (status.md Q10; implementation.md S10)
- Assumed: the tests/ folder may be added outside the web app → it is not shipped and the checks need it (status.md Q11)
- Assumed: a first save of a file opened from storage or device creates a snapshot, and an existing file without snapshots keeps its bytes until its first save → FR-008 and FR-012 as written (spec.md)
- TC-005: Assumed: the pending autosave is created by changing the label to "third" without choosing Save (the test choice, not a spec fact)
- TC-018: Assumed: the conflict is produced by a stub that rejects the first write once (the test's choice; the spec does not name a mechanism)
- TC-021: Assumed: the page menu label and the default page names are those the application creates; the spec names no value (test choice)
- TC-022: Assumed: "noticeably slower" means more than 1 second longer (the spec gives no number)
## Specification conflicts
- none
## Risks
- RISK-001: TC-018
- RISK-002: TC-005
- RISK-003: not covered: the shared DrawioFile.js and EditorUi.js edits reach the desktop app, which has no test; checked by review of the diff (REG-002, Manual)
- RISK-004: not covered: FR-029 limits the change to the web app while tests/ sits at the repository root; checked by review of the diff (AC-008 and FR-029, Manual)
- RISK-005: not covered: the BA task names drawio-clean/src/main/webapp, the repository has src/main/webapp; decided in the specification as Q1, no test can show the path
## Regression
- REG-001: TC-019
- REG-002: not covered: Level Manual: no test runs the desktop app; checked by review of the diff
## Test cases
- [Shared setups](test-cases/setups.md)
### E2E
- [TC-001](test-cases/TC-001.md) a device file saved twice keeps the replaced versions as two revision elements after the pages (P1, positive, update: drawio:tests/integration/device-save.spec.js::saving a device file keeps the replaced version as a snapshot)
- [TC-002](test-cases/TC-002.md) a browser-storage file saved twice keeps two snapshots of the replaced versions in its stored entry (P1, positive, update: drawio:tests/integration/storage-save.spec.js::saving a browser-storage file keeps the replaced version in the stored entry)
- [TC-003](test-cases/TC-003.md) the Revision History dialog of a device file lists Current first, then the snapshots newest first (P1, positive, update: drawio:tests/integration/revision-list.spec.js::a device file lists its snapshot and then the current content)
- [TC-005](test-cases/TC-005.md) a restore of a device file with a pending autosave loads the version without writing the file (P1, positive, update: drawio:tests/integration/restore.spec.js::a restore of a device file loads the snapshot without writing the file)
- [TC-006](test-cases/TC-006.md) twelve saves keep ten snapshots and drop the two oldest (P1, edge, new)
- [TC-007](test-cases/TC-007.md) Remove Revision History in the File menu asks for confirmation and the next save writes no history (P1, positive, update: drawio:tests/integration/remove-history.spec.js::removing the revision history of a device file takes effect on the next save)
- [TC-009](test-cases/TC-009.md) a file without snapshots opens unchanged and its dialog lists no rows (P2, edge, new)
- [TC-010](test-cases/TC-010.md) the status bar link and the dialog title show the number of kept snapshots after each change (P1, positive, update: drawio:tests/integration/revision-count.spec.js::a device file shows its snapshot count in the status bar and the dialog title)
- [TC-011](test-cases/TC-011.md) the status text between All changes saved and the history link has a visible gap, and the link is hidden in other states (P2, edge, new)
- [TC-012](test-cases/TC-012.md) the first save of a new diagram keeps no snapshot and the second save keeps one (P2, edge, update: drawio:tests/integration/load-stored.spec.js::a new file that was never loaded keeps no snapshot on its first save)
- [TC-013](test-cases/TC-013.md) a replaced version over the limit is not kept, the oldest snapshots are dropped to keep the history under the limit, and the user is told (P2, edge, update: drawio:tests/integration/save-failures.spec.js::a replaced version over the size limit is not kept and the save still succeeds)
- [TC-014](test-cases/TC-014.md) a browser-storage write that the storage refuses stores the diagram again without history and shows the message (P1, negative, reuse: drawio:tests/integration/save-failures.spec.js::a browser-storage file that refuses the history is stored again without it)
- [TC-015](test-cases/TC-015.md) PNG, SVG, HTML, XML, Copy and Publish carry no revision element while the stored file keeps it (P1, regression, update: drawio:tests/integration/export-no-history.spec.js::an export of a file with history carries no revision and the stored file keeps it)
- [TC-016](test-cases/TC-016.md) a file with one unreadable snapshot of three opens with its diagram and lists the two readable snapshots (P2, negative, new)
- [TC-017](test-cases/TC-017.md) a restore followed by a save keeps the file as stored before the restore in one new snapshot (P1, positive, update: drawio:tests/integration/restore.spec.js::a restore of a device file loads the snapshot without writing the file)
- [TC-018](test-cases/TC-018.md) a save retried after a conflict adds no second snapshot (P2, edge, new)
- [TC-019](test-cases/TC-019.md) a Google Drive file keeps its Revision History title and its status text (P3, regression, new)
- [TC-020](test-cases/TC-020.md) a file that fails to load still opens when its snapshots are read (P2, negative, new)
- [TC-021](test-cases/TC-021.md) a two-page file keeps one snapshot that covers both pages (P2, edge, new)
- [TC-022](test-cases/TC-022.md) saving a typical diagram with history is not noticeably slower than without it (P2, positive, new)
- [TC-023](test-cases/TC-023.md) the status bar link keeps the snapshot count of the stored file while the diagram is edited but not saved (P2, positive, new)
### UI
- [TC-004](test-cases/TC-004.md) selecting a version in the Revision History dialog previews it without changing the file (P1, positive, new)
## Traceability
- [Traceability matrix](traceability-matrix.md), [Coverage report](coverage-report.md)
| Items | Total | Testable | Covered by test cases | Unit level | Manual | Covered elsewhere | Blocked | Untestable | Not covered (explained) | Not covered (unexplained) |
|---|---|---|---|---|---|---|---|---|---|---|
| Acceptance criteria | 17 | 17 | 16 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Functional requirements | 30 | 30 | 26 | 0 | 2 | 2 | 0 | 0 | 0 | 0 |
| Non-functional requirements | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Success criteria | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| Edge cases | 4 | 2 | 1 | 0 | 0 | 1 | 0 | 2 | 0 | 0 |
| Technical requirements | 2 | 2 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| Regression targets | 2 | 2 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Risks | 5 | 5 | 2 | 0 | 0 | 0 | 0 | 0 | 3 | 0 |

## Final status
- Status: approved
- Reason: every blocking check passes: analysis.md is "Status: analyzed", 22 TC files exist, coverage-report.md and traceability-matrix.md exist, review.md is "Status: done", the coverage checks are all 0 or matches, and the specification did not change after the plan (Spec at 0a88ef4, no diff).
- Open questions for review: 1
- Disputed P1 cases: none

## Questions for review
- Q-01: the specification says a save with history is "not noticeably slower" and gives no number; the case assumes more than 1 second longer is noticeable → the plan follows 1 second; cases: TC-022 (open)

## Open findings
- Reanalyze (review.md): AC-004 "the stored file is not written" is a storage round trip, so it is E2E; TC-004 is Level UI, its expected result checks the stored file.
